import { Router } from 'express';
import { HrmController } from './hrm.controller.js';
import { authenticate } from '../../middleware/auth.middleware.js';
import { authorizeRoles } from '../../middleware/role.middleware.js';
import { UserRoles } from '../../utils/constants.js';

const router = Router();

router.use(authenticate);

// -------------------------------------------------------------
// Operations Overview
// -------------------------------------------------------------
router.get(
  '/operations/overview',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER, UserRoles.PROJECT_MANAGER, UserRoles.FINANCE_MANAGER),
  HrmController.getHrOperationsOverview
);

// -------------------------------------------------------------
// Work Schedules & Holidays
// -------------------------------------------------------------
router.get('/work-schedules', HrmController.listWorkSchedules);
router.post(
  '/work-schedules',
  authorizeRoles(UserRoles.CEO, UserRoles.ADMIN, UserRoles.HR_MANAGER),
  HrmController.createWorkSchedule
);
router.put(
  '/work-schedules/:id',
  authorizeRoles(UserRoles.CEO, UserRoles.ADMIN, UserRoles.HR_MANAGER),
  HrmController.updateWorkSchedule
);
router.delete(
  '/work-schedules/:id',
  authorizeRoles(UserRoles.CEO, UserRoles.ADMIN, UserRoles.HR_MANAGER),
  HrmController.deleteWorkSchedule
);

router.get('/holidays', HrmController.listHolidays);
router.post(
  '/holidays',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER),
  HrmController.createHoliday
);

// -------------------------------------------------------------
// Leave Types
// -------------------------------------------------------------
router.get('/leave-types', HrmController.listLeaveTypes);
router.post(
  '/leave-types',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER),
  HrmController.createLeaveType
);

// -------------------------------------------------------------
// Salary Structures
// -------------------------------------------------------------
router.get(
  '/salary-structures',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER, UserRoles.FINANCE_MANAGER),
  HrmController.listSalaryStructures
);
router.get(
  '/salary-structures/:employeeId',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER, UserRoles.FINANCE_MANAGER),
  HrmController.getSalaryStructure
);
router.post(
  '/salary-structures',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER, UserRoles.FINANCE_MANAGER),
  HrmController.upsertSalaryStructure
);

// -------------------------------------------------------------
// Attendance
// -------------------------------------------------------------
router.post('/attendance/check-in', HrmController.checkIn);
router.post('/attendance/check-out', HrmController.checkOut);
router.post('/attendance/break/start', HrmController.startBreak);
router.post('/attendance/break/end', HrmController.endBreak);
router.post('/attendance/lunch/start', HrmController.startLunch);
router.post('/attendance/lunch/end', HrmController.endLunch);
router.get('/attendance', HrmController.listAttendance);
router.get('/attendance/streak', HrmController.getEmployeeStreak);
router.get('/attendance/streak/:employeeId', HrmController.getEmployeeStreak);
router.get(
  '/attendance/late-report',
  authorizeRoles(UserRoles.CEO, 'ADMIN', UserRoles.HR_MANAGER, UserRoles.PROJECT_MANAGER, UserRoles.TEAM_LEADER),
  HrmController.getLateAttendanceReport
);
router.get(
  '/attendance/reports/monthly',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER, UserRoles.PROJECT_MANAGER),
  HrmController.getMonthlyAttendanceReport
);

// -------------------------------------------------------------
// Leaves
// -------------------------------------------------------------
router.post('/leaves', HrmController.requestLeave);
router.get('/leaves', HrmController.listLeaves);
router.get('/leaves/balance', HrmController.getLeaveBalance);
router.get('/leaves/balance/:employeeId', HrmController.getLeaveBalance);
router.patch('/leaves/:id/cancel', HrmController.cancelLeave);
router.patch(
  '/leaves/:id/status',
  authorizeRoles(UserRoles.CEO, UserRoles.ADMIN, UserRoles.HR_MANAGER),
  HrmController.updateLeaveStatus
);

// -------------------------------------------------------------
// Payroll (Restricted to Authorized Roles & Employee Self)
// -------------------------------------------------------------
router.get(
  '/payroll',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER, UserRoles.FINANCE_MANAGER, UserRoles.EMPLOYEE),
  HrmController.listPayrolls
);

router.post(
  '/payroll',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER, UserRoles.FINANCE_MANAGER),
  HrmController.generatePayroll
);

router.patch(
  '/payroll/:id/status',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER, UserRoles.FINANCE_MANAGER),
  HrmController.updatePayrollStatus
);

router.delete(
  '/payroll/:id',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER, UserRoles.FINANCE_MANAGER),
  HrmController.deletePayroll
);

export default router;
