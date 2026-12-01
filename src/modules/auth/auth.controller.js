import { AuthService } from './auth.service.js';
import { recordActivity } from '../../utils/activityLogger.js';

export class AuthController {
  /**
   * POST /api/v1/auth/login
   */
  static async login(req, res, next) {
    try {
      const { email, password, requestedRole } = req.body;
      const ipAddress = req.ip || req.connection.remoteAddress;
      const userAgent = req.get('User-Agent');

      const result = await AuthService.login({ email, password, requestedRole, ipAddress, userAgent });

      // Audit log
      await recordActivity({
        userId: result.user.id,
        action: 'USER_LOGIN',
        module: 'AUTH',
        recordId: result.user.id,
        ipAddress,
        userAgent
      });

      // Set refresh token in HTTP-only cookie
      res.cookie('refreshToken', result.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
      });

      return res.status(200).json({
        success: true,
        message: 'Login successful.',
        data: {
          user: result.user,
          accessToken: result.accessToken,
          refreshToken: result.refreshToken
        }
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/auth/otp/send
   */
  static async sendOtp(req, res, next) {
    try {
      const { email } = req.body;
      const result = await AuthService.sendOtp({ email });
      return res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/auth/otp/verify
   */
  static async verifyOtp(req, res, next) {
    try {
      const { email, otp, requestedRole } = req.body;
      const ipAddress = req.ip || req.connection.remoteAddress;
      const userAgent = req.get('User-Agent');

      const result = await AuthService.verifyOtp({ email, otp, requestedRole, ipAddress, userAgent });

      // Audit log
      await recordActivity({
        userId: result.user.id,
        action: 'USER_OTP_LOGIN',
        module: 'AUTH',
        recordId: result.user.id,
        details: { role: result.user.role },
        ipAddress,
        userAgent
      });

      // Set refresh token in HTTP-only cookie
      res.cookie('refreshToken', result.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
      });

      return res.status(200).json({
        success: true,
        message: 'Verification successful. Welcome to VEXA TECH.',
        data: {
          user: result.user,
          accessToken: result.accessToken,
          refreshToken: result.refreshToken
        }
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/auth/refresh-token
   * Refreshes independent tab session
   */
  static async refreshToken(req, res, next) {
    try {
      const token = req.body.refreshToken || req.refreshTokenValue;
      const tokens = await AuthService.refreshToken(token);

      return res.status(200).json({
        success: true,
        message: 'Token refreshed successfully.',
        data: tokens
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/auth/logout
   * Revokes only this tab's independent session
   */
  static async logout(req, res, next) {
    try {
      const token = req.body.refreshToken || req.cookies?.refreshToken;
      await AuthService.logout(token);

      if (req.user) {
        await recordActivity({
          userId: req.user.id,
          action: 'USER_LOGOUT',
          module: 'AUTH',
          recordId: req.user.id,
          ipAddress: req.ip,
          userAgent: req.get('User-Agent')
        });
      }

      res.clearCookie('refreshToken');
      return res.status(200).json({
        success: true,
        message: 'Logged out successfully from this tab.'
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/auth/me
   */
  static async getMe(req, res, next) {
    try {
      return res.status(200).json({
        success: true,
        data: {
          user: req.user
        }
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PATCH /api/v1/auth/profile
   */
  static async updateProfile(req, res, next) {
    try {
      const { firstName, lastName } = req.body;
      if (!firstName || !firstName.trim()) {
        return res.status(400).json({ success: false, message: 'First name is required.' });
      }
      const { default: prisma } = await import('../../config/prisma.js');
      const updated = await prisma.user.update({
        where: { id: req.user.id },
        data: {
          firstName: firstName.trim(),
          lastName: lastName !== undefined ? lastName.trim() : req.user.lastName
        },
        select: { id: true, firstName: true, lastName: true, email: true, role: true }
      });

      return res.status(200).json({
        success: true,
        message: 'Profile updated successfully.',
        data: { user: updated }
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/auth/change-password
   */
  static async changePassword(req, res, next) {
    try {
      const { currentPassword, newPassword } = req.body;
      await AuthService.changePassword(req.user.id, currentPassword, newPassword);

      await recordActivity({
        userId: req.user.id,
        action: 'PASSWORD_CHANGE',
        module: 'AUTH',
        recordId: req.user.id,
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: 'Password changed successfully. Please log in again with your new password.'
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/auth/forgot-password
   */
  static async forgotPassword(req, res, next) {
    try {
      const { email } = req.body;
      const result = await AuthService.forgotPassword(email);

      return res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/auth/reset-password
   */
  static async resetPassword(req, res, next) {
    try {
      const { token, newPassword } = req.body;
      await AuthService.resetPassword(token, newPassword);

      return res.status(200).json({
        success: true,
        message: 'Password reset successfully. You can now log in with your new password.'
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PATCH /api/v1/auth/users/:id/status
   */
  static async updateUserStatus(req, res, next) {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const updatedUser = await AuthService.updateUserStatus(id, status);

      await recordActivity({
        userId: req.user.id,
        action: `USER_STATUS_UPDATED_TO_${status}`,
        module: 'AUTH',
        recordId: id,
        details: { targetUserId: id, newStatus: status },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: `User status successfully updated to ${status}.`,
        data: {
          user: updatedUser
        }
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Delete User Account & Synchronize with Employee Directory
   * DELETE /api/v1/auth/users/:id
   */
  static async deleteUser(req, res, next) {
    try {
      const { id } = req.params;
      const result = await AuthService.deleteUser({
        actorUserId: req.user?.id,
        targetUserId: id
      });

      await recordActivity({
        userId: req.user?.id,
        action: 'USER_DELETED',
        module: 'AUTH',
        recordId: id,
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: result.message
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/auth/employees
   */
  static async createEmployeeAccount(req, res, next) {
    try {
      const result = await AuthService.createEmployeeAccount(req.body);

      await recordActivity({
        userId: req.user.id,
        action: 'EMPLOYEE_ACCOUNT_CREATED',
        module: 'AUTH',
        recordId: result.user.id,
        details: { employeeCode: result.employee.employeeCode, role: result.user.role },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(201).json({
        success: true,
        message: 'Employee account created successfully.',
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/auth/users
   * List all system users with role and status for authenticated company
   */
  static async listUsers(req, res, next) {
    try {
      const companyId = req.companyId || req.user?.companyId;
      const users = await AuthService.listUsers(companyId);
      return res.status(200).json({
        success: true,
        data: users
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PATCH /api/v1/auth/users/:id/role
   * CEO update user role
   */
  static async updateUserRole(req, res, next) {
    try {
      const { id } = req.params;
      const { role } = req.body;
      const updatedUser = await AuthService.updateUserRole({
        actorUserId: req.user.id,
        targetUserId: id,
        newRole: role
      });

      await recordActivity({
        userId: req.user.id,
        action: 'USER_ROLE_UPDATED',
        module: 'AUTH',
        recordId: id,
        details: { targetUserId: id, newRole: role },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: `User role updated to ${role}.`,
        data: { user: updatedUser }
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/auth/permissions
   * Get system permissions matrix
   */
  static async getPermissionsMatrix(req, res, next) {
    try {
      const matrix = AuthService.getPermissionsMatrix();
      return res.status(200).json({
        success: true,
        data: matrix
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /api/v1/auth/permissions/roles/:role
   * Update role permissions
   */
  static async updateRolePermissions(req, res, next) {
    try {
      const { role } = req.params;
      const { permissions } = req.body;
      const updated = AuthService.updateRolePermissions({
        actorUserId: req.user.id,
        role,
        permissions
      });

      await recordActivity({
        userId: req.user.id,
        action: 'ROLE_PERMISSIONS_UPDATED',
        module: 'AUTH',
        recordId: role,
        details: { role, permissionsCount: permissions?.length },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: `Permissions updated for role ${role}.`,
        data: { role, permissions: updated }
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/auth/signup
   * Public SaaS Registration: Company Name, CEO Name, CEO Email
   */
  static async signupCompany(req, res, next) {
    try {
      const { companyName, ceoName, email } = req.body;
      const result = await AuthService.registerCompanyRequest({ companyName, ceoName, email });
      return res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/auth/verify-signup-otp
   * Verify Registration OTP -> Create Company + CEO atomically -> Return Session
   */
  static async verifySignupOtp(req, res, next) {
    try {
      const { email, otp } = req.body;
      const ipAddress = req.ip || req.connection.remoteAddress;
      const userAgent = req.get('User-Agent');

      const result = await AuthService.verifyCompanyRegistration({
        email,
        otp,
        ipAddress,
        userAgent
      });

      // Audit log
      await recordActivity({
        userId: result.data.user.id,
        action: 'COMPANY_REGISTERED',
        module: 'AUTH',
        recordId: result.data.company.id,
        details: { companyCode: result.data.company.companyCode, companyName: result.data.company.companyName },
        ipAddress,
        userAgent
      });

      // Set refresh token in HTTP-only cookie
      res.cookie('refreshToken', result.data.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000
      });

      return res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  }
}

