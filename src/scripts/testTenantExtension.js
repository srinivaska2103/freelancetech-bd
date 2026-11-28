import prisma from '../config/prisma.js';
import { AsyncLocalStorage } from 'async_hooks';

export const tenantStorage = new AsyncLocalStorage();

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

      if (!companyId) {
        return query(args);
      }

      // Automatically scope find operations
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
          args.data = args.data.map(item => ({ ...item, companyId }));
        } else {
          args.data = { ...args.data, companyId };
        }
      }

      // Ensure update / delete / updateMany / deleteMany cannot touch other tenants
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

const extendedPrisma = prisma.$extends({
  query: queryExtension
});

async function main() {
  const companyA = '68a0406f-90a0-47a8-a030-c9ef11282518'; // Freelance Tech
  const companyB = '0aaf71cb-3781-40e7-a2f4-4bd31b38349e'; // Srini

  await tenantStorage.run({ companyId: companyA }, async () => {
    const users = await extendedPrisma.user.findMany();
    console.log(`[Tenant Freelance Tech] Users returned: ${users.length}`);
  });

  await tenantStorage.run({ companyId: companyB }, async () => {
    const users = await extendedPrisma.user.findMany();
    console.log(`[Tenant Srini] Users returned: ${users.length} (${users[0]?.email})`);
  });
}

main().catch(console.error).finally(() => prisma.$disconnect());
