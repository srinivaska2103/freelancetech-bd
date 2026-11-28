import prisma from '../config/prisma.js';

async function main() {
  console.log('--- Starting Multi-Tenant Database Upgrade ---');

  // 1. Create company_code_seq sequence if not exists
  await prisma.$executeRawUnsafe(`
    CREATE SEQUENCE IF NOT EXISTS company_code_seq START WITH 1 INCREMENT BY 1;
  `);
  console.log('✓ Created company_code_seq sequence');

  // 2. Create "Company" table if not exists
  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "Company" (
      "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      "companyCode" VARCHAR(50) UNIQUE NOT NULL,
      "companyName" VARCHAR(255) NOT NULL,
      "companySlug" VARCHAR(100) UNIQUE NOT NULL,
      "status" VARCHAR(50) DEFAULT 'ACTIVE' NOT NULL,
      "logoUrl" TEXT,
      "email" VARCHAR(255),
      "phone" VARCHAR(50),
      "address" TEXT,
      "timeZone" VARCHAR(100) DEFAULT 'Asia/Kolkata',
      "currency" VARCHAR(20) DEFAULT 'INR',
      "workingDays" VARCHAR(255) DEFAULT 'Monday,Tuesday,Wednesday,Thursday,Friday',
      "workingHours" VARCHAR(50) DEFAULT '09:00 - 18:00',
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);
  console.log('✓ Created Company table');

  // 3. Create "CompanyRegistrationOtp" table
  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "CompanyRegistrationOtp" (
      "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      "email" VARCHAR(255) NOT NULL,
      "companyName" VARCHAR(255) NOT NULL,
      "ceoName" VARCHAR(255) NOT NULL,
      "otpHash" VARCHAR(255) NOT NULL,
      "expiresAt" TIMESTAMP(3) NOT NULL,
      "isUsed" BOOLEAN NOT NULL DEFAULT false,
      "attempts" INTEGER NOT NULL DEFAULT 0,
      "maxAttempts" INTEGER NOT NULL DEFAULT 5,
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);
  await prisma.$executeRawUnsafe(`
    CREATE INDEX IF NOT EXISTS "CompanyRegistrationOtp_email_idx" ON "CompanyRegistrationOtp"("email");
  `);
  await prisma.$executeRawUnsafe(`
    CREATE INDEX IF NOT EXISTS "CompanyRegistrationOtp_expiresAt_idx" ON "CompanyRegistrationOtp"("expiresAt");
  `);
  console.log('✓ Created CompanyRegistrationOtp table and indexes');

  // 4. Create default company "Freelance Tech" (code: FT-COMP-0001, slug: freelance-tech) if not exists
  const existingCompany = await prisma.$queryRawUnsafe(`
    SELECT "id", "companyCode", "companySlug" FROM "Company" WHERE "companySlug" = 'freelance-tech' LIMIT 1;
  `);

  let companyId;
  if (existingCompany && existingCompany.length > 0) {
    companyId = existingCompany[0].id;
    console.log(`✓ Existing Freelance Tech company found with id: ${companyId}`);
  } else {
    const inserted = await prisma.$queryRawUnsafe(`
      INSERT INTO "Company" ("companyCode", "companyName", "companySlug", "email", "status")
      VALUES ('FT-COMP-0001', 'Freelance Tech', 'freelance-tech', 'noreply@vexatech.in', 'ACTIVE')
      RETURNING "id";
    `);
    companyId = inserted[0].id;
    console.log(`✓ Created default company Freelance Tech with id: ${companyId}`);
  }

  // 5. Add companyId to all company-owned tables if not present, and backfill
  const tables = [
    'User',
    'Employee',
    'Department',
    'Designation',
    'Client',
    'Lead',
    'Quotation',
    'ClientOnboarding',
    'Project',
    'Task',
    'Payment',
    'Refund',
    'Invoice',
    'CreditNote',
    'Expense',
    'Attendance',
    'LeaveType',
    'LeaveRequest',
    'Payroll',
    'Holiday',
    'WorkSchedule',
    'SalaryStructure',
    'Announcement',
    'Notification',
    'EmailTemplate',
    'ActivityLog',
    'CustomReport',
    'ScheduledReport',
    'Conversation',
    'ChatMessage',
    'ProjectTeam',
    'ProjectAssignment'
  ];

  for (const table of tables) {
    try {
      // Add column if not exists
      await prisma.$executeRawUnsafe(`
        ALTER TABLE "${table}" ADD COLUMN IF NOT EXISTS "companyId" UUID;
      `);

      // Backfill with default companyId where null
      const updateCount = await prisma.$executeRawUnsafe(`
        UPDATE "${table}" SET "companyId" = '${companyId}' WHERE "companyId" IS NULL;
      `);

      // Add index if not exists
      await prisma.$executeRawUnsafe(`
        CREATE INDEX IF NOT EXISTS "${table}_companyId_idx" ON "${table}"("companyId");
      `);

      console.log(`✓ Updated table "${table}": companyId added, backfilled (${updateCount} rows), index created`);
    } catch (tblErr) {
      console.warn(`Warning on table ${table}:`, tblErr.message);
    }
  }

  // 6. Add Foreign Key constraints
  for (const table of tables) {
    try {
      await prisma.$executeRawUnsafe(`
        ALTER TABLE "${table}" DROP CONSTRAINT IF EXISTS "${table}_companyId_fkey";
      `);
      await prisma.$executeRawUnsafe(`
        ALTER TABLE "${table}" ADD CONSTRAINT "${table}_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE CASCADE;
      `);
    } catch (fkErr) {
      console.warn(`FK warning for ${table}:`, fkErr.message);
    }
  }
  console.log('✓ Foreign keys added linking models to Company table');

  console.log('--- Multi-Tenant Database Upgrade Completed Successfully ---');
}

main().catch(err => {
  console.error('Migration failed:', err);
  process.exit(1);
}).finally(() => prisma.$disconnect());
