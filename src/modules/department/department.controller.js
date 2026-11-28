import { DepartmentService } from './department.service.js';

export class DepartmentController {
  static async createDepartment(req, res, next) {
    try {
      const { name, code, description, status } = req.body;
      if (!name || typeof name !== 'string' || name.trim() === '') {
        return res.status(400).json({ success: false, message: 'Department name is required.' });
      }

      const department = await DepartmentService.createDepartment({ name, code, description, status });
      return res.status(201).json({
        success: true,
        message: 'Department created successfully.',
        data: department
      });
    } catch (error) {
      next(error);
    }
  }

  static async listDepartments(req, res, next) {
    try {
      const { search, status } = req.query;
      const departments = await DepartmentService.listDepartments({ search, status });
      return res.status(200).json({
        success: true,
        data: departments
      });
    } catch (error) {
      next(error);
    }
  }

  static async getDepartmentById(req, res, next) {
    try {
      const { id } = req.params;
      const department = await DepartmentService.getDepartmentById(id);
      return res.status(200).json({
        success: true,
        data: department
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateDepartment(req, res, next) {
    try {
      const { id } = req.params;
      const { name, description, status } = req.body;
      const department = await DepartmentService.updateDepartment(id, { name, description, status });
      return res.status(200).json({
        success: true,
        message: 'Department updated successfully.',
        data: department
      });
    } catch (error) {
      next(error);
    }
  }

  static async deleteDepartment(req, res, next) {
    try {
      const { id } = req.params;
      await DepartmentService.deleteDepartment(id);
      return res.status(200).json({
        success: true,
        message: 'Department deleted successfully.'
      });
    } catch (error) {
      next(error);
    }
  }
}


