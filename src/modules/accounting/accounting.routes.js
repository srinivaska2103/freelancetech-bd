import { Router } from 'express';
import { AccountingController } from './accounting.controller.js';
import { authenticate } from '../../middleware/auth.middleware.js';
import { authorizeRoles } from '../../middleware/role.middleware.js';
import { upload } from '../../middleware/upload.middleware.js';
import { UserRoles } from '../../utils/constants.js';

const router = Router();

router.use(authenticate);

// Accounting Overview Dashboard Statistics
router.get(
  '/overview',
  authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER, UserRoles.PROJECT_MANAGER),
  AccountingController.getOverview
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
  AccountingController.listInvoices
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
  AccountingController.getInvoiceById
);

router.post(
  '/invoices',
  authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER),
  AccountingController.createInvoice
);

router.post(
  '/invoices/:id/issue',
  authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER),
  AccountingController.issueInvoice
);

router.post(
  '/invoices/:id/cancel',
  authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER),
  AccountingController.cancelInvoice
);

// Credit Notes
router.get(
  '/credit-notes',
  authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER),
  AccountingController.listCreditNotes
);

router.post(
  '/credit-notes',
  authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER),
  AccountingController.createCreditNote
);

// Expenses
router.get(
  '/expenses',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.FINANCE_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.EMPLOYEE,
    UserRoles.HR_MANAGER
  ),
  AccountingController.listExpenses
);

router.post(
  '/expenses',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.FINANCE_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.EMPLOYEE,
    UserRoles.HR_MANAGER
  ),
  upload.single('receipt'),
  AccountingController.createExpense
);

router.patch(
  '/expenses/:id/status',
  authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER),
  AccountingController.updateExpenseStatus
);

export default router;

