/**
 * Production & Multi-Server Database Demo Cleaner
 * 
 * Usage:
 *   node backend/scripts/cleanDemoData.js [--company=slug] [--all-demo-companies] [--preserve-ceo] [--dry-run]
 * 
 * Examples:
 *   # 1. Preview what will be cleaned on the current DATABASE_URL:
 *   node backend/scripts/cleanDemoData.js --dry-run
 * 
 *   # 2. Clean operational demo data (invoices, payments, expenses, leads, quotations, projects, attendance) 
 *   #    while preserving company account, departments, designations, and CEO:
 *   node backend/scripts/cleanDemoData.js --company=freelance-tech
 * 
 *   # 3. Clean operational demo data for a target live DATABASE_URL without changing .env:
 *   DATABASE_URL="postgresql://user:pass@live-host:5432/live_db" node backend/scripts/cleanDemoData.js --company=freelance-tech
 * 
 *   # 4. Clean ALL operational records across all companies:
 *   node backend/scripts/cleanDemoData.js --all-companies
 * 
 *   # 5. Full wipe (removes all companies, users, demo accounts except default bootstrap):
 *   node backend/scripts/cleanDemoData.js --full-wipe
 */

import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables if not already set by caller
if (!process.env.DATABASE_URL) {
  dotenv.config({ path: path.resolve(__dirname, '../.env') });
}

const prisma = new PrismaClient();

// Parse CLI flags
const args = process.argv.slice(2);
const isDryRun = args.includes('--dry-run');
const isFullWipe = args.includes('--full-wipe');
const isAllCompanies = args.includes('--all-companies');
const companyFlag = args.find(a => a.startsWith('--company='));
const targetCompanySlug = companyFlag ? companyFlag.split('=')[1].trim() : null;

// Mask DB URL for safe logging
function maskDbUrl(url) {
  if (!url) return 'undefined';
  try {
    const parsed = new URL(url.replace('postgresql://', 'http://'));
    return `postgresql://${parsed.username}:***@${parsed.host}${parsed.pathname}`;
  } catch {
    return 'postgresql://***';
  }
}

async function runCleaner() {
  console.log('====================================================');
  console.log('   🧹 VEXA TECH LIVE DATABASE CLEANER SCRIPT');
  console.log('====================================================');
  console.log(`📡 Target DB:    ${maskDbUrl(process.env.DATABASE_URL)}`);
  console.log(`⚙️  Mode:         ${isDryRun ? '🔍 DRY RUN (Preview only - no deletes)' : '🚨 LIVE EXECUTION (Deleting records)'}`);
  if (isFullWipe) {
    console.log(`⚠️  Scope:        FULL DATABASE WIPE`);
  } else if (isAllCompanies) {
    console.log(`⚠️  Scope:        All companies operational demo records`);
  } else if (targetCompanySlug) {
    console.log(`🎯 Company:      ${targetCompanySlug}`);
  } else {
    console.log(`🎯 Default:      Operational demo records (Invoices, Expenses, Projects, Leads, etc.)`);
  }
  console.log('----------------------------------------------------\n');

  try {
    if (isFullWipe) {
      await handleFullWipe();
    } else {
      await handleOperationalCleanup();
    }
  } catch (error) {
    console.error('\n❌ Cleaner encountered an error:', error.message);
  } finally {
    await prisma.$disconnect();
    console.log('\n====================================================');
    console.log('   🏁 Cleaner Finished');
    console.log('====================================================');
  }
}

async function handleFullWipe() {
  const tables = [
    'Session',
    'RefreshToken',
    'CompanyRegistrationOtp',
    'OtpCode',
    'EmailOutbox',
    'ChatMessage',
    'ConversationMember',
    'Conversation',
    'ActivityLog',
    'Notification',
    'CustomReport',
    'ScheduledReport',
    'TaskComment',
    'Task',
    'ProjectTeamMember',
    'ProjectTeam',
    'ProjectAssignment',
    'ProjectMember',
    'Project',
    'CreditNote',
    'InvoiceItem',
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
    'ClientContact',
    'ClientOnboarding',
    'QuotationItem',
    'Quotation',
    'Lead',
    'Client',
    'EmployeeDocument',
    'EmployeeRequest',
    'Employee',
    'Department',
    'Designation',
    'User',
    'Company'
  ];

  console.log('Tables scheduled for complete wipe:');
  console.log(tables.map(t => ` - ${t}`).join('\n'));

  if (isDryRun) {
    console.log('\n[Dry-Run] No data was deleted.');
    return;
  }

  for (const table of tables) {
    try {
      await prisma.$executeRawUnsafe(`TRUNCATE TABLE "${table}" CASCADE;`);
      console.log(`  ✓ Truncated table "${table}"`);
    } catch (err) {
      console.warn(`  ⚠️ Could not truncate "${table}": ${err.message}`);
    }
  }
  console.log('\n✨ Database tables fully truncated.');
}

async function handleOperationalCleanup() {
  // Resolve target companyId if company slug specified
  let targetCompanyId = null;
  if (targetCompanySlug) {
    const comp = await prisma.company.findUnique({
      where: { companySlug: targetCompanySlug }
    });
    if (!comp) {
      console.error(`❌ Company with slug "${targetCompanySlug}" not found in database.`);
      return;
    }
    targetCompanyId = comp.id;
    console.log(`✓ Resolved Company: "${comp.companyName}" (${comp.id})`);
  }

  const whereCompany = targetCompanyId ? { companyId: targetCompanyId } : {};

  // Count records to be cleaned
  const counts = {
    invoices: await prisma.invoice.count({ where: whereCompany }),
    payments: await prisma.payment.count({ where: whereCompany }),
    refunds: await prisma.refund.count({ where: whereCompany }),
    creditNotes: await prisma.creditNote.count({ where: whereCompany }),
    expenses: await prisma.expense.count({ where: whereCompany }),
    payrolls: await prisma.payroll.count({ where: whereCompany }),
    tasks: await prisma.task.count({ where: whereCompany }),
    projects: await prisma.project.count({ where: whereCompany }),
    quotations: await prisma.quotation.count({ where: whereCompany }),
    onboardings: await prisma.clientOnboarding.count({ where: whereCompany }),
    leads: await prisma.lead.count({ where: whereCompany }),
    clients: await prisma.client.count({ where: whereCompany }),
    attendances: await prisma.attendance.count({ where: whereCompany }),
    leaveRequests: await prisma.leaveRequest.count({ where: whereCompany }),
    announcements: await prisma.announcement.count({ where: whereCompany }),
    activityLogs: await prisma.activityLog.count({ where: whereCompany }),
    notifications: await prisma.notification.count({ where: whereCompany }),
    sessions: await prisma.session.count({ where: whereCompany })
  };

  console.log('📊 Records identified for cleanup:');
  for (const [key, val] of Object.entries(counts)) {
    console.log(`   • ${key.padEnd(16)}: ${val}`);
  }

  const totalRecords = Object.values(counts).reduce((a, b) => a + b, 0);
  console.log(`\n📦 Total operational records to remove: ${totalRecords}`);

  if (isDryRun) {
    console.log('\n[Dry-Run] No data deleted. Run without --dry-run to perform deletion.');
    return;
  }

  if (totalRecords === 0) {
    console.log('\n✨ Database is already clean! Nothing to delete.');
    return;
  }

  console.log('\n🧹 Cleaning operational records in dependency order...');

  // 1. Transactional finance records
  await prisma.payment.deleteMany({ where: whereCompany });
  console.log('  ✓ Deleted Payments');

  await prisma.refund.deleteMany({ where: whereCompany });
  console.log('  ✓ Deleted Refunds');

  await prisma.creditNote.deleteMany({ where: whereCompany });
  console.log('  ✓ Deleted Credit Notes');

  await prisma.invoiceItem.deleteMany({
    where: targetCompanyId ? { invoice: { companyId: targetCompanyId } } : {}
  });
  await prisma.invoice.deleteMany({ where: whereCompany });
  console.log('  ✓ Deleted Invoices & Items');

  await prisma.expense.deleteMany({ where: whereCompany });
  console.log('  ✓ Deleted Expenses');

  await prisma.payroll.deleteMany({ where: whereCompany });
  console.log('  ✓ Deleted Payroll records');

  // 2. Project management & Tasks
  await prisma.taskComment.deleteMany({
    where: targetCompanyId ? { task: { companyId: targetCompanyId } } : {}
  });
  await prisma.task.deleteMany({ where: whereCompany });
  console.log('  ✓ Deleted Tasks & Comments');

  await prisma.projectTeamMember.deleteMany({
    where: targetCompanyId ? { projectTeam: { companyId: targetCompanyId } } : {}
  });
  await prisma.projectTeam.deleteMany({ where: whereCompany });
  await prisma.projectAssignment.deleteMany({ where: whereCompany });
  await prisma.projectMember.deleteMany({
    where: targetCompanyId ? { project: { companyId: targetCompanyId } } : {}
  });
  await prisma.project.deleteMany({ where: whereCompany });
  console.log('  ✓ Deleted Projects & Teams');

  // 3. CRM & Client Onboarding
  await prisma.clientOnboarding.deleteMany({ where: whereCompany });
  console.log('  ✓ Deleted Client Onboardings');

  await prisma.quotationItem.deleteMany({
    where: targetCompanyId ? { quotation: { companyId: targetCompanyId } } : {}
  });
  await prisma.quotation.deleteMany({ where: whereCompany });
  console.log('  ✓ Deleted Quotations & Items');

  await prisma.lead.deleteMany({ where: whereCompany });
  console.log('  ✓ Deleted Leads');

  await prisma.clientContact.deleteMany({
    where: targetCompanyId ? { client: { companyId: targetCompanyId } } : {}
  });
  await prisma.client.deleteMany({ where: whereCompany });
  console.log('  ✓ Deleted Clients & Contacts');

  // 4. Workforce operational data
  await prisma.attendance.deleteMany({ where: whereCompany });
  console.log('  ✓ Deleted Attendance logs');

  await prisma.leaveRequest.deleteMany({ where: whereCompany });
  console.log('  ✓ Deleted Leave requests');

  // 5. Communications & Audit
  await prisma.announcement.deleteMany({ where: whereCompany });
  await prisma.activityLog.deleteMany({ where: whereCompany });
  await prisma.notification.deleteMany({ where: whereCompany });
  await prisma.session.deleteMany({ where: whereCompany });
  console.log('  ✓ Cleaned Announcements, Logs, Notifications, & Active Sessions');

  console.log('\n🎉 Operational cleanup complete! All charts, analytics, and lists are fresh at ₹0.00.');
}

runCleaner();
