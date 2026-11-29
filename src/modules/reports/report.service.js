import prisma from '../../config/prisma.js';
import { UserRoles } from '../../utils/constants.js';

export class ReportService {
  /**
   * Helper: Parse start and end date filters safely
   */
  static parseDateRange(startDate, endDate) {
    let dateFilter = {};
    if (startDate) {
      dateFilter.gte = new Date(startDate);
    }
    if (endDate) {
      const end = new Date(endDate);
      end.setHours(23, 59, 59, 999);
      dateFilter.lte = end;
    }
    return Object.keys(dateFilter).length > 0 ? dateFilter : null;
  }

  /**
   * 1. Executive Analytics Overview
   */
  static async getAnalyticsOverview(startDate, endDate) {
    const range = this.parseDateRange(startDate, endDate);
    const dateQuery = range ? { createdAt: range } : {};

    const [
      totalClients,
      periodClients,
      activeClients,
      totalEmployees,
      activeProjects,
      completedProjects,
      delayedProjects,
      totalQuotations,
      approvedQuotations,
      // Invoices
      invoiceAgg,
      // Completed Payments
      paymentAgg,
      // Completed Refunds
      refundAgg,
      // Paid Expenses
      expenseAgg,
      // Pending Approvals
      pendingExpenses,
      pendingRefunds
    ] = await Promise.all([
      prisma.client.count(),
      prisma.client.count({ where: dateQuery }),
      prisma.client.count({ where: { status: 'ACTIVE' } }),
      prisma.employee.count({ where: { status: 'ACTIVE' } }),
      prisma.project.count({ where: { status: 'IN_PROGRESS' } }),
      prisma.project.count({ where: { status: 'COMPLETED' } }),
      prisma.project.count({ where: { status: 'IN_PROGRESS', endDate: { lt: new Date() } } }),
      prisma.quotation.count(),
      prisma.quotation.count({ where: { status: 'ACCEPTED' } }),

      prisma.invoice.aggregate({
        _sum: { totalAmount: true, paidAmount: true },
        where: {
          status: { notIn: ['CANCELLED', 'DRAFT'] },
          ...(range ? { issueDate: range } : {})
        }
      }),

      prisma.payment.aggregate({
        _sum: { amount: true },
        where: {
          status: 'COMPLETED',
          ...(range ? { paymentDate: range } : {})
        }
      }),

      prisma.refund.aggregate({
        _sum: { amount: true },
        where: {
          status: 'REFUNDED',
          ...(range ? { processedAt: range } : {})
        }
      }),

      prisma.expense.aggregate({
        _sum: { amount: true },
        where: {
          status: 'APPROVED',
          ...(range ? { expenseDate: range } : {})
        }
      }),

      prisma.expense.count({ where: { status: 'PENDING' } }),
      prisma.refund.count({ where: { status: { in: ['REQUESTED', 'UNDER_REVIEW', 'PROCESSING'] } } })
    ]);

    const totalInvoiced = Number(invoiceAgg._sum.totalAmount || 0);
    const totalPaymentsReceived = Number(paymentAgg._sum.amount || 0);
    const totalRefunds = Number(refundAgg._sum.amount || 0);
    const totalExpenses = Number(expenseAgg._sum.amount || 0);
    const netCashCollected = totalPaymentsReceived - totalRefunds;
    const netCashPosition = netCashCollected - totalExpenses;
    const outstandingAmount = Math.max(0, totalInvoiced - totalPaymentsReceived);

    return {
      kpis: {
        totalClients,
        newClients: periodClients,
        activeClients,
        totalEmployees,
        activeProjects,
        completedProjects,
        delayedProjects,
        totalQuotations,
        approvedQuotations,
        totalInvoiced,
        totalPaymentsReceived,
        outstandingAmount,
        totalRefunds,
        totalExpenses,
        netCashCollected,
        netCashPosition
      },
      pendingActions: {
        pendingExpenses,
        pendingRefunds,
        delayedProjects
      }
    };
  }

  /**
   * 2. Business Performance Reports
   */
  static async getBusinessPerformance(startDate, endDate) {
    const range = this.parseDateRange(startDate, endDate);
    const dateQuery = range ? { createdAt: range } : {};

    const [
      projects,
      clients,
      quotations,
      employeesCount
    ] = await Promise.all([
      prisma.project.findMany({
        where: dateQuery,
        select: { id: true, name: true, status: true, budget: true, startDate: true, endDate: true, createdAt: true }
      }),
      prisma.client.findMany({
        where: dateQuery,
        select: { id: true, companyName: true, status: true, createdAt: true }
      }),
      prisma.quotation.findMany({
        where: dateQuery,
        select: { id: true, quotationNo: true, status: true, totalAmount: true, createdAt: true }
      }),
      prisma.employee.count({ where: { status: 'ACTIVE' } })
    ]);

    const totalProjectValue = projects.reduce((acc, p) => acc + Number(p.budget || 0), 0);
    const totalQuotationValue = quotations.reduce((acc, q) => acc + Number(q.totalAmount || 0), 0);
    const approvedQuotations = quotations.filter(q => q.status === 'ACCEPTED');
    const approvedQuotationValue = approvedQuotations.reduce((acc, q) => acc + Number(q.totalAmount || 0), 0);
    const quotationConversionRate = quotations.length > 0 
      ? Math.round((approvedQuotations.length / quotations.length) * 100) 
      : 0;

    // Status distributions
    const projectStatusDist = projects.reduce((acc, p) => {
      acc[p.status] = (acc[p.status] || 0) + 1;
      return acc;
    }, {});

    return {
      growth: {
        newClients: clients.length,
        newProjects: projects.length,
        totalEmployees: employeesCount,
        quotationConversionRate,
        totalQuotations: quotations.length,
        approvedQuotations: approvedQuotations.length
      },
      performance: {
        totalProjectValue,
        totalQuotationValue,
        approvedQuotationValue
      },
      projectStatusDist
    };
  }

  /**
   * 3. Financial Reports
   */
  static async getFinancialReports(startDate, endDate) {
    const range = this.parseDateRange(startDate, endDate);

    const [
      invoices,
      payments,
      refunds,
      expenses,
      creditNotes
    ] = await Promise.all([
      prisma.invoice.findMany({
        where: {
          status: { notIn: ['CANCELLED', 'DRAFT'] },
          ...(range ? { issueDate: range } : {})
        },
        select: { totalAmount: true, paidAmount: true, status: true, issueDate: true }
      }),
      prisma.payment.findMany({
        where: {
          status: 'COMPLETED',
          ...(range ? { paymentDate: range } : {})
        },
        select: { amount: true, paymentMethod: true, paymentDate: true }
      }),
      prisma.refund.findMany({
        where: {
          status: 'REFUNDED',
          ...(range ? { processedAt: range } : {})
        },
        select: { amount: true, processedAt: true }
      }),
      prisma.expense.findMany({
        where: {
          status: 'APPROVED',
          ...(range ? { expenseDate: range } : {})
        },
        select: { amount: true, category: true, expenseDate: true }
      }),
      prisma.creditNote.findMany({
        where: range ? { createdAt: range } : {},
        select: { amount: true }
      })
    ]);

    const totalInvoiced = invoices.reduce((s, i) => s + Number(i.totalAmount || 0), 0);
    const totalCreditNotes = creditNotes.reduce((s, c) => s + Number(c.amount || 0), 0);
    const adjustedInvoicedRevenue = Math.max(0, totalInvoiced - totalCreditNotes);
    const cashCollected = payments.reduce((s, p) => s + Number(p.amount || 0), 0);
    const refundedAmount = refunds.reduce((s, r) => s + Number(r.amount || 0), 0);
    const netCashCollected = cashCollected - refundedAmount;
    const expensesPaid = expenses.reduce((s, e) => s + Number(e.amount || 0), 0);
    const netCashPosition = netCashCollected - expensesPaid;
    const outstandingReceivables = Math.max(0, adjustedInvoicedRevenue - cashCollected);

    // Payment method breakdown
    const paymentMethods = payments.reduce((acc, p) => {
      acc[p.paymentMethod] = (acc[p.paymentMethod] || 0) + Number(p.amount || 0);
      return acc;
    }, {});

    // Expense category breakdown
    const expenseCategories = expenses.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + Number(e.amount || 0);
      return acc;
    }, {});

    return {
      summary: {
        totalInvoiced: adjustedInvoicedRevenue,
        cashCollected,
        refundedAmount,
        netCashCollected,
        outstandingReceivables,
        expensesPaid,
        netCashPosition,
        totalCreditNotes
      },
      paymentMethods,
      expenseCategories
    };
  }

  /**
   * 4. Revenue Reports
   */
  static async getRevenueReports(startDate, endDate) {
    const range = this.parseDateRange(startDate, endDate);

    const [
      payments,
      invoicesWithClient
    ] = await Promise.all([
      prisma.payment.findMany({
        where: {
          status: 'COMPLETED',
          ...(range ? { paymentDate: range } : {})
        },
        include: {
          client: { select: { id: true, companyName: true } },
          allocations: {
            include: {
              project: { select: { id: true, name: true } }
            }
          }
        },
        orderBy: { paymentDate: 'desc' },
        take: 100
      }),
      prisma.invoice.findMany({
        where: {
          status: { notIn: ['CANCELLED', 'DRAFT'] },
          ...(range ? { issueDate: range } : {})
        },
        include: {
          client: { select: { id: true, companyName: true } }
        }
      })
    ]);

    // Client-wise revenue
    const clientRevenue = {};
    payments.forEach(p => {
      const cName = p.client?.companyName || 'General Client';
      clientRevenue[cName] = (clientRevenue[cName] || 0) + Number(p.amount || 0);
    });

    // Project-wise revenue (derived from allocations or client fallback)
    const projectRevenue = {};
    payments.forEach(p => {
      const allocatedProjects = p.allocations?.map(a => a.project?.name).filter(Boolean);
      const pName = allocatedProjects && allocatedProjects.length > 0 
        ? allocatedProjects.join(', ') 
        : 'General / Non-project Revenue';
      projectRevenue[pName] = (projectRevenue[pName] || 0) + Number(p.amount || 0);
    });

    const totalRevenue = payments.reduce((s, p) => s + Number(p.amount || 0), 0);

    return {
      totalRevenue,
      transactionsCount: payments.length,
      clientRevenue,
      projectRevenue,
      recentPayments: payments
    };
  }

  /**
   * 5. Expense Reports
   */
  static async getExpenseReports(startDate, endDate) {
    const range = this.parseDateRange(startDate, endDate);

    const expenses = await prisma.expense.findMany({
      where: range ? { expenseDate: range } : {},
      include: {
        project: { select: { id: true, name: true } },
        createdBy: { select: { firstName: true, lastName: true, email: true } }
      },
      orderBy: { expenseDate: 'desc' }
    });

    const submitted = expenses.reduce((s, e) => s + Number(e.amount || 0), 0);
    const approved = expenses.filter(e => e.status === 'APPROVED').reduce((s, e) => s + Number(e.amount || 0), 0);
    const pending = expenses.filter(e => e.status === 'PENDING').reduce((s, e) => s + Number(e.amount || 0), 0);
    const rejected = expenses.filter(e => e.status === 'REJECTED').reduce((s, e) => s + Number(e.amount || 0), 0);

    const categoryBreakdown = expenses.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + Number(e.amount || 0);
      return acc;
    }, {});

    return {
      summary: {
        totalSubmitted: submitted,
        totalApproved: approved,
        totalPending: pending,
        totalRejected: rejected,
        count: expenses.length
      },
      categoryBreakdown,
      expenses: expenses.slice(0, 100)
    };
  }

  /**
   * 6. Project Reports
   */
  static async getProjectReports(startDate, endDate) {
    const range = this.parseDateRange(startDate, endDate);

    const projects = await prisma.project.findMany({
      where: range ? { createdAt: range } : {},
      include: {
        client: { select: { companyName: true } },
        milestones: { select: { id: true, status: true } },
        tasks: { select: { id: true, status: true } },
        paymentAllocations: { select: { amount: true } },
        expenses: { where: { status: 'APPROVED' }, select: { amount: true } }
      },
      orderBy: { createdAt: 'desc' }
    });

    const totalProjects = projects.length;
    const active = projects.filter(p => ['IN_PROGRESS', 'NEW', 'ACTIVE'].includes(p.status)).length;
    const completed = projects.filter(p => p.status === 'COMPLETED').length;
    const now = new Date();
    const delayed = projects.filter(p => ['IN_PROGRESS', 'NEW', 'ACTIVE'].includes(p.status) && p.endDate && new Date(p.endDate) < now).length;
    const totalBudget = projects.reduce((s, p) => s + Number(p.budget || 0), 0);
    const totalCollected = projects.reduce((s, p) => {
      const pmts = p.paymentAllocations?.reduce((ps, m) => ps + Number(m.amount || 0), 0) || 0;
      return s + pmts;
    }, 0);
    const totalExpenses = projects.reduce((s, p) => {
      const exps = p.expenses?.reduce((es, e) => es + Number(e.amount || 0), 0) || 0;
      return s + exps;
    }, 0);

    return {
      kpis: {
        totalProjects,
        activeProjects: active,
        completedProjects: completed,
        delayedProjects: delayed,
        totalBudget,
        totalCollected,
        totalExpenses
      },
      projects: projects.map(p => {
        const totalTasks = p.tasks?.length || 0;
        const completedTasks = p.tasks?.filter(t => t.status === 'DONE').length || 0;
        const calculatedProgress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

        return {
          id: p.id,
          name: p.name,
          clientName: p.client?.companyName || 'N/A',
          status: p.status,
          priority: p.priority,
          budget: Number(p.budget || 0),
          progress: calculatedProgress,
          startDate: p.startDate,
          endDate: p.endDate,
          totalTasks,
          completedTasks,
          milestonesCount: p.milestones?.length || 0
        };
      })
    };
  }

  /**
   * 7. Client Reports
   */
  static async getClientReports(startDate, endDate) {
    const range = this.parseDateRange(startDate, endDate);

    const [clients, leads, quotations] = await Promise.all([
      prisma.client.findMany({
        where: range ? { createdAt: range } : {},
        include: {
          projects: { select: { id: true, budget: true, status: true } },
          payments: { where: { status: 'COMPLETED' }, select: { amount: true } },
          invoices: { where: { status: { notIn: ['CANCELLED', 'DRAFT'] } }, select: { totalAmount: true } }
        },
        orderBy: { createdAt: 'desc' }
      }),
      prisma.lead.findMany({
        where: range ? { createdAt: range } : {},
        select: { id: true, status: true, source: true }
      }),
      prisma.quotation.findMany({
        where: range ? { createdAt: range } : {},
        select: { id: true, status: true, totalAmount: true }
      })
    ]);

    const totalLeads = leads.length;
    const convertedLeads = leads.filter(l => l.status === 'CONVERTED').length;
    const leadConversionRate = totalLeads > 0 ? Math.round((convertedLeads / totalLeads) * 100) : 0;

    const approvedQuotes = quotations.filter(q => q.status === 'ACCEPTED');

    const clientRows = clients.map(c => {
      const invoiced = c.invoices?.reduce((s, i) => s + Number(i.totalAmount || 0), 0) || 0;
      const paid = c.payments?.reduce((s, p) => s + Number(p.amount || 0), 0) || 0;
      const outstanding = Math.max(0, invoiced - paid);

      return {
        id: c.id,
        companyName: c.companyName,
        industry: c.industry,
        status: c.status,
        projectsCount: c.projects?.length || 0,
        invoicedAmount: invoiced,
        paidAmount: paid,
        outstandingAmount: outstanding,
        createdAt: c.createdAt
      };
    });

    return {
      kpis: {
        totalClients: clients.length,
        totalLeads,
        convertedLeads,
        leadConversionRate,
        totalQuotations: quotations.length,
        approvedQuotations: approvedQuotes.length
      },
      clients: clientRows
    };
  }

  /**
   * 8. Employee & Attendance Reports
   */
  static async getEmployeeReports() {
    const employees = await prisma.employee.findMany({
      include: {
        user: { select: { firstName: true, lastName: true, email: true, role: true } },
        department: { select: { name: true } },
        designation: { select: { title: true } }
      }
    });

    const activeCount = employees.filter(e => e.status === 'ACTIVE').length;
    const deptDistribution = employees.reduce((acc, e) => {
      const d = e.department?.name || 'General Operations';
      acc[d] = (acc[d] || 0) + 1;
      return acc;
    }, {});

    return {
      totalEmployees: employees.length,
      activeEmployees: activeCount,
      deptDistribution,
      employees: employees.map(e => ({
        id: e.id,
        name: `${e.user?.firstName || ''} ${e.user?.lastName || ''}`.trim(),
        email: e.user?.email,
        employeeCode: e.employeeCode,
        department: e.department?.name || 'General Operations',
        designation: e.designation?.title || 'Staff',
        status: e.status,
        joiningDate: e.joiningDate
      }))
    };
  }

  /**
   * 9. Custom Reports Storage
   */
  static async listCustomReports(userId) {
    return prisma.customReport.findMany({
      where: {
        OR: [
          { createdById: userId },
          { createdById: null }
        ]
      },
      orderBy: { createdAt: 'desc' }
    });
  }

  static async createCustomReport(data, userId) {
    return prisma.customReport.create({
      data: {
        title: data.title,
        category: data.category,
        description: data.description,
        config: data.config || {},
        createdById: userId
      }
    });
  }

  static async deleteCustomReport(id) {
    return prisma.customReport.delete({
      where: { id }
    });
  }

  /**
   * 10. Scheduled Reports
   */
  static async listScheduledReports() {
    return prisma.scheduledReport.findMany({
      orderBy: { createdAt: 'desc' }
    });
  }

  static async createScheduledReport(data, userId) {
    return prisma.scheduledReport.create({
      data: {
        title: data.title,
        reportType: data.reportType,
        frequency: data.frequency,
        dateRange: data.dateRange || 'THIS_MONTH',
        recipientEmail: data.recipientEmail,
        fileFormat: data.fileFormat || 'CSV',
        isActive: data.isActive !== undefined ? data.isActive : true,
        createdById: userId
      }
    });
  }

  static async toggleScheduledReport(id) {
    const report = await prisma.scheduledReport.findUnique({ where: { id } });
    if (!report) throw new Error('Scheduled report not found');
    return prisma.scheduledReport.update({
      where: { id },
      data: { isActive: !report.isActive }
    });
  }

  static async deleteScheduledReport(id) {
    return prisma.scheduledReport.delete({
      where: { id }
    });
  }
}

export default ReportService;

