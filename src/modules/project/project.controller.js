import { ProjectService } from './project.service.js';
import { TaskService } from '../task/task.service.js';
import { recordActivity } from '../../utils/activityLogger.js';

export class ProjectController {
  /**
   * POST /api/v1/projects
   */
  static async createProject(req, res, next) {
    try {
      const project = await ProjectService.createProject(req.body, req.user?.id);

      await recordActivity({
        userId: req.user?.id,
        action: 'PROJECT_CREATED',
        module: 'PROJECT',
        recordId: project.id,
        details: { projectCode: project.projectCode, name: project.name, type: project.type },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(201).json({
        success: true,
        message: 'Project created successfully.',
        data: project
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/projects
   */
  static async listProjects(req, res, next) {
    try {
      const { page, limit, search, status, clientId, type, priority } = req.query;
      const role = req.user?.role;
      const isGlobalViewer = ['CEO', 'ADMIN', 'HR_MANAGER', 'FINANCE_MANAGER', 'PROJECT_MANAGER'].includes(role);
      const employeeId = !isGlobalViewer ? req.user?.employee?.id : undefined;
      const userId = !isGlobalViewer ? req.user?.id : undefined;

      if (!isGlobalViewer && !employeeId && !userId) {
        return res.status(200).json({
          success: true,
          data: [],
          pagination: { page: 1, limit: 10, total: 0, totalPages: 0 }
        });
      }

      const result = await ProjectService.listProjects({
        page,
        limit,
        search,
        status,
        clientId,
        type,
        priority,
        employeeId,
        userId
      });

      return res.status(200).json({
        success: true,
        data: result.projects,
        pagination: result.pagination
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/projects/:id
   */
  static async getProjectById(req, res, next) {
    try {
      const { id } = req.params;
      const project = await ProjectService.getProjectById(id);

      return res.status(200).json({
        success: true,
        data: project
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /api/v1/projects/:id
   */
  static async updateProject(req, res, next) {
    try {
      const { id } = req.params;
      const updated = await ProjectService.updateProject(id, req.body);

      await recordActivity({
        userId: req.user?.id,
        action: 'PROJECT_UPDATED',
        module: 'PROJECT',
        recordId: id,
        details: { status: updated.status },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: 'Project updated successfully.',
        data: updated
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/projects/:id/members
   */
  static async getMembers(req, res, next) {
    try {
      const { id } = req.params;
      const members = await ProjectService.getMembers(id);

      return res.status(200).json({
        success: true,
        data: members
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/projects/:id/members
   */
  static async addMember(req, res, next) {
    try {
      const { id } = req.params;
      const member = await ProjectService.addMember(id, req.body);

      await recordActivity({
        userId: req.user?.id,
        action: 'PROJECT_MEMBER_ASSIGNED',
        module: 'PROJECT',
        recordId: id,
        details: { employeeId: req.body.employeeId, role: req.body.role },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(201).json({
        success: true,
        message: 'Team member assigned to project.',
        data: member
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/projects/:id/milestones
   */
  static async addMilestone(req, res, next) {
    try {
      const { id } = req.params;
      const milestone = await ProjectService.addMilestone(id, req.body);

      await recordActivity({
        userId: req.user?.id,
        action: 'PROJECT_MILESTONE_CREATED',
        module: 'PROJECT',
        recordId: id,
        details: { title: milestone.title, dueDate: milestone.dueDate },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(201).json({
        success: true,
        message: 'Milestone created successfully.',
        data: milestone
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/projects/:id/tasks
   */
  static async createTask(req, res, next) {
    try {
      const { id } = req.params;
      const task = await TaskService.createTask({ ...req.body, projectId: id }, req.user?.id);

      await recordActivity({
        userId: req.user?.id,
        action: 'PROJECT_TASK_CREATED',
        module: 'PROJECT',
        recordId: id,
        details: { taskId: task.id, taskCode: task.taskCode, title: task.title },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(201).json({
        success: true,
        message: 'Task created for project successfully.',
        data: task
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/projects/stats
   */
  static async getProjectStats(req, res, next) {
    try {
      const stats = await ProjectService.getProjectStats();
      return res.status(200).json({
        success: true,
        data: stats
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/projects/milestones
   */
  static async listMilestones(req, res, next) {
    try {
      const { projectId, status } = req.query;
      const milestones = await ProjectService.listMilestones({ projectId, status });
      return res.status(200).json({
        success: true,
        data: milestones
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PATCH /api/v1/projects/milestones/:id
   */
  static async updateMilestone(req, res, next) {
    try {
      const { id } = req.params;
      const milestone = await ProjectService.updateMilestone(id, req.body);
      return res.status(200).json({
        success: true,
        message: 'Milestone updated successfully.',
        data: milestone
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/projects/documents
   */
  static async listDocuments(req, res, next) {
    try {
      const { projectId, search } = req.query;
      const documents = await ProjectService.listDocuments({ projectId, search });
      return res.status(200).json({
        success: true,
        data: documents
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/projects/:id/documents
   */
  static async addDocument(req, res, next) {
    try {
      const { id } = req.params;
      const fileUrl = req.file ? `/uploads/${req.file.filename}` : req.body.fileUrl;
      if (!fileUrl) {
        return res.status(400).json({ success: false, message: 'Document file or URL is required.' });
      }

      const doc = await ProjectService.addDocument(id, {
        title: req.body.title || req.file?.originalname || 'Project Document',
        fileUrl,
        fileType: req.file?.mimetype || req.body.fileType,
        fileSize: req.file?.size || req.body.fileSize,
        uploadedBy: req.user?.id
      });

      return res.status(201).json({
        success: true,
        message: 'Document uploaded successfully.',
        data: doc
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/projects/calendar
   */
  static async getCalendarEvents(req, res, next) {
    try {
      const { projectId, employeeId } = req.query;
      const events = await ProjectService.getCalendarEvents({ projectId, employeeId });
      return res.status(200).json({
        success: true,
        data: events
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * DELETE /api/v1/projects/:id
   */
  static async deleteProject(req, res, next) {
    try {
      const { id } = req.params;
      const deleted = await ProjectService.deleteProject(id);

      await recordActivity({
        userId: req.user?.id,
        action: 'PROJECT_DELETED',
        module: 'PROJECT',
        recordId: id,
        details: { name: deleted.name, projectCode: deleted.projectCode },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: 'Project deleted successfully.'
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/projects/:id/lifecycle
   */
  static async transitionLifecycle(req, res, next) {
    try {
      const { id } = req.params;
      const { action, comment } = req.body;
      const updated = await ProjectService.transitionLifecycle(id, { action, comment }, req.user);
      return res.status(200).json({
        success: true,
        message: `Project lifecycle updated (${updated.status}).`,
        data: updated
      });
    } catch (error) {
      next(error);
    }
  }
}
