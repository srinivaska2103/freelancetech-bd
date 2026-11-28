import { HrService } from './hr.service.js';
import { recordActivity } from '../../utils/activityLogger.js';

export class HrController {
  // HR Dashboard Overview
  static async getOverview(req, res, next) {
    try {
      const overview = await HrService.getOverview();
      return res.status(200).json({ success: true, data: overview });
    } catch (error) {
      next(error);
    }
  }

  // Employee Full Workspace
  static async getEmployeeFullProfile(req, res, next) {
    try {
      const { id } = req.params;
      const profile = await HrService.getEmployeeFullProfile(id);
      return res.status(200).json({ success: true, data: profile });
    } catch (error) {
      next(error);
    }
  }

  // Upload Employee Document
  static async uploadDocument(req, res, next) {
    try {
      const { employeeId, title, documentType, expiryDate, description } = req.body;
      const fileUrl = req.file ? `/uploads/${req.file.filename}` : undefined;

      if (!fileUrl) {
        return res.status(400).json({ success: false, message: 'File attachment is required.' });
      }

      const doc = await HrService.addEmployeeDocument({
        employeeId,
        title,
        documentType,
        fileUrl,
        fileSize: req.file.size,
        uploadedBy: req.user?.id,
        expiryDate,
        description
      });

      await recordActivity({
        userId: req.user?.id,
        action: 'EMPLOYEE_DOCUMENT_UPLOADED',
        module: 'HR',
        recordId: doc.id,
        details: { employeeId, title, documentType },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(201).json({ success: true, message: 'Document uploaded successfully.', data: doc });
    } catch (error) {
      next(error);
    }
  }

  // Submit Request
  static async submitRequest(req, res, next) {
    try {
      const { employeeId, type, description } = req.body;
      const request = await HrService.submitRequest({
        employeeId,
        type,
        description
      });

      await recordActivity({
        userId: req.user?.id,
        action: 'HR_REQUEST_SUBMITTED',
        module: 'HR',
        recordId: request.id,
        details: { requestNo: request.requestNo, type },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(201).json({ success: true, message: 'HR Request submitted.', data: request });
    } catch (error) {
      next(error);
    }
  }

  // Review Request
  static async reviewRequest(req, res, next) {
    try {
      const { id } = req.params;
      const { status, comments } = req.body;
      const request = await HrService.reviewRequest(id, {
        status,
        comments,
        reviewerId: req.user?.id
      });

      await recordActivity({
        userId: req.user?.id,
        action: `HR_REQUEST_${status}`,
        module: 'HR',
        recordId: id,
        details: { status, comments },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({ success: true, message: `Request marked as ${status}.`, data: request });
    } catch (error) {
      next(error);
    }
  }

  // List Requests
  static async listRequests(req, res, next) {
    try {
      const { page, limit, status, type, employeeId } = req.query;
      const result = await HrService.listRequests({ page, limit, status, type, employeeId });
      return res.status(200).json({ success: true, data: result.requests, pagination: result.pagination });
    } catch (error) {
      next(error);
    }
  }

  // Organization Hierarchy
  static async getOrganizationHierarchy(req, res, next) {
    try {
      const employees = await HrService.getOrganizationHierarchy();
      return res.status(200).json({ success: true, data: employees });
    } catch (error) {
      next(error);
    }
  }
}

