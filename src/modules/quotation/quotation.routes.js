import { Router } from 'express';
import { QuotationController } from './quotation.controller.js';
import { authenticate } from '../../middleware/auth.middleware.js';
import { authorizeRoles } from '../../middleware/role.middleware.js';
import { UserRoles } from '../../utils/constants.js';

const router = Router();

router.use(authenticate);

// View quotations: CEO, HR_MANAGER, PROJECT_MANAGER, TEAM_LEADER, FINANCE_MANAGER
router.get(
  '/',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.HR_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.TEAM_LEADER,
    UserRoles.FINANCE_MANAGER
  ),
  QuotationController.listQuotations
);

// Get quotation metrics / stats
router.get(
  '/stats',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.HR_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.TEAM_LEADER,
    UserRoles.FINANCE_MANAGER
  ),
  QuotationController.getQuotationStats
);

router.get(
  '/:id',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.HR_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.TEAM_LEADER,
    UserRoles.FINANCE_MANAGER,
    UserRoles.EMPLOYEE
  ),
  QuotationController.getQuotationById
);

// Create quotation: CEO, PROJECT_MANAGER, FINANCE_MANAGER
router.post(
  '/',
  authorizeRoles(UserRoles.CEO, UserRoles.PROJECT_MANAGER, UserRoles.FINANCE_MANAGER),
  QuotationController.createQuotation
);

// Approve or reject quotation: CEO, FINANCE_MANAGER
router.patch(
  '/:id/status',
  authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER),
  QuotationController.updateQuotationStatus
);

// Send quotation via email: CEO, PROJECT_MANAGER, FINANCE_MANAGER
router.post(
  '/:id/send',
  authorizeRoles(UserRoles.CEO, UserRoles.PROJECT_MANAGER, UserRoles.FINANCE_MANAGER),
  QuotationController.sendQuotationEmail
);

// Convert quotation to project: CEO, PROJECT_MANAGER
router.post(
  '/:id/convert-to-project',
  authorizeRoles(UserRoles.CEO, UserRoles.PROJECT_MANAGER),
  QuotationController.convertToProject
);

// Duplicate quotation: CEO, PROJECT_MANAGER, FINANCE_MANAGER
router.post(
  '/:id/duplicate',
  authorizeRoles(UserRoles.CEO, UserRoles.PROJECT_MANAGER, UserRoles.FINANCE_MANAGER),
  QuotationController.duplicateQuotation
);

export default router;

