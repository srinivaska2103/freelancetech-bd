import prisma from '../../config/prisma.js';
import { RefundStatuses } from '../../utils/constants.js';
import { sendRefundNotification } from '../../utils/emailService.js';

export class RefundService {
  /**
   * Auto-generate Refund Number: REF-0001, REF-0002...
   */
  static async generateRefundNumber() {
    const count = await prisma.refund.count();
    const sequence = (count + 1).toString().padStart(4, '0');
    let code = `REF-${sequence}`;

    let exists = await prisma.refund.findUnique({ where: { refundNumber: code } });
    let counter = 1;
    while (exists) {
      code = `REF-${(count + 1 + counter).toString().padStart(4, '0')}`;
      exists = await prisma.refund.findUnique({ where: { refundNumber: code } });
      counter++;
    }

    return code;
  }

  /**
   * Create Refund Request (Employees & Staff)
   * Financial rule: Refund amount cannot exceed refundable balance.
   */
  static async createRefundRequest({ paymentId, amount, reason, requestedById }) {
    const payment = await prisma.payment.findUnique({
      where: { id: paymentId },
      include: {
        client: true,
        allocations: { include: { project: true } }
      }
    });

    if (!payment) throw { status: 404, message: 'Original payment record not found.' };

    const refundAmount = parseFloat(amount);
    if (!refundAmount || refundAmount <= 0) {
      throw { status: 400, message: 'Valid refund amount greater than zero is required.' };
    }

    const availableBalance = parseFloat(payment.refundableBalance);

    // CRITICAL FINANCIAL RULE: Cannot exceed refundable balance
    if (refundAmount > availableBalance) {
      throw {
        status: 400,
        message: `Requested refund of ₹${refundAmount} exceeds available refundable balance of ₹${availableBalance.toFixed(2)}.`
      };
    }

    // Identify linked project if payment was allocated to a project
    const linkedProjectId = payment.allocations?.[0]?.projectId || null;
    const refundNumber = await this.generateRefundNumber();

    const refund = await prisma.refund.create({
      data: {
        refundNumber,
        paymentId,
        clientId: payment.clientId,
        projectId: linkedProjectId,
        amount: refundAmount,
        reason: reason.trim(),
        status: RefundStatuses.REQUESTED,
        requestedById: requestedById || null
      },
      include: {
        payment: { select: { id: true, paymentNumber: true, amount: true, refundableBalance: true } },
        client: { select: { id: true, companyName: true, email: true } },
        project: { select: { id: true, name: true, projectCode: true } },
        requestedBy: { select: { id: true, firstName: true, lastName: true, email: true } }
      }
    });

    // Notify Finance & CEO
    await sendRefundNotification({
      to: 'finance@vexatech.com',
      subject: `[VEXA TECH] New Refund Request: ${refund.refundNumber}`,
      text: `A new refund request ${refund.refundNumber} for ₹${refund.amount} has been submitted for Payment ${payment.paymentNumber}.\nReason: ${refund.reason}`
    });

    return refund;
  }

  /**
   * Move Refund to UNDER_REVIEW
   */
  static async reviewRefund(id, userId) {
    const refund = await prisma.refund.findUnique({ where: { id } });
    if (!refund) throw { status: 404, message: 'Refund not found.' };

    if (refund.status !== RefundStatuses.REQUESTED) {
      throw { status: 400, message: `Only REQUESTED refunds can be placed under review (current status: ${refund.status}).` };
    }

    return prisma.refund.update({
      where: { id },
      data: { status: RefundStatuses.UNDER_REVIEW },
      include: { client: true, payment: true, requestedBy: true }
    });
  }

  /**
   * Approve or Reject Refund (CEO Only)
   * CRITICAL FINANCIAL RULE: Approval does NOT mean the money has been refunded or net collected cash reduced.
   */
  static async approveOrRejectRefund(id, { decision, rejectionReason, approvedById }) {
    const refund = await prisma.refund.findUnique({
      where: { id },
      include: { client: true, payment: true, requestedBy: true }
    });
    if (!refund) throw { status: 404, message: 'Refund not found.' };

    if (refund.status !== RefundStatuses.REQUESTED && refund.status !== RefundStatuses.UNDER_REVIEW) {
      throw {
        status: 400,
        message: `Refund cannot be approved/rejected from status ${refund.status}.`
      };
    }

    if (decision === 'APPROVE') {
      const updated = await prisma.refund.update({
        where: { id },
        data: {
          status: RefundStatuses.APPROVED,
          approvedById: approvedById || null
        },
        include: { client: true, payment: true, requestedBy: true, approvedBy: true }
      });

      // Send email notification to client and requester
      if (updated.client?.email) {
        await sendRefundNotification({
          to: updated.client.email,
          subject: `[VEXA TECH] Refund Request ${updated.refundNumber} Approved`,
          text: `Dear ${updated.client.companyName},\nYour refund request for ₹${updated.amount} has been approved by management and queued for processing.`
        });
      }

      return updated;
    } else if (decision === 'REJECT') {
      if (!rejectionReason) {
        throw { status: 400, message: 'Rejection reason is required.' };
      }

      const updated = await prisma.refund.update({
        where: { id },
        data: {
          status: RefundStatuses.REJECTED,
          rejectionReason: rejectionReason.trim(),
          approvedById: approvedById || null
        },
        include: { client: true, payment: true, requestedBy: true, approvedBy: true }
      });

      if (updated.client?.email) {
        await sendRefundNotification({
          to: updated.client.email,
          subject: `[VEXA TECH] Refund Request ${updated.refundNumber} Rejected`,
          text: `Dear ${updated.client.companyName},\nYour refund request for ₹${updated.amount} was not approved.\nReason: ${rejectionReason}`
        });
      }

      return updated;
    } else {
      throw { status: 400, message: "Decision must be either 'APPROVE' or 'REJECT'." };
    }
  }

  /**
   * Process Refund & Record Transaction Reference (Finance Manager Only)
   * CRITICAL FINANCIAL RULE:
   * - Only REFUNDED transactions reduce net collected cash.
   * - Deducts refundable balance, increments refundedAmount on Payment, and updates Payment status.
   */
  static async processRefund(id, { transactionRef, processedById }) {
    if (!transactionRef || typeof transactionRef !== 'string' || transactionRef.trim() === '') {
      throw { status: 400, message: 'Bank / Gateway transaction reference is required to process refund.' };
    }

    const refund = await prisma.refund.findUnique({
      where: { id },
      include: { payment: true, client: true, requestedBy: true }
    });

    if (!refund) throw { status: 404, message: 'Refund not found.' };

    if (refund.status !== RefundStatuses.APPROVED) {
      throw {
        status: 400,
        message: `Only APPROVED refunds can be processed (current status: ${refund.status}).`
      };
    }

    const payment = refund.payment;
    const refundAmt = parseFloat(refund.amount);
    const availableBalance = parseFloat(payment.refundableBalance);

    if (refundAmt > availableBalance) {
      throw {
        status: 400,
        message: `Refund amount (₹${refundAmt}) exceeds current refundable balance (₹${availableBalance.toFixed(2)}).`
      };
    }

    const newRefundableBalance = availableBalance - refundAmt;
    const newRefundedAmount = parseFloat(payment.refundedAmount) + refundAmt;
    const newPaymentStatus = newRefundableBalance === 0 ? 'REFUNDED' : 'PARTIALLY_REFUNDED';

    return prisma.$transaction(async (tx) => {
      // 1. Update Refund to REFUNDED
      const updatedRefund = await tx.refund.update({
        where: { id },
        data: {
          status: RefundStatuses.REFUNDED,
          transactionRef: transactionRef.trim(),
          processedById: processedById || null,
          processedAt: new Date()
        },
        include: {
          client: true,
          payment: true,
          approvedBy: true,
          processedBy: true
        }
      });

      // 2. Update Payment balances & status
      await tx.payment.update({
        where: { id: payment.id },
        data: {
          refundableBalance: newRefundableBalance,
          refundedAmount: newRefundedAmount,
          status: newPaymentStatus
        }
      });

      // 3. Email notification
      if (updatedRefund.client?.email) {
        await sendRefundNotification({
          to: updatedRefund.client.email,
          subject: `[VEXA TECH] Refund Processed: ${updatedRefund.refundNumber}`,
          text: `Dear ${updatedRefund.client.companyName},\nYour refund of ₹${updatedRefund.amount} has been successfully processed.\nTransaction Reference: ${transactionRef}\nPayment Reference: ${payment.paymentNumber}`
        });
      }

      return updatedRefund;
    });
  }

  /**
   * List all refunds with filters and complete history
   */
  static async listRefunds({ page = 1, limit = 10, clientId, projectId, status, paymentId }) {
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10) || 10));
    const skip = (pageNum - 1) * limitNum;

    const where = {};
    if (clientId) where.clientId = clientId;
    if (projectId) where.projectId = projectId;
    if (status) where.status = status;
    if (paymentId) where.paymentId = paymentId;

    const [total, refunds] = await Promise.all([
      prisma.refund.count({ where }),
      prisma.refund.findMany({
        where,
        skip,
        take: limitNum,
        include: {
          payment: { select: { id: true, paymentNumber: true, amount: true, status: true } },
          client: { select: { id: true, companyName: true, clientCode: true } },
          project: { select: { id: true, name: true, projectCode: true } },
          requestedBy: { select: { id: true, firstName: true, lastName: true } },
          approvedBy: { select: { id: true, firstName: true, lastName: true } },
          processedBy: { select: { id: true, firstName: true, lastName: true } }
        },
        orderBy: { createdAt: 'desc' }
      })
    ]);

    return {
      refunds,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum)
      }
    };
  }

  /**
   * Get refund details by ID
   */
  static async getRefundById(id) {
    const refund = await prisma.refund.findUnique({
      where: { id },
      include: {
        payment: true,
        client: true,
        project: true,
        requestedBy: true,
        approvedBy: true,
        processedBy: true
      }
    });

    if (!refund) throw { status: 404, message: 'Refund record not found.' };
    return refund;
  }
}

