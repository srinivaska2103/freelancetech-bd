import { EmployeeService } from './employee.service.js';
import { recordActivity } from '../../utils/activityLogger.js';

export class EmployeeController {
  /**
   * POST /api/v1/employees
   */
  static async createEmployee(req, res, next) {
    try {
      const callerRole = req.user?.role;
      const requestedRole = req.body.role;

      // Permission Rules for System Role Assignment:
      // CEO / Admin can assign all roles.
      // HR Manager can only assign EMPLOYEE role unless granted elevated authority.
      if (callerRole === 'HR_MANAGER' && requestedRole && requestedRole !== 'EMPLOYEE') {
        return res.status(403).json({
          success: false,
          message: 'Permission denied: HR Managers can only register staff with the Employee system role.'
        });
      }

      const employee = await EmployeeService.createEmployee({
        ...req.body,
        companyId: req.companyId || req.user?.companyId
      });

      await recordActivity({
        userId: req.user?.id,
        action: 'EMPLOYEE_CREATED',
        module: 'EMPLOYEE',
        recordId: employee.id,
        details: { employeeCode: employee.employeeCode, email: employee.user.email, role: employee.user.role },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(201).json({
        success: true,
        message: 'Employee created successfully.',
        data: employee
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/employees
   */
  static async listEmployees(req, res, next) {
    try {
      const { page, limit, search, departmentId, designationId, status } = req.query;
      const callerRole = (req.user?.role || '').toUpperCase();
      const result = await EmployeeService.listEmployees({
        page,
        limit,
        search,
        departmentId,
        designationId,
        status,
        callerRole
      });

      return res.status(200).json({
        success: true,
        data: result.employees,
        pagination: result.pagination
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/employees/:id
   */
  static async getEmployeeById(req, res, next) {
    try {
      const { id } = req.params;

      // Access Control: Regular employees can only view their own profile details
      if (req.user?.role === 'EMPLOYEE') {
        if (!req.user.employee?.id || req.user.employee.id !== id) {
          return res.status(403).json({
            success: false,
            message: 'Unauthorized: You can only view your own profile information.'
          });
        }
      }

      const employee = await EmployeeService.getEmployeeById(id);

      return res.status(200).json({
        success: true,
        data: employee
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /api/v1/employees/:id
   */
  static async updateEmployee(req, res, next) {
    try {
      const { id } = req.params;
      const callerRole = req.user?.role;
      const requestedRole = req.body.role;

      // Permission Rules for System Role changes:
      // HR Manager cannot escalate or modify privileged roles
      if (callerRole === 'HR_MANAGER' && requestedRole && requestedRole !== 'EMPLOYEE') {
        return res.status(403).json({
          success: false,
          message: 'Permission denied: HR Managers cannot assign or escalate privileged system roles.'
        });
      }

      // Prevent employees from editing their own role
      if (callerRole === 'EMPLOYEE' && requestedRole) {
        return res.status(403).json({
          success: false,
          message: 'Permission denied: You cannot modify your own system role.'
        });
      }

      const updated = await EmployeeService.updateEmployee(id, req.body);

      await recordActivity({
        userId: req.user?.id,
        action: 'EMPLOYEE_UPDATED',
        module: 'EMPLOYEE',
        recordId: id,
        details: { role: requestedRole || undefined },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: 'Employee updated successfully.',
        data: updated
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PATCH /api/v1/employees/:id/status
   */
  static async updateEmployeeStatus(req, res, next) {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const updated = await EmployeeService.updateEmployeeStatus(id, { status });

      await recordActivity({
        userId: req.user?.id,
        action: `EMPLOYEE_STATUS_${status}`,
        module: 'EMPLOYEE',
        recordId: id,
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: `Employee status updated to ${status}.`,
        data: updated
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Delete employee
   * DELETE /api/v1/employees/:id
   */
  static async deleteEmployee(req, res, next) {
    try {
      const { id } = req.params;
      const result = await EmployeeService.deleteEmployee(id);

      await recordActivity({
        userId: req.user?.id,
        action: 'EMPLOYEE_DELETED',
        module: 'EMPLOYEE',
        recordId: id,
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: result.message
      });
    } catch (error) {
      next(error);
    }
  }
}

