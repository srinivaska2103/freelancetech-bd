import prisma from '../config/prisma.js';
import { queueEmail } from '../utils/outboxQueue.js';
import { sendEmailNotification } from '../utils/emailService.js';
import { buildCompanyUrl } from '../utils/urlHelper.js';

export class NotificationEngine {
  /**
   * Render dynamic variables in text
   * e.g., "Hello {{employee_name}}" -> "Hello Saritha"
   */
  static renderTemplate(templateStr, variables = {}) {
    if (!templateStr) return '';
    return templateStr.replace(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, (match, key) => {
      return variables[key] !== undefined && variables[key] !== null ? String(variables[key]) : '';
    });
  }

  /**
   * Centralized Trigger for any business event:
   * 1. Checks user Notification Preferences (if target user provided)
   * 2. Renders dynamic EmailTemplate from Database
   * 3. Creates In-App Notification (category-based, role-aware link)
   * 4. Queues Email via Transactional Outbox (Non-blocking, with idempotency)
   */
  static async trigger({
    eventKey,
    recipientEmail,
    recipientName = null,
    userId = null,
    variables = {},
    actionUrl = null,
    inAppTitle = null,
    inAppMessage = null,
    category = 'SYSTEM',
    type = 'INFO',
    triggerSource = null,
    idempotencyKey = null
  }) {
    try {
      // 1. Check user notification preferences if target user exists
      let emailAllowed = true;
      let inAppAllowed = true;
      let userCompanySlug = null;
      let userCompanyName = null;

      if (userId) {
        const [pref, userRecord] = await Promise.all([
          prisma.notificationPreference.findUnique({ where: { userId } }),
          prisma.user.findUnique({
            where: { id: userId },
            select: { companyId: true, Company: { select: { companyName: true, companySlug: true } } }
          })
        ]);

        if (userRecord?.Company) {
          userCompanySlug = userRecord.Company.companySlug;
          userCompanyName = userRecord.Company.companyName;
        }

        if (pref) {
          if (!pref.inAppEnabled) inAppAllowed = false;
          if (!pref.emailEnabled) emailAllowed = false;
          if (category === 'CHAT' && !pref.chatEmailEnabled) emailAllowed = false;
          if (category === 'PROJECTS' && !pref.projectUpdatesEnabled) emailAllowed = false;
          if (category === 'TASKS' && !pref.taskRemindersEnabled) emailAllowed = false;
          if (category === 'LEAVE' && !pref.leaveUpdatesEnabled) emailAllowed = false;
          if (category === 'SALARY' && !pref.salaryUpdatesEnabled) emailAllowed = false;
        }
      }

      // 2. Fetch the active EmailTemplate
      const template = await prisma.emailTemplate.findUnique({
        where: { eventKey }
      });

      const effectiveSlug = variables.company_slug || userCompanySlug || 'freelance-tech';
      const effectiveCompanyName = variables.company_name || userCompanyName || 'Freelance Tech';

      // Format action_url if it's a relative path or needs dynamic company scoping
      let resolvedActionUrl = actionUrl;
      if (resolvedActionUrl && !resolvedActionUrl.startsWith('http://') && !resolvedActionUrl.startsWith('https://')) {
        resolvedActionUrl = buildCompanyUrl(effectiveSlug, resolvedActionUrl);
      } else if (!resolvedActionUrl) {
        resolvedActionUrl = buildCompanyUrl(effectiveSlug, '');
      }

      // Merge standard system variables
      const mergedVars = {
        company_name: effectiveCompanyName,
        current_date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
        action_url: resolvedActionUrl,
        employee_name: recipientName || 'Team Member',
        employee_email: recipientEmail || '',
        ...variables
      };

      let finalSubject = template ? this.renderTemplate(template.subject, mergedVars) : inAppTitle || 'Freelance Tech Notification';
      let finalHtml = template ? this.renderTemplate(template.htmlBody, mergedVars) : null;
      let finalText = template ? this.renderTemplate(template.plainText, mergedVars) : null;

      // 3. Create In-App Notification if enabled
      let inAppRecord = null;
      if (userId && inAppAllowed) {
        const titleText = inAppTitle || finalSubject;
        const bodyText = inAppMessage || (template ? template.name : 'You have a new update.');

        inAppRecord = await prisma.notification.create({
          data: {
            userId,
            title: titleText,
            message: bodyText,
            category: template ? template.category : category,
            type: type || 'INFO',
            linkUrl: actionUrl || null,
            metadata: variables || null
          }
        });
      }

      // 4. Queue Email in Transactional Outbox if email is available and allowed
      let emailResult = null;
      if (recipientEmail && emailAllowed && (!template || template.isActive)) {
        const htmlBody =
          finalHtml ||
          `<h2 style="margin:0 0 12px;color:#211B2C;font-size:18px;">${finalSubject}</h2><p style="margin:0 0 12px;">${inAppMessage || 'You have a new update in Freelance Workspace.'}</p>`;
        const textBody = finalText || inAppMessage || finalSubject;
        const dedupKey = idempotencyKey || `${eventKey}-${recipientEmail}-${new Date().toISOString().slice(0, 10)}`;
        emailResult = await queueEmail({
          to: recipientEmail,
          subject: finalSubject,
          html: htmlBody,
          text: textBody,
          idempotencyKey: dedupKey,
          eventKey,
          recipientName,
          triggerSource: triggerSource || template?.category || category,
          metadata: variables
        });
        if (!emailResult) {
          sendEmailNotification({
            to: recipientEmail,
            subject: finalSubject,
            html: htmlBody,
            text: textBody
          }).catch((err) => console.error('Direct notification email fallback failed:', err.message));
        }
      }

      return { inApp: inAppRecord, email: emailResult };
    } catch (err) {
      console.error(`NotificationEngine error for event [${eventKey}]:`, err.message);
      return null;
    }
  }

  /**
   * Helper to notify multiple recipients (e.g. project team, managers)
   */
  static async triggerBulk(recipients = [], eventOptions = {}) {
    const results = [];
    for (const r of recipients) {
      const res = await this.trigger({
        ...eventOptions,
        recipientEmail: r.email,
        recipientName: r.name || `${r.firstName || ''} ${r.lastName || ''}`.trim(),
        userId: r.id || r.userId,
        variables: { ...eventOptions.variables, ...(r.variables || {}) }
      });
      results.push(res);
    }
    return results;
  }

  /**
   * Convenience wrapper to notify a single user by userId (in-app + queued email)
   */
  static async notifyUser(userId, { type = 'INFO', title, message, entityType = 'SYSTEM', entityId = null, actionUrl = null }) {
    if (!userId) return null;
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, firstName: true, lastName: true }
    });
    if (!user?.email) return null;
    const fullName = `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'Team Member';
    return this.trigger({
      eventKey: `${entityType}_${type}`.toUpperCase(),
      recipientEmail: user.email,
      recipientName: fullName,
      userId: user.id,
      inAppTitle: title,
      inAppMessage: message,
      category: entityType,
      type,
      actionUrl,
      idempotencyKey: entityId ? `${entityType}:${entityId}:${user.id}:${Date.now()}` : null
    });
  }
}

export default NotificationEngine;
