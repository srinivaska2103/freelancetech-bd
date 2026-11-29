import { Router } from 'express';
import { getModernDashboardHtml } from '../views/modernDashboardHtml.js';
import authRoutes from '../modules/auth/auth.routes.js';
import employeeRoutes from '../modules/employee/employee.routes.js';
import departmentRoutes from '../modules/department/department.routes.js';
import designationRoutes from '../modules/designation/designation.routes.js';
import clientRoutes from '../modules/client/client.routes.js';
import leadRoutes from '../modules/lead/lead.routes.js';
import quotationRoutes from '../modules/quotation/quotation.routes.js';
import onboardingRoutes from '../modules/onboarding/onboarding.routes.js';
import projectRoutes from '../modules/project/project.routes.js';
import taskRoutes from '../modules/task/task.routes.js';
import financeRoutes from '../modules/finance/finance.routes.js';
import accountingRoutes from '../modules/accounting/accounting.routes.js';
import hrRoutes from '../modules/hr/hr.routes.js';
import refundRoutes from '../modules/refund/refund.routes.js';
import hrmRoutes from '../modules/hrm/hrm.routes.js';
import dashboardRoutes from '../modules/dashboard/dashboard.routes.js';
import notificationRoutes from '../modules/notification/notification.routes.js';
import reportRoutes from '../modules/reports/report.routes.js';
import searchRoutes from '../modules/search/search.routes.js';
import chatRoutes from '../modules/chat/chat.routes.js';
import companyRoutes from '../modules/company/company.routes.js';

const router = Router();

// Health Check API
router.get('/health', (req, res) => {
  // If browser requests HTML explicitly, serve the modern dashboard
  if (req.headers.accept && req.headers.accept.includes('text/html')) {
    res.setHeader('Content-Type', 'text/html');
    return res.send(getModernDashboardHtml());
  }

  res.status(200).json({
    success: true,
    message: 'VEXA TECH Backend is running',
    status: 'healthy'
  });
});

// Mount Modules
router.use('/auth', authRoutes);
router.use('/employees', employeeRoutes);
router.use('/departments', departmentRoutes);
router.use('/designations', designationRoutes);
router.use('/clients', clientRoutes);
router.use('/leads', leadRoutes);
router.use('/quotations', quotationRoutes);
router.use('/onboardings', onboardingRoutes);
router.use('/projects', projectRoutes);
router.use('/tasks', taskRoutes);
router.use('/finance', financeRoutes);
router.use('/accounting', accountingRoutes);
router.use('/hr', hrRoutes);
router.use('/refunds', refundRoutes);
router.use('/hrm', hrmRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/notifications', notificationRoutes);
router.use('/reports', reportRoutes);
router.use('/search', searchRoutes);
router.use('/chat', chatRoutes);
router.use('/company', companyRoutes);

export default router;
