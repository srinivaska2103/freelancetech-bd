import prisma from '../../config/prisma.js';
import { TaskStatuses } from '../../utils/constants.js';
import NotificationEngine from '../../services/notificationEngine.js';

export class TaskService {
  /**
   * Auto-generate Task Code: TSK-0001, TSK-0002...
   */
  static async generateTaskCode() {
    const count = await prisma.task.count();
    const sequence = (count + 1).toString().padStart(4, '0');
    let code = `TSK-${sequence}`;

    let exists = await prisma.task.findUnique({ where: { taskCode: code } });
    let counter = 1;
    while (exists) {
      code = `TSK-${(count + 1 + counter).toString().padStart(4, '0')}`;
      exists = await prisma.task.findUnique({ where: { taskCode: code } });
      counter++;
    }

    return code;
  }

  /**
   * Create Task
   */
  static async createTask(data, createdById) {
    const {
      projectId,
      milestoneId,
      title,
      description,
      priority = 'MEDIUM',
      dueDate,
      estimatedHours,
      assignedToId
    } = data;

    const project = await prisma.project.findUnique({ where: { id: projectId } });
    if (!project) throw { status: 404, message: 'Project not found.' };

    if (milestoneId) {
      const ms = await prisma.projectMilestone.findUnique({ where: { id: milestoneId } });
      if (!ms) throw { status: 404, message: 'Milestone not found.' };
      if (ms.projectId !== projectId) {
        throw { status: 400, message: 'Milestone does not belong to this project.' };
      }
    }

    if (assignedToId) {
      const user = await prisma.user.findUnique({ where: { id: assignedToId } });
      if (!user) throw { status: 404, message: 'Assigned user not found.' };
    }

    const taskCode = await this.generateTaskCode();

    const task = await prisma.task.create({
      data: {
        taskCode,
        projectId,
        milestoneId: milestoneId || null,
        title: title.trim(),
        description: description || null,
        priority,
        status: TaskStatuses.TODO,
        dueDate: dueDate ? new Date(dueDate) : null,
        estimatedHours: estimatedHours ? parseFloat(estimatedHours) : null,
        assignedToId: assignedToId || null,
        createdById: createdById || null
      },
      include: {
        project: { select: { id: true, name: true, projectCode: true } },
        milestone: { select: { id: true, title: true } },
        assignedTo: { select: { id: true, firstName: true, lastName: true, email: true } }
      }
    });

    // Fire event: task.assigned
    if (task.assignedTo) {
      setImmediate(async () => {
        try {
          const assignee = task.assignedTo;
          await NotificationEngine.trigger({
            eventKey: 'task.assigned',
            recipientEmail: assignee.email,
            recipientName: `${assignee.firstName || ''} ${assignee.lastName || ''}`.trim(),
            userId: assignee.id,
            variables: {
              employee_name: `${assignee.firstName || ''} ${assignee.lastName || ''}`.trim(),
              task_title: task.title,
              project_name: task.project?.name || 'Assigned Project',
              task_priority: task.priority,
              task_due_date: task.dueDate ? new Date(task.dueDate).toLocaleDateString('en-IN') : 'No due date',
              action_url: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/freelance-tech/employee/tasks`
            },
            inAppTitle: `New Task Assigned: ${task.title}`,
            inAppMessage: `You have been assigned to task "${task.title}" in project "${task.project?.name || ''}" (${task.priority} priority).`,
            category: 'TASKS',
            triggerSource: 'Task Management'
          });
        } catch (taskErr) {
          console.error('Failed to trigger task.assigned notification:', taskErr.message);
        }
      });
    }

    return task;
  }

  /**
   * List tasks with pagination and filters
   */
  static async listTasks({ page = 1, limit = 10, search = '', projectId, milestoneId, assignedToId, status, priority }) {
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10) || 10));
    const skip = (pageNum - 1) * limitNum;

    const where = {};
    if (projectId) where.projectId = projectId;
    if (milestoneId) where.milestoneId = milestoneId;
    if (assignedToId) where.assignedToId = assignedToId;
    if (status) where.status = status;
    if (priority) where.priority = priority;

    if (search && search.trim() !== '') {
      const query = search.trim();
      where.OR = [
        { title: { contains: query, mode: 'insensitive' } },
        { taskCode: { contains: query, mode: 'insensitive' } }
      ];
    }

    const [total, tasks] = await Promise.all([
      prisma.task.count({ where }),
      prisma.task.findMany({
        where,
        skip,
        take: limitNum,
        include: {
          project: { select: { id: true, name: true, projectCode: true } },
          milestone: { select: { id: true, title: true } },
          assignedTo: { select: { id: true, firstName: true, lastName: true, email: true } },
          _count: { select: { comments: true, attachments: true } }
        },
        orderBy: { createdAt: 'desc' }
      })
    ]);

    return {
      tasks,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum)
      }
    };
  }

  /**
   * Get single task details with comments & attachments
   */
  static async getTaskById(id) {
    const task = await prisma.task.findUnique({
      where: { id },
      include: {
        project: true,
        milestone: true,
        assignedTo: { select: { id: true, firstName: true, lastName: true, email: true, avatarUrl: true } },
        createdBy: { select: { id: true, firstName: true, lastName: true, email: true } },
        comments: {
          include: {
            user: { select: { id: true, firstName: true, lastName: true, avatarUrl: true } }
          },
          orderBy: { createdAt: 'asc' }
        },
        attachments: true
      }
    });

    if (!task) throw { status: 404, message: 'Task not found.' };
    return task;
  }

  /**
   * Update task progress / status
   */
  static async updateTask(id, data) {
    const task = await prisma.task.findUnique({ where: { id } });
    if (!task) throw { status: 404, message: 'Task not found.' };

    const updates = {};
    if (data.title) updates.title = data.title.trim();
    if (data.description !== undefined) updates.description = data.description;
    if (data.status) {
      if (!Object.values(TaskStatuses).includes(data.status)) {
        throw {
          status: 400,
          message: `Task status must be one of: ${Object.values(TaskStatuses).join(', ')}`
        };
      }
      updates.status = data.status;
    }
    if (data.priority) updates.priority = data.priority;
    if (data.dueDate !== undefined) updates.dueDate = data.dueDate ? new Date(data.dueDate) : null;
    if (data.estimatedHours !== undefined) {
      updates.estimatedHours = data.estimatedHours ? parseFloat(data.estimatedHours) : null;
    }
    if (data.actualHours !== undefined) {
      updates.actualHours = data.actualHours ? parseFloat(data.actualHours) : null;
    }
    if (data.assignedToId !== undefined) updates.assignedToId = data.assignedToId || null;
    if (data.milestoneId !== undefined) updates.milestoneId = data.milestoneId || null;

    return prisma.task.update({
      where: { id },
      data: updates,
      include: {
        project: { select: { id: true, name: true } },
        assignedTo: { select: { id: true, firstName: true, lastName: true } }
      }
    });
  }

  /**
   * Add comment to task
   */
  static async addComment(taskId, userId, comment) {
    const task = await prisma.task.findUnique({ where: { id: taskId } });
    if (!task) throw { status: 404, message: 'Task not found.' };

    return prisma.taskComment.create({
      data: {
        taskId,
        userId,
        comment: comment.trim()
      },
      include: {
        user: { select: { id: true, firstName: true, lastName: true, avatarUrl: true } }
      }
    });
  }
}
