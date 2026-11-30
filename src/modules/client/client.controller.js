import { ClientService } from './client.service.js';
import { recordActivity } from '../../utils/activityLogger.js';

export class ClientController {
  /**
   * POST /api/v1/clients
   */
  static async createClient(req, res, next) {
    try {
      const client = await ClientService.createClient(req.body);

      await recordActivity({
        userId: req.user?.id,
        action: 'CLIENT_REGISTERED',
        module: 'CRM',
        recordId: client.id,
        details: { clientCode: client.clientCode, companyName: client.companyName },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(201).json({
        success: true,
        message: 'Client registered successfully.',
        data: client
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/clients
   */
  static async listClients(req, res, next) {
    try {
      const { page, limit, search, status } = req.query;
      const result = await ClientService.listClients({ page, limit, search, status });

      return res.status(200).json({
        success: true,
        data: result.clients,
        pagination: result.pagination
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/clients/:id
   */
  static async getClientById(req, res, next) {
    try {
      const { id } = req.params;
      const client = await ClientService.getClientById(id);

      return res.status(200).json({
        success: true,
        data: client
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /api/v1/clients/:id
   */
  static async updateClient(req, res, next) {
    try {
      const { id } = req.params;
      const updated = await ClientService.updateClient(id, req.body);

      await recordActivity({
        userId: req.user?.id,
        action: 'CLIENT_UPDATED',
        module: 'CRM',
        recordId: id,
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: 'Client updated successfully.',
        data: updated
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/clients/:id/contacts
   */
  static async addContact(req, res, next) {
    try {
      const { id } = req.params;
      const contact = await ClientService.addContact(id, req.body);

      await recordActivity({
        userId: req.user?.id,
        action: 'CLIENT_CONTACT_ADDED',
        module: 'CRM',
        recordId: id,
        details: { contactName: contact.name, contactEmail: contact.email },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(201).json({
        success: true,
        message: 'Contact person added successfully.',
        data: contact
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/clients/:id/documents
   */
  static async uploadDocument(req, res, next) {
    try {
      const { id } = req.params;
      if (!req.file) {
        return res.status(400).json({ success: false, message: 'Please select a document file to upload.' });
      }

      const title = req.body.title || req.file.originalname;
      const fileUrl = `/uploads/${req.file.filename}`;

      const document = await ClientService.addDocument(id, {
        title,
        fileUrl,
        fileType: req.file.mimetype,
        fileSize: req.file.size,
        uploadedBy: req.user?.id
      });

      await recordActivity({
        userId: req.user?.id,
        action: 'CLIENT_DOCUMENT_UPLOADED',
        module: 'CRM',
        recordId: id,
        details: { title, filename: req.file.filename },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(201).json({
        success: true,
        message: 'Client document uploaded successfully.',
        data: document
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * DELETE /api/v1/clients/:id
   */
  static async deleteClient(req, res, next) {
    try {
      const { id } = req.params;
      const deleted = await ClientService.deleteClient(id);

      await recordActivity({
        userId: req.user?.id,
        action: 'CLIENT_DELETED',
        module: 'CRM',
        recordId: id,
        details: { companyName: deleted.companyName, clientCode: deleted.clientCode },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: `Client "${deleted.companyName}" and associated data deleted successfully.`
      });
    } catch (error) {
      next(error);
    }
  }
}

