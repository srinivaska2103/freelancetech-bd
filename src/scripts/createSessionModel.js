import prisma from '../config/prisma.js';

async function main() {
  console.log('--- Creating Session table for Multi-Tab Multi-Session Support ---');

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "Session" (
      "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      "userId" UUID NOT NULL,
      "companyId" UUID NOT NULL,
      "role" VARCHAR(50) NOT NULL,
      "refreshTokenHash" VARCHAR(255) NOT NULL,
      "tokenFamilyId" UUID NOT NULL DEFAULT gen_random_uuid(),
      "deviceInfo" TEXT,
      "ipAddress" VARCHAR(100),
      "userAgent" TEXT,
      "isRevoked" BOOLEAN NOT NULL DEFAULT false,
      "expiresAt" TIMESTAMP(3) NOT NULL,
      "lastActiveAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT "Session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE,
      CONSTRAINT "Session_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE CASCADE
    );
  `);

  await prisma.$executeRawUnsafe(`
    CREATE INDEX IF NOT EXISTS "Session_userId_idx" ON "Session"("userId");
  `);
  await prisma.$executeRawUnsafe(`
    CREATE INDEX IF NOT EXISTS "Session_companyId_idx" ON "Session"("companyId");
  `);
  await prisma.$executeRawUnsafe(`
    CREATE INDEX IF NOT EXISTS "Session_tokenFamilyId_idx" ON "Session"("tokenFamilyId");
  `);
  await prisma.$executeRawUnsafe(`
    CREATE INDEX IF NOT EXISTS "Session_isRevoked_idx" ON "Session"("isRevoked");
  `);
  await prisma.$executeRawUnsafe(`
    CREATE INDEX IF NOT EXISTS "Session_expiresAt_idx" ON "Session"("expiresAt");
  `);

  console.log('✓ Session table and indexes created successfully');
}

main().catch(console.error).finally(() => prisma.$disconnect());
