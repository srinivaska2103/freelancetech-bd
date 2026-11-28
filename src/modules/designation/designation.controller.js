import { DesignationService } from './designation.service.js';

export class DesignationController {
  static async createDesignation(req, res, next) {
    try {
      const { title, code, description, departmentId, status } = req.body;
      if (!title || typeof title !== 'string' || title.trim() === '') {
        return res.status(400).json({ success: false, message: 'Designation title is required.' });
      }
      if (!departmentId || typeof departmentId !== 'string') {
        return res.status(400).json({ success: false, message: 'Valid departmentId is required.' });
      }

      const designation = await DesignationService.createDesignation({ title, code, description, departmentId, status });
      return res.status(201).json({
        success: true,
        message: 'Designation created successfully.',
        data: designation
      });
    } catch (error) {
      next(error);
    }
  }

  static async listDesignations(req, res, next) {
    try {
      const { departmentId, search, status } = req.query;
      const callerRole = req.user?.role;
      const designations = await DesignationService.listDesignations({ departmentId, search, status, callerRole });
      return res.status(200).json({
        success: true,
        data: designations
      });
    } catch (error) {
      next(error);
    }
  }

  static async getDesignationById(req, res, next) {
    try {
      const { id } = req.params;
      const designation = await DesignationService.getDesignationById(id);
      return res.status(200).json({
        success: true,
        data: designation
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateDesignation(req, res, next) {
    try {
      const { id } = req.params;
      const { title, description, departmentId, status } = req.body;
      const designation = await DesignationService.updateDesignation(id, { title, description, departmentId, status });
      return res.status(200).json({
        success: true,
        message: 'Designation updated successfully.',
        data: designation
      });
    } catch (error) {
      next(error);
    }
  }

  static async deleteDesignation(req, res, next) {
    try {
      const { id } = req.params;
      await DesignationService.deleteDesignation(id);
      return res.status(200).json({
        success: true,
        message: 'Designation deleted successfully.'
      });
    } catch (error) {
      next(error);
    }
  }
}


