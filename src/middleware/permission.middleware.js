import { getRolePermissions } from '../config/permissions.js';

/**
 * Action-level permission check middleware
 * Usage: checkPermission('employees:create')
 */
export const checkPermission = (requiredPermission) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required.'
      });
    }

    // CEO and ADMIN have full system clearance across all actions
    if (req.user.role === 'CEO' || req.user.role === 'ADMIN') {
      return next();
    }

    const userPerms = getRolePermissions(req.user.role);
    if (!userPerms.includes(requiredPermission)) {
      return res.status(403).json({
        success: false,
        code: 'FORBIDDEN_ACTION',
        message: `Action denied. Required permission: [${requiredPermission}]. Contact CEO for elevated access.`
      });
    }

    next();
  };
};

/**
 * Multi-permission OR check
 * Usage: checkAnyPermission('projects:view', 'tasks:view')
 */
export const checkAnyPermission = (...permissions) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required.'
      });
    }

    if (req.user.role === 'CEO' || req.user.role === 'ADMIN') {
      return next();
    }

    const userPerms = getRolePermissions(req.user.role);
    const hasAny = permissions.some((p) => userPerms.includes(p));

    if (!hasAny) {
      return res.status(403).json({
        success: false,
        code: 'FORBIDDEN_ACTION',
        message: `Action denied. Insufficient permissions for this resource.`
      });
    }

    next();
  };
};

