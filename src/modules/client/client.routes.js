import { Router } from 'express';
import { ClientController } from './client.controller.js';
import { validateCreateClient, validateUpdateClient, validateAddContact } from './crm.validation.js';
import { authenticate } from '../../middleware/auth.middleware.js';
import { authorizeRoles } from '../../middleware/role.middleware.js';
import { upload } from '../../middleware/upload.middleware.js';
import { UserRoles } from '../../utils/constants.js';

const router = Router();

router.use(authenticate);

// View Clients: CEO, HR_MANAGER, PROJECT_MANAGER, TEAM_LEADER, FINANCE_MANAGER
router.get(
  '/',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.HR_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.TEAM_LEADER,
    UserRoles.FINANCE_MANAGER
  ),
  ClientController.listClients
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
  ClientController.getClientById
);

// Mutative Client Operations: CEO, HR_MANAGER, PROJECT_MANAGER
router.post(
  '/',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER, UserRoles.PROJECT_MANAGER),
  validateCreateClient,
  ClientController.createClient
);

router.put(
  '/:id',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER, UserRoles.PROJECT_MANAGER),
  validateUpdateClient,
  ClientController.updateClient
);

router.post(
  '/:id/contacts',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER, UserRoles.PROJECT_MANAGER),
  validateAddContact,
  ClientController.addContact
);

router.post(
  '/:id/documents',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER, UserRoles.PROJECT_MANAGER),
  upload.single('document'),
  ClientController.uploadDocument
);

router.delete(
  '/:id',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER, UserRoles.PROJECT_MANAGER),
  ClientController.deleteClient
);

export default router;

