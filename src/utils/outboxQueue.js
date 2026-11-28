import nodemailer from 'nodemailer';
import prisma from '../config/prisma.js';

let isProcessing = false;

/**
 * Configure Nodemailer Transporter with Freelance Tech config
 */
export const getTransporter = () => {
  if (!process.env.SMTP_HOST) {
    return null; // Development fallback mode
  }
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT, 10) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
};

/**
 * Queue an email in the EmailOutbox (Transactional Outbox Pattern)
 * Ensures DB transactions are NEVER blocked by network/SMTP latency.
 */
export const queueEmail = async ({
  to,
  subject,
  html,
  text,
  idempotencyKey = null,
  eventKey = null,
  recipientName = null,
  triggerSource = null,
  metadata = null
}) => {
  try {
    if (!to) return null;

    // Check duplicate using idempotency key if provided
    if (idempotencyKey) {
      const existing = await prisma.notificationEventLog.findUnique({
        where: { idempotencyKey }
      });
      if (existing) {
        return existing; // Already queued or sent
      }
    }

    // 1. Create audit log in NotificationEventLog
    const eventLog = await prisma.notificationEventLog.create({
      data: {
        eventKey: eventKey || 'custom.notification',
        recipientEmail: to,
        recipientName: recipientName || null,
        subject,
        triggerSource: triggerSource || 'Freelance Tech Core',
        status: 'QUEUED',
        idempotencyKey,
        metadata: metadata || null
      }
    });

    // 2. Queue in transactional email outbox
    const queuedOutbox = await prisma.emailOutbox.create({
      data: {
        to,
        subject,
        html,
        text: text || null,
        status: 'PENDING',
        idempotencyKey
      }
    });

    // Trigger asynchronous non-blocking flush
    setImmediate(() => {
      processOutboxQueue().catch((err) => console.error('Outbox trigger error:', err.message));
    });

    return { eventLog, outbox: queuedOutbox };
  } catch (error) {
    console.error('Failed to queue email in outbox:', error.message);
    return null;
  }
};

/**
 * Process pending emails in outbox with retries, logging, and error tracking
 */
export const processOutboxQueue = async () => {
  if (isProcessing) return;
  isProcessing = true;

  try {
    const pendingEmails = await prisma.emailOutbox.findMany({
      where: {
        status: { in: ['PENDING', 'FAILED'] },
        retryCount: { lt: 3 }
      },
      take: 15,
      orderBy: { createdAt: 'asc' }
    });

    if (pendingEmails.length === 0) {
      isProcessing = false;
      return;
    }

    const transporter = getTransporter();

    for (const email of pendingEmails) {
      // Mark as PROCESSING
      await prisma.emailOutbox.update({
        where: { id: email.id },
        data: { status: 'PROCESSING' }
      });

      if (email.idempotencyKey) {
        await prisma.notificationEventLog.updateMany({
          where: { idempotencyKey: email.idempotencyKey },
          data: { status: 'PROCESSING' }
        });
      }

      try {
        if (!transporter) {
          // Dev console logging
          console.log(`[FREELANCE TECH OUTBOX MOCK DELIVERY] -> To: ${email.to} | Subject: "${email.subject}"`);
        } else {
          await transporter.sendMail({
            from: process.env.SMTP_FROM || '"Freelance Tech" <noreply@vexatech.in>',
            to: email.to,
            subject: email.subject,
            text: email.text || undefined,
            html: email.html
          });
        }

        // Mark SUCCESS
        await prisma.emailOutbox.update({
          where: { id: email.id },
          data: {
            status: 'SENT',
            sentAt: new Date(),
            lastError: null
          }
        });

        if (email.idempotencyKey) {
          await prisma.notificationEventLog.updateMany({
            where: { idempotencyKey: email.idempotencyKey },
            data: {
              status: 'SENT',
              sentAt: new Date(),
              errorMessage: null
            }
          });
        }
      } catch (err) {
        console.error(`Failed delivery to ${email.to}:`, err.message);
        const nextRetry = email.retryCount + 1;
        const newStatus = nextRetry >= email.maxRetries ? 'FAILED' : 'FAILED';

        await prisma.emailOutbox.update({
          where: { id: email.id },
          data: {
            status: newStatus,
            retryCount: nextRetry,
            lastError: err.message
          }
        });

        if (email.idempotencyKey) {
          await prisma.notificationEventLog.updateMany({
            where: { idempotencyKey: email.idempotencyKey },
            data: {
              status: newStatus,
              retryCount: nextRetry,
              errorMessage: err.message
            }
          });
        }
      }
    }
  } catch (err) {
    console.error('Fatal outbox processing exception:', err.message);
  } finally {
    isProcessing = false;
  }
};
