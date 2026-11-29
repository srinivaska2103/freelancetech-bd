import { Router } from 'express';
import { CompanyController } from './company.controller.js';
import { authenticate } from '../../middleware/auth.middleware.js';
import { authorizeRoles } from '../../middleware/role.middleware.js';
import { upload } from '../../middleware/upload.middleware.js';
import { UserRoles } from '../../utils/constants.js';

const router = Router();

// Public route to fetch company branding / logo by slug
router.get('/public/:slug', CompanyController.getCompanyBySlug);

// Authenticated routes
router.use(authenticate);

// View company profile
router.get('/profile', CompanyController.getCompany);

// Update company profile / details (CEO & ADMIN only)
router.put('/profile', authorizeRoles(UserRoles.CEO, UserRoles.ADMIN), CompanyController.updateCompany);

// Upload company logo (CEO & ADMIN only)
router.post(
  '/logo',
  authorizeRoles(UserRoles.CEO, UserRoles.ADMIN),
  upload.single('logo'),
  CompanyController.uploadLogo
);

export default router;
