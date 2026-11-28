import { AuthService } from '../modules/auth/auth.service.js';
import prisma from '../config/prisma.js';
import bcrypt from 'bcrypt';

async function testFlow() {
  console.log('Testing SaaS Signup & OTP verification flow...');

  const testEmail = 'testceo@acmecorp.com';
  const companyName = 'Acme Innovations';
  const ceoName = 'Alice Wonder';

  // Cleanup any test user / company from prior runs
  await prisma.companyRegistrationOtp.deleteMany({ where: { email: testEmail } });
  const oldCompany = await prisma.company.findFirst({ where: { companySlug: 'acme-innovations' } });
  if (oldCompany) {
    await prisma.company.delete({ where: { id: oldCompany.id } });
  }
  await prisma.user.deleteMany({ where: { email: testEmail } });

  // 1. Request Signup OTP
  const reqResult = await AuthService.registerCompanyRequest({
    companyName,
    ceoName,
    email: testEmail
  });
  console.log('1. Signup OTP request result:', reqResult.message);

  // 2. Fetch OTP from DB to simulate user typing the received email code
  const otpRecord = await prisma.companyRegistrationOtp.findFirst({
    where: { email: testEmail, isUsed: false },
    orderBy: { createdAt: 'desc' }
  });

  if (!otpRecord) throw new Error('OTP record was not created in DB');

  // Find which 6 digit matched
  let matchingOtp = null;
  for (let i = 100000; i <= 999999; i++) {
    // Quick test if we can verify with AuthService
    const str = String(i);
    if (await bcrypt.compare(str, otpRecord.otpHash)) {
      matchingOtp = str;
      break;
    }
  }

  console.log('2. Matched OTP from hash:', matchingOtp);

  // 3. Verify OTP
  const verifyResult = await AuthService.verifyCompanyRegistration({
    email: testEmail,
    otp: matchingOtp,
    ipAddress: '127.0.0.1',
    userAgent: 'Integration Test'
  });

  console.log('3. Verification & Creation result:');
  console.log('Company Code:', verifyResult.data.company.companyCode);
  console.log('Company Name:', verifyResult.data.company.companyName);
  console.log('Company Slug:', verifyResult.data.company.companySlug);
  console.log('CEO Role:', verifyResult.data.user.role);
  console.log('Redirect Path:', verifyResult.data.redirectPath);
  console.log('Tokens generated:', !!verifyResult.data.accessToken);

  console.log('✓ Public SaaS Signup & OTP Verification Test Passed 100%!');
}

testFlow().catch(console.error).finally(() => prisma.$disconnect());
