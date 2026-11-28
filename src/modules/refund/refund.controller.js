import { RefundService } from './refund.service.js';
import { recordActivity } from '../../utils/activityLogger.js';

export class RefundController {
  /**
   * POST /api/v1/refunds (Employees & staff)
   */
  static async createRefundRequest(req, res, next) {
    try {
      const { paymentId, amount, reason } = req.body;
      if (!paymentId || !amount || !reason) {
        return res.status(400).json({
          success: false,
          message: 'paymentId, amount, and reason are required.'
        });
      }

      const refund = await RefundService.createRefundRequest({
        paymentId,
        amount,
        reason,
        requestedById: req.user?.id
      });

      await recordActivity({
        userId: req.user?.id,
        action: 'REFUND_REQUESTED',
        module: 'REFUND',
        recordId: refund.id,
        details: { refundNumber: refund.refundNumber, amount: refund.amount },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(201).json({
        success: true,
        message: 'Refund request created successfully and queued for review.',
        data: refund
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PATCH /api/v1/refunds/:id/review
   */
  static async reviewRefund(req, res, next) {
    try {
      const { id } = req.params;
      const refund = await RefundService.reviewRefund(id, req.user?.id);

      await recordActivity({
        userId: req.user?.id,
        action: 'REFUND_PLACED_UNDER_REVIEW',
        module: 'REFUND',
        recordId: id,
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: 'Refund is now under review.',
        data: refund
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PATCH /api/v1/refunds/:id/approve (CEO Only)
   */
  static async approveOrReject(req, res, next) {
    try {
      const { id } = req.params;
      const { decision, rejectionReason } = req.body;

      const refund = await RefundService.approveOrRejectRefund(id, {
        decision,
        rejectionReason,
        approvedById: req.user?.id
      });

      await recordActivity({
        userId: req.user?.id,
        action: `REFUND_${decision}`,
        module: 'REFUND',
        recordId: id,
        details: { decision, rejectionReason },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: `Refund request successfully ${decision.toLowerCase()}d.`,
        data: refund
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/refunds/:id/process (Finance Manager Only)
   */
  static async processRefund(req, res, next) {
    try {
      const { id } = req.params;
      const { transactionRef } = req.body;

      const refund = await RefundService.processRefund(id, {
        transactionRef,
        processedById: req.user?.id
      });

      await recordActivity({
        userId: req.user?.id,
        action: 'REFUND_PROCESSED_AND_SETTLED',
        module: 'REFUND',
        recordId: id,
        details: { transactionRef, amount: refund.amount },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: 'Refund successfully processed and disbursed.',
        data: refund
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/refunds
   */
  static async listRefunds(req, res, next) {
    try {
      const { page, limit, clientId, projectId, status, paymentId } = req.query;
      const result = await RefundService.listRefunds({
        page,
        limit,
        clientId,
        projectId,
        status,
        paymentId
      });

      return res.status(200).json({
        success: true,
        data: result.refunds,
        pagination: result.pagination
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/refunds/:id
   */
  static async getRefundById(req, res, next) {
    try {
      const { id } = req.params;
      const refund = await RefundService.getRefundById(id);

      return res.status(200).json({
        success: true,
        data: refund
      });
    } catch (error) {
      next(error);
    }
  }
}

