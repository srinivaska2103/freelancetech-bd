/**
 * Freelance Tech Business Suite - Centralized Permission & Role Matrix
 * Format: module:action
 */

export const PERMISSIONS = {
  // CEO & Org Administration
  ROLES_VIEW: 'roles:view',
  ROLES_MANAGE: 'roles:manage',
  USERS_VIEW: 'users:view',
  USERS_MANAGE: 'users:manage',
  AUDIT_VIEW: 'audit:view',

  // Clients & CRM
  CLIENTS_VIEW: 'clients:view',
  CLIENTS_CREATE: 'clients:create',
  CLIENTS_UPDATE: 'clients:update',
  CLIENTS_DELETE: 'clients:delete',
  LEADS_VIEW: 'leads:view',
  LEADS_MANAGE: 'leads:manage',
  QUOTATIONS_VIEW: 'quotations:view',
  QUOTATIONS_CREATE: 'quotations:create',
  QUOTATIONS_APPROVE: 'quotations:approve',

  // Projects & Tasks
  PROJECTS_VIEW: 'projects:view',
  PROJECTS_CREATE: 'projects:create',
  PROJECTS_UPDATE: 'projects:update',
  PROJECTS_DELETE: 'projects:delete',
  PROJECTS_ASSIGN: 'projects:assign',
  TASKS_VIEW: 'tasks:view',
  TASKS_CREATE: 'tasks:create',
  TASKS_UPDATE: 'tasks:update',
  TASKS_DELETE: 'tasks:delete',
  TASKS_ASSIGN: 'tasks:assign',
  MILESTONES_VIEW: 'milestones:view',
  MILESTONES_MANAGE: 'milestones:manage',

  // Finance & Accounting
  PAYMENTS_VIEW: 'payments:view',
  PAYMENTS_CREATE: 'payments:create',
  PAYMENTS_ALLOCATE: 'payments:allocate',
  REFUNDS_VIEW: 'refunds:view',
  REFUNDS_CREATE: 'refunds:create',
  REFUNDS_APPROVE: 'refunds:approve',
  INVOICES_VIEW: 'invoices:view',
  INVOICES_CREATE: 'invoices:create',
  INVOICES_UPDATE: 'invoices:update',
  EXPENSES_VIEW: 'expenses:view',
  EXPENSES_CREATE: 'expenses:create',
  EXPENSES_APPROVE: 'expenses:approve',
  EXPENSES_PAY: 'expenses:pay',
  FINANCE_REPORTS_VIEW: 'finance_reports:view',

  // HR & Workforce
  EMPLOYEES_VIEW: 'employees:view',
  EMPLOYEES_CREATE: 'employees:create',
  EMPLOYEES_UPDATE: 'employees:update',
  EMPLOYEES_DELETE: 'employees:delete',
  DEPARTMENTS_MANAGE: 'departments:manage',
  DESIGNATIONS_MANAGE: 'designations:manage',
  ATTENDANCE_VIEW_ALL: 'attendance:view_all',
  ATTENDANCE_VIEW_TEAM: 'attendance:view_team',
  ATTENDANCE_MARK: 'attendance:mark',
  ATTENDANCE_CORRECT: 'attendance:correct',
  LEAVE_VIEW_ALL: 'leave:view_all',
  LEAVE_VIEW_TEAM: 'leave:view_team',
  LEAVE_APPLY: 'leave:apply',
  LEAVE_APPROVE: 'leave:approve',
  PAYROLL_VIEW: 'payroll:view',
  PAYROLL_PREPARE: 'payroll:prepare',
  PAYROLL_APPROVE: 'payroll:approve',
  PAYROLL_PAY: 'payroll:pay',
  HR_REPORTS_VIEW: 'hr_reports:view',

  // Employee Self-Service
  SELF_PROFILE_VIEW: 'self:profile_view',
  SELF_ATTENDANCE: 'self:attendance',
  SELF_LEAVE: 'self:leave',
  SELF_PAYSLIPS: 'self:payslips',
  SELF_DOCUMENTS: 'self:documents',
  SELF_TASKS: 'self:tasks',

  // Reports & Analytics
  REPORTS_EXECUTIVE: 'reports:executive',
  REPORTS_EXPORT: 'reports:export'
};

export const ROLE_DEFAULT_PERMISSIONS = {
  CEO: Object.values(PERMISSIONS),

  HR_MANAGER: [
    PERMISSIONS.EMPLOYEES_VIEW,
    PERMISSIONS.EMPLOYEES_CREATE,
    PERMISSIONS.EMPLOYEES_UPDATE,
    PERMISSIONS.DEPARTMENTS_MANAGE,
    PERMISSIONS.DESIGNATIONS_MANAGE,
    PERMISSIONS.ATTENDANCE_VIEW_ALL,
    PERMISSIONS.ATTENDANCE_MARK,
    PERMISSIONS.ATTENDANCE_CORRECT,
    PERMISSIONS.LEAVE_VIEW_ALL,
    PERMISSIONS.LEAVE_APPLY,
    PERMISSIONS.LEAVE_APPROVE,
    PERMISSIONS.PAYROLL_VIEW,
    PERMISSIONS.PAYROLL_PREPARE,
    PERMISSIONS.HR_REPORTS_VIEW,
    PERMISSIONS.SELF_PROFILE_VIEW,
    PERMISSIONS.SELF_ATTENDANCE,
    PERMISSIONS.SELF_LEAVE,
    PERMISSIONS.SELF_PAYSLIPS,
    PERMISSIONS.SELF_DOCUMENTS,
    PERMISSIONS.USERS_VIEW
  ],

  FINANCE_MANAGER: [
    PERMISSIONS.PAYMENTS_VIEW,
    PERMISSIONS.PAYMENTS_CREATE,
    PERMISSIONS.PAYMENTS_ALLOCATE,
    PERMISSIONS.REFUNDS_VIEW,
    PERMISSIONS.REFUNDS_CREATE,
    PERMISSIONS.INVOICES_VIEW,
    PERMISSIONS.INVOICES_CREATE,
    PERMISSIONS.INVOICES_UPDATE,
    PERMISSIONS.EXPENSES_VIEW,
    PERMISSIONS.EXPENSES_CREATE,
    PERMISSIONS.EXPENSES_APPROVE,
    PERMISSIONS.EXPENSES_PAY,
    PERMISSIONS.FINANCE_REPORTS_VIEW,
    PERMISSIONS.PAYROLL_VIEW,
    PERMISSIONS.PAYROLL_PAY,
    PERMISSIONS.SELF_PROFILE_VIEW,
    PERMISSIONS.SELF_ATTENDANCE,
    PERMISSIONS.SELF_LEAVE,
    PERMISSIONS.SELF_PAYSLIPS
  ],

  PROJECT_MANAGER: [
    PERMISSIONS.PROJECTS_VIEW,
    PERMISSIONS.PROJECTS_CREATE,
    PERMISSIONS.PROJECTS_UPDATE,
    PERMISSIONS.PROJECTS_ASSIGN,
    PERMISSIONS.TASKS_VIEW,
    PERMISSIONS.TASKS_CREATE,
    PERMISSIONS.TASKS_UPDATE,
    PERMISSIONS.TASKS_ASSIGN,
    PERMISSIONS.MILESTONES_VIEW,
    PERMISSIONS.MILESTONES_MANAGE,
    PERMISSIONS.CLIENTS_VIEW,
    PERMISSIONS.EXPENSES_CREATE,
    PERMISSIONS.SELF_PROFILE_VIEW,
    PERMISSIONS.SELF_ATTENDANCE,
    PERMISSIONS.SELF_LEAVE,
    PERMISSIONS.SELF_TASKS
  ],

  TEAM_LEADER: [
    PERMISSIONS.PROJECTS_VIEW,
    PERMISSIONS.TASKS_VIEW,
    PERMISSIONS.TASKS_CREATE,
    PERMISSIONS.TASKS_UPDATE,
    PERMISSIONS.TASKS_ASSIGN,
    PERMISSIONS.MILESTONES_VIEW,
    PERMISSIONS.ATTENDANCE_VIEW_TEAM,
    PERMISSIONS.LEAVE_VIEW_TEAM,
    PERMISSIONS.SELF_PROFILE_VIEW,
    PERMISSIONS.SELF_ATTENDANCE,
    PERMISSIONS.SELF_LEAVE,
    PERMISSIONS.SELF_TASKS
  ],

  EMPLOYEE: [
    PERMISSIONS.SELF_PROFILE_VIEW,
    PERMISSIONS.SELF_ATTENDANCE,
    PERMISSIONS.SELF_LEAVE,
    PERMISSIONS.SELF_PAYSLIPS,
    PERMISSIONS.SELF_DOCUMENTS,
    PERMISSIONS.SELF_TASKS,
    PERMISSIONS.TASKS_VIEW,
    PERMISSIONS.PROJECTS_VIEW
  ]
};

// Mutable runtime permission overrides (configurable by CEO without schema breakage)
let dynamicOverrides = {};

export function getRolePermissions(role) {
  if (role === 'CEO') return Object.values(PERMISSIONS);
  const base = ROLE_DEFAULT_PERMISSIONS[role] || [];
  const overrides = dynamicOverrides[role];
  if (overrides) {
    return overrides;
  }
  return base;
}

export function updateRolePermissions(role, permissions) {
  if (role === 'CEO') {
    throw new Error('CEO permissions cannot be restricted.');
  }
  dynamicOverrides[role] = Array.isArray(permissions) ? [...permissions] : [];
  return dynamicOverrides[role];
}

export function getAllRolePermissionsMap() {
  const result = {};
  for (const role of Object.keys(ROLE_DEFAULT_PERMISSIONS)) {
    result[role] = getRolePermissions(role);
  }
  return result;
}

