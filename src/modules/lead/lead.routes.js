import { Router } from 'express';
import { LeadController } from './lead.controller.js';
import { validateCreateLead } from '../client/crm.validation.js';
import { authenticate } from '../../middleware/auth.middleware.js';
import { authorizeRoles } from '../../middleware/role.middleware.js';
import { UserRoles } from '../../utils/constants.js';

const router = Router();

router.use(authenticate);

// List and view leads
router.get(
  '/',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.HR_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.TEAM_LEADER,
    UserRoles.FINANCE_MANAGER,
    UserRoles.EMPLOYEE
  ),
  LeadController.listLeads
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
  LeadController.getLeadById
);

// Create, update, and convert leads
router.post(
  '/',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.HR_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.TEAM_LEADER
  ),
  validateCreateLead,
  LeadController.createLead
);

router.put(
  '/:id',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.HR_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.TEAM_LEADER
  ),
  LeadController.updateLead
);

router.post(
  '/:id/convert',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.HR_MANAGER,
    UserRoles.PROJECT_MANAGER
  ),
  LeadController.convertLead
);

export default router;

