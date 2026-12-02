import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import prisma from '../../config/prisma.js';
import { config } from '../../config/index.js';
import { UserRoles, UserStatuses } from '../../utils/constants.js';
import { getAllRolePermissionsMap, updateRolePermissions } from '../../config/permissions.js';
import { SessionService } from '../../services/sessionService.js';

const SALT_ROUNDS = 12;

/**
 * Mask email address for secure logging
 * e.g., user@example.com -> u***@example.com
 */
const maskEmail = (email) => {
  if (!email || typeof email !== 'string') return '***';
  const parts = email.split('@');
  if (parts.length !== 2) return '***';
  const name = parts[0];
  const domain = parts[1];
  const maskedName = name.length > 1 ? `${name[0]}***` : `${name}***`;
  return `${maskedName}@${domain}`;
};

export class AuthService {
  /**
   * Generate access token and refresh token
   */
  static generateTokens(payload) {
    const accessToken = jwt.sign(payload, config.jwt.accessSecret, {
      expiresIn: config.jwt.accessExpiresIn
    });

    const refreshToken = jwt.sign(payload, config.jwt.refreshSecret, {
      expiresIn: config.jwt.refreshExpiresIn
    });

    return { accessToken, refreshToken };
  }

  /**
   * Store refresh token with rotation support
   */
  static async storeRefreshToken(userId, token) {
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7); // 7 days

    return prisma.refreshToken.create({
      data: {
        userId,
        token,
        expiresAt
      }
    });
  }

  /**
   * Helper to validate that a user's role is permitted on the requested login portal.
   * CEO and ADMIN have full access to any portal.
   */
  static validatePortalRole(userRole, requestedPortalRole) {
    if (!requestedPortalRole) return; // If portal not specified, fallback to default role assignment
    const normRequested = requestedPortalRole.toUpperCase().trim();
    const normUserRole = userRole.toUpperCase().trim();

    // CEO and ADMIN are universal administrators
    if (normUserRole === UserRoles.CEO || normUserRole === 'ADMIN') {
      return;
    }

    // Role mapping for flexible portal names
    const portalToRoleMap = {
      'CEO': [UserRoles.CEO],
      'ADMIN': ['ADMIN', UserRoles.CEO],
      'HR': [UserRoles.HR_MANAGER, UserRoles.CEO, 'ADMIN'],
      'HR_MANAGER': [UserRoles.HR_MANAGER, UserRoles.CEO, 'ADMIN'],
      'FINANCE': [UserRoles.FINANCE_MANAGER, UserRoles.CEO, 'ADMIN'],
      'FINANCE_MANAGER': [UserRoles.FINANCE_MANAGER, UserRoles.CEO, 'ADMIN'],
      'PROJECT_MANAGER': [UserRoles.PROJECT_MANAGER, UserRoles.CEO, 'ADMIN'],
      'PROJECT-MANAGER': [UserRoles.PROJECT_MANAGER, UserRoles.CEO, 'ADMIN'],
      'TEAM_LEADER': [UserRoles.TEAM_LEADER, UserRoles.CEO, 'ADMIN'],
      'TEAM-LEADER': [UserRoles.TEAM_LEADER, UserRoles.CEO, 'ADMIN'],
      'EMPLOYEE': [UserRoles.EMPLOYEE, UserRoles.CEO, 'ADMIN']
    };

    const allowedRoles = portalToRoleMap[normRequested];
    if (allowedRoles && !allowedRoles.includes(normUserRole)) {
      const portalLabels = {
        'CEO': 'Chief Executive Officer (CEO)',
        'ADMIN': 'Administrator',
        'HR': 'HR Manager',
        'HR_MANAGER': 'HR Manager',
        'FINANCE': 'Finance Manager',
        'FINANCE_MANAGER': 'Finance Manager',
        'PROJECT_MANAGER': 'Project Manager',
        'PROJECT-MANAGER': 'Project Manager',
        'TEAM_LEADER': 'Team Leader',
        'TEAM-LEADER': 'Team Leader',
        'EMPLOYEE': 'Employee'
      };
      const portalName = portalLabels[normRequested] || normRequested;
      throw {
        status: 403,
        message: `Role mismatch: Your account (${normUserRole}) is not authorized to log in via the ${portalName} portal.`
      };
    }
  }

  /**
   * User login
   */
  static async login({ email, password, requestedRole, ipAddress, userAgent }) {
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
      include: {
        employee: {
          select: {
            id: true,
            employeeCode: true,
            status: true
          }
        },
        Company: {
          select: {
            id: true,
            companyCode: true,
            companyName: true,
            companySlug: true,
            logoUrl: true,
            status: true
          }
        }
      }
    });

    if (!user) {
      throw { status: 401, message: 'Invalid email or password.' };
    }

    if (user.status !== UserStatuses.ACTIVE) {
      throw { status: 403, message: `Account is ${user.status.toLowerCase()}. Access denied.` };
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      throw { status: 401, message: 'Invalid email or password.' };
    }

    // Enforce role-specific portal login security:
    this.validatePortalRole(user.role, requestedRole);

    // Generate tokens
    const tokenPayload = {
      userId: user.id,
      email: user.email,
      role: user.role
    };

    const { accessToken, refreshToken } = this.generateTokens(tokenPayload);

    // Save refresh token
    await this.storeRefreshToken(user.id, refreshToken);

    // Update lastLoginAt
    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() }
    });

    // Exclude passwordHash from user object
    const { passwordHash, passwordResetToken, passwordResetExpiry, Company, ...safeUser } = user;
    safeUser.company = Company || null;
    safeUser.companySlug = Company?.companySlug || null;

    return {
      user: safeUser,
      accessToken,
      refreshToken
    };
  }

  /**
   * Refresh token rotation - supports independent server-side Session rotation
   */
  static async refreshToken(oldRefreshToken) {
    if (!oldRefreshToken) {
      throw { status: 400, message: 'Refresh token is required.' };
    }

    // 1. If it's a tab-specific session token format (sessionId.rawToken, 2 parts)
    if (oldRefreshToken.split('.').length === 2) {
      return SessionService.rotateSession({ refreshToken: oldRefreshToken });
    }

    // 2. Legacy fallback for old tokens
    let decoded;
    try {
      decoded = jwt.verify(oldRefreshToken, config.jwt.refreshSecret);
    } catch (err) {
      throw { status: 401, message: 'Invalid or expired refresh token.' };
    }

    // Lookup token in DB
    const storedToken = await prisma.refreshToken.findUnique({
      where: { token: oldRefreshToken },
      include: { user: true }
    });

    if (!storedToken) {
      throw { status: 401, message: 'Refresh token not recognized or already revoked.' };
    }

    if (storedToken.isRevoked || storedToken.expiresAt < new Date()) {
      await prisma.refreshToken.updateMany({
        where: { userId: storedToken.userId },
        data: { isRevoked: true }
      });
      throw { status: 401, message: 'Revoked or expired token. Please log in again.' };
    }

    if (storedToken.user.status !== UserStatuses.ACTIVE) {
      throw { status: 403, message: 'Account is not active.' };
    }

    // Revoke used refresh token
    await prisma.refreshToken.update({
      where: { id: storedToken.id },
      data: { isRevoked: true }
    });

    // Issue new token pair
    const tokenPayload = {
      userId: storedToken.user.id,
      email: storedToken.user.email,
      role: storedToken.user.role
    };

    const tokens = this.generateTokens(tokenPayload);
    await this.storeRefreshToken(storedToken.user.id, tokens.refreshToken);

    return tokens;
  }

  /**
   * Revoke refresh token on logout (only revokes current tab session)
   */
  static async logout(refreshToken) {
    if (!refreshToken) return;
    if (refreshToken.split('.').length === 2) {
      const sessionId = refreshToken.split('.')[0];
      await SessionService.revokeSession(sessionId);
    }
    await prisma.refreshToken.updateMany({
      where: { token: refreshToken },
      data: { isRevoked: true }
    });
  }

  /**
   * Change user password
   */
  static async changePassword(userId, currentPassword, newPassword) {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      throw { status: 404, message: 'User not found.' };
    }

    const isMatch = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!isMatch) {
      throw { status: 400, message: 'Current password does not match.' };
    }

    const hashedNewPassword = await bcrypt.hash(newPassword, SALT_ROUNDS);

    await prisma.user.update({
      where: { id: userId },
      data: { passwordHash: hashedNewPassword }
    });

    // Revoke all existing refresh tokens for security
    await prisma.refreshToken.updateMany({
      where: { userId },
      data: { isRevoked: true }
    });

    return true;
  }

  /**
   * Request password reset token
   */
  static async forgotPassword(email) {
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() }
    });

    // Timing-attack prevention: Return success response even if email is not found
    if (!user) {
      return { success: true, message: 'If the email exists, a reset instructions link has been sent.' };
    }

    // Generate random secure token
    const rawToken = crypto.randomBytes(32).toString('hex');
    const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');

    // Valid for 1 hour
    const expiry = new Date(Date.now() + 60 * 60 * 1000);

    await prisma.user.update({
      where: { id: user.id },
      data: {
        passwordResetToken: hashedToken,
        passwordResetExpiry: expiry
      }
    });

    return {
      success: true,
      message: 'If the email exists, a reset instructions link has been sent.',
      resetToken: process.env.NODE_ENV === 'development' ? rawToken : undefined
    };
  }

  /**
   * Reset password with token
   */
  static async resetPassword(rawToken, newPassword) {
    const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');

    const user = await prisma.user.findFirst({
      where: {
        passwordResetToken: hashedToken,
        passwordResetExpiry: { gt: new Date() }
      }
    });

    if (!user) {
      throw { status: 400, message: 'Password reset token is invalid or has expired.' };
    }

    const passwordHash = await bcrypt.hash(newPassword, SALT_ROUNDS);

    await prisma.user.update({
      where: { id: user.id },
      data: {
        passwordHash,
        passwordResetToken: null,
        passwordResetExpiry: null
      }
    });

    // Revoke all active sessions
    await prisma.refreshToken.updateMany({
      where: { userId: user.id },
      data: { isRevoked: true }
    });

    return true;
  }

  /**
   * Activate or deactivate user status
   */
  static async updateUserStatus(userId, status) {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      throw { status: 404, message: 'User not found.' };
    }

    // Do not allow deactivating CEO through this endpoint
    if (user.role === UserRoles.CEO && status !== UserStatuses.ACTIVE) {
      throw { status: 403, message: 'CEO user cannot be deactivated.' };
    }

    const updated = await prisma.user.update({
      where: { id: userId },
      data: { status },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        status: true,
        updatedAt: true
      }
    });

    // Synchronize User Account status directly with Employee Directory status
    try {
      const newEmploymentStatus = status === UserStatuses.ACTIVE ? EmploymentStatuses.ACTIVE : EmploymentStatuses.RESIGNED;
      await prisma.employee.updateMany({
        where: { userId },
        data: { status: newEmploymentStatus }
      });
    } catch (empSyncErr) {
      console.warn('[UserAccounts Sync] Failed to sync employee status:', empSyncErr.message);
    }

    if (status !== UserStatuses.ACTIVE) {
      // Revoke all active refresh tokens and sessions
      await prisma.refreshToken.updateMany({
        where: { userId },
        data: { isRevoked: true }
      });
      await prisma.session?.updateMany?.({
        where: { userId },
        data: { isRevoked: true }
      }).catch(() => {});
    }

    return updated;
  }

  /**
   * Delete a User Account and synchronize deletion in Employee Directory
   */
  static async deleteUser({ actorUserId, targetUserId }) {
    const targetUser = await prisma.user.findUnique({
      where: { id: targetUserId }
    });

    if (!targetUser) {
      throw { status: 404, message: 'User account not found.' };
    }

    if (targetUser.role === UserRoles.CEO) {
      throw { status: 403, message: 'Security restriction: CEO account cannot be deleted.' };
    }

    if (actorUserId === targetUserId) {
      throw { status: 400, message: 'Security violation: You cannot delete your own account.' };
    }

    return prisma.$transaction(async (tx) => {
      // Find associated employee if any
      const employee = await tx.employee.findUnique({
        where: { userId: targetUserId },
        select: { id: true }
      });

      if (employee) {
        // Reassign direct reports
        await tx.employee.updateMany({
          where: { managerId: employee.id },
          data: { managerId: null }
        });

        // Delete relations
        await tx.attendance.deleteMany({ where: { employeeId: employee.id } });
        await tx.leaveRequest.deleteMany({ where: { employeeId: employee.id } });
        await tx.payroll.deleteMany({ where: { employeeId: employee.id } });
        await tx.projectAssignment.deleteMany({ where: { employeeId: employee.id } });
        await tx.projectMember.deleteMany({ where: { employeeId: employee.id } });
        await tx.projectTeamMember.deleteMany({ where: { employeeId: employee.id } });
        await tx.employeeDocument.deleteMany({ where: { employeeId: employee.id } });
        await tx.employee.delete({ where: { id: employee.id } });
      }

      await tx.session?.deleteMany?.({ where: { userId: targetUserId } }).catch(() => {});
      await tx.refreshToken.deleteMany({ where: { userId: targetUserId } });
      await tx.notification.deleteMany({ where: { userId: targetUserId } });
      await tx.activityLog.deleteMany({ where: { userId: targetUserId } });
      await tx.user.delete({ where: { id: targetUserId } });

      return { success: true, message: `Account for ${targetUser.email} and associated employee records deleted.` };
    });
  }

  /**
   * Create an employee login account (Privileged)
   */
  static async createEmployeeAccount({
    email,
    password,
    firstName,
    lastName,
    role = UserRoles.EMPLOYEE,
    employeeCode,
    departmentId,
    designationId,
    dateOfJoining = new Date()
  }) {
    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase() }
    });

    if (existingUser) {
      throw { status: 400, message: 'A user with this email already exists.' };
    }

    // Check if employeeCode already exists
    if (employeeCode) {
      const existingEmployee = await prisma.employee.findUnique({
        where: { employeeCode }
      });
      if (existingEmployee) {
        throw { status: 400, message: 'An employee with this employee code already exists.' };
      }
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    const code = employeeCode || `EMP-${Date.now().toString().slice(-6)}`;

    // Create user and employee in transaction
    const result = await prisma.$transaction(async (tx) => {
      const newUser = await tx.user.create({
        data: {
          email: email.toLowerCase(),
          passwordHash,
          firstName,
          lastName,
          role,
          status: UserStatuses.ACTIVE
        }
      });

      const newEmployee = await tx.employee.create({
        data: {
          userId: newUser.id,
          employeeCode: code,
          departmentId: departmentId || null,
          designationId: designationId || null,
          dateOfJoining: new Date(dateOfJoining)
        }
      });

      return { user: newUser, employee: newEmployee };
    });

    const { passwordHash: _, ...safeUser } = result.user;
    return {
      user: safeUser,
      employee: result.employee
    };
  }

  /**
   * Request / Send 6-digit OTP for role-based Gmail login
   */
  static async sendOtp({ email }) {
    const normalizedEmail = email.toLowerCase().trim();
    const masked = maskEmail(normalizedEmail);

    console.log(`[OTP] Generating OTP for: ${masked}`);

    // Find user across all roles (CEO, HR_MANAGER, FINANCE_MANAGER, PROJECT_MANAGER, TEAM_LEADER, EMPLOYEE)
    const user = await prisma.user.findUnique({
      where: { email: normalizedEmail }
    });

    if (!user) {
      console.log(`[OTP ERROR] Account not found for: ${masked}`);
      // Return a generic response for security to prevent user enumeration
      return {
        success: true,
        message: 'If this email belongs to an authorized account, a verification code has been sent.',
        cooldownSeconds: 60
      };
    }

    if (user.status !== UserStatuses.ACTIVE) {
      console.log(`[OTP ERROR] Account ${user.status.toLowerCase()}: ${masked}`);
      throw { status: 403, message: `Account is ${user.status.toLowerCase()}. Access denied.` };
    }

    // Check resend cooldown (60 seconds)
    const recentOtp = await prisma.otpCode.findFirst({
      where: {
        userId: user.id,
        createdAt: {
          gte: new Date(Date.now() - 60 * 1000)
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    if (recentOtp) {
      const waitTime = Math.ceil((recentOtp.createdAt.getTime() + 60 * 1000 - Date.now()) / 1000);
      console.log(`[OTP ERROR] Resend cooldown active (${waitTime}s remaining) for: ${masked}`);
      throw {
        status: 429,
        message: `Please wait ${waitTime > 0 ? waitTime : 1} seconds before requesting a new verification code.`
      };
    }

    // Invalidate any existing unused OTPs for this user
    await prisma.otpCode.updateMany({
      where: {
        userId: user.id,
        isUsed: false
      },
      data: { isUsed: true }
    });

    // Generate cryptographically secure 6-digit OTP
    const otp = crypto.randomInt(100000, 1000000).toString();
    console.log(`[OTP] OTP generated successfully`);

    // Support optional DEV debug output behind explicit DEBUG_OTP=true
    if (process.env.NODE_ENV === 'development' && process.env.DEBUG_OTP === 'true') {
      console.log(`[OTP] (DEV DEBUG ONLY) OTP: ${otp}`);
    }

    const otpHash = await bcrypt.hash(otp, 10);
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

    // Save to database
    console.log(`[OTP] Saving OTP to database...`);
    try {
      await prisma.otpCode.create({
        data: {
          userId: user.id,
          email: normalizedEmail,
          otpHash,
          expiresAt,
          isUsed: false,
          attempts: 0,
          maxAttempts: 5
        }
      });
      console.log(`[OTP] OTP saved successfully`);
    } catch (dbErr) {
      console.log(`[OTP ERROR] Database save failed: ${dbErr.message}`);
      throw dbErr;
    }

    // Send email using existing email service
    console.log(`[OTP] Sending OTP email...`);
    try {
      const { sendOtpEmail } = await import('../../utils/emailService.js');
      await sendOtpEmail({
        to: normalizedEmail,
        otp,
        expiryMinutes: 5
      });
      console.log(`[OTP] Email sent successfully`);
    } catch (emailErr) {
      console.log(`[OTP ERROR] Email sending failed: ${emailErr.message}`);
      if (process.env.NODE_ENV !== 'production') {
        console.log(`[OTP DEV FALLBACK] OTP for ${normalizedEmail}: ${otp}`);
      } else {
        throw {
          status: 500,
          message: 'Failed to deliver OTP email. Please verify SMTP configuration.'
        };
      }
    }

    return {
      success: true,
      message: 'Verification code sent to your registered Gmail / corporate address.',
      cooldownSeconds: 60,
      expiresInSeconds: 300
    };
  }

  /**
   * Verify 6-digit OTP and login user
   */
  static async verifyOtp({ email, otp, requestedRole, ipAddress, userAgent }) {
    console.log(`[OTP] Verification request received`);
    const normalizedEmail = email.toLowerCase().trim();
    const cleanOtp = otp.toString().trim();

    const user = await prisma.user.findUnique({
      where: { email: normalizedEmail },
      include: {
        employee: {
          select: {
            id: true,
            employeeCode: true,
            status: true
          }
        },
        Company: {
          select: {
            id: true,
            companyCode: true,
            companyName: true,
            companySlug: true,
            logoUrl: true,
            status: true
          }
        }
      }
    });

    if (!user) {
      console.log(`[OTP ERROR] Account not found for verification`);
      throw { status: 400, message: 'Invalid verification code or email.' };
    }

    if (user.status !== UserStatuses.ACTIVE) {
      console.log(`[OTP ERROR] Account is inactive: ${maskEmail(user.email)}`);
      throw { status: 403, message: `Account is ${user.status.toLowerCase()}. Access denied.` };
    }

    // Find latest unused OTP
    const latestOtp = await prisma.otpCode.findFirst({
      where: {
        userId: user.id,
        isUsed: false
      },
      orderBy: { createdAt: 'desc' }
    });

    if (!latestOtp) {
      console.log(`[OTP ERROR] No active verification code found`);
      throw { status: 400, message: 'No active verification code found. Please request a new one.' };
    }

    // Check expiration
    if (new Date() > latestOtp.expiresAt) {
      console.log(`[OTP ERROR] OTP expired`);
      await prisma.otpCode.update({
        where: { id: latestOtp.id },
        data: { isUsed: true }
      });
      throw { status: 400, message: 'Verification code has expired. Please request a new one.' };
    }

    // Check attempt limit
    if (latestOtp.attempts >= latestOtp.maxAttempts) {
      console.log(`[OTP ERROR] Maximum attempts exceeded`);
      await prisma.otpCode.update({
        where: { id: latestOtp.id },
        data: { isUsed: true }
      });
      throw { status: 429, message: 'Too many incorrect attempts. Please request a new verification code.' };
    }

    // Verify OTP hash
    console.log(`[OTP] Checking OTP...`);
    const isMatch = await bcrypt.compare(cleanOtp, latestOtp.otpHash);
    if (!isMatch) {
      console.log(`[OTP ERROR] Invalid OTP`);
      const remainingAttempts = latestOtp.maxAttempts - (latestOtp.attempts + 1);
      await prisma.otpCode.update({
        where: { id: latestOtp.id },
        data: { attempts: { increment: 1 } }
      });
      throw {
        status: 400,
        message: remainingAttempts > 0
          ? `Invalid verification code. ${remainingAttempts} attempts remaining.`
          : 'Invalid verification code. Maximum attempts reached. Please request a new code.'
      };
    }

    console.log(`[OTP] OTP matched successfully`);

    // Enforce role-specific portal login security:
    this.validatePortalRole(user.role, requestedRole);

    // Mark OTP as used
    await prisma.otpCode.update({
      where: { id: latestOtp.id },
      data: { isUsed: true }
    });

    // Create an independent server-side Session for this tab
    const sessionData = await SessionService.createSession({
      userId: user.id,
      companyId: user.companyId,
      role: user.role,
      ipAddress,
      userAgent
    });

    const accessToken = sessionData.accessToken;
    const refreshToken = sessionData.refreshToken;

    // Save refresh token for backward compatibility with legacy token table
    await this.storeRefreshToken(user.id, refreshToken);

    // Update lastLoginAt
    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() }
    });

    console.log(`[OTP] Independent server-side session created: ${sessionData.sessionId}`);

    const { passwordHash, passwordResetToken, passwordResetExpiry, Company, ...safeUser } = user;
    safeUser.company = Company || null;
    safeUser.companySlug = Company?.companySlug || null;

    return {
      user: safeUser,
      accessToken,
      refreshToken,
      sessionId: sessionData.sessionId
    };
  }

  /**
   * List all users for CEO / HR Management, scoped strictly by Company ID
   */
  static async listUsers(companyId) {
    const where = companyId ? { companyId } : {};
    return prisma.user.findMany({
      where,
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        status: true,
        companyId: true,
        avatarUrl: true,
        lastLoginAt: true,
        createdAt: true,
        employee: {
          select: {
            id: true,
            employeeCode: true,
            department: {
              select: { id: true, name: true }
            },
            designation: {
              select: { id: true, title: true }
            }
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
  }

  /**
   * Update user role (CEO only, prevent self-demotion if last CEO)
   */
  static async updateUserRole({ actorUserId, targetUserId, newRole }) {
    if (!Object.values(UserRoles).includes(newRole)) {
      throw { status: 400, message: `Invalid role specified: ${newRole}` };
    }

    const targetUser = await prisma.user.findUnique({
      where: { id: targetUserId }
    });

    if (!targetUser) {
      throw { status: 404, message: 'Target user not found.' };
    }

    // Protection: Prevent removing the last active CEO account
    if (targetUser.role === UserRoles.CEO && newRole !== UserRoles.CEO) {
      const activeCeosCount = await prisma.user.count({
        where: { role: UserRoles.CEO, status: UserStatuses.ACTIVE }
      });
      if (activeCeosCount <= 1) {
        throw { status: 400, message: 'Security restriction: Cannot demote the last remaining active CEO account.' };
      }
    }

    // Protection: Users cannot modify their own role directly
    if (actorUserId === targetUserId) {
      throw { status: 400, message: 'Security violation: You cannot modify your own role.' };
    }

    const updatedUser = await prisma.user.update({
      where: { id: targetUserId },
      data: { role: newRole },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        status: true
      }
    });

    // Sync role change to corresponding Employee record if exists
    try {
      const employee = await prisma.employee.findUnique({
        where: { userId: targetUserId }
      });
      if (employee) {
        const empUpdateData = { updatedAt: new Date() };

        // If promoted to CEO, ensure employeeCode reflects CEO- prefix, Executive Leadership dept and CEO designation
        if (newRole === UserRoles.CEO) {
          if (!employee.employeeCode.startsWith('CEO-')) {
            const ceoCount = await prisma.employee.count({
              where: { employeeCode: { startsWith: 'CEO-' } }
            });
            empUpdateData.employeeCode = `CEO-${String(ceoCount + 1).padStart(4, '0')}`;
          }

          // Link to Executive Leadership department and CEO designation if available
          const execDept = await prisma.department.findFirst({
            where: {
              companyId: targetUser.companyId || undefined,
              name: { contains: 'Executive Leadership', mode: 'insensitive' }
            }
          });
          const ceoDesig = await prisma.designation.findFirst({
            where: {
              companyId: targetUser.companyId || undefined,
              title: { contains: 'Chief Executive Officer', mode: 'insensitive' }
            }
          });

          if (execDept) empUpdateData.departmentId = execDept.id;
          if (ceoDesig) empUpdateData.designationId = ceoDesig.id;
        }

        await prisma.employee.update({
          where: { id: employee.id },
          data: empUpdateData
        });
      }
    } catch (syncErr) {
      console.warn('[UserAccounts Sync] Notice updating employee:', syncErr.message);
    }

    return updatedUser;
  }

  /**
   * Return permission matrix
   */
  static getPermissionsMatrix() {
    return getAllRolePermissionsMap();
  }

  /**
   * Update role permissions
   */
  static updateRolePermissions({ actorUserId, role, permissions }) {
    return updateRolePermissions(role, permissions);
  }

  /**
   * Request / Send 6-digit OTP for Public SaaS Company Registration
   */
  static async registerCompanyRequest({ companyName, ceoName, email }) {
    const normalizedEmail = email.toLowerCase().trim();
    const cleanCompanyName = companyName.trim();
    const cleanCeoName = ceoName.trim();

    // Prevent duplicate registration if this email already registered as CEO of an existing active company
    const existingCeo = await prisma.user.findFirst({
      where: {
        email: normalizedEmail,
        role: UserRoles.CEO
      },
      include: {
        Company: true
      }
    });

    if (existingCeo && (existingCeo.Company || existingCeo.companyId)) {
      const existingName = existingCeo.Company?.companyName || 'your company';
      throw {
        status: 400,
        message: `An active company (${existingName}) is already registered under this CEO email. Please log in instead.`
      };
    }

    // Check resend cooldown (60 seconds)
    const recentOtp = await prisma.companyRegistrationOtp.findFirst({
      where: {
        email: normalizedEmail,
        createdAt: {
          gte: new Date(Date.now() - 60 * 1000)
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    if (recentOtp) {
      const waitTime = Math.ceil((recentOtp.createdAt.getTime() + 60 * 1000 - Date.now()) / 1000);
      throw {
        status: 429,
        message: `Please wait ${waitTime > 0 ? waitTime : 1} seconds before requesting a new registration code.`
      };
    }

    // Invalidate prior unused OTPs for this email
    await prisma.companyRegistrationOtp.updateMany({
      where: {
        email: normalizedEmail,
        isUsed: false
      },
      data: { isUsed: true }
    });

    // Generate cryptographically secure 6-digit OTP
    const otp = crypto.randomInt(100000, 1000000).toString();
    const otpHash = await bcrypt.hash(otp, 10);
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

    // Store in CompanyRegistrationOtp table
    await prisma.companyRegistrationOtp.create({
      data: {
        email: normalizedEmail,
        companyName: cleanCompanyName,
        ceoName: cleanCeoName,
        otpHash,
        expiresAt,
        isUsed: false,
        attempts: 0,
        maxAttempts: 5
      }
    });

    // Support optional DEV debug output
    if (process.env.NODE_ENV === 'development' && process.env.DEBUG_OTP === 'true') {
      console.log(`[COMPANY SIGNUP OTP] (DEV DEBUG ONLY) Email: ${normalizedEmail}, OTP: ${otp}`);
    }

    // Deliver via email
    try {
      const { sendSignupOtpEmail } = await import('../../utils/emailService.js');
      await sendSignupOtpEmail({
        to: normalizedEmail,
        otp,
        companyName: cleanCompanyName,
        ceoName: cleanCeoName,
        expiryMinutes: 5
      });
    } catch (err) {
      console.error('[COMPANY SIGNUP OTP ERROR] Email sending failed:', err.message);
      // Fallback: If SMTP fails in dev environment, log warning but don't crash registration
      if (process.env.NODE_ENV !== 'development') {
        throw {
          status: 500,
          message: 'Failed to deliver verification code. Please check email configuration.'
        };
      }
    }

    return {
      success: true,
      message: `Verification code sent to ${normalizedEmail}. Please enter the 6-digit code to activate your company.`,
      cooldownSeconds: 60,
      expiresInSeconds: 300
    };
  }

  /**
   * Verify Signup OTP and create Company + CEO account in one transaction
   */
  static async verifyCompanyRegistration({ email, otp, ipAddress, userAgent }) {
    const normalizedEmail = email.toLowerCase().trim();
    const cleanOtp = otp.toString().trim();

    const latestOtp = await prisma.companyRegistrationOtp.findFirst({
      where: {
        email: normalizedEmail,
        isUsed: false
      },
      orderBy: { createdAt: 'desc' }
    });

    if (!latestOtp) {
      throw { status: 400, message: 'No active registration code found. Please submit your registration details again.' };
    }

    // Check expiry
    if (new Date() > latestOtp.expiresAt) {
      await prisma.companyRegistrationOtp.update({
        where: { id: latestOtp.id },
        data: { isUsed: true }
      });
      throw { status: 400, message: 'Registration code has expired. Please request a new code.' };
    }

    // Check attempts limit
    if (latestOtp.attempts >= latestOtp.maxAttempts) {
      await prisma.companyRegistrationOtp.update({
        where: { id: latestOtp.id },
        data: { isUsed: true }
      });
      throw { status: 429, message: 'Too many incorrect attempts. Please request a new registration code.' };
    }

    // Verify hash
    const isMatch = await bcrypt.compare(cleanOtp, latestOtp.otpHash);
    if (!isMatch) {
      const remainingAttempts = latestOtp.maxAttempts - (latestOtp.attempts + 1);
      await prisma.companyRegistrationOtp.update({
        where: { id: latestOtp.id },
        data: { attempts: { increment: 1 } }
      });
      throw {
        status: 400,
        message: remainingAttempts > 0
          ? `Invalid verification code. ${remainingAttempts} attempts remaining.`
          : 'Invalid verification code. Maximum attempts reached. Please request a new code.'
      };
    }

    // Mark OTP used
    await prisma.companyRegistrationOtp.update({
      where: { id: latestOtp.id },
      data: { isUsed: true }
    });

    // Create Company and CEO account atomically in one transaction
    const companyName = latestOtp.companyName;
    const ceoName = latestOtp.ceoName;

    // Generate Company Slug
    let baseSlug = companyName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') || 'company';
    let companySlug = baseSlug;
    let counter = 1;
    while (await prisma.company.findUnique({ where: { companySlug } })) {
      companySlug = `${baseSlug}-${counter++}`;
    }

    // Parse CEO first and last name
    const nameParts = ceoName.split(' ');
    const firstName = nameParts[0] || 'CEO';
    const lastName = nameParts.slice(1).join(' ') || 'Executive';

    let registeredUser = null;
    let registeredCompany = null;

    const transactionResult = await prisma.$transaction(async (tx) => {
      // Generate concurrency-safe Company Code from sequence
      const seqResult = await tx.$queryRawUnsafe(`SELECT nextval('company_code_seq') as seq;`);
      const seqNum = Number(seqResult[0].seq);
      const companyCode = `FT-COMP-${String(seqNum).padStart(4, '0')}`;

      // 1. Create Company
      const newCompany = await tx.company.create({
        data: {
          companyCode,
          companyName,
          companySlug,
          email: normalizedEmail,
          status: 'ACTIVE',
          currency: 'INR',
          timeZone: 'Asia/Kolkata'
        }
      });

      // 2. Check if user already exists or create new CEO user
      let ceoUser = await tx.user.findUnique({
        where: { email: normalizedEmail }
      });

      const randomPassword = crypto.randomBytes(16).toString('hex');
      const passwordHash = await bcrypt.hash(randomPassword, SALT_ROUNDS);

      if (ceoUser) {
        ceoUser = await tx.user.update({
          where: { id: ceoUser.id },
          data: {
            role: UserRoles.CEO,
            companyId: newCompany.id,
            status: UserStatuses.ACTIVE
          }
        });
      } else {
        ceoUser = await tx.user.create({
          data: {
            email: normalizedEmail,
            passwordHash,
            firstName,
            lastName,
            role: UserRoles.CEO,
            status: UserStatuses.ACTIVE,
            companyId: newCompany.id
          }
        });
      }

      // 3. Create or update Employee profile for CEO
      let ceoEmployee = await tx.employee.findUnique({
        where: { userId: ceoUser.id }
      });

      if (!ceoEmployee) {
        // For each new company, the initial CEO starts at CEO-0001 (or next CEO sequence for this company)
        const ceoCount = await tx.employee.count({
          where: {
            companyId: newCompany.id,
            employeeCode: { startsWith: 'CEO-' }
          }
        });
        const ceoSuffix = String(ceoCount + 1).padStart(4, '0');
        const ceoEmployeeCode = `CEO-${ceoSuffix}`;

        ceoEmployee = await tx.employee.create({
          data: {
            userId: ceoUser.id,
            employeeCode: ceoEmployeeCode,
            companyId: newCompany.id,
            dateOfJoining: new Date(),
            status: 'ACTIVE',
            employmentType: 'FULL_TIME'
          }
        });
      } else {
        await tx.employee.update({
          where: { id: ceoEmployee.id },
          data: { companyId: newCompany.id }
        });
      }

      // 4. Seed initial default work schedule for the new company
      await tx.workSchedule.create({
        data: {
          companyId: newCompany.id,
          name: `General Corporate Shift (${newCompany.companyCode})`,
          startTime: '09:00',
          endTime: '18:00',
          gracePeriod: 15,
          breakMinutes: 60,
          workingDays: 'Monday,Tuesday,Wednesday,Thursday,Friday'
        }
      });

      // 5. Seed default department (Executive Leadership)
      const execDept = await tx.department.create({
        data: {
          companyId: newCompany.id,
          name: `Executive Leadership (${newCompany.companyCode})`,
          code: `EXEC-${newCompany.companyCode}`,
          description: 'C-Suite and Executive Direction',
          status: 'ACTIVE'
        }
      });

      // 6. Seed default designation (Chief Executive Officer)
      await tx.designation.create({
        data: {
          companyId: newCompany.id,
          departmentId: execDept.id,
          title: 'Chief Executive Officer',
          code: `CEO-${newCompany.companyCode}`,
          description: 'Chief Executive Officer',
          status: 'ACTIVE'
        }
      });

      return {
        company: newCompany,
        user: ceoUser,
        employee: ceoEmployee
      };
    });

    // Create server-side session for newly registered CEO
    const sessionData = await SessionService.createSession({
      userId: transactionResult.user.id,
      companyId: transactionResult.company.id,
      role: UserRoles.CEO,
      ipAddress,
      userAgent
    });

    const accessToken = sessionData.accessToken;
    const refreshToken = sessionData.refreshToken;

    await this.storeRefreshToken(transactionResult.user.id, refreshToken);

    const redirectPath = `/${transactionResult.company.companySlug}/ceo/dashboard`;

    return {
      success: true,
      message: `Company ${transactionResult.company.companyName} registered successfully! Welcome, ${ceoName}.`,
      data: {
        company: transactionResult.company,
        user: {
          id: transactionResult.user.id,
          email: transactionResult.user.email,
          firstName: transactionResult.user.firstName,
          lastName: transactionResult.user.lastName,
          role: transactionResult.user.role,
          companyId: transactionResult.company.id,
          company: transactionResult.company
        },
        accessToken,
        refreshToken,
        redirectPath
      }
    };
  }
}

