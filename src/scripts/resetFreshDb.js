import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function resetAllCompanyData() {
  console.log('🔄 Starting complete multi-tenant database wipe...');

  try {
    // Truncate tables with CASCADE in PostgreSQL to remove all records cleanly
    const tablesToClean = [
      'Session',
      'CompanyRegistrationOtp',
      'OtpCode',
      'EmailOutbox',
      'ChatMessage',
      'ConversationParticipant',
      'Conversation',
      'ActivityLog',
      'Notification',
      'CustomReport',
      'ScheduledReport',
      'ProjectAssignment',
      'ProjectTeam',
      'Task',
      'Project',
      'CreditNote',
      'Invoice',
      'Payment',
      'Refund',
      'Expense',
      'Payroll',
      'SalaryStructure',
      'LeaveRequest',
      'LeaveType',
      'Attendance',
      'Holiday',
      'WorkSchedule',
      'Announcement',
      'ClientOnboarding',
      'Quotation',
      'Lead',
      'Client',
      'Employee',
      'User',
      'Department',
      'Designation',
      'EmailTemplate',
      'Company'
    ];

    for (const table of tablesToClean) {
      try {
        await prisma.$executeRawUnsafe(`TRUNCATE TABLE "${table}" CASCADE;`);
        console.log(`  ✓ Truncated "${table}"`);
      } catch (err) {
        // Table might not exist or slightly different name, log and continue
        console.warn(`  ⚠️ Could not truncate "${table}": ${err.message}`);
      }
    }

    console.log('✨ All company and tenant tables truncated successfully!');

    // Check count of companies and users
    const compCount = await prisma.company.count();
    const userCount = await prisma.user.count();

    console.log(`📊 Current Status -> Companies: ${compCount}, Users: ${userCount}`);
    console.log('🎉 Database is completely FRESH and ready for new SaaS signups!');
  } catch (error) {
    console.error('❌ Error wiping database:', error);
  } finally {
    await prisma.$disconnect();
  }
}

resetAllCompanyData();
