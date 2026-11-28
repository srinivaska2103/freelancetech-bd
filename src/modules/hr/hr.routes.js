import { Router } from 'express';
import { HrController } from './hr.controller.js';
import { authenticate } from '../../middleware/auth.middleware.js';
import { authorizeRoles } from '../../middleware/role.middleware.js';
import { upload } from '../../middleware/upload.middleware.js';
import { UserRoles } from '../../utils/constants.js';

const router = Router();

router.use(authenticate);

// HR Overview Dashboard
router.get(
  '/overview',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER, UserRoles.PROJECT_MANAGER),
  HrController.getOverview
);

// Employee Full Profile Workspace
router.get(
  '/employees/:id/profile',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.HR_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.FINANCE_MANAGER,
    UserRoles.EMPLOYEE
  ),
  HrController.getEmployeeFullProfile
);

// Documents
router.post(
  '/documents',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER, UserRoles.EMPLOYEE),
  upload.single('file'),
  HrController.uploadDocument
);

// Employee Requests
router.get(
  '/requests',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.HR_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.EMPLOYEE
  ),
  HrController.listRequests
);

router.post(
  '/requests',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER, UserRoles.PROJECT_MANAGER, UserRoles.EMPLOYEE),
  HrController.submitRequest
);

router.patch(
  '/requests/:id/review',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER),
  HrController.reviewRequest
);

// Organization Structure
router.get(
  '/organization',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.HR_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.TEAM_LEADER,
    UserRoles.EMPLOYEE,
    UserRoles.FINANCE_MANAGER
  ),
  HrController.getOrganizationHierarchy
);

export default router;

