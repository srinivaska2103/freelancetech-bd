import { PrismaClient } from '@prisma/client';
import { AsyncLocalStorage } from 'async_hooks';

/**
 * AsyncLocalStorage holds the request-scoped tenant context (companyId)
 * Automatically propagated through all async calls, promises, and services.
 */
export const tenantStorage = new AsyncLocalStorage();

const basePrisma = new PrismaClient({
  log: ['error']
});

const tenantModels = [
  'user',
  'employee',
  'department',
  'designation',
  'client',
  'lead',
  'quotation',
  'clientOnboarding',
  'project',
  'task',
  'payment',
  'refund',
  'invoice',
  'creditNote',
  'expense',
  'attendance',
  'leaveType',
  'leaveRequest',
  'payroll',
  'holiday',
  'workSchedule',
  'salaryStructure',
  'announcement',
  'notification',
  'emailTemplate',
  'activityLog',
  'customReport',
  'scheduledReport',
  'conversation',
  'chatMessage',
  'projectTeam',
  'projectAssignment'
];

const queryExtension = {};
for (const model of tenantModels) {
  queryExtension[model] = {
    async $allOperations({ model, operation, args, query }) {
      const store = tenantStorage.getStore();
      const companyId = store?.companyId;

      // If no tenant context active (e.g. public health check, registration OTP verification), run unconstrained
      if (!companyId) {
        return query(args);
      }

      // Automatically scope query operations by companyId
      if (['findFirst', 'findMany', 'count', 'aggregate', 'groupBy'].includes(operation)) {
        args.where = {
          ...args.where,
          companyId
        };
      }

      // Automatically inject companyId on create
      if (operation === 'create') {
        args.data = {
          ...args.data,
          companyId
        };
      }

      // Automatically inject companyId on createMany
      if (operation === 'createMany' && args.data) {
        if (Array.isArray(args.data)) {
          args.data = args.data.map((item) => ({ ...item, companyId }));
        } else {
          args.data = { ...args.data, companyId };
        }
      }

      // Ensure update / delete cannot touch other tenants
      if (['updateMany', 'deleteMany'].includes(operation)) {
        args.where = {
          ...args.where,
          companyId
        };
      }

      return query(args);
    }
  };
}

const prisma = basePrisma.$extends({
  query: queryExtension
});

export default prisma;
