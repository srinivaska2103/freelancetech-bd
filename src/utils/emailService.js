import nodemailer from 'nodemailer';

/**
 * Helper to mask emails for secure logging
 * e.g., srinivas@gmail.com -> s***@gmail.com
 */
const maskEmail = (email) => {
  if (!email || typeof email !== 'string') return '***';
  const parts = email.split('@');
  if (parts.length !== 2) return '***';
  const name = parts[0];
  const domain = parts[1];
  const maskedName = name.length > 1 ? `${name[0]}***` : `${name}***`;
  return `${maskedName}@${domain}`;
};

export const sendEmailNotification = async ({ to, subject, html, text }) => {
  try {
    if (!to) return false;
    if (!process.env.SMTP_HOST) {
      return true;
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT, 10) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM || '"Freelance Tech" <noreply@vexatech.in>',
      to,
      subject,
      text,
      html
    });

    return true;
  } catch (error) {
    console.error('Failed to send email notification:', error.message);
    return false;
  }
};

/**
 * Send email notification for refund updates
 */
export const sendRefundNotification = async ({ to, subject, html, text }) => {
  try {
    if (!process.env.SMTP_HOST) {
      return true;
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT, 10) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM || '"Freelance Tech Finance" <noreply@vexatech.in>',
      to,
      subject,
      text,
      html
    });

    return true;
  } catch (error) {
    console.error('Failed to send refund email notification:', error.message);
    return false;
  }
};

/**
 * Send OTP verification email for Auth Login
 */
export const sendOtpEmail = async ({ to, otp, expiryMinutes = 5 }) => {
  const subject = 'Your Freelance Tech Login Verification Code';

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #F8FAFC; margin: 0; padding: 24px; color: #0F172A; }
    .card { max-width: 500px; margin: 0 auto; background: #FFFFFF; border-radius: 16px; border: 1px solid #E2E8F0; padding: 36px 32px; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }
    .logo { text-align: center; margin-bottom: 24px; }
    .brand-badge { display: inline-block; background: linear-gradient(135deg, #1E1B4B 0%, #312E81 100%); color: #FFFFFF; font-weight: 800; font-size: 16px; padding: 10px 20px; border-radius: 12px; letter-spacing: 1.5px; }
    h1 { font-size: 22px; font-weight: 700; color: #0F172A; text-align: center; margin: 0 0 8px 0; }
    p { font-size: 14px; line-height: 22px; color: #64748B; margin: 0 0 20px 0; }
    .otp-container { text-align: center; background-color: #F8FAFC; border: 1px dashed #C7D2FE; border-radius: 12px; padding: 20px; margin: 24px 0; }
    .otp-code { font-family: 'Courier New', Courier, monospace; font-size: 36px; font-weight: 800; letter-spacing: 8px; color: #4F46E5; }
    .warning { font-size: 12px; color: #DC2626; text-align: center; margin-top: 16px; line-height: 18px; }
    .footer { text-align: center; font-size: 11px; color: #94A3B8; margin-top: 28px; border-top: 1px solid #F1F5F9; padding-top: 20px; }
  </style>
</head>
<body>
  <div class="card">
    <div class="logo">
      <div class="brand-badge">FREELANCE TECH</div>
    </div>
    <h1>Authentication Code</h1>
    <p style="text-align: center;">Use the 6-digit verification code below to log in to your Freelance Tech Executive Workspace.</p>
    
    <div class="otp-container">
      <div class="otp-code">${otp}</div>
    </div>

    <p style="text-align: center; font-size: 13px;">This code will expire in <strong>${expiryMinutes} minutes</strong>. If you did not request this verification code, please ignore this email or contact support immediately.</p>
    
    <div class="warning">
      ⚠️ <strong>Security Notice:</strong> Never share this code with anyone. Freelance Tech administrators will never ask for your verification code.
    </div>

    <div class="footer">
      Freelance Tech Business Management System &bull; Enterprise Access
    </div>
  </div>
</body>
</html>
  `;

  const text = `Your Freelance Tech Login Verification Code is: ${otp}. It expires in ${expiryMinutes} minutes. Never share this code with anyone.`;

  try {
    if (!process.env.SMTP_HOST) {
      if (process.env.NODE_ENV === 'development' && process.env.DEBUG_OTP === 'true') {
        console.log(`[OTP] (DEV DEBUG ONLY) OTP Code: ${otp}`);
      }
      return true;
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT, 10) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM || '"Freelance Tech Security" <noreply@vexatech.in>',
      to,
      subject,
      text,
      html
    });

    return true;
  } catch (error) {
    throw error;
  }
};

/**
 * Send OTP verification email for SaaS Company Signup
 */
export const sendSignupOtpEmail = async ({ to, otp, companyName, ceoName, expiryMinutes = 5 }) => {
  const subject = `Your Freelance Tech Registration Code for ${companyName}`;

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #F8FAFC; margin: 0; padding: 24px; color: #0F172A; }
    .card { max-width: 520px; margin: 0 auto; background: #FFFFFF; border-radius: 16px; border: 1px solid #E2E8F0; padding: 36px 32px; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }
    .logo { text-align: center; margin-bottom: 24px; }
    .brand-badge { display: inline-block; background: linear-gradient(135deg, #1E1B4B 0%, #312E81 100%); color: #FFFFFF; font-weight: 800; font-size: 16px; padding: 10px 20px; border-radius: 12px; letter-spacing: 1.5px; }
    h1 { font-size: 22px; font-weight: 700; color: #0F172A; text-align: center; margin: 0 0 8px 0; }
    p { font-size: 14px; line-height: 22px; color: #64748B; margin: 0 0 20px 0; }
    .company-box { background: #EEF2FF; border-radius: 10px; padding: 14px 18px; margin: 16px 0; text-align: center; color: #3730A3; font-weight: 600; font-size: 14px; }
    .otp-container { text-align: center; background-color: #F8FAFC; border: 1px dashed #C7D2FE; border-radius: 12px; padding: 20px; margin: 24px 0; }
    .otp-code { font-family: 'Courier New', Courier, monospace; font-size: 38px; font-weight: 800; letter-spacing: 8px; color: #4F46E5; }
    .warning { font-size: 12px; color: #DC2626; text-align: center; margin-top: 16px; line-height: 18px; }
    .footer { text-align: center; font-size: 11px; color: #94A3B8; margin-top: 28px; border-top: 1px solid #F1F5F9; padding-top: 20px; }
  </style>
</head>
<body>
  <div class="card">
    <div class="logo">
      <div class="brand-badge">FREELANCE TECH SAAS</div>
    </div>
    <h1>Verify Company Registration</h1>
    <p style="text-align: center;">Welcome <strong>${ceoName || 'Executive'}</strong>! Please verify your corporate email to complete the registration of your organization.</p>
    
    <div class="company-box">
      Organization: <strong>${companyName}</strong> (CEO Role Assigned)
    </div>

    <div class="otp-container">
      <div class="otp-code">${otp}</div>
    </div>

    <p style="text-align: center; font-size: 13px;">This registration code expires in <strong>${expiryMinutes} minutes</strong>.</p>
    
    <div class="warning">
      ⚠️ <strong>Security Notice:</strong> Single-use verification code. Do not disclose this code to anyone.
    </div>

    <div class="footer">
      Freelance Tech Enterprise Multi-Tenant Platform &bull; SaaS Onboarding
    </div>
  </div>
</body>
</html>
  `;

  const text = `Your Freelance Tech Registration Code for ${companyName} is: ${otp}. It expires in ${expiryMinutes} minutes.`;

  try {
    if (!process.env.SMTP_HOST) {
      if (process.env.NODE_ENV === 'development' && process.env.DEBUG_OTP === 'true') {
        console.log(`[SIGNUP OTP] (DEV DEBUG) OTP Code for ${to}: ${otp}`);
      }
      return true;
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT, 10) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM || '"Freelance Tech SaaS" <noreply@vexatech.in>',
      to,
      subject,
      text,
      html
    });

    return true;
  } catch (error) {
    throw error;
  }
};
