import { Router } from 'express';
import { FinanceController } from './finance.controller.js';
import { authenticate } from '../../middleware/auth.middleware.js';
import { authorizeRoles } from '../../middleware/role.middleware.js';
import { upload } from '../../middleware/upload.middleware.js';
import { UserRoles } from '../../utils/constants.js';

const router = Router();

router.use(authenticate);

// Financial Executive Summary
router.get(
  '/summary',
  authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER),
  FinanceController.getFinancialSummary
);

// Project Financial Balances & History
router.get(
  '/projects/:projectId/financials',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.FINANCE_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.TEAM_LEADER
  ),
  FinanceController.getProjectFinancials
);

// Invoices
router.get(
  '/invoices',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.FINANCE_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.HR_MANAGER
  ),
  FinanceController.listInvoices
);

router.get(
  '/invoices/:id',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.FINANCE_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.HR_MANAGER,
    UserRoles.CLIENT
  ),
  FinanceController.getInvoiceById
);

router.post(
  '/invoices',
  authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER),
  FinanceController.createInvoice
);

// Payments (Advance, Milestone, Final, Recurring, Partial)
router.get(
  '/payments',
  authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER),
  FinanceController.listPayments
);

router.post(
  '/payments',
  authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER),
  FinanceController.recordPayment
);

router.get(
  '/payments/:id/receipt',
  authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER, UserRoles.CLIENT),
  FinanceController.getPaymentReceipt
);

// Company Expenditure & Expenses
router.get(
  '/expenses/summary',
  authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER),
  FinanceController.getExpenditureSummary
);

router.get(
  '/expenses',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.FINANCE_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.TEAM_LEADER,
    UserRoles.HR_MANAGER,
    UserRoles.EMPLOYEE
  ),
  FinanceController.listExpenses
);

router.post(
  '/expenses',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.FINANCE_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.TEAM_LEADER,
    UserRoles.HR_MANAGER,
    UserRoles.EMPLOYEE
  ),
  upload.single('receipt'),
  FinanceController.createExpense
);

router.patch(
  '/expenses/:id/status',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER, UserRoles.FINANCE_MANAGER),
  FinanceController.updateExpenseStatus
);

router.put(
  '/expenses/:id',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.FINANCE_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.TEAM_LEADER,
    UserRoles.HR_MANAGER,
    UserRoles.EMPLOYEE
  ),
  upload.single('receipt'),
  FinanceController.updateExpense
);

router.delete(
  '/expenses/:id',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.FINANCE_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.TEAM_LEADER,
    UserRoles.HR_MANAGER,
    UserRoles.EMPLOYEE
  ),
  FinanceController.deleteExpense
);

export default router;
