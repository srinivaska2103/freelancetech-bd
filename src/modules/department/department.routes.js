import { Router } from 'express';
import { DepartmentController } from './department.controller.js';
import { authenticate } from '../../middleware/auth.middleware.js';
import { authorizeRoles } from '../../middleware/role.middleware.js';
import { UserRoles } from '../../utils/constants.js';

const router = Router();

router.use(authenticate);

// All authenticated users can view departments
router.get('/', DepartmentController.listDepartments);
router.get('/:id', DepartmentController.getDepartmentById);

// Create, update, delete: CEO, HR_MANAGER, and master ADMIN (via role.middleware)
router.post(
  '/',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER),
  DepartmentController.createDepartment
);

router.put(
  '/:id',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER),
  DepartmentController.updateDepartment
);

router.delete(
  '/:id',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER),
  DepartmentController.deleteDepartment
);

export default router;

