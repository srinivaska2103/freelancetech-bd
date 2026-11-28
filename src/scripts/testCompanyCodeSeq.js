import prisma from '../config/prisma.js';

async function main() {
  const result = await prisma.$queryRawUnsafe(`
    SELECT nextval('company_code_seq') as seq;
  `);
  const seqNum = Number(result[0].seq);
  const code = `FT-COMP-${String(seqNum).padStart(4, '0')}`;
  console.log('Generated code:', code);
}

main().catch(console.error).finally(() => prisma.$disconnect());
