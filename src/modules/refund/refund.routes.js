import { Router } from 'express';
import { RefundController } from './refund.controller.js';
import { authenticate } from '../../middleware/auth.middleware.js';
import { authorizeRoles } from '../../middleware/role.middleware.js';
import { UserRoles } from '../../utils/constants.js';

const router = Router();

router.use(authenticate);

// View refunds: All authenticated staff can view
router.get('/', RefundController.listRefunds);
router.get('/:id', RefundController.getRefundById);

// Request refund: Employees, Project Managers, Finance Managers, CEO
router.post(
  '/',
  authorizeRoles(
    UserRoles.EMPLOYEE,
    UserRoles.PROJECT_MANAGER,
    UserRoles.TEAM_LEADER,
    UserRoles.FINANCE_MANAGER,
    UserRoles.CEO
  ),
  RefundController.createRefundRequest
);

// Review refund: Finance Manager, CEO
router.patch(
  '/:id/review',
  authorizeRoles(UserRoles.FINANCE_MANAGER, UserRoles.CEO),
  RefundController.reviewRefund
);

// Approve or Reject refund: CEO Only
router.patch(
  '/:id/approve',
  authorizeRoles(UserRoles.CEO),
  RefundController.approveOrReject
);

// Disburse / Process refund with transaction reference: Finance Manager, CEO
router.post(
  '/:id/process',
  authorizeRoles(UserRoles.FINANCE_MANAGER, UserRoles.CEO),
  RefundController.processRefund
);

export default router;

