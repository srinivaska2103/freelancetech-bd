import cron from 'node-cron';
import prisma from '../config/prisma.js';
import NotificationEngine from './notificationEngine.js';
import { buildCompanyUrl } from '../utils/urlHelper.js';

let isRunning = false;

/**
 * Background Scheduler for Automated Business Reminders
 * 1. Project Deadline Reminders (7 days, 3 days, 1 day, on deadline)
 * 2. Task Deadline Reminders (Due soon)
 * 3. Overdue Task Alerts
 * Runs every day at 08:30 AM (Asia/Kolkata) & hourly checks
 */
export class ReminderScheduler {
  static init() {
    console.log('--- Initializing Freelance Tech Deadline Reminder Scheduler ---');

    // Run every hour to check imminent task deadlines & overdue alerts
    cron.schedule('0 * * * *', async () => {
      try {
        await this.checkTaskDeadlines();
        await this.checkProjectDeadlines();
      } catch (err) {
        console.error('Hourly reminder scheduler error:', err.message);
      }
    });

    // Run an immediate check on startup
    setImmediate(async () => {
      try {
        await this.checkTaskDeadlines();
        await this.checkProjectDeadlines();
      } catch (err) {
        console.error('Initial reminder check notice:', err.message);
      }
    });
  }

  /**
   * Check Task deadlines & trigger reminders / overdue warnings
   */
  static async checkTaskDeadlines() {
    if (isRunning) return;
    isRunning = true;

    try {
      const now = new Date();
      const threeDaysAhead = new Date();
      threeDaysAhead.setDate(threeDaysAhead.getDate() + 3);

      // Find active tasks with due dates
      const activeTasks = await prisma.task.findMany({
        where: {
          status: { notIn: ['COMPLETED', 'CANCELLED'] },
          dueDate: { not: null },
          assignedToId: { not: null }
        },
        include: {
          assignedTo: { select: { id: true, firstName: true, lastName: true, email: true } },
          project: { select: { id: true, name: true, projectCode: true } }
        }
      });

      for (const task of activeTasks) {
        if (!task.assignedTo?.email || !task.dueDate) continue;

        const due = new Date(task.dueDate);
        const diffMs = due.getTime() - now.getTime();
        const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
        const dateStr = due.toLocaleDateString('en-IN');

        // Overdue check
        if (diffMs < 0) {
          const idempotencyKey = `overdue-${task.id}-${now.toISOString().slice(0, 10)}`;
          await NotificationEngine.trigger({
            eventKey: 'task.overdue',
            recipientEmail: task.assignedTo.email,
            recipientName: `${task.assignedTo.firstName} ${task.assignedTo.lastName}`,
            userId: task.assignedTo.id,
            variables: {
              employee_name: `${task.assignedTo.firstName} ${task.assignedTo.lastName}`,
              task_title: task.title,
              project_name: task.project?.name || 'Project',
              task_due_date: dateStr,
              action_url: buildCompanyUrl(task.assignedTo?.company?.companySlug, '/employee/tasks')
            },
            inAppTitle: `OVERDUE: Task "${task.title}"`,
            inAppMessage: `Task "${task.title}" was due on ${dateStr} and is overdue.`,
            category: 'TASKS',
            type: 'WARNING',
            triggerSource: 'Automated Deadline Scheduler',
            idempotencyKey
          });
        }
        // Approaching deadline check (<= 3 days)
        else if (diffDays <= 3 && diffDays >= 0) {
          const idempotencyKey = `reminder-${task.id}-${diffDays}d-${now.toISOString().slice(0, 10)}`;
          await NotificationEngine.trigger({
            eventKey: 'task.deadline_reminder',
            recipientEmail: task.assignedTo.email,
            recipientName: `${task.assignedTo.firstName} ${task.assignedTo.lastName}`,
            userId: task.assignedTo.id,
            variables: {
              employee_name: `${task.assignedTo.firstName} ${task.assignedTo.lastName}`,
              task_title: task.title,
              project_name: task.project?.name || 'Project',
              task_due_date: dateStr,
              action_url: buildCompanyUrl(task.assignedTo?.company?.companySlug, '/employee/tasks')
            },
            inAppTitle: `Upcoming Deadline: ${task.title}`,
            inAppMessage: `Task "${task.title}" is due in ${diffDays === 0 ? 'today' : `${diffDays} day(s)`} (${dateStr}).`,
            category: 'TASKS',
            type: 'INFO',
            triggerSource: 'Automated Deadline Scheduler',
            idempotencyKey
          });
        }
      }
    } finally {
      isRunning = false;
    }
  }

  /**
   * Check Project Deadlines & notify project teams
   */
  static async checkProjectDeadlines() {
    try {
      const now = new Date();
      const activeProjects = await prisma.project.findMany({
        where: {
          status: { in: ['IN_PROGRESS', 'PLANNING'] },
          endDate: { not: null }
        },
        include: {
          members: {
            include: {
              employee: {
                include: { user: { select: { id: true, firstName: true, lastName: true, email: true } } }
              }
            }
          }
        }
      });

      for (const project of activeProjects) {
        if (!project.endDate) continue;

        const end = new Date(project.endDate);
        const diffMs = end.getTime() - now.getTime();
        const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

        // Suggested reminder intervals: 7 days, 3 days, 1 day, 0 days
        if ([7, 3, 1, 0].includes(diffDays)) {
          const dateStr = end.toLocaleDateString('en-IN');

          for (const m of project.members) {
            const user = m.employee?.user;
            if (!user?.email) continue;

            const idempotencyKey = `proj-deadline-${project.id}-${user.id}-${diffDays}d-${now.toISOString().slice(0, 10)}`;
            await NotificationEngine.trigger({
              eventKey: 'project.deadline_reminder',
              recipientEmail: user.email,
              recipientName: `${user.firstName} ${user.lastName}`,
              userId: user.id,
              variables: {
                project_name: project.name,
                project_deadline: dateStr,
                days_remaining: diffDays,
                action_url: buildCompanyUrl(project.manager?.company?.companySlug, '/employee/projects')
              },
              inAppTitle: `Project Deadline: ${project.name}`,
              inAppMessage: `Project "${project.name}" target completion is in ${diffDays} day(s) (${dateStr}).`,
              category: 'PROJECTS',
              type: diffDays <= 1 ? 'WARNING' : 'INFO',
              triggerSource: 'Project Deadline Scheduler',
              idempotencyKey
            });
          }
        }
      }
    } catch (err) {
      console.error('Project deadline scheduler error:', err.message);
    }
  }
}

export default ReminderScheduler;
