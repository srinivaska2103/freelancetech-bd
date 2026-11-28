import crypto from 'crypto';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../config/prisma.js';
import { config } from '../config/index.js';

const SALT_ROUNDS = 10;

export class SessionService {
  /**
   * Create an independent server-side session for a successful login
   */
  static async createSession({
    userId,
    companyId,
    role,
    deviceInfo = null,
    ipAddress = null,
    userAgent = null,
    tokenFamilyId = null
  }) {
    // Generate fresh refresh token
    const refreshTokenRaw = crypto.randomBytes(40).toString('hex');
    const refreshTokenHash = await bcrypt.hash(refreshTokenRaw, SALT_ROUNDS);

    // Refresh token valid for 7 days
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    // Create session record in database
    const session = await prisma.session.create({
      data: {
        userId,
        companyId,
        role,
        refreshTokenHash,
        tokenFamilyId: tokenFamilyId || crypto.randomUUID(),
        deviceInfo,
        ipAddress,
        userAgent,
        expiresAt,
        isRevoked: false
      }
    });

    // Generate JWT access token identifying: sub, companyId, role, sid
    const accessPayload = {
      sub: userId,
      userId,
      companyId,
      role,
      sid: session.id
    };

    const accessToken = jwt.sign(accessPayload, config.jwt.accessSecret, {
      expiresIn: config.jwt.accessExpiresIn || '15m'
    });

    return {
      sessionId: session.id,
      accessToken,
      refreshToken: `${session.id}.${refreshTokenRaw}`
    };
  }

  /**
   * Validate and rotate refresh token for an independent tab session
   */
  static async rotateSession({ refreshToken, ipAddress = null, userAgent = null }) {
    if (!refreshToken || typeof refreshToken !== 'string' || !refreshToken.includes('.')) {
      throw { status: 400, message: 'Invalid refresh credential format.' };
    }

    const [sessionId, rawToken] = refreshToken.split('.');
    if (!sessionId || !rawToken) {
      throw { status: 400, message: 'Malformed refresh token.' };
    }

    const session = await prisma.session.findUnique({
      where: { id: sessionId },
      include: {
        User: true,
        Company: true
      }
    });

    if (!session) {
      throw { status: 401, message: 'Session not found. Please log in again.' };
    }

    // Reuse detection: If session was already revoked, someone may be attempting token replay
    if (session.isRevoked) {
      // Invalidate the entire token family for safety
      await prisma.session.updateMany({
        where: { tokenFamilyId: session.tokenFamilyId },
        data: { isRevoked: true }
      });
      throw {
        status: 401,
        message: 'Security warning: Refresh token reuse detected. Session terminated.'
      };
    }

    // Check expiration
    if (new Date() > session.expiresAt) {
      await prisma.session.update({
        where: { id: session.id },
        data: { isRevoked: true }
      });
      throw { status: 401, message: 'Session expired. Please log in again.' };
    }

    // Verify token hash
    const isValid = await bcrypt.compare(rawToken, session.refreshTokenHash);
    if (!isValid) {
      // Failed token check: revoke session
      await prisma.session.update({
        where: { id: session.id },
        data: { isRevoked: true }
      });
      throw { status: 401, message: 'Invalid refresh token.' };
    }

    // Check User and Company status
    if (session.User.status !== 'ACTIVE') {
      throw { status: 403, message: `Account is ${session.User.status.toLowerCase()}.` };
    }
    if (session.Company && session.Company.status !== 'ACTIVE') {
      throw { status: 403, message: `Company is ${session.Company.status.toLowerCase()}.` };
    }

    // Revoke current session row as part of rotation
    await prisma.session.update({
      where: { id: session.id },
      data: { isRevoked: true, lastActiveAt: new Date() }
    });

    // Create successor session within same token family (maintains independent tab session)
    return this.createSession({
      userId: session.userId,
      companyId: session.companyId,
      role: session.role,
      deviceInfo: session.deviceInfo,
      ipAddress: ipAddress || session.ipAddress,
      userAgent: userAgent || session.userAgent,
      tokenFamilyId: session.tokenFamilyId
    });
  }

  /**
   * Revoke single tab session
   */
  static async revokeSession(sessionId) {
    if (!sessionId) return false;
    try {
      await prisma.session.updateMany({
        where: { id: sessionId },
        data: { isRevoked: true }
      });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Revoke all sessions for a user (e.g. Log out from all devices)
   */
  static async revokeAllUserSessions(userId) {
    if (!userId) return false;
    await prisma.session.updateMany({
      where: { userId },
      data: { isRevoked: true }
    });
    return true;
  }
}
