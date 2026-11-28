import { QuotationService } from './quotation.service.js';
import { recordActivity } from '../../utils/activityLogger.js';

export class QuotationController {
  /**
   * POST /api/v1/quotations
   */
  static async createQuotation(req, res, next) {
    try {
      const quotation = await QuotationService.createQuotation(req.body);

      await recordActivity({
        userId: req.user?.id,
        action: 'QUOTATION_CREATED',
        module: 'QUOTATION',
        recordId: quotation.id,
        details: { quotationNo: quotation.quotationNo, totalAmount: quotation.totalAmount },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(201).json({
        success: true,
        message: 'Quotation created successfully.',
        data: quotation
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/quotations
   */
  static async listQuotations(req, res, next) {
    try {
      const { page, limit, search, status, clientId, leadId } = req.query;
      const result = await QuotationService.listQuotations({
        page,
        limit,
        search,
        status,
        clientId,
        leadId
      });

      return res.status(200).json({
        success: true,
        data: result.quotations,
        pagination: result.pagination
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/quotations/:id
   */
  static async getQuotationById(req, res, next) {
    try {
      const { id } = req.params;
      const quotation = await QuotationService.getQuotationById(id);

      return res.status(200).json({
        success: true,
        data: quotation
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PATCH /api/v1/quotations/:id/status
   */
  static async updateQuotationStatus(req, res, next) {
    try {
      const { id } = req.params;
      const { status, notes } = req.body;
      const updated = await QuotationService.updateQuotationStatus(id, { status, notes });

      await recordActivity({
        userId: req.user?.id,
        action: `QUOTATION_STATUS_${status}`,
        module: 'QUOTATION',
        recordId: id,
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: `Quotation status updated to ${status}.`,
        data: updated
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/quotations/stats
   */
  static async getQuotationStats(req, res, next) {
    try {
      const stats = await QuotationService.getQuotationStats();
      return res.status(200).json({
        success: true,
        data: stats
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/quotations/:id/send
   */
  static async sendQuotationEmail(req, res, next) {
    try {
      const { id } = req.params;
      const result = await QuotationService.sendQuotationEmail(id);

      await recordActivity({
        userId: req.user?.id,
        action: 'QUOTATION_SENT_EMAIL',
        module: 'QUOTATION',
        recordId: id,
        details: { sentTo: result.sentTo, quotationNo: result.quotationNo },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: `Quotation sent successfully to ${result.sentTo}.`,
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/quotations/:id/convert-to-project
   */
  static async convertToProject(req, res, next) {
    try {
      const { id } = req.params;
      const project = await QuotationService.convertToProject(id, req.body, req.user?.id);

      await recordActivity({
        userId: req.user?.id,
        action: 'QUOTATION_CONVERTED_PROJECT',
        module: 'QUOTATION',
        recordId: id,
        details: { projectId: project.id, projectCode: project.projectCode },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(201).json({
        success: true,
        message: `Quotation converted to Project (${project.projectCode}) successfully.`,
        data: project
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/quotations/:id/duplicate
   */
  static async duplicateQuotation(req, res, next) {
    try {
      const { id } = req.params;
      const duplicated = await QuotationService.duplicateQuotation(id);

      await recordActivity({
        userId: req.user?.id,
        action: 'QUOTATION_DUPLICATED',
        module: 'QUOTATION',
        recordId: duplicated.id,
        details: { newQuotationNo: duplicated.quotationNo },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(201).json({
        success: true,
        message: `Quotation duplicated as ${duplicated.quotationNo}.`,
        data: duplicated
      });
    } catch (error) {
      next(error);
    }
  }
}

