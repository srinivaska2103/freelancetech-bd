/**
 * HTML Email Template Generator for Multi-Tenant SaaS
 */
import { buildCompanyUrl } from './urlHelper.js';

const baseLayout = (title, content, companyName = 'FREELANCE TECH', companySlug = 'freelance-tech') => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f4f6f8; margin: 0; padding: 20px; color: #333; }
    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.06); border: 1px solid #e2e8f0; }
    .header { background: linear-gradient(135deg, #1E1B4B 0%, #312E81 100%); color: #ffffff; padding: 28px 24px; text-align: center; }
    .header h1 { margin: 0; font-size: 22px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; }
    .header p { margin: 6px 0 0; font-size: 13px; color: #c7d2fe; }
    .content { padding: 32px 24px; line-height: 1.6; }
    .card { background: #f8fafc; border-left: 4px solid #6A00F4; padding: 18px; margin: 20px 0; border-radius: 6px; border: 1px solid #e2e8f0; border-left-width: 4px; }
    .footer { background: #f1f5f9; color: #64748b; padding: 18px; text-align: center; font-size: 12px; border-top: 1px solid #e2e8f0; }
    .button { display: inline-block; background: #6A00F4; color: #ffffff !important; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-weight: bold; margin-top: 16px; font-size: 13px; box-shadow: 0 4px 10px rgba(106,0,244,0.25); }
    .button:hover { background: #5400C7; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>${companyName}</h1>
      <p>Workspace Management Platform</p>
    </div>
    <div class="content">
      <h2 style="margin-top:0; color:#0f172a; font-size: 18px;">${title}</h2>
      ${content}
    </div>
    <div class="footer">
      &copy; ${new Date().getFullYear()} ${companyName}. Confidential notification.
    </div>
  </div>
</body>
</html>
`;

export const EmailTemplates = {
  // 1. Client Onboarding
  newClientOnboarding: ({ clientName, clientCode, pmName }) => ({
    subject: `[VEXA TECH] Welcome ${clientName} - Onboarding Initiated (${clientCode})`,
    html: baseLayout(
      'Welcome to VEXA TECH!',
      `<p>Dear <strong>${clientName}</strong>,</p>
       <p>We are excited to partner with you. Your client onboarding process has officially begun.</p>
       <div class="card">
         <strong>Client Code:</strong> ${clientCode}<br>
         <strong>Dedicated Project Manager:</strong> ${pmName || 'Pending Assignment'}
       </div>
       <p>Our team will follow up shortly with your agreement execution and requirements gathering.</p>`
    )
  }),

  // 2. Project Assignment
  newProjectAssignment: ({ employeeName, projectName, projectCode, role, companySlug, companyName }) => {
    const ctaUrl = buildCompanyUrl(companySlug, '/employee/projects');
    return {
      subject: `[${companyName || 'Workspace'}] Project Assignment: ${projectName} (${projectCode})`,
      html: baseLayout(
        'New Project Assignment',
        `<p>Hello <strong>${employeeName}</strong>,</p>
         <p>You have been assigned to project <strong>${projectName}</strong>.</p>
         <div class="card">
           <strong>Project Code:</strong> ${projectCode}<br>
           <strong>Assigned Role:</strong> ${role}
         </div>
         <p>Please review your project milestones and tasks in your portal.</p>
         <p><a href="${ctaUrl}" class="button">View Project Workspace &rarr;</a></p>`,
        companyName,
        companySlug
      )
    };
  },

  // 3. Task Assignment
  taskAssignment: ({ employeeName, taskTitle, taskCode, projectName, dueDate, priority, companySlug, companyName }) => {
    const ctaUrl = buildCompanyUrl(companySlug, '/employee/tasks');
    return {
      subject: `[${companyName || 'Workspace'}] New Task: ${taskCode} - ${taskTitle}`,
      html: baseLayout(
        'New Task Assigned',
        `<p>Hello <strong>${employeeName}</strong>,</p>
         <p>A new task has been assigned to you under project <strong>${projectName}</strong>.</p>
         <div class="card">
           <strong>Task:</strong> ${taskTitle} (${taskCode})<br>
           <strong>Priority:</strong> ${priority}<br>
           <strong>Due Date:</strong> ${dueDate ? new Date(dueDate).toLocaleDateString() : 'None'}
         </div>
         <p><a href="${ctaUrl}" class="button">Open Task in Portal &rarr;</a></p>`,
        companyName,
        companySlug
      )
    };
  },

  // 4. Upcoming Task Deadline
  upcomingTaskDeadline: ({ employeeName, taskTitle, taskCode, dueDate }) => ({
    subject: `[REMINDER] Task Deadline Approaching: ${taskCode}`,
    html: baseLayout(
      'Upcoming Task Deadline',
      `<p>Hello <strong>${employeeName}</strong>,</p>
       <p>This is a reminder that task <strong>${taskTitle} (${taskCode})</strong> is due soon.</p>
       <div class="card">
         <strong>Due Date:</strong> ${new Date(dueDate).toLocaleDateString()}
       </div>
       <p>Please ensure all deliverables are updated or contact your Project Manager if an extension is needed.</p>`
    )
  }),

  // 5. Overdue Task
  overdueTask: ({ employeeName, taskTitle, taskCode, dueDate }) => ({
    subject: `[OVERDUE] Task Past Due: ${taskCode}`,
    html: baseLayout(
      'Task Overdue Notice',
      `<p>Hello <strong>${employeeName}</strong>,</p>
       <p style="color: #e53e3e;">Task <strong>${taskTitle} (${taskCode})</strong> has passed its target deadline.</p>
       <div class="card" style="border-left-color: #e53e3e;">
         <strong>Original Due Date:</strong> ${new Date(dueDate).toLocaleDateString()}
       </div>
       <p>Please take immediate action to complete this item or update your progress status.</p>`
    )
  }),

  // 6. Upcoming Milestone
  upcomingMilestone: ({ pmName, projectName, milestoneTitle, dueDate }) => ({
    subject: `[VEXA TECH] Upcoming Milestone: ${milestoneTitle} (${projectName})`,
    html: baseLayout(
      'Milestone Target Approaching',
      `<p>Hello <strong>${pmName}</strong>,</p>
       <p>Milestone <strong>${milestoneTitle}</strong> for project <strong>${projectName}</strong> is due soon.</p>
       <div class="card">
         <strong>Target Date:</strong> ${new Date(dueDate).toLocaleDateString()}
       </div>`
    )
  }),

  // 7. Payment Confirmation
  paymentConfirmation: ({ clientName, paymentNumber, amount, paymentMethod }) => ({
    subject: `[VEXA TECH] Payment Receipt Confirmation: ${paymentNumber}`,
    html: baseLayout(
      'Payment Received',
      `<p>Dear <strong>${clientName}</strong>,</p>
       <p>We have successfully received and processed your payment.</p>
       <div class="card">
         <strong>Payment Number:</strong> ${paymentNumber}<br>
         <strong>Amount:</strong> ₹ ${parseFloat(amount).toFixed(2)}<br>
         <strong>Method:</strong> ${paymentMethod}
       </div>
       <p>Your official payment receipt has been issued and attached to your account.</p>`
    )
  }),

  // 8. Invoice Generation
  invoiceGeneration: ({ clientName, invoiceNo, totalAmount, dueDate, pdfUrl }) => ({
    subject: `[VEXA TECH] New Invoice: ${invoiceNo}`,
    html: baseLayout(
      'Invoice Issued',
      `<p>Dear <strong>${clientName}</strong>,</p>
       <p>Invoice <strong>${invoiceNo}</strong> has been generated for your services.</p>
       <div class="card">
         <strong>Invoice No:</strong> ${invoiceNo}<br>
         <strong>Total Amount:</strong> ₹ ${parseFloat(totalAmount).toFixed(2)}<br>
         <strong>Due Date:</strong> ${new Date(dueDate).toLocaleDateString()}
       </div>
       <p>Please process settlement before the due date to ensure continuous service.</p>`
    )
  }),

  // 9. Refund Updates
  refundUpdate: ({ clientName, refundNumber, amount, status, notes }) => ({
    subject: `[VEXA TECH] Refund Status Update: ${refundNumber} (${status})`,
    html: baseLayout(
      'Refund Status Update',
      `<p>Dear <strong>${clientName}</strong>,</p>
       <p>Your refund request <strong>${refundNumber}</strong> has been updated to <strong>${status}</strong>.</p>
       <div class="card">
         <strong>Refund Amount:</strong> ₹ ${parseFloat(amount).toFixed(2)}<br>
         <strong>Current Status:</strong> ${status}<br>
         ${notes ? `<strong>Notes:</strong> ${notes}` : ''}
       </div>`
    )
  }),

  // 10. Leave Approval / Rejection
  leaveDecision: ({ employeeName, leaveType, startDate, endDate, status }) => ({
    subject: `[VEXA TECH] Leave Application ${status}`,
    html: baseLayout(
      `Leave Application ${status}`,
      `<p>Hello <strong>${employeeName}</strong>,</p>
       <p>Your leave request for <strong>${leaveType}</strong> has been <strong>${status}</strong>.</p>
       <div class="card">
         <strong>Period:</strong> ${new Date(startDate).toLocaleDateString()} to ${new Date(endDate).toLocaleDateString()}<br>
         <strong>Status:</strong> ${status}
       </div>`
    )
  }),

  // 11. Payroll Notification
  payrollNotification: ({ employeeName, month, year, netSalary, payrollNo }) => ({
    subject: `[VEXA TECH] Salary Slip Generated: ${month}/${year}`,
    html: baseLayout(
      'Monthly Salary Slip Available',
      `<p>Hello <strong>${employeeName}</strong>,</p>
       <p>Your salary payslip for <strong>${month}/${year}</strong> has been generated.</p>
       <div class="card">
         <strong>Payroll Reference:</strong> ${payrollNo}<br>
         <strong>Net Salary Payable:</strong> ₹ ${parseFloat(netSalary).toFixed(2)}
       </div>
       <p>You can view and download your full PDF payslip from your employee portal.</p>`
    )
  }),

  // 12. Company Announcement
  companyAnnouncement: ({ title, content }) => ({
    subject: `[ANNOUNCEMENT] ${title}`,
    html: baseLayout(
      title,
      `<div class="card" style="border-left-color: #38a169;">
         ${content}
       </div>`
    )
  }),

  // 13. Quotation Delivery to Client
  quotationSent: ({ clientName, quotationNo, totalAmount, expiryDate, viewUrl }) => ({
    subject: `[VEXA TECH] Quotation ${quotationNo} for ${clientName}`,
    html: baseLayout(
      `Quotation ${quotationNo}`,
      `<p>Dear <strong>${clientName}</strong>,</p>
       <p>We are pleased to submit our formal quotation for your project.</p>
       <div class="card">
         <strong>Quotation Number:</strong> ${quotationNo}<br>
         <strong>Total Quoted Amount:</strong> ₹ ${parseFloat(totalAmount).toFixed(2)}<br>
         <strong>Valid Until:</strong> ${new Date(expiryDate).toLocaleDateString()}
       </div>
       <p>Please review the detailed service breakdown in the attached PDF or your client portal.</p>
       ${viewUrl ? `<p><a href="${viewUrl}" class="button">View Quotation Details</a></p>` : ''}
       <p>If you approve this quotation or require any adjustments, please let our team know.</p>`
    )
  }),

  // 14. Quotation Decision Notice
  quotationDecision: ({ clientName, quotationNo, status, notes }) => ({
    subject: `[VEXA TECH] Quotation ${quotationNo} Status Update: ${status}`,
    html: baseLayout(
      `Quotation ${status}`,
      `<p>Hello,</p>
       <p>Quotation <strong>${quotationNo}</strong> for client <strong>${clientName}</strong> has been marked as <strong>${status}</strong>.</p>
       <div class="card" style="border-left-color: ${status === 'ACCEPTED' ? '#2563EB' : '#EF4444'};">
         <strong>Status:</strong> ${status}<br>
         ${notes ? `<strong>Notes:</strong> ${notes}` : ''}
       </div>`
    )
  })
};

