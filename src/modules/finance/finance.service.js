import fs from 'fs';
import path from 'path';
import prisma from '../../config/prisma.js';
import { PaymentTypes, PaymentStatuses } from '../../utils/constants.js';
import { generatePaymentReceiptPdf } from '../../utils/receiptPdfGenerator.js';

export class FinanceService {
  /**
   * Auto-generate Invoice Number: INV-0001, INV-0002...
   */
  static async generateInvoiceNumber() {
    const count = await prisma.invoice.count();
    const sequence = (count + 1).toString().padStart(4, '0');
    let code = `INV-${sequence}`;

    let exists = await prisma.invoice.findUnique({ where: { invoiceNo: code } });
    let counter = 1;
    while (exists) {
      code = `INV-${(count + 1 + counter).toString().padStart(4, '0')}`;
      exists = await prisma.invoice.findUnique({ where: { invoiceNo: code } });
      counter++;
    }

    return code;
  }

  /**
   * Auto-generate Payment Number: PAY-0001, PAY-0002...
   */
  static async generatePaymentNumber() {
    const count = await prisma.payment.count();
    const sequence = (count + 1).toString().padStart(4, '0');
    let code = `PAY-${sequence}`;

    let exists = await prisma.payment.findUnique({ where: { paymentNumber: code } });
    let counter = 1;
    while (exists) {
      code = `PAY-${(count + 1 + counter).toString().padStart(4, '0')}`;
      exists = await prisma.payment.findUnique({ where: { paymentNumber: code } });
      counter++;
    }

    return code;
  }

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
   * Create Invoice with line items, tax and discounts
   */
  static async createInvoice(data) {
    const {
      clientId,
      projectId,
      items = [],
      discount = 0,
      taxAmount = 0,
      dueDate,
      terms,
      notes
    } = data;

    const client = await prisma.client.findUnique({ where: { id: clientId } });
    if (!client) throw { status: 404, message: 'Client not found.' };

    if (projectId) {
      const proj = await prisma.project.findUnique({ where: { id: projectId } });
      if (!proj) throw { status: 404, message: 'Project not found.' };
    }

    if (!Array.isArray(items) || items.length === 0) {
      throw { status: 400, message: 'Invoice must contain at least one line item.' };
    }

    let subtotal = 0;
    const computedItems = items.map((item) => {
      const qty = parseInt(item.quantity, 10) || 1;
      const unit = parseFloat(item.unitPrice) || 0;
      const total = qty * unit;
      subtotal += total;
      return {
        description: item.description.trim(),
        quantity: qty,
        unitPrice: unit,
        totalPrice: total
      };
    });

    const d = parseFloat(discount) || 0;
    const t = parseFloat(taxAmount) || 0;
    const totalAmount = subtotal - d + t;

    const invoiceNo = await this.generateInvoiceNumber();
    const due = dueDate ? new Date(dueDate) : new Date(Date.now() + 15 * 24 * 60 * 60 * 1000);

    return prisma.invoice.create({
      data: {
        invoiceNo,
        clientId,
        projectId: projectId || null,
        dueDate: due,
        subtotal,
        discount: d,
        taxAmount: t,
        totalAmount,
        terms: terms || null,
        notes: notes || null,
        items: { create: computedItems }
      },
      include: {
        client: { select: { id: true, companyName: true, clientCode: true } },
        project: { select: { id: true, name: true, projectCode: true } },
        items: true
      }
    });
  }

  /**
   * List invoices with pagination and filters
   */
  static async listInvoices({ page = 1, limit = 10, search = '', clientId, projectId, status }) {
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10) || 10));
    const skip = (pageNum - 1) * limitNum;

    const where = {};
    if (clientId) where.clientId = clientId;
    if (projectId) where.projectId = projectId;
    if (status) where.status = status;

    if (search && search.trim() !== '') {
      const query = search.trim();
      where.OR = [
        { invoiceNo: { contains: query, mode: 'insensitive' } },
        { client: { companyName: { contains: query, mode: 'insensitive' } } }
      ];
    }

    const [total, invoices] = await Promise.all([
      prisma.invoice.count({ where }),
      prisma.invoice.findMany({
        where,
        skip,
        take: limitNum,
        include: {
          client: { select: { id: true, companyName: true, clientCode: true } },
          project: { select: { id: true, name: true, projectCode: true } },
          _count: { select: { items: true, allocations: true } }
        },
        orderBy: { createdAt: 'desc' }
      })
    ]);

    return {
      invoices,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum)
      }
    };
  }

  /**
   * Record Payment (Advance, Milestone, Final, Recurring, or Partial) with Project/Milestone/Invoice Allocations
   */
  static async recordPayment(data) {
    const {
      clientId,
      amount,
      type = PaymentTypes.ADVANCE,
      paymentMethod = 'BANK_TRANSFER',
      referenceNumber,
      paymentDate,
      allocations = [],
      notes
    } = data;

    const client = await prisma.client.findUnique({ where: { id: clientId } });
    if (!client) throw { status: 404, message: 'Client not found.' };

    const paymentAmount = parseFloat(amount);
    if (!paymentAmount || paymentAmount <= 0) {
      throw { status: 400, message: 'Valid payment amount greater than zero is required.' };
    }

    if (!Object.values(PaymentTypes).includes(type)) {
      throw {
        status: 400,
        message: `Payment type must be one of: ${Object.values(PaymentTypes).join(', ')}`
      };
    }

    // Check duplicate payment referenceNumber if provided
    if (referenceNumber) {
      const existingRef = await prisma.payment.findFirst({
        where: { referenceNumber: referenceNumber.trim() }
      });
      if (existingRef) {
        throw {
          status: 400,
          message: `A payment with reference number '${referenceNumber}' already exists.`
        };
      }
    }

    // CRITICAL FINANCIAL RULE: Allocations cannot exceed the original payment amount
    let totalAllocated = 0;
    for (const alloc of allocations) {
      const allocAmt = parseFloat(alloc.amount) || 0;
      if (allocAmt <= 0) {
        throw { status: 400, message: 'Allocation amounts must be greater than zero.' };
      }
      totalAllocated += allocAmt;
    }

    if (totalAllocated > paymentAmount) {
      throw {
        status: 400,
        message: `Total allocated amount (₹${totalAllocated}) cannot exceed payment amount (₹${paymentAmount}).`
      };
    }

    // CRITICAL FINANCIAL RULE: Validate project outstanding balance
    for (const alloc of allocations) {
      if (alloc.projectId) {
        const proj = await prisma.project.findUnique({
          where: { id: alloc.projectId },
          include: { paymentAllocations: { include: { payment: true } } }
        });
        if (!proj) throw { status: 404, message: `Project ${alloc.projectId} not found.` };

        const projectVal = parseFloat(proj.totalValue || proj.budget || 0);
        if (projectVal > 0) {
          // Calculate currently paid on project from COMPLETED payments only
          let currentlyPaid = 0;
          for (const pa of proj.paymentAllocations) {
            if (pa.payment.status === 'COMPLETED' || pa.payment.status === 'PARTIALLY_REFUNDED') {
              currentlyPaid += parseFloat(pa.amount);
            }
          }
          const outstanding = projectVal - currentlyPaid;
          const currentAlloc = parseFloat(alloc.amount);
          if (currentAlloc > outstanding) {
            throw {
              status: 400,
              message: `Allocation of ₹${currentAlloc} exceeds project outstanding balance of ₹${outstanding.toFixed(2)}.`
            };
          }
        }
      }

      if (alloc.milestoneId) {
        const ms = await prisma.projectMilestone.findUnique({ where: { id: alloc.milestoneId } });
        if (!ms) throw { status: 404, message: `Milestone ${alloc.milestoneId} not found.` };
      }
    }

    const paymentNumber = await this.generatePaymentNumber();

    const payment = await prisma.$transaction(async (tx) => {
      const newPayment = await tx.payment.create({
        data: {
          paymentNumber,
          clientId,
          type,
          amount: paymentAmount,
          allocatedAmount: totalAllocated,
          refundableBalance: paymentAmount,
          paymentMethod,
          referenceNumber: referenceNumber ? referenceNumber.trim() : null,
          paymentDate: paymentDate ? new Date(paymentDate) : new Date(),
          status: 'COMPLETED', // CRITICAL RULE: Only completed payments count as collected
          notes: notes || null
        }
      });

      // Insert Allocations
      for (const alloc of allocations) {
        const allocAmt = parseFloat(alloc.amount);
        await tx.paymentAllocation.create({
          data: {
            paymentId: newPayment.id,
            projectId: alloc.projectId || null,
            milestoneId: alloc.milestoneId || null,
            invoiceId: alloc.invoiceId || null,
            amount: allocAmt,
            notes: alloc.notes || null
          }
        });

        // If allocated to milestone, check if completed
        if (alloc.milestoneId) {
          const ms = await tx.projectMilestone.findUnique({ where: { id: alloc.milestoneId } });
          if (ms && ms.amount && allocAmt >= parseFloat(ms.amount)) {
            await tx.projectMilestone.update({
              where: { id: alloc.milestoneId },
              data: { status: 'COMPLETED' }
            });
          }
        }

        // If allocated to invoice, update paidAmount
        if (alloc.invoiceId) {
          const inv = await tx.invoice.findUnique({ where: { id: alloc.invoiceId } });
          if (inv) {
            const newPaid = parseFloat(inv.paidAmount) + allocAmt;
            const newStatus = newPaid >= parseFloat(inv.totalAmount) ? 'PAID' : 'PARTIALLY_PAID';
            await tx.invoice.update({
              where: { id: alloc.invoiceId },
              data: { paidAmount: newPaid, status: newStatus }
            });
          }
        }
      }

      // Generate payment receipt record
      const receiptNumber = `REC-${paymentNumber.replace('PAY-', '')}`;
      await tx.paymentReceipt.create({
        data: {
          receiptNumber,
          paymentId: newPayment.id
        }
      });

      return tx.payment.findUnique({
        where: { id: newPayment.id },
        include: {
          client: true,
          allocations: {
            include: {
              project: { select: { id: true, name: true, projectCode: true } },
              milestone: { select: { id: true, title: true } },
              invoice: { select: { id: true, invoiceNo: true } }
            }
          },
          receipts: true
        }
      });
    });

    // Generate Receipt PDF
    try {
      const receiptPdfUrl = await generatePaymentReceiptPdf(payment);
      if (payment.receipts?.[0]) {
        await prisma.paymentReceipt.update({
          where: { id: payment.receipts[0].id },
          data: { receiptUrl: receiptPdfUrl }
        });
      }
    } catch (pdfErr) {
      console.error('Receipt PDF notice:', pdfErr.message);
    }

    return payment;
  }

  /**
   * List payments with date and status filtering
   */
  static async listPayments({
    page = 1,
    limit = 10,
    clientId,
    type,
    status,
    startDate,
    endDate
  }) {
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10) || 10));
    const skip = (pageNum - 1) * limitNum;

    const where = {};
    if (clientId) where.clientId = clientId;
    if (type) where.type = type;
    if (status) where.status = status;

    if (startDate || endDate) {
      where.paymentDate = {};
      if (startDate) where.paymentDate.gte = new Date(startDate);
      if (endDate) where.paymentDate.lte = new Date(endDate);
    }

    const [total, payments] = await Promise.all([
      prisma.payment.count({ where }),
      prisma.payment.findMany({
        where,
        skip,
        take: limitNum,
        include: {
          client: { select: { id: true, companyName: true, clientCode: true } },
          receipts: true,
          allocations: {
            include: {
              project: { select: { id: true, name: true, projectCode: true } },
              milestone: { select: { id: true, title: true } }
            }
          },
          _count: { select: { refunds: true } }
        },
        orderBy: { paymentDate: 'desc' }
      })
    ]);

    return {
      payments,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum)
      }
    };
  }

  /**
   * Get project financial balance and payment history
   */
  static async getProjectFinancials(projectId) {
    const project = await prisma.project.findUnique({
      where: { id: projectId },
      include: {
        client: { select: { id: true, companyName: true, clientCode: true } },
        milestones: true,
        paymentAllocations: {
          include: {
            payment: {
              select: {
                id: true,
                paymentNumber: true,
                type: true,
                paymentMethod: true,
                paymentDate: true,
                status: true
              }
            }
          }
        }
      }
    });

    if (!project) throw { status: 404, message: 'Project not found.' };

    const totalProjectValue = parseFloat(project.totalValue || project.budget || 0);

    // Filter only COMPLETED or PARTIALLY_REFUNDED payments
    let totalCollected = 0;
    const history = [];

    for (const alloc of project.paymentAllocations) {
      if (alloc.payment.status === 'COMPLETED' || alloc.payment.status === 'PARTIALLY_REFUNDED') {
        const amt = parseFloat(alloc.amount);
        totalCollected += amt;
        history.push({
          allocationId: alloc.id,
          paymentId: alloc.payment.id,
          paymentNumber: alloc.payment.paymentNumber,
          type: alloc.payment.type,
          amount: amt,
          paymentDate: alloc.payment.paymentDate,
          milestoneId: alloc.milestoneId
        });
      }
    }

    const outstandingBalance = Math.max(0, totalProjectValue - totalCollected);

    return {
      projectId: project.id,
      projectCode: project.projectCode,
      name: project.name,
      totalProjectValue,
      totalCollected,
      outstandingBalance,
      history
    };
  }

  /**
   * Financial Summary: Total Collected, Pending Invoices, Outstanding Balances
   */
  static async getFinancialSummary() {
    // 1. Total Completed Payments
    const completedPayments = await prisma.payment.findMany({
      where: { status: { in: ['COMPLETED', 'PARTIALLY_REFUNDED'] } },
      select: { amount: true, refundedAmount: true }
    });

    let grossCollected = 0;
    let totalRefunded = 0;
    for (const p of completedPayments) {
      grossCollected += parseFloat(p.amount);
      totalRefunded += parseFloat(p.refundedAmount || 0);
    }
    const netCollected = grossCollected - totalRefunded;

    // 2. Pending & Overdue Invoices
    const pendingInvoices = await prisma.invoice.findMany({
      where: { status: { in: ['SENT', 'PARTIALLY_PAID', 'OVERDUE'] } },
      select: { totalAmount: true, paidAmount: true }
    });

    let totalPendingInvoiceBalance = 0;
    for (const inv of pendingInvoices) {
      totalPendingInvoiceBalance += parseFloat(inv.totalAmount) - parseFloat(inv.paidAmount);
    }

    // 3. Projects Outstanding Total
    const activeProjects = await prisma.project.findMany({
      where: { status: { notIn: ['COMPLETED', 'CANCELLED'] } },
      include: {
        paymentAllocations: {
          include: { payment: { select: { status: true } } }
        }
      }
    });

    let totalProjectOutstanding = 0;
    for (const prj of activeProjects) {
      const val = parseFloat(prj.totalValue || prj.budget || 0);
      let paid = 0;
      for (const pa of prj.paymentAllocations) {
        if (pa.payment.status === 'COMPLETED' || pa.payment.status === 'PARTIALLY_REFUNDED') {
          paid += parseFloat(pa.amount);
        }
      }
      totalProjectOutstanding += Math.max(0, val - paid);
    }

    return {
      grossCollected: parseFloat(grossCollected.toFixed(2)),
      totalRefunded: parseFloat(totalRefunded.toFixed(2)),
      netCollected: parseFloat(netCollected.toFixed(2)),
      totalPendingInvoiceBalance: parseFloat(totalPendingInvoiceBalance.toFixed(2)),
      totalProjectOutstanding: parseFloat(totalProjectOutstanding.toFixed(2))
    };
  }

  /**
   * Process Refund / Payment Reversal through auditable records (Never hard delete)
   */
  static async processRefund({ paymentId, amount, reason, processedBy }) {
    const payment = await prisma.payment.findUnique({ where: { id: paymentId } });
    if (!payment) throw { status: 404, message: 'Payment record not found.' };

    const refundAmount = parseFloat(amount);
    if (!refundAmount || refundAmount <= 0) {
      throw { status: 400, message: 'Valid refund amount is required.' };
    }

    const availableRefundableBalance = parseFloat(payment.refundableBalance);

    // Business Rule Check: Cannot refund more than refundable balance
    if (refundAmount > availableRefundableBalance) {
      throw {
        status: 400,
        message: `Refund amount (₹${refundAmount}) exceeds refundable balance (₹${availableRefundableBalance}).`
      };
    }

    const refundNumber = await this.generateRefundNumber();
    const newRefundableBalance = availableRefundableBalance - refundAmount;
    const newRefundedAmount = parseFloat(payment.refundedAmount) + refundAmount;
    const newPaymentStatus = newRefundableBalance === 0 ? 'REFUNDED' : 'PARTIALLY_REFUNDED';

    return prisma.$transaction(async (tx) => {
      const refund = await tx.refund.create({
        data: {
          refundNumber,
          paymentId,
          amount: refundAmount,
          reason: reason.trim(),
          status: 'PROCESSED',
          processedAt: new Date(),
          processedBy: processedBy || null
        }
      });

      await tx.payment.update({
        where: { id: paymentId },
        data: {
          refundableBalance: newRefundableBalance,
          refundedAmount: newRefundedAmount,
          status: newPaymentStatus
        }
      });

      return refund;
    });
  }

  /**
   * Get / stream payment receipt PDF
   */
  static async getPaymentReceipt(paymentId) {
    const payment = await prisma.payment.findUnique({
      where: { id: paymentId },
      include: {
        client: true,
        receipts: true,
        allocations: {
          include: {
            project: { select: { id: true, name: true, projectCode: true } },
            invoice: { select: { id: true, invoiceNo: true } }
          }
        }
      }
    });

    if (!payment) throw { status: 404, message: 'Payment record not found.' };

    let receiptUrl = payment.receipts?.[0]?.receiptUrl;

    // Generate receipt PDF if missing or file not found on disk
    if (!receiptUrl || !fs.existsSync(receiptUrl.startsWith('/') ? receiptUrl.slice(1) : receiptUrl)) {
      receiptUrl = await generatePaymentReceiptPdf(payment);
      if (payment.receipts?.[0]) {
        await prisma.paymentReceipt.update({
          where: { id: payment.receipts[0].id },
          data: { receiptUrl }
        });
      } else {
        const receiptNumber = `REC-${payment.paymentNumber.replace('PAY-', '')}`;
        await prisma.paymentReceipt.create({
          data: {
            receiptNumber,
            paymentId: payment.id,
            receiptUrl
          }
        });
      }
    }

    const relativePath = receiptUrl.startsWith('/') ? receiptUrl.slice(1) : receiptUrl;
    return path.resolve(relativePath);
  }
}
