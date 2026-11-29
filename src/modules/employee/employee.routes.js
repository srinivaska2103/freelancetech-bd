import { Router } from 'express';
import { EmployeeController } from './employee.controller.js';
import {
  validateCreateEmployee,
  validateUpdateEmployee,
  validateEmployeeStatus
} from './employee.validation.js';
import { authenticate } from '../../middleware/auth.middleware.js';
import { authorizeRoles } from '../../middleware/role.middleware.js';
import { UserRoles } from '../../utils/constants.js';

const router = Router();

// All employee routes require authentication
router.use(authenticate);

// View routes: CEO, HR_MANAGER, PROJECT_MANAGER, TEAM_LEADER, FINANCE_MANAGER
router.get(
  '/',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.HR_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.TEAM_LEADER,
    UserRoles.FINANCE_MANAGER
  ),
  EmployeeController.listEmployees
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
  EmployeeController.getEmployeeById
);

// Mutative routes: restricted to CEO and HR_MANAGER
router.post(
  '/',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER),
  validateCreateEmployee,
  EmployeeController.createEmployee
);

router.put(
  '/:id',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER),
  validateUpdateEmployee,
  EmployeeController.updateEmployee
);

router.patch(
  '/:id/status',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER),
  validateEmployeeStatus,
  EmployeeController.updateEmployeeStatus
);

router.delete(
  '/:id',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER),
  EmployeeController.deleteEmployee
);

export default router;

