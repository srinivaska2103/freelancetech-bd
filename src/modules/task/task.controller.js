import { TaskService } from './task.service.js';
import { recordActivity } from '../../utils/activityLogger.js';

export class TaskController {
  /**
   * POST /api/v1/tasks
   */
  static async createTask(req, res, next) {
    try {
      const task = await TaskService.createTask(req.body, req.user?.id);

      await recordActivity({
        userId: req.user?.id,
        action: 'TASK_CREATED',
        module: 'TASK',
        recordId: task.id,
        details: { taskCode: task.taskCode, title: task.title, projectId: task.projectId },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(201).json({
        success: true,
        message: 'Task created successfully.',
        data: task
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/tasks
   */
  static async listTasks(req, res, next) {
    try {
      let { page, limit, search, projectId, milestoneId, assignedToId, status, priority } = req.query;
      const isEmployee = req.user?.role === 'EMPLOYEE';
      const result = await TaskService.listTasks({
        page,
        limit,
        search,
        projectId,
        milestoneId,
        assignedToId: isEmployee ? undefined : assignedToId,
        employeeUserId: isEmployee ? req.user.id : undefined,
        employeeId: isEmployee ? req.user.employee?.id : undefined,
        status,
        priority
      });

      return res.status(200).json({
        success: true,
        data: result.tasks,
        pagination: result.pagination
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/tasks/:id
   */
  static async getTaskById(req, res, next) {
    try {
      const { id } = req.params;
      const task = await TaskService.getTaskById(id);

      return res.status(200).json({
        success: true,
        data: task
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /api/v1/tasks/:id
   */
  static async updateTask(req, res, next) {
    try {
      const { id } = req.params;
      const updated = await TaskService.updateTask(id, req.body);

      await recordActivity({
        userId: req.user?.id,
        action: 'TASK_UPDATED',
        module: 'TASK',
        recordId: id,
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: 'Task updated successfully.',
        data: updated
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/tasks/:id/lifecycle
   */
  static async transitionLifecycle(req, res, next) {
    try {
      const { id } = req.params;
      const updated = await TaskService.transitionLifecycle(id, req.body, req.user);

      return res.status(200).json({
        success: true,
        message: 'Task lifecycle updated successfully.',
        data: updated
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * DELETE /api/v1/tasks/:id
   */
  static async deleteTask(req, res, next) {
    try {
      const { id } = req.params;
      await TaskService.deleteTask(id, req.user);
      return res.status(200).json({
        success: true,
        message: 'Task deleted successfully.'
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/tasks/:id/comments
   */
  static async addComment(req, res, next) {
    try {
      const { id } = req.params;
      const { comment } = req.body;
      if (!comment || typeof comment !== 'string' || comment.trim() === '') {
        return res.status(400).json({ success: false, message: 'Comment text is required.' });
      }

      const newComment = await TaskService.addComment(id, req.user?.id, comment);

      return res.status(201).json({
        success: true,
        message: 'Comment added successfully.',
        data: newComment
      });
    } catch (error) {
      next(error);
    }
  }
}

