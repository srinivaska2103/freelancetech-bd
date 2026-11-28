import { Router } from 'express';
import { authenticate } from '../../middleware/auth.middleware.js';
import { authorizeRoles } from '../../middleware/role.middleware.js';
import { ReportController } from './report.controller.js';
import { UserRoles } from '../../utils/constants.js';

const router = Router();

// Apply auth to all reports
router.use(authenticate);

// 1. Overview
router.get(
  '/overview',
  authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER, UserRoles.HR_MANAGER, UserRoles.PROJECT_MANAGER),
  ReportController.getOverview
);

// 2. Business Performance
router.get(
  '/business',
  authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER, UserRoles.HR_MANAGER, UserRoles.PROJECT_MANAGER),
  ReportController.getBusiness
);

// 3. Finance
router.get(
  '/finance',
  authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER, UserRoles.HR_MANAGER),
  ReportController.getFinance
);

// 4. Revenue
router.get(
  '/revenue',
  authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER, UserRoles.HR_MANAGER),
  ReportController.getRevenue
);

// 5. Expenses
router.get(
  '/expenses',
  authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER, UserRoles.HR_MANAGER, UserRoles.PROJECT_MANAGER),
  ReportController.getExpenses
);

// 6. Projects
router.get(
  '/projects',
  authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER, UserRoles.HR_MANAGER, UserRoles.PROJECT_MANAGER, UserRoles.TEAM_LEADER),
  ReportController.getProjects
);

// 7. Clients
router.get(
  '/clients',
  authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER, UserRoles.HR_MANAGER, UserRoles.PROJECT_MANAGER),
  ReportController.getClients
);

// 8. Employees
router.get(
  '/employees',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER, UserRoles.PROJECT_MANAGER),
  ReportController.getEmployees
);

// 9. Custom Reports
router.get('/custom', ReportController.listCustom);
router.post('/custom', ReportController.createCustom);
router.delete('/custom/:id', ReportController.deleteCustom);

// 10. Scheduled Reports
router.get('/scheduled', authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER, UserRoles.HR_MANAGER), ReportController.listScheduled);
router.post('/scheduled', authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER, UserRoles.HR_MANAGER), ReportController.createScheduled);
router.patch('/scheduled/:id/toggle', authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER, UserRoles.HR_MANAGER), ReportController.toggleScheduled);
router.delete('/scheduled/:id', authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER, UserRoles.HR_MANAGER), ReportController.deleteScheduled);

export default router;
