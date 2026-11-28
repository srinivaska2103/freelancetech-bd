import prisma from '../../config/prisma.js';
import { queueEmail } from '../../utils/outboxQueue.js';
import { EmailTemplates } from '../../utils/emailTemplates.js';

export class NotificationService {
  /**
   * Create an in-app notification & optionally queue an email
   */
  static async notifyUser({
    userId,
    title,
    message,
    type = 'INFO',
    linkUrl = null,
    email = null,
    emailData = null
  }) {
    // 1. Create In-App Notification
    const notification = await prisma.notification.create({
      data: {
        userId,
        title,
        message,
        type,
        linkUrl,
        isRead: false
      }
    });

    // 2. Queue Email via Transactional Outbox (Non-blocking)
    if (email && emailData && emailData.subject && emailData.html) {
      const idempotencyKey = `user-${userId}-${emailData.subject}-${new Date().toISOString().slice(0, 10)}`;
      await queueEmail({
        to: email,
        subject: emailData.subject,
        html: emailData.html,
        idempotencyKey
      });
    }

    return notification;
  }

  /**
   * List announcements
   */
  static async listAnnouncements() {
    return prisma.announcement.findMany({
      where: { isPublished: true },
      orderBy: { createdAt: 'desc' },
      take: 20
    });
  }

  /**
   * Broadcast announcement as in-app notifications & emails
   */
  static async broadcastAnnouncement({ title, content, createdById }) {
    const announcement = await prisma.announcement.create({
      data: {
        title,
        content,
        isPublished: true,
        createdById
      }
    });

    // Fetch all active users
    const activeUsers = await prisma.user.findMany({
      where: { status: 'ACTIVE' },
      select: { id: true, email: true }
    });

    const emailPayload = EmailTemplates.companyAnnouncement({ title, content });

    // Non-blocking notifications creation
    setImmediate(async () => {
      for (const u of activeUsers) {
        await this.notifyUser({
          userId: u.id,
          title: `Announcement: ${title}`,
          message: content.slice(0, 120),
          type: 'INFO',
          linkUrl: '/dashboard/announcements',
          email: u.email,
          emailData: emailPayload
        });
      }
    });

    return announcement;
  }

  /**
   * List notification history for user
   */
  static async listUserNotifications(userId, { page = 1, limit = 20, isRead }) {
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10) || 20));
    const skip = (pageNum - 1) * limitNum;

    const where = { userId };
    if (isRead !== undefined) {
      where.isRead = isRead === 'true' || isRead === true;
    }

    const [total, notifications, unreadCount] = await Promise.all([
      prisma.notification.count({ where }),
      prisma.notification.findMany({
        where,
        skip,
        take: limitNum,
        orderBy: { createdAt: 'desc' }
      }),
      prisma.notification.count({ where: { userId, isRead: false } })
    ]);

    return {
      notifications,
      unreadCount,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum)
      }
    };
  }

  /**
   * Mark single notification as read
   */
  static async markAsRead(id, userId) {
    return prisma.notification.updateMany({
      where: { id, userId },
      data: { isRead: true }
    });
  }

  /**
   * Mark all notifications as read for user
   */
  static async markAllAsRead(userId) {
    return prisma.notification.updateMany({
      where: { userId, isRead: false },
      data: { isRead: true }
    });
  }

  /**
   * Automation Triggers
   */

  // Task Assignment Trigger
  static async onTaskAssigned(task, assigneeUser, project) {
    if (!assigneeUser || !assigneeUser.email) return;

    const emailData = EmailTemplates.taskAssignment({
      employeeName: `${assigneeUser.firstName} ${assigneeUser.lastName}`,
      taskTitle: task.title,
      taskCode: task.taskCode,
      projectName: project?.name || 'VEXA TECH Project',
      dueDate: task.dueDate,
      priority: task.priority
    });

    await this.notifyUser({
      userId: assigneeUser.id,
      title: `New Task Assigned: ${task.taskCode}`,
      message: `You were assigned task "${task.title}" with priority ${task.priority}.`,
      type: 'INFO',
      linkUrl: `/tasks/${task.id}`,
      email: assigneeUser.email,
      emailData
    });
  }

  // Project Assignment Trigger
  static async onProjectAssigned(employeeUser, project, role) {
    if (!employeeUser || !employeeUser.email) return;

    const emailData = EmailTemplates.newProjectAssignment({
      employeeName: `${employeeUser.firstName} ${employeeUser.lastName}`,
      projectName: project.name,
      projectCode: project.projectCode,
      role
    });

    await this.notifyUser({
      userId: employeeUser.id,
      title: `Project Assigned: ${project.name}`,
      message: `You have been assigned to project ${project.projectCode} as ${role}.`,
      type: 'INFO',
      linkUrl: `/projects/${project.id}`,
      email: employeeUser.email,
      emailData
    });
  }

  // Payment Confirmation Trigger
  static async onPaymentConfirmed(payment, client) {
    if (!client || !client.email) return;

    const emailData = EmailTemplates.paymentConfirmation({
      clientName: client.companyName,
      paymentNumber: payment.paymentNumber,
      amount: payment.amount,
      paymentMethod: payment.paymentMethod
    });

    // Queue email to client
    const idempotencyKey = `payment-confirm-${payment.id}`;
    await queueEmail({
      to: client.email,
      subject: emailData.subject,
      html: emailData.html,
      idempotencyKey
    });
  }

  // Invoice Generation Trigger
  static async onInvoiceGenerated(invoice, client) {
    if (!client || !client.email) return;

    const emailData = EmailTemplates.invoiceGeneration({
      clientName: client.companyName,
      invoiceNo: invoice.invoiceNo,
      totalAmount: invoice.totalAmount,
      dueDate: invoice.dueDate,
      pdfUrl: invoice.pdfUrl
    });

    const idempotencyKey = `invoice-gen-${invoice.id}`;
    await queueEmail({
      to: client.email,
      subject: emailData.subject,
      html: emailData.html,
      idempotencyKey
    });
  }

  // Leave Approval / Rejection Trigger
  static async onLeaveDecision(leave, employeeUser) {
    if (!employeeUser || !employeeUser.email) return;

    const emailData = EmailTemplates.leaveDecision({
      employeeName: `${employeeUser.firstName} ${employeeUser.lastName}`,
      leaveType: leave.leaveType?.name || 'Leave',
      startDate: leave.startDate,
      endDate: leave.endDate,
      status: leave.status
    });

    await this.notifyUser({
      userId: employeeUser.id,
      title: `Leave Application ${leave.status}`,
      message: `Your leave request for ${leave.totalDays} day(s) was ${leave.status}.`,
      type: leave.status === 'APPROVED' ? 'SUCCESS' : 'WARNING',
      linkUrl: `/hrm/leaves`,
      email: employeeUser.email,
      emailData
    });
  }

  // Payroll Notification Trigger
  static async onPayrollGenerated(payroll, employeeUser) {
    if (!employeeUser || !employeeUser.email) return;

    const emailData = EmailTemplates.payrollNotification({
      employeeName: `${employeeUser.firstName} ${employeeUser.lastName}`,
      month: payroll.month,
      year: payroll.year,
      netSalary: payroll.netSalary,
      payrollNo: payroll.payrollNo
    });

    await this.notifyUser({
      userId: employeeUser.id,
      title: `Salary Payslip: ${payroll.month}/${payroll.year}`,
      message: `Your net salary of ₹${payroll.netSalary} has been finalized.`,
      type: 'INFO',
      linkUrl: `/hrm/payroll`,
      email: employeeUser.email,
      emailData
    });
  }
}

