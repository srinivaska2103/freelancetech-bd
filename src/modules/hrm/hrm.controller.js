import { HrmService } from './hrm.service.js';
import { recordActivity } from '../../utils/activityLogger.js';

export class HrmController {
  // Operations Overview
  static async getHrOperationsOverview(req, res, next) {
    try {
      const overview = await HrmService.getHrOperationsOverview();
      return res.status(200).json({ success: true, data: overview });
    } catch (error) {
      next(error);
    }
  }

  // Leave Types
  static async listLeaveTypes(req, res, next) {
    try {
      const types = await HrmService.listLeaveTypes();
      return res.status(200).json({ success: true, data: types });
    } catch (error) {
      next(error);
    }
  }

  static async createLeaveType(req, res, next) {
    try {
      const type = await HrmService.createLeaveType(req.body);
      return res.status(201).json({ success: true, message: 'Leave type created.', data: type });
    } catch (error) {
      next(error);
    }
  }

  // Holidays
  static async listHolidays(req, res, next) {
    try {
      const holidays = await HrmService.listHolidays();
      return res.status(200).json({ success: true, data: holidays });
    } catch (error) {
      next(error);
    }
  }

  static async createHoliday(req, res, next) {
    try {
      const holiday = await HrmService.createHoliday(req.body);
      return res.status(201).json({ success: true, message: 'Holiday added to calendar.', data: holiday });
    } catch (error) {
      next(error);
    }
  }

  // Work Schedules
  static async listWorkSchedules(req, res, next) {
    try {
      const schedules = await HrmService.listWorkSchedules();
      return res.status(200).json({ success: true, data: schedules });
    } catch (error) {
      next(error);
    }
  }

  static async createWorkSchedule(req, res, next) {
    try {
      const schedule = await HrmService.createWorkSchedule(req.body);
      return res.status(201).json({ success: true, message: 'Work schedule created.', data: schedule });
    } catch (error) {
      next(error);
    }
  }

  static async updateWorkSchedule(req, res, next) {
    try {
      const { id } = req.params;
      const schedule = await HrmService.updateWorkSchedule(id, req.body);
      return res.status(200).json({ success: true, message: 'Work schedule updated successfully.', data: schedule });
    } catch (error) {
      next(error);
    }
  }

  static async deleteWorkSchedule(req, res, next) {
    try {
      const { id } = req.params;
      const result = await HrmService.deleteWorkSchedule(id);
      return res.status(200).json({ success: true, message: 'Work schedule deleted successfully.', data: result });
    } catch (error) {
      next(error);
    }
  }

  // Salary Structures
  static async listSalaryStructures(req, res, next) {
    try {
      const structures = await HrmService.listSalaryStructures();
      return res.status(200).json({ success: true, data: structures });
    } catch (error) {
      next(error);
    }
  }

  static async getSalaryStructure(req, res, next) {
    try {
      const { employeeId } = req.params;
      const structure = await HrmService.getSalaryStructure(employeeId);
      return res.status(200).json({ success: true, data: structure });
    } catch (error) {
      next(error);
    }
  }

  static async upsertSalaryStructure(req, res, next) {
    try {
      const structure = await HrmService.upsertSalaryStructure(req.body);
      return res.status(200).json({ success: true, message: 'Salary structure updated.', data: structure });
    } catch (error) {
      next(error);
    }
  }

  // Attendance
  static async checkIn(req, res, next) {
    try {
      const employeeId = req.user?.employee?.id || req.body.employeeId;
      if (!employeeId) return res.status(400).json({ success: false, message: 'Employee ID is required.' });
      const record = await HrmService.checkIn(employeeId, req.body);
      return res.status(200).json({ success: true, message: 'Checked in successfully.', data: record });
    } catch (error) {
      next(error);
    }
  }

  static async checkOut(req, res, next) {
    try {
      const employeeId = req.user?.employee?.id || req.body.employeeId;
      if (!employeeId) return res.status(400).json({ success: false, message: 'Employee ID is required.' });
      const record = await HrmService.checkOut(employeeId, req.body);
      return res.status(200).json({ success: true, message: 'Checked out successfully.', data: record });
    } catch (error) {
      next(error);
    }
  }

  static async startBreak(req, res, next) {
    try {
      const employeeId = req.user?.employee?.id || req.body.employeeId;
      if (!employeeId) return res.status(400).json({ success: false, message: 'Employee ID is required.' });
      const record = await HrmService.startBreak(employeeId, req.body);
      return res.status(200).json({ success: true, message: 'Break started.', data: record });
    } catch (error) {
      next(error);
    }
  }

  static async endBreak(req, res, next) {
    try {
      const employeeId = req.user?.employee?.id || req.body.employeeId;
      if (!employeeId) return res.status(400).json({ success: false, message: 'Employee ID is required.' });
      const record = await HrmService.endBreak(employeeId, req.body);
      return res.status(200).json({ success: true, message: 'Break ended. Work resumed.', data: record });
    } catch (error) {
      next(error);
    }
  }

  static async startLunch(req, res, next) {
    try {
      const employeeId = req.user?.employee?.id || req.body.employeeId;
      if (!employeeId) return res.status(400).json({ success: false, message: 'Employee ID is required.' });
      const record = await HrmService.startLunch(employeeId, req.body);
      return res.status(200).json({ success: true, message: 'Lunch break started.', data: record });
    } catch (error) {
      next(error);
    }
  }

  static async endLunch(req, res, next) {
    try {
      const employeeId = req.user?.employee?.id || req.body.employeeId;
      if (!employeeId) return res.status(400).json({ success: false, message: 'Employee ID is required.' });
      const record = await HrmService.endLunch(employeeId, req.body);
      return res.status(200).json({ success: true, message: 'Lunch ended. Work resumed.', data: record });
    } catch (error) {
      next(error);
    }
  }

  static async listAttendance(req, res, next) {
    try {
      let { employeeId, startDate, endDate, status, page, limit } = req.query;

      // Privacy & Access Isolation:
      // Regular employees must only view their own attendance records.
      // Management (CEO, ADMIN, HR_MANAGER) can view attendance across all staff.
      const isManager = req.user?.role === 'CEO' || req.user?.role === 'ADMIN' || req.user?.role === 'HR_MANAGER';
      if (!isManager) {
        if (!req.user?.employee?.id) {
          return res.status(200).json({ success: true, data: [], pagination: { page: 1, limit: 20, total: 0, totalPages: 0 } });
        }
        employeeId = req.user.employee.id;
      }

      const result = await HrmService.listAttendance({ employeeId, startDate, endDate, status, page, limit });
      return res.status(200).json({ success: true, data: result.records, pagination: result.pagination });
    } catch (error) {
      next(error);
    }
  }

  static async getMonthlyAttendanceReport(req, res, next) {
    try {
      let { month, year, employeeId } = req.query;
      if (!month || !year) {
        return res.status(400).json({ success: false, message: 'month and year are required.' });
      }

      const isManager = req.user?.role === 'CEO' || req.user?.role === 'ADMIN' || req.user?.role === 'HR_MANAGER';
      if (!isManager) {
        if (!req.user?.employee?.id) {
          return res.status(200).json({ success: true, data: [] });
        }
        employeeId = req.user.employee.id;
      }

      const report = await HrmService.getMonthlyAttendanceReport(month, year, employeeId);
      return res.status(200).json({ success: true, data: report });
    } catch (error) {
      next(error);
    }
  }

  // Leaves
  static async requestLeave(req, res, next) {
    try {
      const employeeId = req.user?.employee?.id || req.body.employeeId;
      const leave = await HrmService.requestLeave({ ...req.body, employeeId });
      return res.status(201).json({ success: true, message: 'Leave request submitted.', data: leave });
    } catch (error) {
      next(error);
    }
  }

  static async getLeaveBalance(req, res, next) {
    try {
      let employeeId = req.params.employeeId || req.user?.employee?.id;

      // Fallback: If user is logged in but req.user.employee was not attached in middleware (e.g. newly created employee)
      if (!employeeId && req.user?.id) {
        const emp = await prisma.employee.findUnique({
          where: { userId: req.user.id }
        });
        if (emp) {
          employeeId = emp.id;
        }
      }

      if (!employeeId) {
        // Return default empty balances if user has no linked employee record
        const leaveTypes = await prisma.leaveType.findMany();
        const emptyBalances = leaveTypes.map(lt => ({
          leaveTypeId: lt.id,
          name: lt.name,
          allowedDays: lt.daysAllowed,
          usedDays: 0,
          remainingDays: lt.daysAllowed
        }));
        return res.status(200).json({ success: true, data: emptyBalances });
      }

      const balance = await HrmService.getLeaveBalance(employeeId);
      return res.status(200).json({ success: true, data: balance });
    } catch (error) {
      next(error);
    }
  }

  static async listLeaves(req, res, next) {
    try {
      let { employeeId, status, page, limit, roleFilter } = req.query;

      // Privacy & Access Isolation:
      // Regular employees must only view their own leave requests and data.
      // Management (CEO, ADMIN, HR_MANAGER) can view leaves across staff.
      const isManager = req.user?.role === 'CEO' || req.user?.role === 'ADMIN' || req.user?.role === 'HR_MANAGER';
      if (!isManager) {
        employeeId = req.user?.employee?.id;
        if (!employeeId) {
          return res.status(200).json({ success: true, data: [], pagination: { page: 1, limit: 10, total: 0, totalPages: 0 } });
        }
      }

      const result = await HrmService.listLeaves({ employeeId, status, page, limit, roleFilter });
      return res.status(200).json({ success: true, data: result.leaves, pagination: result.pagination });
    } catch (error) {
      next(error);
    }
  }

  static async updateLeaveStatus(req, res, next) {
    try {
      const { id } = req.params;
      const { status, remarks } = req.body;
      const leave = await HrmService.updateLeaveStatus(id, {
        status,
        approvedById: req.user?.id,
        approvalRemarks: remarks
      });
      return res.status(200).json({ success: true, message: `Leave status updated to ${status}.`, data: leave });
    } catch (error) {
      next(error);
    }
  }

  static async cancelLeave(req, res, next) {
    try {
      const { id } = req.params;
      const employeeId = req.user?.employee?.id;
      const cancelled = await HrmService.cancelLeave(id, employeeId);
      return res.status(200).json({ success: true, message: 'Leave request cancelled.', data: cancelled });
    } catch (error) {
      next(error);
    }
  }

  // Payroll
  static async generatePayroll(req, res, next) {
    try {
      const payroll = await HrmService.generatePayroll(req.body);

      await recordActivity({
        userId: req.user?.id,
        action: 'PAYROLL_GENERATED',
        module: 'HRM',
        recordId: payroll.id,
        details: { payrollNo: payroll.payrollNo, netSalary: payroll.netSalary },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(201).json({ success: true, message: 'Payroll generated successfully.', data: payroll });
    } catch (error) {
      next(error);
    }
  }

  static async updatePayrollStatus(req, res, next) {
    try {
      const { id } = req.params;
      const payroll = await HrmService.updatePayrollStatus(id, req.body);
      return res.status(200).json({ success: true, message: 'Payroll status updated.', data: payroll });
    } catch (error) {
      next(error);
    }
  }

  static async deletePayroll(req, res, next) {
    try {
      const { id } = req.params;
      await HrmService.deletePayroll(id);
      return res.status(200).json({ success: true, message: 'Payroll record deleted successfully.' });
    } catch (error) {
      next(error);
    }
  }

  static async listPayrolls(req, res, next) {
    try {
      let { employeeId, month, year, status, page, limit } = req.query;
      // If employee role, restrict exclusively to their own employee ID
      if (req.user?.role === 'EMPLOYEE') {
        employeeId = req.user?.employee?.id;
        if (!employeeId) {
          return res.status(200).json({ success: true, data: [], pagination: { total: 0 } });
        }
      }
      const result = await HrmService.listPayrolls({ employeeId, month, year, status, page, limit });
      return res.status(200).json({ success: true, data: result.payrolls, pagination: result.pagination });
    } catch (error) {
      next(error);
    }
  }

  static async getEmployeeStreak(req, res, next) {
    try {
      let targetEmployeeId = req.params.employeeId || req.query.employeeId;

      // Regular staff check their own streak by default
      if (!targetEmployeeId) {
        targetEmployeeId = req.user?.employee?.id;
      }

      if (!targetEmployeeId) {
        return res.status(200).json({
          success: true,
          data: {
            eligible: false,
            role: req.user?.role,
            currentStreak: 0,
            longestStreak: 0,
            message: 'No employee record associated with this account.'
          }
        });
      }

      const streakData = await HrmService.getEmployeeStreak(targetEmployeeId);
      return res.status(200).json({ success: true, data: streakData });
    } catch (error) {
      next(error);
    }
  }

  static async getLateAttendanceReport(req, res, next) {
    try {
      const { date, month, year, departmentId } = req.query;
      const report = await HrmService.getLateAttendanceReport({ date, month, year, departmentId });
      return res.status(200).json({ success: true, data: report });
    } catch (error) {
      next(error);
    }
  }
}
