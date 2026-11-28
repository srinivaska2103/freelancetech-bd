import { Router } from 'express';
import { DesignationController } from './designation.controller.js';
import { authenticate } from '../../middleware/auth.middleware.js';
import { authorizeRoles } from '../../middleware/role.middleware.js';
import { UserRoles } from '../../utils/constants.js';

const router = Router();

router.use(authenticate);

// All authenticated users can view designations
router.get('/', DesignationController.listDesignations);
router.get('/:id', DesignationController.getDesignationById);

// Create, update, delete: CEO, HR_MANAGER, and master ADMIN (via role.middleware)
router.post(
  '/',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER),
  DesignationController.createDesignation
);

router.put(
  '/:id',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER),
  DesignationController.updateDesignation
);

router.delete(
  '/:id',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER),
  DesignationController.deleteDesignation
);

export default router;

