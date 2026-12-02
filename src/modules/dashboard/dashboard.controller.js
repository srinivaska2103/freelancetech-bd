import { DashboardService } from './dashboard.service.js';

export class DashboardController {
  /**
   * Complete CEO Dashboard High-Level Statistics
   */
  static async getCeoDashboardStats(req, res, next) {
    try {
      const data = await DashboardService.getCeoDashboardStats(req.query.period);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Dedicated Team Leader Dashboard Stats & Squad Data
   */
  static async getTeamLeaderDashboardStats(req, res, next) {
    try {
      const data = await DashboardService.getTeamLeaderDashboardStats(req.user);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Monthly Revenue Report
   */
  static async getMonthlyRevenueReport(req, res, next) {
    try {
      const { year } = req.query;
      const data = await DashboardService.getMonthlyRevenueReport({ year });
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Client Financial Report
   */
  static async getClientFinancialReport(req, res, next) {
    try {
      const { page, limit, search, status } = req.query;
      const data = await DashboardService.getClientFinancialReport({ page, limit, search, status });
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Project Profitability Report
   */
  static async getProjectProfitabilityReport(req, res, next) {
    try {
      const { page, limit, status, search } = req.query;
      const data = await DashboardService.getProjectProfitabilityReport({ page, limit, status, search });
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Employee Performance & Workload Report
   */
  static async getEmployeePerformanceReport(req, res, next) {
    try {
      const { page, limit, departmentId } = req.query;
      const data = await DashboardService.getEmployeePerformanceReport({ page, limit, departmentId });
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Attendance Report
   */
  static async getAttendanceReport(req, res, next) {
    try {
      const { page, limit, startDate, endDate, departmentId, status } = req.query;
      const data = await DashboardService.getAttendanceReport({
        page,
        limit,
        startDate,
        endDate,
        departmentId,
        status
      });
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Expense Report
   */
  static async getExpenseReport(req, res, next) {
    try {
      const { page, limit, startDate, endDate, category, projectId, status } = req.query;
      const data = await DashboardService.getExpenseReport({
        page,
        limit,
        startDate,
        endDate,
        category,
        projectId,
        status
      });
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Refund Report
   */
  static async getRefundReport(req, res, next) {
    try {
      const { page, limit, startDate, endDate, status } = req.query;
      const data = await DashboardService.getRefundReport({
        page,
        limit,
        startDate,
        endDate,
        status
      });
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Preserved: System Activity Logs & Audit Trail
   */
  static async getRecentActivities(req, res, next) {
    try {
      const { limit } = req.query;
      const activities = await DashboardService.getRecentActivities(limit);
      return res.status(200).json({ success: true, data: activities });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Preserved: User notifications & announcements
   */
  static async getUserNotifications(req, res, next) {
    try {
      const data = await DashboardService.getUserNotifications(req.user?.id);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  static async markNotificationRead(req, res, next) {
    try {
      const { id } = req.params;
      await DashboardService.markNotificationRead(id, req.user?.id);
      return res.status(200).json({ success: true, message: 'Notification marked as read.' });
    } catch (error) {
      next(error);
    }
  }

  static async createAnnouncement(req, res, next) {
    try {
      const { title, content, isPublished } = req.body;
      if (!title || !content) {
        return res.status(400).json({ success: false, message: 'Title and content are required.' });
      }
      const announcement = await DashboardService.createAnnouncement({
        title,
        content,
        isPublished,
        createdById: req.user?.id
      });
      return res.status(201).json({ success: true, message: 'Announcement created successfully.', data: announcement });
    } catch (error) {
      next(error);
    }
  }
}
