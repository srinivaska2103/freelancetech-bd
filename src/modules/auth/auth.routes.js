import { Router } from 'express';
import { AuthController } from './auth.controller.js';
import {
  validateLogin,
  validateRefreshToken,
  validateChangePassword,
  validateForgotPassword,
  validateResetPassword,
  validateStatusUpdate,
  validateCreateAccount,
  validateSendOtp,
  validateVerifyOtp,
  validateCompanySignup,
  validateVerifyCompanySignupOtp
} from './auth.validation.js';
import { authenticate } from '../../middleware/auth.middleware.js';
import { authorizeRoles } from '../../middleware/role.middleware.js';
import { authLimiter, passwordResetLimiter, otpSendLimiter, otpVerifyLimiter } from '../../middleware/rateLimiter.js';
import { UserRoles } from '../../utils/constants.js';

const router = Router();

// Public Authentication Endpoints (Rate-limited)
router.post('/signup', otpSendLimiter, validateCompanySignup, AuthController.signupCompany);
router.post('/verify-signup-otp', otpVerifyLimiter, validateVerifyCompanySignupOtp, AuthController.verifySignupOtp);
router.post('/login', authLimiter, validateLogin, AuthController.login);
router.post('/otp/send', otpSendLimiter, validateSendOtp, AuthController.sendOtp);
router.post('/otp/verify', otpVerifyLimiter, validateVerifyOtp, AuthController.verifyOtp);
router.post('/refresh-token', authLimiter, validateRefreshToken, AuthController.refreshToken);
router.post('/forgot-password', passwordResetLimiter, validateForgotPassword, AuthController.forgotPassword);
router.post('/reset-password', passwordResetLimiter, validateResetPassword, AuthController.resetPassword);

// Authenticated Endpoints
router.post('/logout', authenticate, AuthController.logout);
router.get('/me', authenticate, AuthController.getMe);
router.patch('/profile', authenticate, AuthController.updateProfile);
router.post('/change-password', authenticate, validateChangePassword, AuthController.changePassword);

// Role-Protected Administration Endpoints
// Only CEO and HR_MANAGER can create employee login accounts
router.post(
  '/employees',
  authenticate,
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER),
  validateCreateAccount,
  AuthController.createEmployeeAccount
);

// Only CEO and HR_MANAGER can activate/deactivate user accounts
router.patch(
  '/users/:id/status',
  authenticate,
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER),
  validateStatusUpdate,
  AuthController.updateUserStatus
);

router.delete(
  '/users/:id',
  authenticate,
  authorizeRoles(UserRoles.CEO),
  AuthController.deleteUser
);

// CEO-only User & Permission Management Endpoints
router.get(
  '/users',
  authenticate,
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER),
  AuthController.listUsers
);

router.patch(
  '/users/:id/role',
  authenticate,
  authorizeRoles(UserRoles.CEO),
  AuthController.updateUserRole
);

router.get(
  '/permissions',
  authenticate,
  authorizeRoles(UserRoles.CEO),
  AuthController.getPermissionsMatrix
);

router.put(
  '/permissions/roles/:role',
  authenticate,
  authorizeRoles(UserRoles.CEO),
  AuthController.updateRolePermissions
);

export default router;

