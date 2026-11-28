import prisma from '../config/prisma.js';

/**
 * Tenant Isolation Middleware
 * Resolves authenticated tenant (Company ID), verifies Company status,
 * and attaches req.companyId and req.company to the Express request object.
 */
export const requireTenant = async (req, res, next) => {
  try {
    // 1. Resolve companyId from authenticated user
    let companyId = req.user?.companyId;

    // 2. If user doesn't have companyId on the payload, retrieve from DB or header/session
    if (!companyId && req.user?.id) {
      const user = await prisma.user.findUnique({
        where: { id: req.user.id },
        select: { companyId: true }
      });
      companyId = user?.companyId;
    }

    if (!companyId) {
      return res.status(403).json({
        success: false,
        message: 'Tenant context missing. User is not assigned to any registered company.'
      });
    }

    // 3. Verify company exists and is active
    const company = await prisma.company.findUnique({
      where: { id: companyId },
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
    });

    if (!company) {
      return res.status(404).json({
        success: false,
        message: 'Assigned company not found or deactivated.'
      });
    }

    if (company.status !== 'ACTIVE') {
      return res.status(403).json({
        success: false,
        message: `Company account is ${company.status.toLowerCase()}. Access restricted.`
      });
    }

    // 4. Attach tenant context to request
    req.companyId = company.id;
    req.company = company;

    next();
  } catch (error) {
    console.error('requireTenant middleware error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to resolve tenant context.'
    });
  }
};

/**
 * Scopes Prisma where clause with authenticated companyId
 * Ensures no cross-tenant data leakage or IDOR
 */
export const withTenant = (req, whereClause = {}) => {
  if (!req.companyId) {
    throw new Error('Tenant context (req.companyId) is required for tenant-scoped operations.');
  }
  return {
    ...whereClause,
    companyId: req.companyId
  };
};
