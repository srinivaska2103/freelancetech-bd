import prisma from '../config/prisma.js';

async function main() {
  // Test raw query
  const res = await prisma.$queryRaw`SELECT 1 as connected`;
  console.log('Database connected successfully:', res);
}

main().catch(console.error).finally(() => prisma.$disconnect());
