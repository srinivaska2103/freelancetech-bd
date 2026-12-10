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
  static async listTasks({ page = 1, limit = 10, search = '', projectId, milestoneId, assignedToId, employeeUserId, employeeId, status, priority }) {
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10) || 10));
    const skip = (pageNum - 1) * limitNum;

    const where = {};
    const andConditions = [];
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (projectId) {
      if (!uuidRegex.test(projectId)) {
        return { tasks: [], pagination: { total: 0, page: 1, limit: 50, totalPages: 0 } };
      }
      where.projectId = projectId;
    }
    if (milestoneId) where.milestoneId = milestoneId;
    if (assignedToId) where.assignedToId = assignedToId;
    if (status) where.status = status;
    if (priority) where.priority = priority;

    if (employeeUserId) {
      const empOr = [{ assignedToId: employeeUserId }];
      if (employeeId) {
        empOr.push({
          status: 'COMPLETED',
          project: {
            OR: [
              { members: { some: { employeeId } } },
              { projectTeams: { some: { members: { some: { employeeId } } } } }
            ]
          }
        });
      }
      andConditions.push({ OR: empOr });
    }

    if (search && search.trim() !== '') {
      const query = search.trim();
      andConditions.push({
        OR: [
          { title: { contains: query, mode: 'insensitive' } },
          { taskCode: { contains: query, mode: 'insensitive' } }
        ]
      });
    }

    if (andConditions.length > 0) {
      where.AND = andConditions;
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

    const updatedTask = await prisma.task.update({
      where: { id },
      data: updates,
      include: {
        project: { select: { id: true, name: true, status: true } },
        assignedTo: { select: { id: true, firstName: true, lastName: true } }
      }
    });

    // Auto-sync parent Project status when task statuses change
    if (updates.status && updatedTask.projectId) {
      const projectTasks = await prisma.task.findMany({
        where: { projectId: updatedTask.projectId },
        select: { status: true }
      });

      if (projectTasks.length > 0 && projectTasks.every((t) => t.status === TaskStatuses.COMPLETED)) {
        await prisma.project.update({
          where: { id: updatedTask.projectId },
          data: { status: 'COMPLETED' }
        });
      } else if (
        updates.status === TaskStatuses.IN_PROGRESS &&
        updatedTask.project?.status === 'NOT_STARTED'
      ) {
        await prisma.project.update({
          where: { id: updatedTask.projectId },
          data: { status: 'IN_PROGRESS' }
        });
      }
    }

    return updatedTask;
  }

  /**
   * Delete a task (CEO, ADMIN, PROJECT_MANAGER, TEAM_LEADER)
   */
  static async deleteTask(id, user) {
    const task = await prisma.task.findFirst({
      where: { id, companyId: user.companyId }
    });
    if (!task) {
      throw new AppError('Task not found or access denied', 404);
    }
    await prisma.task.delete({ where: { id } });
    return { id };
  }

  /**
   * Transition task lifecycle with strict role, ownership, and state validation
   */
  static async transitionLifecycle(id, { action, notes } = {}, user) {
    const task = await prisma.task.findFirst({
      where: { id, companyId: user.companyId },
      include: {
        project: { select: { id: true, name: true, projectManagerId: true, teamLeaderId: true } },
        assignedTo: { select: { id: true, name: true } }
      }
    });

    if (!task) {
      throw new AppError('Task not found or access denied', 404);
    }

    const role = (user.role || '').toUpperCase();
    const isManager = ['CEO', 'ADMIN', 'PROJECT_MANAGER', 'TEAM_LEADER'].includes(role);
    const isAssignee = task.assignedToId === user.id;

    if (!isManager && !isAssignee) {
      throw new AppError('You are not authorized to update this task', 403);
    }

    const normalizedAction = (action || '').toUpperCase();
    const prevStatus = task.status;
    let nextStatus = null;
    const updateData = {};

    if (normalizedAction === 'ACCEPT' || normalizedAction === 'START') {
      if (!['TODO'].includes(prevStatus)) {
        throw new AppError(`Cannot ${normalizedAction.toLowerCase()} task from ${prevStatus}`, 400);
      }
      nextStatus = 'IN_PROGRESS';
    } else if (normalizedAction === 'SUBMIT') {
      if (!['TODO', 'IN_PROGRESS'].includes(prevStatus)) {
        throw new AppError(`Cannot submit task from ${prevStatus}`, 400);
      }
      if (!isAssignee && !isManager) {
        throw new AppError('Only the assigned employee can submit this task', 403);
      }
      nextStatus = 'IN_REVIEW';
    } else if (normalizedAction === 'APPROVE') {
      if (!isManager) {
        throw new AppError('Only Team Leaders or Managers can approve tasks', 403);
      }
      if (!['IN_REVIEW', 'IN_PROGRESS', 'TODO'].includes(prevStatus)) {
        throw new AppError(`Cannot approve task from ${prevStatus}`, 400);
      }
      nextStatus = 'COMPLETED';
    } else if (normalizedAction === 'REQUEST_REVISION') {
      if (!isManager) {
        throw new AppError('Only Team Leaders or Managers can request revisions', 403);
      }
      if (!['IN_REVIEW', 'COMPLETED'].includes(prevStatus)) {
        throw new AppError(`Cannot request revision from ${prevStatus}`, 400);
      }
      nextStatus = 'IN_PROGRESS';
    } else {
      throw new AppError(`Unsupported task lifecycle action: ${action}`, 400);
    }

    updateData.status = nextStatus;

    const updatedTask = await prisma.task.update({
      where: { id },
      data: updateData,
      include: {
        project: { select: { id: true, name: true, projectManagerId: true, teamLeaderId: true } },
        assignedTo: { select: { id: true, name: true, email: true, avatar: true } }
      }
    });

    await prisma.activityLog.create({
      data: {
        companyId: user.companyId,
        userId: user.id,
        action: `TASK_${normalizedAction}`,
        entityType: 'TASK',
        entityId: id,
        details: {
          previousStatus: prevStatus,
          newStatus: nextStatus,
          notes: notes || null,
          role: user.role
        }
      }
    }).catch(() => {});

    // Auto-sync parent project status if all tasks are COMPLETED
    if (nextStatus === 'COMPLETED' && task.projectId) {
      const remainingTasks = await prisma.task.count({
        where: {
          projectId: task.projectId,
          status: { notIn: ['COMPLETED', 'CANCELLED'] }
        }
      });
      if (remainingTasks === 0) {
        await prisma.project.updateMany({
          where: { id: task.projectId, companyId: user.companyId, status: { not: 'COMPLETED' } },
          data: { status: 'REVIEW' }
        }).catch(() => {});
      }
    }

    if (NotificationEngine) {
      const targetIds = new Set();
      if (task.assignedToId && task.assignedToId !== user.id) targetIds.add(task.assignedToId);
      if (task.project?.teamLeaderId && task.project.teamLeaderId !== user.id) targetIds.add(task.project.teamLeaderId);
      if (task.project?.projectManagerId && task.project.projectManagerId !== user.id) targetIds.add(task.project.projectManagerId);

      for (const targetId of targetIds) {
        await NotificationEngine.notifyUser(targetId, {
          type: 'INFO',
          title: `Task ${normalizedAction.replace('_', ' ')}`,
          message: `${user.name || 'Team member'} performed ${normalizedAction.toLowerCase()} on "${task.title}"`,
          companyId: user.companyId,
          entityType: 'TASK',
          entityId: id
        }).catch(() => {});
      }
    }

    return updatedTask;
  }

  /**
   * Delete a task (CEO, ADMIN, PROJECT_MANAGER, TEAM_LEADER)
   */
  static async deleteTask(id, user) {
    const task = await prisma.task.findFirst({
      where: { id, companyId: user.companyId }
    });
    if (!task) {
      throw new AppError('Task not found or access denied', 404);
    }
    await prisma.task.delete({ where: { id } });
    return { id };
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
