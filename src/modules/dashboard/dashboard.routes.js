import { Router } from 'express';
import { DashboardController } from './dashboard.controller.js';
import { authenticate } from '../../middleware/auth.middleware.js';
import { authorizeRoles } from '../../middleware/role.middleware.js';
import { UserRoles } from '../../utils/constants.js';

const router = Router();

router.use(authenticate);

// -------------------------------------------------------------
// CEO & EXECUTIVE DASHBOARD STATISTICS
// -------------------------------------------------------------
router.get(
  '/stats',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER, UserRoles.FINANCE_MANAGER, UserRoles.PROJECT_MANAGER),
  DashboardController.getCeoDashboardStats
);

// Backward compatibility alias for executive metrics
router.get(
  '/metrics',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER, UserRoles.FINANCE_MANAGER, UserRoles.PROJECT_MANAGER),
  DashboardController.getCeoDashboardStats
);

// -------------------------------------------------------------
// TEAM LEADER DASHBOARD STATS
// -------------------------------------------------------------
router.get(
  '/team-leader',
  authorizeRoles(UserRoles.CEO, UserRoles.TEAM_LEADER, UserRoles.PROJECT_MANAGER),
  DashboardController.getTeamLeaderDashboardStats
);

// -------------------------------------------------------------
// EXECUTIVE REPORTING APIS
// -------------------------------------------------------------

// Monthly Revenue Report (CEO, Finance Manager)
router.get(
  '/reports/revenue',
  authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER),
  DashboardController.getMonthlyRevenueReport
);

// Client Financial Report (CEO, Finance Manager)
router.get(
  '/reports/client-financials',
  authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER),
  DashboardController.getClientFinancialReport
);

// Project Profitability Report (CEO, Finance Manager, Project Manager)
router.get(
  '/reports/project-profitability',
  authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER, UserRoles.PROJECT_MANAGER),
  DashboardController.getProjectProfitabilityReport
);

// Employee Performance Report (CEO, HR Manager, Project Manager)
router.get(
  '/reports/employee-performance',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER, UserRoles.PROJECT_MANAGER),
  DashboardController.getEmployeePerformanceReport
);

// Attendance Report (CEO, HR Manager)
router.get(
  '/reports/attendance',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER),
  DashboardController.getAttendanceReport
);

// Expense Report (CEO, Finance Manager)
router.get(
  '/reports/expenses',
  authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER),
  DashboardController.getExpenseReport
);

// Refund Report (CEO, Finance Manager)
router.get(
  '/reports/refunds',
  authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER),
  DashboardController.getRefundReport
);

// -------------------------------------------------------------
// AUDIT LOGS, NOTIFICATIONS & ANNOUNCEMENTS
// -------------------------------------------------------------
router.get(
  '/activities',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER),
  DashboardController.getRecentActivities
);

router.get('/notifications', DashboardController.getUserNotifications);
router.patch('/notifications/:id/read', DashboardController.markNotificationRead);

router.post(
  '/announcements',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER),
  DashboardController.createAnnouncement
);

export default router;
