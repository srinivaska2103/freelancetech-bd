import { Router } from 'express';
import { OnboardingController } from './onboarding.controller.js';
import { authenticate } from '../../middleware/auth.middleware.js';
import { authorizeRoles } from '../../middleware/role.middleware.js';
import { upload } from '../../middleware/upload.middleware.js';
import { UserRoles } from '../../utils/constants.js';

const router = Router();

router.use(authenticate);

// List All Onboardings
router.get(
  '/',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.HR_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.TEAM_LEADER,
    UserRoles.FINANCE_MANAGER
  ),
  OnboardingController.listOnboardings
);

// Get Onboarding Statistics
router.get(
  '/stats',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.HR_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.TEAM_LEADER,
    UserRoles.FINANCE_MANAGER
  ),
  OnboardingController.getOnboardingStats
);

// View Onboarding by Client ID
router.get(
  '/client/:clientId',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.HR_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.TEAM_LEADER,
    UserRoles.FINANCE_MANAGER
  ),
  OnboardingController.getOnboardingByClientId
);

// Initiate Onboarding
router.post(
  '/',
  authorizeRoles(UserRoles.CEO, UserRoles.PROJECT_MANAGER, UserRoles.HR_MANAGER),
  OnboardingController.createOrLinkOnboarding
);

// Upload Agreement
router.post(
  '/client/:clientId/agreement',
  authorizeRoles(UserRoles.CEO, UserRoles.PROJECT_MANAGER),
  upload.single('agreement'),
  OnboardingController.uploadAgreement
);

// Collect Requirements
router.post(
  '/client/:clientId/requirements',
  authorizeRoles(UserRoles.CEO, UserRoles.PROJECT_MANAGER, UserRoles.TEAM_LEADER),
  upload.single('requirementsDoc'),
  OnboardingController.collectRequirements
);

// Assign Project Manager
router.patch(
  '/client/:clientId/assign-pm',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER),
  OnboardingController.assignProjectManager
);

// Validate and Record Advance from Completed Payment
router.post(
  '/client/:clientId/record-advance',
  authorizeRoles(UserRoles.CEO, UserRoles.FINANCE_MANAGER),
  OnboardingController.recordAdvanceFromPayment
);

// Complete Onboarding (Requires Advance Received confirmation)
router.post(
  '/client/:clientId/complete',
  authorizeRoles(UserRoles.CEO, UserRoles.PROJECT_MANAGER),
  OnboardingController.completeOnboarding
);

// Update Onboarding Details / Status
router.patch(
  '/client/:clientId',
  authorizeRoles(UserRoles.CEO, UserRoles.PROJECT_MANAGER),
  OnboardingController.updateOnboarding
);

// Cancel Onboarding
router.post(
  '/client/:clientId/cancel',
  authorizeRoles(UserRoles.CEO, UserRoles.PROJECT_MANAGER),
  OnboardingController.cancelOnboarding
);

// Delete Onboarding
router.delete(
  '/client/:clientId',
  authorizeRoles(UserRoles.CEO, UserRoles.PROJECT_MANAGER, UserRoles.ADMIN),
  OnboardingController.deleteOnboarding
);

export default router;

