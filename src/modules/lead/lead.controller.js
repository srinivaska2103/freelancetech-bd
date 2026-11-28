import { LeadService } from './lead.service.js';
import { recordActivity } from '../../utils/activityLogger.js';

export class LeadController {
  /**
   * POST /api/v1/leads
   */
  static async createLead(req, res, next) {
    try {
      const lead = await LeadService.createLead(req.body);

      await recordActivity({
        userId: req.user?.id,
        action: 'LEAD_CREATED',
        module: 'CRM',
        recordId: lead.id,
        details: { title: lead.title, contactName: lead.contactName, source: lead.source },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(201).json({
        success: true,
        message: 'Lead created successfully.',
        data: lead
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/leads
   */
  static async listLeads(req, res, next) {
    try {
      const { page, limit, search, status, source, assignedToId } = req.query;
      const result = await LeadService.listLeads({
        page,
        limit,
        search,
        status,
        source,
        assignedToId
      });

      return res.status(200).json({
        success: true,
        data: result.leads,
        pagination: result.pagination
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/leads/:id
   */
  static async getLeadById(req, res, next) {
    try {
      const { id } = req.params;
      const lead = await LeadService.getLeadById(id);

      return res.status(200).json({
        success: true,
        data: lead
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /api/v1/leads/:id
   */
  static async updateLead(req, res, next) {
    try {
      const { id } = req.params;
      const updated = await LeadService.updateLead(id, req.body);

      await recordActivity({
        userId: req.user?.id,
        action: 'LEAD_UPDATED',
        module: 'CRM',
        recordId: id,
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: 'Lead updated successfully.',
        data: updated
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/leads/:id/convert
   */
  static async convertLead(req, res, next) {
    try {
      const { id } = req.params;
      const result = await LeadService.convertLeadToClient(id, req.body);

      await recordActivity({
        userId: req.user?.id,
        action: 'LEAD_CONVERTED_TO_CLIENT',
        module: 'CRM',
        recordId: id,
        details: { clientId: result.client.id, clientCode: result.client.clientCode },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: 'Lead converted to active client successfully.',
        data: result
      });
    } catch (error) {
      next(error);
    }
  }
}

