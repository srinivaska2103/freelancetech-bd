import jwt from 'jsonwebtoken';
import { config } from '../config/index.js';
import prisma, { tenantStorage } from '../config/prisma.js';
import { UserStatuses } from '../utils/constants.js';

export const authenticate = async (req, res, next) => {
  try {
    let token = null;
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1];
    } else if (req.query && req.query.token) {
      // Support query token for direct file downloads / PDF receipts in browser tabs
      token = req.query.token;
    } else if (req.cookies && req.cookies.accessToken) {
      token = req.cookies.accessToken;
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required. Bearer token missing.'
      });
    }
    let decoded;

    try {
      decoded = jwt.verify(token, config.jwt.accessSecret);
    } catch (err) {
      if (err.name === 'TokenExpiredError') {
        return res.status(401).json({
          success: false,
          code: 'TOKEN_EXPIRED',
          message: 'Access token expired. Please refresh your token.'
        });
      }
      return res.status(401).json({
        success: false,
        message: 'Invalid access token.'
      });
    }

    // Optional session validation if access token was issued with sid claim
    if (decoded.sid) {
      const activeSession = await prisma.session.findUnique({
        where: { id: decoded.sid }
      });
      if (activeSession && activeSession.isRevoked) {
        return res.status(401).json({
          success: false,
          code: 'SESSION_REVOKED',
          message: 'Your session has been logged out or revoked. Please log in again.'
        });
      }
    }

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId || decoded.sub },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        status: true,
        avatarUrl: true,
        companyId: true,
        Company: {
          select: {
            id: true,
            companyCode: true,
            companyName: true,
            companySlug: true,
            status: true,
            logoUrl: true,
            currency: true,
            timeZone: true
          }
        },
        lastLoginAt: true,
        createdAt: true,
        updatedAt: true,
        employee: {
          select: {
            id: true,
            employeeCode: true,
            departmentId: true,
            designationId: true,
            employmentType: true,
            status: true,
            department: { select: { id: true, name: true } },
            designation: { select: { id: true, title: true } }
          }
        }
      }
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User belonging to this token no longer exists.'
      });
    }

    if (user.status !== UserStatuses.ACTIVE) {
      return res.status(403).json({
        success: false,
        message: `Account is ${user.status.toLowerCase()}. Access denied.`
      });
    }

    const companyObj = user.Company;
    if (companyObj && companyObj.status !== 'ACTIVE') {
      return res.status(403).json({
        success: false,
        message: `Company account is ${companyObj.status.toLowerCase()}. Access denied.`
      });
    }

    const activeCompanyId = user.companyId || companyObj?.id;
    req.user = {
      ...user,
      company: companyObj
    };
    req.companyId = activeCompanyId;
    req.company = companyObj;

    // Run the rest of the request within this tenant's isolated storage context
    tenantStorage.run({ companyId: activeCompanyId }, () => {
      next();
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Authentication error.',
      error: error.message
    });
  }
};
