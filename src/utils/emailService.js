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

    const safeHtml =
      html && !html.includes('<!DOCTYPE')
        ? `<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width,initial-scale=1.0"/></head><body style="margin:0;padding:16px;background:#F8F7FC;font-family:Arial,Helvetica,sans-serif;color:#211B2C;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E9E5EF;border-radius:12px;padding:24px;"><tr><td style="font-size:14px;line-height:1.6;word-break:break-word;">${html}</td></tr></table></body></html>`
        : html;

    await transporter.sendMail({
      from: process.env.SMTP_FROM || '"Freelance Tech" <noreply@vexatech.in>',
      to,
      subject,
      text,
      html: safeHtml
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


const renderActionBtn = (url, label) =>
  url
    ? `<p style="margin:20px 0 0;"><a href="${url}" style="display:inline-block;padding:10px 20px;background:#873CE8;color:#FFFFFF;text-decoration:none;border-radius:8px;font-weight:bold;font-size:13px;">${label}</a></p>`
    : '';

export const sendChatMessageEmail = async ({ to, recipientName = 'Team Member', senderName, conversationName, preview = '', actionUrl }) => {
  const subject = `New message from ${senderName}${conversationName ? ` in ${conversationName}` : ''}`;
  const html = `<h2 style="margin:0 0 12px;color:#211B2C;font-size:18px;">New Chat Message</h2>
    <p style="margin:0 0 8px;">Hi ${recipientName},</p>
    <p style="margin:0 0 12px;"><strong>${senderName}</strong> sent a message${conversationName ? ` in <strong>${conversationName}</strong>` : ''}:</p>
    ${preview ? `<div style="background:#F8F7FC;border-left:3px solid #873CE8;padding:10px 14px;border-radius:6px;color:#211B2C;">${preview}</div>` : ''}
    ${renderActionBtn(actionUrl, 'View Conversation')}`;
  const text = `Hi ${recipientName}, ${senderName} sent a message${conversationName ? ` in ${conversationName}` : ''}: ${preview}`;
  return sendEmailNotification({ to, subject, html, text });
};

export const sendLeaveRequestEmail = async ({ to, recipientName = 'Team Member', employeeName, leaveType, fromDate, toDate, days, status = 'PENDING', actionUrl }) => {
  const subject = `Leave Request (${status}): ${employeeName} – ${leaveType}`;
  const html = `<h2 style="margin:0 0 12px;color:#211B2C;font-size:18px;">Leave Request Update</h2>
    <p style="margin:0 0 8px;">Hi ${recipientName},</p>
    <p style="margin:0 0 12px;"><strong>${employeeName}</strong>'s leave request (<strong>${leaveType}</strong>) is <strong>${status}</strong>.</p>
    <p style="margin:0 0 6px;color:#777281;">Dates: ${fromDate} to ${toDate} (${days} day(s))</p>
    ${renderActionBtn(actionUrl, 'View Leave Request')}`;
  const text = `Hi ${recipientName}, ${employeeName}'s ${leaveType} leave request (${fromDate} to ${toDate}, ${days} days) is ${status}.`;
  return sendEmailNotification({ to, subject, html, text });
};

export const sendExpenseClaimEmail = async ({ to, recipientName = 'Team Member', employeeName, category, amount, status = 'PENDING', actionUrl }) => {
  const subject = `Expense Claim (${status}): ${employeeName} – ₹${amount}`;
  const html = `<h2 style="margin:0 0 12px;color:#211B2C;font-size:18px;">Expense Claim Update</h2>
    <p style="margin:0 0 8px;">Hi ${recipientName},</p>
    <p style="margin:0 0 12px;"><strong>${employeeName}</strong>'s expense claim for <strong>${category}</strong> (<strong>₹${amount}</strong>) is <strong>${status}</strong>.</p>
    ${renderActionBtn(actionUrl, 'View Expense Claim')}`;
  const text = `Hi ${recipientName}, ${employeeName}'s expense claim (${category}, ₹${amount}) is ${status}.`;
  return sendEmailNotification({ to, subject, html, text });
};

export const sendProjectAssignedEmail = async ({ to, recipientName = 'Team Member', projectName, projectCode, role = 'Member', startDate, endDate, actionUrl }) => {
  const subject = `Project Assigned: ${projectName}${projectCode ? ` (${projectCode})` : ''}`;
  const html = `<h2 style="margin:0 0 12px;color:#211B2C;font-size:18px;">New Project Assignment</h2>
    <p style="margin:0 0 8px;">Hi ${recipientName},</p>
    <p style="margin:0 0 12px;">You have been assigned to <strong>${projectName}</strong> as <strong>${role}</strong>.</p>
    ${startDate || endDate ? `<p style="margin:0 0 6px;color:#777281;">Timeline: ${startDate || 'TBD'} → ${endDate || 'Ongoing'}</p>` : ''}
    ${renderActionBtn(actionUrl, 'Open Project')}`;
  const text = `Hi ${recipientName}, you have been assigned to project ${projectName} as ${role}.`;
  return sendEmailNotification({ to, subject, html, text });
};

export const sendTaskAssignedEmail = async ({ to, recipientName = 'Team Member', taskTitle, projectName, assignedBy, priority = 'MEDIUM', dueDate, actionUrl }) => {
  const subject = `Task Assigned: ${taskTitle}${projectName ? ` (${projectName})` : ''}`;
  const html = `<h2 style="margin:0 0 12px;color:#211B2C;font-size:18px;">New Task Assigned</h2>
    <p style="margin:0 0 8px;">Hi ${recipientName},</p>
    <p style="margin:0 0 12px;"><strong>${assignedBy || 'Manager'}</strong> assigned you the task <strong>${taskTitle}</strong>${projectName ? ` in <strong>${projectName}</strong>` : ''}.</p>
    <p style="margin:0 0 6px;color:#777281;">Priority: ${priority}${dueDate ? ` &bull; Due: ${dueDate}` : ''}</p>
    ${renderActionBtn(actionUrl, 'View Task')}`;
  const text = `Hi ${recipientName}, you were assigned task "${taskTitle}" (Priority: ${priority}${dueDate ? `, Due: ${dueDate}` : ''}).`;
  return sendEmailNotification({ to, subject, html, text });
};

export const sendDeadlineReminderEmail = async ({ to, recipientName = 'Team Member', itemType = 'Task', title, projectName, dueDate, actionUrl }) => {
  const subject = `Deadline Reminder: ${itemType} "${title}" due ${dueDate}`;
  const html = `<h2 style="margin:0 0 12px;color:#E05252;font-size:18px;">Upcoming ${itemType} Deadline</h2>
    <p style="margin:0 0 8px;">Hi ${recipientName},</p>
    <p style="margin:0 0 12px;">The ${itemType.toLowerCase()} <strong>${title}</strong>${projectName ? ` (${projectName})` : ''} is due on <strong>${dueDate}</strong>.</p>
    ${renderActionBtn(actionUrl, `Open ${itemType}`)}`;
  const text = `Hi ${recipientName}, reminder: ${itemType} "${title}" is due on ${dueDate}.`;
  return sendEmailNotification({ to, subject, html, text });
};
