import prisma from '../config/prisma.js';

async function main() {
  // Test Prisma Client extension with companyId scoping
  const companyA = '68a0406f-90a0-47a8-a030-c9ef11282518'; // Freelance Tech
  const companyB = '0aaf71cb-3781-40e7-a2f4-4bd31b38349e'; // Srini

  const usersA = await prisma.user.findMany({ where: { companyId: companyA } });
  const usersB = await prisma.user.findMany({ where: { companyId: companyB } });

  console.log(`Freelance Tech users: ${usersA.length}`);
  console.log(`Srini company users: ${usersB.length}`);
  console.log('Srini users:', usersB.map(u => ({ email: u.email, role: u.role, companyId: u.companyId })));
}

main().catch(console.error).finally(() => prisma.$disconnect());
