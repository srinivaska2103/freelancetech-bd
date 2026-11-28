import { ReportService } from './report.service.js';

export class ReportController {
  static async getOverview(req, res, next) {
    try {
      const { startDate, endDate } = req.query;
      const data = await ReportService.getAnalyticsOverview(startDate, endDate);
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  static async getBusiness(req, res, next) {
    try {
      const { startDate, endDate } = req.query;
      const data = await ReportService.getBusinessPerformance(startDate, endDate);
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  static async getFinance(req, res, next) {
    try {
      const { startDate, endDate } = req.query;
      const data = await ReportService.getFinancialReports(startDate, endDate);
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  static async getRevenue(req, res, next) {
    try {
      const { startDate, endDate } = req.query;
      const data = await ReportService.getRevenueReports(startDate, endDate);
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  static async getExpenses(req, res, next) {
    try {
      const { startDate, endDate } = req.query;
      const data = await ReportService.getExpenseReports(startDate, endDate);
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  static async getProjects(req, res, next) {
    try {
      const { startDate, endDate } = req.query;
      const data = await ReportService.getProjectReports(startDate, endDate);
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  static async getClients(req, res, next) {
    try {
      const { startDate, endDate } = req.query;
      const data = await ReportService.getClientReports(startDate, endDate);
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  static async getEmployees(req, res, next) {
    try {
      const data = await ReportService.getEmployeeReports();
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  // Custom Reports
  static async listCustom(req, res, next) {
    try {
      const data = await ReportService.listCustomReports(req.user?.id);
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  static async createCustom(req, res, next) {
    try {
      const data = await ReportService.createCustomReport(req.body, req.user?.id);
      res.status(201).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  static async deleteCustom(req, res, next) {
    try {
      await ReportService.deleteCustomReport(req.params.id);
      res.status(200).json({ success: true, message: 'Custom report deleted successfully' });
    } catch (error) {
      next(error);
    }
  }

  // Scheduled Reports
  static async listScheduled(req, res, next) {
    try {
      const data = await ReportService.listScheduledReports();
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  static async createScheduled(req, res, next) {
    try {
      const data = await ReportService.createScheduledReport(req.body, req.user?.id);
      res.status(201).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  static async toggleScheduled(req, res, next) {
    try {
      const data = await ReportService.toggleScheduledReport(req.params.id);
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  static async deleteScheduled(req, res, next) {
    try {
      await ReportService.deleteScheduledReport(req.params.id);
      res.status(200).json({ success: true, message: 'Scheduled report deleted successfully' });
    } catch (error) {
      next(error);
    }
  }
}

export default ReportController;

