import prisma from '../../config/prisma.js';
import { UserRoles } from '../../utils/constants.js';

export class DashboardService {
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
   * 1. Comprehensive CEO Dashboard Statistics
   * Sections: BUSINESS, FINANCE, EMPLOYEES, PROJECTS
   */
  static async getCeoDashboardStats(period = 'THIS_MONTH') {
    const now = new Date();
    let startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    if (period === 'TODAY') {
      startOfMonth = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
    } else if (period === 'THIS_WEEK') {
      const day = now.getDay();
      startOfMonth = new Date(now.getFullYear(), now.getMonth(), now.getDate() - day, 0, 0, 0, 0);
    } else if (period === 'THIS_QUARTER') {
      const qMonth = Math.floor(now.getMonth() / 3) * 3;
      startOfMonth = new Date(now.getFullYear(), qMonth, 1);
    } else if (period === 'THIS_YEAR') {
      startOfMonth = new Date(now.getFullYear(), 0, 1);
    }
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
    const endOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);

    const [
      // Business: Clients
      totalClients,
      activeClients,
      newClientsThisMonth,
      // Business: Projects
      totalProjects,
      ongoingProjects,
      completedProjects,
      delayedProjects,
      // Finance: Aggregate values
      projectValuesAgg,
      advancePaymentsAgg,
      totalPaymentsAgg,
      refundsAgg,
      monthlyPaymentsAgg,
      monthlyExpensesAgg,
      // Employees
      totalEmployees,
      activeEmployees,
      presentAttendance,
      onLeaveAttendance,
      approvedLeavesToday,
      // Projects: Deadlines & Progress overview
      upcomingDeadlineProjects,
      recentProjectsWithProgress
    ] = await Promise.all([
      // Clients
      prisma.client.count(),
      prisma.client.count({ where: { status: 'ACTIVE' } }),
      prisma.client.count({ where: { createdAt: { gte: startOfMonth } } }),

      // Projects
      prisma.project.count(),
      prisma.project.count({
        where: {
          status: { in: ['NEW', 'PLANNING', 'IN_PROGRESS', 'REVIEW', 'CLIENT_APPROVAL'] }
        }
      }),
      prisma.project.count({ where: { status: 'COMPLETED' } }),
      // Delayed: ongoing with endDate < now
      prisma.project.count({
        where: {
          status: { in: ['NEW', 'PLANNING', 'IN_PROGRESS', 'REVIEW', 'CLIENT_APPROVAL', 'ON_HOLD'] },
          endDate: { lt: now }
        }
      }),

      // Finance aggregates
      prisma.project.aggregate({
        _sum: { totalValue: true }
      }),
      prisma.payment.aggregate({
        where: {
          type: 'ADVANCE',
          status: { in: ['COMPLETED', 'PARTIALLY_REFUNDED'] }
        },
        _sum: { amount: true }
      }),
      prisma.payment.aggregate({
        where: {
          status: { in: ['COMPLETED', 'PARTIALLY_REFUNDED'] }
        },
        _sum: { amount: true, refundedAmount: true }
      }),
      prisma.refund.aggregate({
        where: { status: 'REFUNDED' },
        _sum: { amount: true }
      }),
      prisma.payment.aggregate({
        where: {
          status: { in: ['COMPLETED', 'PARTIALLY_REFUNDED'] },
          paymentDate: { gte: startOfMonth }
        },
        _sum: { amount: true, refundedAmount: true }
      }),
      prisma.expense.aggregate({
        where: {
          status: { in: ['APPROVED', 'REIMBURSED'] },
          expenseDate: { gte: startOfMonth }
        },
        _sum: { amount: true }
      }),

      // Employees
      prisma.employee.count(),
      prisma.employee.count({ where: { status: 'ACTIVE' } }),
      prisma.attendance.count({
        where: {
          date: { gte: startOfToday, lte: endOfToday },
          status: { in: ['PRESENT', 'LATE', 'HALF_DAY'] }
        }
      }),
      prisma.attendance.count({
        where: {
          date: { gte: startOfToday, lte: endOfToday },
          status: 'ON_LEAVE'
        }
      }),
      prisma.leaveRequest.count({
        where: {
          status: 'APPROVED',
          startDate: { lte: endOfToday },
          endDate: { gte: startOfToday }
        }
      }),

      // Upcoming deadlines (next 30 days)
      prisma.project.findMany({
        where: {
          status: { notIn: ['COMPLETED', 'CANCELLED'] },
          endDate: {
            gte: now,
            lte: new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000)
          }
        },
        select: {
          id: true,
          projectCode: true,
          name: true,
          endDate: true,
          status: true,
          client: { select: { id: true, companyName: true } }
        },
        orderBy: { endDate: 'asc' },
        take: 10
      }),

      // Sample project progress with task counts
      prisma.project.findMany({
        where: { status: { notIn: ['COMPLETED', 'CANCELLED'] } },
        select: {
          id: true,
          projectCode: true,
          name: true,
          status: true,
          totalValue: true,
          tasks: {
            select: { id: true, status: true }
          },
          expenses: {
            where: { status: { in: ['APPROVED', 'REIMBURSED'] } },
            select: { amount: true }
          },
          paymentAllocations: {
            select: { amount: true }
          }
        },
        take: 10
      })
    ]);

    // Financial calculations
    const totalProjectValue = parseFloat(projectValuesAgg._sum.totalValue || 0);
    const advanceReceived = parseFloat(advancePaymentsAgg._sum.amount || 0);
    const rawPaymentsCollected = parseFloat(totalPaymentsAgg._sum.amount || 0);
    const totalRefunds = parseFloat(refundsAgg._sum.amount || 0);
    const netPaymentsCollected = rawPaymentsCollected - totalRefunds;
    const outstandingPayments = Math.max(0, totalProjectValue - rawPaymentsCollected);

    const monthlyCollections = parseFloat(monthlyPaymentsAgg._sum.amount || 0) - parseFloat(monthlyPaymentsAgg._sum.refundedAmount || 0);
    const monthlyExpenses = parseFloat(monthlyExpensesAgg._sum.amount || 0);
    const netCashSurplus = monthlyCollections - monthlyExpenses;

    // Employees Attendance calculations
    const onLeaveTotal = Math.max(onLeaveAttendance, approvedLeavesToday);
    const absentToday = Math.max(0, activeEmployees - presentAttendance - onLeaveTotal);

    // Project progress & profitability summary
    const projectProgressList = recentProjectsWithProgress.map(p => {
      const totalTasks = p.tasks.length;
      const completedTasks = p.tasks.filter(t => t.status === 'COMPLETED').length;
      const progressPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

      const projectVal = parseFloat(p.totalValue || 0);
      const allocatedPayments = p.paymentAllocations.reduce((sum, a) => sum + parseFloat(a.amount || 0), 0);
      const projectExpenses = p.expenses.reduce((sum, e) => sum + parseFloat(e.amount || 0), 0);
      const profit = allocatedPayments - projectExpenses;

      return {
        id: p.id,
        projectCode: p.projectCode,
        name: p.name,
        status: p.status,
        progressPercentage,
        totalTasks,
        completedTasks,
        totalValue: projectVal,
        collectedPayments: allocatedPayments,
        expenses: projectExpenses,
        profit
      };
    });

    return {
      business: {
        totalClients,
        activeClients,
        newClientsThisMonth,
        totalProjects,
        ongoingProjects,
        completedProjects,
        delayedProjects
      },
      finance: {
        totalProjectValue: parseFloat(totalProjectValue.toFixed(2)),
        advanceReceived: parseFloat(advanceReceived.toFixed(2)),
        totalPaymentsCollected: parseFloat(netPaymentsCollected.toFixed(2)),
        totalRefunds: parseFloat(totalRefunds.toFixed(2)),
        outstandingPayments: parseFloat(outstandingPayments.toFixed(2)),
        monthlyCollections: parseFloat(monthlyCollections.toFixed(2)),
        monthlyExpenses: parseFloat(monthlyExpenses.toFixed(2)),
        netCashSurplus: parseFloat(netCashSurplus.toFixed(2))
      },
      employees: {
        totalEmployees,
        activeEmployees,
        presentToday: presentAttendance,
        absentToday,
        employeesOnLeave: onLeaveTotal
      },
      projects: {
        upcomingDeadlines: upcomingDeadlineProjects,
        projectProgress: projectProgressList
      }
    };
  }

  /**
   * 2. Monthly Revenue Report
   * Grouped monthly totals of invoiced amounts, collections, expenses, and net profit
   */
  static async getMonthlyRevenueReport({ year = new Date().getFullYear() }) {
    const targetYear = parseInt(year, 10);
    const startDate = new Date(targetYear, 0, 1);
    const endDate = new Date(targetYear, 11, 31, 23, 59, 59, 999);

    const [payments, expenses, invoices] = await Promise.all([
      prisma.payment.findMany({
        where: {
          paymentDate: { gte: startDate, lte: endDate },
          status: { in: ['COMPLETED', 'PARTIALLY_REFUNDED'] }
        },
        select: { amount: true, refundedAmount: true, paymentDate: true }
      }),
      prisma.expense.findMany({
        where: {
          expenseDate: { gte: startDate, lte: endDate },
          status: { in: ['APPROVED', 'REIMBURSED'] }
        },
        select: { amount: true, expenseDate: true }
      }),
      prisma.invoice.findMany({
        where: {
          issueDate: { gte: startDate, lte: endDate },
          status: { notIn: ['CANCELLED', 'DRAFT'] }
        },
        select: { totalAmount: true, paidAmount: true, issueDate: true }
      })
    ]);

    // Build 12 months buckets
    const monthsData = Array.from({ length: 12 }, (_, i) => {
      const monthNames = [
        'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
        'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
      ];
      return {
        month: i + 1,
        monthName: monthNames[i],
        invoicedAmount: 0,
        collectedRevenue: 0,
        expenses: 0,
        netCashFlow: 0
      };
    });

    for (const inv of invoices) {
      const m = new Date(inv.issueDate).getMonth();
      monthsData[m].invoicedAmount += parseFloat(inv.totalAmount || 0);
    }

    for (const p of payments) {
      const m = new Date(p.paymentDate).getMonth();
      const net = parseFloat(p.amount || 0) - parseFloat(p.refundedAmount || 0);
      monthsData[m].collectedRevenue += net;
    }

    for (const e of expenses) {
      const m = new Date(e.expenseDate).getMonth();
      monthsData[m].expenses += parseFloat(e.amount || 0);
    }

    let annualInvoiced = 0;
    let annualCollected = 0;
    let annualExpenses = 0;

    monthsData.forEach(m => {
      m.netCashFlow = parseFloat((m.collectedRevenue - m.expenses).toFixed(2));
      m.invoicedAmount = parseFloat(m.invoicedAmount.toFixed(2));
      m.collectedRevenue = parseFloat(m.collectedRevenue.toFixed(2));
      m.expenses = parseFloat(m.expenses.toFixed(2));

      annualInvoiced += m.invoicedAmount;
      annualCollected += m.collectedRevenue;
      annualExpenses += m.expenses;
    });

    return {
      year: targetYear,
      summary: {
        totalInvoiced: parseFloat(annualInvoiced.toFixed(2)),
        totalCollected: parseFloat(annualCollected.toFixed(2)),
        totalExpenses: parseFloat(annualExpenses.toFixed(2)),
        netCashFlow: parseFloat((annualCollected - annualExpenses).toFixed(2))
      },
      monthlyBreakdown: monthsData
    };
  }

  /**
   * 3. Client Financial Report
   * Total projects, total contract value, paid amount, outstanding balance per client
   */
  static async getClientFinancialReport({ page = 1, limit = 10, search = '', status }) {
    const pageNum = Math.max(1, parseInt(page, 10));
    const pageSize = Math.max(1, Math.min(100, parseInt(limit, 10)));
    const skip = (pageNum - 1) * pageSize;

    const where = {};
    if (status) where.status = status;
    if (search) {
      where.OR = [
        { companyName: { contains: search, mode: 'insensitive' } },
        { clientCode: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } }
      ];
    }

    const [totalRecords, clients] = await Promise.all([
      prisma.client.count({ where }),
      prisma.client.findMany({
        where,
        skip,
        take: pageSize,
        orderBy: { companyName: 'asc' },
        select: {
          id: true,
          clientCode: true,
          companyName: true,
          email: true,
          status: true,
          projects: {
            select: { id: true, totalValue: true, status: true }
          },
          payments: {
            where: { status: { in: ['COMPLETED', 'PARTIALLY_REFUNDED'] } },
            select: { amount: true, refundedAmount: true }
          },
          refunds: {
            where: { status: 'REFUNDED' },
            select: { amount: true }
          }
        }
      })
    ]);

    const data = clients.map(c => {
      const totalProjects = c.projects.length;
      const totalContractValue = c.projects.reduce((sum, p) => sum + parseFloat(p.totalValue || 0), 0);
      const grossPaid = c.payments.reduce((sum, p) => sum + parseFloat(p.amount || 0), 0);
      const totalRefunded = c.refunds.reduce((sum, r) => sum + parseFloat(r.amount || 0), 0);
      const netPaid = grossPaid - totalRefunded;
      const outstandingBalance = Math.max(0, totalContractValue - grossPaid);

      return {
        clientId: c.id,
        clientCode: c.clientCode,
        companyName: c.companyName,
        email: c.email,
        status: c.status,
        totalProjects,
        totalContractValue: parseFloat(totalContractValue.toFixed(2)),
        netPaid: parseFloat(netPaid.toFixed(2)),
        totalRefunded: parseFloat(totalRefunded.toFixed(2)),
        outstandingBalance: parseFloat(outstandingBalance.toFixed(2))
      };
    });

    return {
      pagination: {
        page: pageNum,
        limit: pageSize,
        totalRecords,
        totalPages: Math.ceil(totalRecords / pageSize)
      },
      data
    };
  }

  /**
   * Dedicated Team Leader Dashboard Statistics & Squad Overview
   */
  static async getTeamLeaderDashboardStats(user) {
    const employee = await prisma.employee.findUnique({
      where: { userId: user.id }
    });

    // 1. Authorized Projects for TL
    const projects = await prisma.project.findMany({
      where: employee
        ? {
            OR: [
              { projectManagerId: employee.id },
              { members: { some: { employeeId: employee.id } } },
              { projectTeams: { some: { teamLeaderId: employee.id } } }
            ]
          }
        : {},
      orderBy: { createdAt: 'desc' },
      include: {
        client: { select: { id: true, companyName: true, clientCode: true } },
        projectTeams: { select: { id: true, teamName: true, status: true, _count: { select: { members: true } } } },
        tasks: { select: { id: true, status: true, dueDate: true, priority: true } },
        _count: { select: { members: true, tasks: true, projectTeams: true } }
      }
    });

    // 2. Project Teams led by TL or where TL participates
    const teams = await prisma.projectTeam.findMany({
      where: employee
        ? {
            OR: [
              { teamLeaderId: employee.id },
              { project: { projectManagerId: employee.id } },
              { members: { some: { employeeId: employee.id } } }
            ]
          }
        : {},
      orderBy: { createdAt: 'desc' },
      include: {
        project: { select: { id: true, name: true, projectCode: true, status: true } },
        members: {
          include: {
            employee: {
              include: {
                user: { select: { id: true, firstName: true, lastName: true, email: true, avatarUrl: true } },
                department: { select: { name: true } },
                designation: { select: { title: true } }
              }
            }
          }
        },
        _count: { select: { members: true, assignments: true } }
      }
    });

    // 3. Project Assignments created or managed by TL
    const assignments = await prisma.projectAssignment.findMany({
      where: employee
        ? {
            project: {
              OR: [
                { projectManagerId: employee.id },
                { members: { some: { employeeId: employee.id } } },
                { projectTeams: { some: { teamLeaderId: employee.id } } }
              ]
            }
          }
        : {},
      orderBy: { createdAt: 'desc' },
      take: 10,
      include: {
        project: { select: { id: true, name: true, projectCode: true } },
        projectTeam: { select: { id: true, teamName: true } },
        employee: {
          include: {
            user: { select: { id: true, firstName: true, lastName: true, email: true, avatarUrl: true } },
            department: { select: { name: true } },
            designation: { select: { title: true } }
          }
        }
      }
    });

    // 4. Tasks across TL's projects
    const allTasks = projects.flatMap((p) => p.tasks || []);
    const completedTasks = allTasks.filter((t) => t.status === 'COMPLETED').length;
    const pendingTasks = allTasks.filter((t) => t.status !== 'COMPLETED' && t.status !== 'CANCELLED').length;
    const now = new Date();
    const overdueTasks = allTasks.filter((t) => t.status !== 'COMPLETED' && t.dueDate && new Date(t.dueDate) < now).length;

    // 5. Unique Squad Members across all TL's teams
    const memberMap = new Map();
    teams.forEach((team) => {
      team.members.forEach((m) => {
        if (m.employee && !memberMap.has(m.employee.id)) {
          memberMap.set(m.employee.id, {
            id: m.employee.id,
            userId: m.employee.user?.id,
            employeeCode: m.employee.employeeCode,
            fullName: `${m.employee.user?.firstName || ''} ${m.employee.user?.lastName || ''}`.trim(),
            email: m.employee.user?.email,
            department: m.employee.department?.name || 'Engineering',
            designation: m.employee.designation?.title || 'Team Member',
            responsibility: m.responsibility,
            squadName: team.teamName,
            status: m.status
          });
        }
      });
    });

    // If no team members assigned yet, pull candidate directory to keep directory populated
    let squadMembersList = Array.from(memberMap.values());
    if (squadMembersList.length === 0) {
      const activeEmps = await prisma.employee.findMany({
        where: { status: 'ACTIVE' },
        take: 6,
        include: {
          user: { select: { firstName: true, lastName: true, email: true } },
          department: { select: { name: true } },
          designation: { select: { title: true } }
        }
      });
      squadMembersList = activeEmps.map((e) => ({
        id: e.id,
        employeeCode: e.employeeCode,
        fullName: `${e.user?.firstName || ''} ${e.user?.lastName || ''}`.trim(),
        email: e.user?.email,
        department: e.department?.name || 'Unassigned',
        designation: e.designation?.title || 'Staff Member',
        responsibility: 'COLLABORATOR',
        squadName: 'General Directory',
        status: 'ACTIVE'
      }));
    }

    // 6. Recent Tasks
    const recentTasks = await prisma.task.findMany({
      where: {
        projectId: { in: projects.map((p) => p.id) }
      },
      orderBy: { createdAt: 'desc' },
      take: 6,
      include: {
        project: { select: { id: true, name: true, projectCode: true } },
        assignedTo: { select: { id: true, firstName: true, lastName: true } }
      }
    });

    return {
      stats: {
        squadCount: teams.length,
        totalSquadMembers: memberMap.size || squadMembersList.length,
        assignedProjectsCount: projects.length,
        activeProjectsCount: projects.filter((p) => p.status === 'IN_PROGRESS' || p.status === 'NEW' || p.status === 'PLANNING').length,
        totalAssignmentsCount: assignments.length,
        totalTasksCount: allTasks.length,
        completedTasksCount: completedTasks,
        pendingTasksCount: pendingTasks,
        overdueTasksCount: overdueTasks,
        taskCompletionRate: allTasks.length > 0 ? Math.round((completedTasks / allTasks.length) * 100) : 0
      },
      teams: teams.slice(0, 4),
      projects: projects.slice(0, 4),
      recentAssignments: assignments.slice(0, 6),
      squadMembers: squadMembersList.slice(0, 6),
      recentTasks
    };
  }


  /**
   * 4. Project Profitability Report
   * Revenue vs Expenses vs Net Profit Margin per project
   */
  static async getProjectProfitabilityReport({ page = 1, limit = 10, status, search = '' }) {
    const pageNum = Math.max(1, parseInt(page, 10));
    const pageSize = Math.max(1, Math.min(100, parseInt(limit, 10)));
    const skip = (pageNum - 1) * pageSize;

    const where = {};
    if (status) where.status = status;
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { projectCode: { contains: search, mode: 'insensitive' } }
      ];
    }

    const [totalRecords, projects] = await Promise.all([
      prisma.project.count({ where }),
      prisma.project.findMany({
        where,
        skip,
        take: pageSize,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          projectCode: true,
          name: true,
          type: true,
          status: true,
          totalValue: true,
          budget: true,
          client: { select: { id: true, companyName: true } },
          projectManager: {
            select: {
              id: true,
              user: { select: { firstName: true, lastName: true } }
            }
          },
          paymentAllocations: {
            select: { amount: true }
          },
          expenses: {
            where: { status: { in: ['APPROVED', 'REIMBURSED'] } },
            select: { amount: true }
          }
        }
      })
    ]);

    const data = projects.map(p => {
      const contractValue = parseFloat(p.totalValue || 0);
      const budget = parseFloat(p.budget || 0);
      const collectedRevenue = p.paymentAllocations.reduce((sum, a) => sum + parseFloat(a.amount || 0), 0);
      const totalExpenses = p.expenses.reduce((sum, e) => sum + parseFloat(e.amount || 0), 0);
      const netProfit = collectedRevenue - totalExpenses;
      const profitMarginPct = collectedRevenue > 0 ? parseFloat(((netProfit / collectedRevenue) * 100).toFixed(2)) : 0;

      return {
        projectId: p.id,
        projectCode: p.projectCode,
        name: p.name,
        type: p.type,
        status: p.status,
        client: p.client?.companyName || 'N/A',
        projectManager: p.projectManager ? `${p.projectManager.user.firstName} ${p.projectManager.user.lastName}` : 'Unassigned',
        contractValue: parseFloat(contractValue.toFixed(2)),
        budget: parseFloat(budget.toFixed(2)),
        collectedRevenue: parseFloat(collectedRevenue.toFixed(2)),
        totalExpenses: parseFloat(totalExpenses.toFixed(2)),
        netProfit: parseFloat(netProfit.toFixed(2)),
        profitMarginPct
      };
    });

    return {
      pagination: {
        page: pageNum,
        limit: pageSize,
        totalRecords,
        totalPages: Math.ceil(totalRecords / pageSize)
      },
      data
    };
  }

  /**
   * Dedicated Team Leader Dashboard Statistics & Squad Overview
   */
  static async getTeamLeaderDashboardStats(user) {
    const employee = await prisma.employee.findUnique({
      where: { userId: user.id }
    });

    // 1. Authorized Projects for TL
    const projects = await prisma.project.findMany({
      where: employee
        ? {
            OR: [
              { projectManagerId: employee.id },
              { members: { some: { employeeId: employee.id } } },
              { projectTeams: { some: { teamLeaderId: employee.id } } }
            ]
          }
        : {},
      orderBy: { createdAt: 'desc' },
      include: {
        client: { select: { id: true, companyName: true, clientCode: true } },
        projectTeams: { select: { id: true, teamName: true, status: true, _count: { select: { members: true } } } },
        tasks: { select: { id: true, status: true, dueDate: true, priority: true } },
        _count: { select: { members: true, tasks: true, projectTeams: true } }
      }
    });

    // 2. Project Teams led by TL or where TL participates
    const teams = await prisma.projectTeam.findMany({
      where: employee
        ? {
            OR: [
              { teamLeaderId: employee.id },
              { project: { projectManagerId: employee.id } },
              { members: { some: { employeeId: employee.id } } }
            ]
          }
        : {},
      orderBy: { createdAt: 'desc' },
      include: {
        project: { select: { id: true, name: true, projectCode: true, status: true } },
        members: {
          include: {
            employee: {
              include: {
                user: { select: { id: true, firstName: true, lastName: true, email: true, avatarUrl: true } },
                department: { select: { name: true } },
                designation: { select: { title: true } }
              }
            }
          }
        },
        _count: { select: { members: true, assignments: true } }
      }
    });

    // 3. Project Assignments created or managed by TL
    const assignments = await prisma.projectAssignment.findMany({
      where: employee
        ? {
            project: {
              OR: [
                { projectManagerId: employee.id },
                { members: { some: { employeeId: employee.id } } },
                { projectTeams: { some: { teamLeaderId: employee.id } } }
              ]
            }
          }
        : {},
      orderBy: { createdAt: 'desc' },
      take: 10,
      include: {
        project: { select: { id: true, name: true, projectCode: true } },
        projectTeam: { select: { id: true, teamName: true } },
        employee: {
          include: {
            user: { select: { id: true, firstName: true, lastName: true, email: true, avatarUrl: true } },
            department: { select: { name: true } },
            designation: { select: { title: true } }
          }
        }
      }
    });

    // 4. Tasks across TL's projects
    const allTasks = projects.flatMap((p) => p.tasks || []);
    const completedTasks = allTasks.filter((t) => t.status === 'COMPLETED').length;
    const pendingTasks = allTasks.filter((t) => t.status !== 'COMPLETED' && t.status !== 'CANCELLED').length;
    const now = new Date();
    const overdueTasks = allTasks.filter((t) => t.status !== 'COMPLETED' && t.dueDate && new Date(t.dueDate) < now).length;

    // 5. Unique Squad Members across all TL's teams
    const memberMap = new Map();
    teams.forEach((team) => {
      team.members.forEach((m) => {
        if (m.employee && !memberMap.has(m.employee.id)) {
          memberMap.set(m.employee.id, {
            id: m.employee.id,
            userId: m.employee.user?.id,
            employeeCode: m.employee.employeeCode,
            fullName: `${m.employee.user?.firstName || ''} ${m.employee.user?.lastName || ''}`.trim(),
            email: m.employee.user?.email,
            department: m.employee.department?.name || 'Engineering',
            designation: m.employee.designation?.title || 'Team Member',
            responsibility: m.responsibility,
            squadName: team.teamName,
            status: m.status
          });
        }
      });
    });

    // If no team members assigned yet, pull candidate directory to keep directory populated
    let squadMembersList = Array.from(memberMap.values());
    if (squadMembersList.length === 0) {
      const activeEmps = await prisma.employee.findMany({
        where: { status: 'ACTIVE' },
        take: 6,
        include: {
          user: { select: { firstName: true, lastName: true, email: true } },
          department: { select: { name: true } },
          designation: { select: { title: true } }
        }
      });
      squadMembersList = activeEmps.map((e) => ({
        id: e.id,
        employeeCode: e.employeeCode,
        fullName: `${e.user?.firstName || ''} ${e.user?.lastName || ''}`.trim(),
        email: e.user?.email,
        department: e.department?.name || 'Unassigned',
        designation: e.designation?.title || 'Staff Member',
        responsibility: 'COLLABORATOR',
        squadName: 'General Directory',
        status: 'ACTIVE'
      }));
    }

    // 6. Recent Tasks
    const recentTasks = await prisma.task.findMany({
      where: {
        projectId: { in: projects.map((p) => p.id) }
      },
      orderBy: { createdAt: 'desc' },
      take: 6,
      include: {
        project: { select: { id: true, name: true, projectCode: true } },
        assignedTo: { select: { id: true, firstName: true, lastName: true } }
      }
    });

    return {
      stats: {
        squadCount: teams.length,
        totalSquadMembers: memberMap.size || squadMembersList.length,
        assignedProjectsCount: projects.length,
        activeProjectsCount: projects.filter((p) => p.status === 'IN_PROGRESS' || p.status === 'NEW' || p.status === 'PLANNING').length,
        totalAssignmentsCount: assignments.length,
        totalTasksCount: allTasks.length,
        completedTasksCount: completedTasks,
        pendingTasksCount: pendingTasks,
        overdueTasksCount: overdueTasks,
        taskCompletionRate: allTasks.length > 0 ? Math.round((completedTasks / allTasks.length) * 100) : 0
      },
      teams: teams.slice(0, 4),
      projects: projects.slice(0, 4),
      recentAssignments: assignments.slice(0, 6),
      squadMembers: squadMembersList.slice(0, 6),
      recentTasks
    };
  }


  /**
   * 5. Employee Performance & Workload Report
   * Tasks assigned, completed, pending, overdue, and attendance rate
   */
  static async getEmployeePerformanceReport({ page = 1, limit = 10, departmentId }) {
    const pageNum = Math.max(1, parseInt(page, 10));
    const pageSize = Math.max(1, Math.min(100, parseInt(limit, 10)));
    const skip = (pageNum - 1) * pageSize;

    const where = { status: 'ACTIVE' };
    if (departmentId) where.departmentId = departmentId;

    const [totalRecords, employees] = await Promise.all([
      prisma.employee.count({ where }),
      prisma.employee.findMany({
        where,
        skip,
        take: pageSize,
        orderBy: { employeeCode: 'asc' },
        select: {
          id: true,
          employeeCode: true,
          user: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
              assignedTasks: {
                select: {
                  id: true,
                  status: true,
                  dueDate: true
                }
              }
            }
          },
          department: { select: { name: true } },
          designation: { select: { title: true } },
          projectMemberships: {
            select: {
              projectId: true,
              role: true
            }
          },
          attendanceRecords: {
            take: 30,
            orderBy: { date: 'desc' },
            select: { status: true }
          }
        }
      })
    ]);

    const now = new Date();
    const data = employees.map(emp => {
      const tasks = emp.user?.assignedTasks || [];
      const totalTasks = tasks.length;
      const completedTasks = tasks.filter(t => t.status === 'COMPLETED').length;
      const pendingTasks = tasks.filter(t => ['TODO', 'IN_PROGRESS', 'IN_REVIEW'].includes(t.status)).length;
      const overdueTasks = tasks.filter(t => ['TODO', 'IN_PROGRESS', 'IN_REVIEW'].includes(t.status) && t.dueDate && new Date(t.dueDate) < now).length;

      const completionRatePct = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
      const activeProjectsCount = emp.projectMemberships.length;

      const attendance = emp.attendanceRecords;
      const presentCount = attendance.filter(a => ['PRESENT', 'LATE'].includes(a.status)).length;
      const attendanceRatePct = attendance.length > 0 ? Math.round((presentCount / attendance.length) * 100) : 100;

      return {
        employeeId: emp.id,
        employeeCode: emp.employeeCode,
        name: `${emp.user.firstName} ${emp.user.lastName}`,
        email: emp.user.email,
        department: emp.department?.name || 'N/A',
        designation: emp.designation?.title || 'N/A',
        activeProjectsCount,
        workload: {
          totalTasks,
          completedTasks,
          pendingTasks,
          overdueTasks,
          completionRatePct
        },
        attendanceRatePct
      };
    });

    return {
      pagination: {
        page: pageNum,
        limit: pageSize,
        totalRecords,
        totalPages: Math.ceil(totalRecords / pageSize)
      },
      data
    };
  }

  /**
   * Dedicated Team Leader Dashboard Statistics & Squad Overview
   */
  static async getTeamLeaderDashboardStats(user) {
    const employee = await prisma.employee.findUnique({
      where: { userId: user.id }
    });

    // 1. Authorized Projects for TL
    const projects = await prisma.project.findMany({
      where: employee
        ? {
            OR: [
              { projectManagerId: employee.id },
              { members: { some: { employeeId: employee.id } } },
              { projectTeams: { some: { teamLeaderId: employee.id } } }
            ]
          }
        : {},
      orderBy: { createdAt: 'desc' },
      include: {
        client: { select: { id: true, companyName: true, clientCode: true } },
        projectTeams: { select: { id: true, teamName: true, status: true, _count: { select: { members: true } } } },
        tasks: { select: { id: true, status: true, dueDate: true, priority: true } },
        _count: { select: { members: true, tasks: true, projectTeams: true } }
      }
    });

    // 2. Project Teams led by TL or where TL participates
    const teams = await prisma.projectTeam.findMany({
      where: employee
        ? {
            OR: [
              { teamLeaderId: employee.id },
              { project: { projectManagerId: employee.id } },
              { members: { some: { employeeId: employee.id } } }
            ]
          }
        : {},
      orderBy: { createdAt: 'desc' },
      include: {
        project: { select: { id: true, name: true, projectCode: true, status: true } },
        members: {
          include: {
            employee: {
              include: {
                user: { select: { id: true, firstName: true, lastName: true, email: true, avatarUrl: true } },
                department: { select: { name: true } },
                designation: { select: { title: true } }
              }
            }
          }
        },
        _count: { select: { members: true, assignments: true } }
      }
    });

    // 3. Project Assignments created or managed by TL
    const assignments = await prisma.projectAssignment.findMany({
      where: employee
        ? {
            project: {
              OR: [
                { projectManagerId: employee.id },
                { members: { some: { employeeId: employee.id } } },
                { projectTeams: { some: { teamLeaderId: employee.id } } }
              ]
            }
          }
        : {},
      orderBy: { createdAt: 'desc' },
      take: 10,
      include: {
        project: { select: { id: true, name: true, projectCode: true } },
        projectTeam: { select: { id: true, teamName: true } },
        employee: {
          include: {
            user: { select: { id: true, firstName: true, lastName: true, email: true, avatarUrl: true } },
            department: { select: { name: true } },
            designation: { select: { title: true } }
          }
        }
      }
    });

    // 4. Tasks across TL's projects
    const allTasks = projects.flatMap((p) => p.tasks || []);
    const completedTasks = allTasks.filter((t) => t.status === 'COMPLETED').length;
    const pendingTasks = allTasks.filter((t) => t.status !== 'COMPLETED' && t.status !== 'CANCELLED').length;
    const now = new Date();
    const overdueTasks = allTasks.filter((t) => t.status !== 'COMPLETED' && t.dueDate && new Date(t.dueDate) < now).length;

    // 5. Unique Squad Members across all TL's teams
    const memberMap = new Map();
    teams.forEach((team) => {
      team.members.forEach((m) => {
        if (m.employee && !memberMap.has(m.employee.id)) {
          memberMap.set(m.employee.id, {
            id: m.employee.id,
            userId: m.employee.user?.id,
            employeeCode: m.employee.employeeCode,
            fullName: `${m.employee.user?.firstName || ''} ${m.employee.user?.lastName || ''}`.trim(),
            email: m.employee.user?.email,
            department: m.employee.department?.name || 'Engineering',
            designation: m.employee.designation?.title || 'Team Member',
            responsibility: m.responsibility,
            squadName: team.teamName,
            status: m.status
          });
        }
      });
    });

    // If no team members assigned yet, pull candidate directory to keep directory populated
    let squadMembersList = Array.from(memberMap.values());
    if (squadMembersList.length === 0) {
      const activeEmps = await prisma.employee.findMany({
        where: { status: 'ACTIVE' },
        take: 6,
        include: {
          user: { select: { firstName: true, lastName: true, email: true } },
          department: { select: { name: true } },
          designation: { select: { title: true } }
        }
      });
      squadMembersList = activeEmps.map((e) => ({
        id: e.id,
        employeeCode: e.employeeCode,
        fullName: `${e.user?.firstName || ''} ${e.user?.lastName || ''}`.trim(),
        email: e.user?.email,
        department: e.department?.name || 'Unassigned',
        designation: e.designation?.title || 'Staff Member',
        responsibility: 'COLLABORATOR',
        squadName: 'General Directory',
        status: 'ACTIVE'
      }));
    }

    // 6. Recent Tasks
    const recentTasks = await prisma.task.findMany({
      where: {
        projectId: { in: projects.map((p) => p.id) }
      },
      orderBy: { createdAt: 'desc' },
      take: 6,
      include: {
        project: { select: { id: true, name: true, projectCode: true } },
        assignedTo: { select: { id: true, firstName: true, lastName: true } }
      }
    });

    return {
      stats: {
        squadCount: teams.length,
        totalSquadMembers: memberMap.size || squadMembersList.length,
        assignedProjectsCount: projects.length,
        activeProjectsCount: projects.filter((p) => p.status === 'IN_PROGRESS' || p.status === 'NEW' || p.status === 'PLANNING').length,
        totalAssignmentsCount: assignments.length,
        totalTasksCount: allTasks.length,
        completedTasksCount: completedTasks,
        pendingTasksCount: pendingTasks,
        overdueTasksCount: overdueTasks,
        taskCompletionRate: allTasks.length > 0 ? Math.round((completedTasks / allTasks.length) * 100) : 0
      },
      teams: teams.slice(0, 4),
      projects: projects.slice(0, 4),
      recentAssignments: assignments.slice(0, 6),
      squadMembers: squadMembersList.slice(0, 6),
      recentTasks
    };
  }


  /**
   * 6. Attendance Report
   * Filterable by date range, department, status with pagination
   */
  static async getAttendanceReport({ page = 1, limit = 20, startDate, endDate, departmentId, status }) {
    const pageNum = Math.max(1, parseInt(page, 10));
    const pageSize = Math.max(1, Math.min(100, parseInt(limit, 10)));
    const skip = (pageNum - 1) * pageSize;

    const where = {};
    const dateFilter = DashboardService.parseDateRange(startDate, endDate);
    if (dateFilter) where.date = dateFilter;
    if (status) where.status = status;
    if (departmentId) {
      where.employee = { departmentId };
    }

    const [totalRecords, records] = await Promise.all([
      prisma.attendance.count({ where }),
      prisma.attendance.findMany({
        where,
        skip,
        take: pageSize,
        orderBy: { date: 'desc' },
        include: {
          employee: {
            select: {
              id: true,
              employeeCode: true,
              user: { select: { firstName: true, lastName: true, email: true } },
              department: { select: { name: true } },
              designation: { select: { title: true } }
            }
          }
        }
      })
    ]);

    const data = records.map(r => ({
      id: r.id,
      date: r.date,
      employeeId: r.employee.id,
      employeeCode: r.employee.employeeCode,
      name: `${r.employee.user.firstName} ${r.employee.user.lastName}`,
      department: r.employee.department?.name || 'N/A',
      designation: r.employee.designation?.title || 'N/A',
      checkIn: r.checkIn,
      checkOut: r.checkOut,
      totalHours: r.totalHours ? parseFloat(r.totalHours) : null,
      status: r.status,
      location: r.location,
      remarks: r.remarks
    }));

    return {
      pagination: {
        page: pageNum,
        limit: pageSize,
        totalRecords,
        totalPages: Math.ceil(totalRecords / pageSize)
      },
      data
    };
  }

  /**
   * Dedicated Team Leader Dashboard Statistics & Squad Overview
   */
  static async getTeamLeaderDashboardStats(user) {
    const employee = await prisma.employee.findUnique({
      where: { userId: user.id }
    });

    // 1. Authorized Projects for TL
    const projects = await prisma.project.findMany({
      where: employee
        ? {
            OR: [
              { projectManagerId: employee.id },
              { members: { some: { employeeId: employee.id } } },
              { projectTeams: { some: { teamLeaderId: employee.id } } }
            ]
          }
        : {},
      orderBy: { createdAt: 'desc' },
      include: {
        client: { select: { id: true, companyName: true, clientCode: true } },
        projectTeams: { select: { id: true, teamName: true, status: true, _count: { select: { members: true } } } },
        tasks: { select: { id: true, status: true, dueDate: true, priority: true } },
        _count: { select: { members: true, tasks: true, projectTeams: true } }
      }
    });

    // 2. Project Teams led by TL or where TL participates
    const teams = await prisma.projectTeam.findMany({
      where: employee
        ? {
            OR: [
              { teamLeaderId: employee.id },
              { project: { projectManagerId: employee.id } },
              { members: { some: { employeeId: employee.id } } }
            ]
          }
        : {},
      orderBy: { createdAt: 'desc' },
      include: {
        project: { select: { id: true, name: true, projectCode: true, status: true } },
        members: {
          include: {
            employee: {
              include: {
                user: { select: { id: true, firstName: true, lastName: true, email: true, avatarUrl: true } },
                department: { select: { name: true } },
                designation: { select: { title: true } }
              }
            }
          }
        },
        _count: { select: { members: true, assignments: true } }
      }
    });

    // 3. Project Assignments created or managed by TL
    const assignments = await prisma.projectAssignment.findMany({
      where: employee
        ? {
            project: {
              OR: [
                { projectManagerId: employee.id },
                { members: { some: { employeeId: employee.id } } },
                { projectTeams: { some: { teamLeaderId: employee.id } } }
              ]
            }
          }
        : {},
      orderBy: { createdAt: 'desc' },
      take: 10,
      include: {
        project: { select: { id: true, name: true, projectCode: true } },
        projectTeam: { select: { id: true, teamName: true } },
        employee: {
          include: {
            user: { select: { id: true, firstName: true, lastName: true, email: true, avatarUrl: true } },
            department: { select: { name: true } },
            designation: { select: { title: true } }
          }
        }
      }
    });

    // 4. Tasks across TL's projects
    const allTasks = projects.flatMap((p) => p.tasks || []);
    const completedTasks = allTasks.filter((t) => t.status === 'COMPLETED').length;
    const pendingTasks = allTasks.filter((t) => t.status !== 'COMPLETED' && t.status !== 'CANCELLED').length;
    const now = new Date();
    const overdueTasks = allTasks.filter((t) => t.status !== 'COMPLETED' && t.dueDate && new Date(t.dueDate) < now).length;

    // 5. Unique Squad Members across all TL's teams
    const memberMap = new Map();
    teams.forEach((team) => {
      team.members.forEach((m) => {
        if (m.employee && !memberMap.has(m.employee.id)) {
          memberMap.set(m.employee.id, {
            id: m.employee.id,
            userId: m.employee.user?.id,
            employeeCode: m.employee.employeeCode,
            fullName: `${m.employee.user?.firstName || ''} ${m.employee.user?.lastName || ''}`.trim(),
            email: m.employee.user?.email,
            department: m.employee.department?.name || 'Engineering',
            designation: m.employee.designation?.title || 'Team Member',
            responsibility: m.responsibility,
            squadName: team.teamName,
            status: m.status
          });
        }
      });
    });

    // If no team members assigned yet, pull candidate directory to keep directory populated
    let squadMembersList = Array.from(memberMap.values());
    if (squadMembersList.length === 0) {
      const activeEmps = await prisma.employee.findMany({
        where: { status: 'ACTIVE' },
        take: 6,
        include: {
          user: { select: { firstName: true, lastName: true, email: true } },
          department: { select: { name: true } },
          designation: { select: { title: true } }
        }
      });
      squadMembersList = activeEmps.map((e) => ({
        id: e.id,
        employeeCode: e.employeeCode,
        fullName: `${e.user?.firstName || ''} ${e.user?.lastName || ''}`.trim(),
        email: e.user?.email,
        department: e.department?.name || 'Unassigned',
        designation: e.designation?.title || 'Staff Member',
        responsibility: 'COLLABORATOR',
        squadName: 'General Directory',
        status: 'ACTIVE'
      }));
    }

    // 6. Recent Tasks
    const recentTasks = await prisma.task.findMany({
      where: {
        projectId: { in: projects.map((p) => p.id) }
      },
      orderBy: { createdAt: 'desc' },
      take: 6,
      include: {
        project: { select: { id: true, name: true, projectCode: true } },
        assignedTo: { select: { id: true, firstName: true, lastName: true } }
      }
    });

    return {
      stats: {
        squadCount: teams.length,
        totalSquadMembers: memberMap.size || squadMembersList.length,
        assignedProjectsCount: projects.length,
        activeProjectsCount: projects.filter((p) => p.status === 'IN_PROGRESS' || p.status === 'NEW' || p.status === 'PLANNING').length,
        totalAssignmentsCount: assignments.length,
        totalTasksCount: allTasks.length,
        completedTasksCount: completedTasks,
        pendingTasksCount: pendingTasks,
        overdueTasksCount: overdueTasks,
        taskCompletionRate: allTasks.length > 0 ? Math.round((completedTasks / allTasks.length) * 100) : 0
      },
      teams: teams.slice(0, 4),
      projects: projects.slice(0, 4),
      recentAssignments: assignments.slice(0, 6),
      squadMembers: squadMembersList.slice(0, 6),
      recentTasks
    };
  }


  /**
   * 7. Expense Report
   * Grouped by category, project breakdown, filterable by date range and status
   */
  static async getExpenseReport({ page = 1, limit = 20, startDate, endDate, category, projectId, status }) {
    const pageNum = Math.max(1, parseInt(page, 10));
    const pageSize = Math.max(1, Math.min(100, parseInt(limit, 10)));
    const skip = (pageNum - 1) * pageSize;

    const where = {};
    const dateFilter = DashboardService.parseDateRange(startDate, endDate);
    if (dateFilter) where.expenseDate = dateFilter;
    if (category) where.category = category;
    if (projectId) where.projectId = projectId;
    if (status) where.status = status;

    const [totalRecords, expenses, totalSum] = await Promise.all([
      prisma.expense.count({ where }),
      prisma.expense.findMany({
        where,
        skip,
        take: pageSize,
        orderBy: { expenseDate: 'desc' },
        include: {
          project: { select: { id: true, projectCode: true, name: true } },
          createdBy: { select: { firstName: true, lastName: true } },
          approvedBy: { select: { firstName: true, lastName: true } }
        }
      }),
      prisma.expense.aggregate({
        where,
        _sum: { amount: true }
      })
    ]);

    const data = expenses.map(e => ({
      id: e.id,
      expenseNo: e.expenseNo,
      title: e.title,
      category: e.category,
      amount: parseFloat(e.amount),
      status: e.status,
      expenseDate: e.expenseDate,
      project: e.project ? `${e.project.projectCode} - ${e.project.name}` : 'General / Overhead',
      createdBy: e.createdBy ? `${e.createdBy.firstName} ${e.createdBy.lastName}` : null,
      approvedBy: e.approvedBy ? `${e.approvedBy.firstName} ${e.approvedBy.lastName}` : null,
      receiptUrl: e.receiptUrl
    }));

    return {
      summary: {
        totalExpenseAmount: parseFloat((totalSum._sum.amount || 0).toFixed(2))
      },
      pagination: {
        page: pageNum,
        limit: pageSize,
        totalRecords,
        totalPages: Math.ceil(totalRecords / pageSize)
      },
      data
    };
  }

  /**
   * 8. Refund Report
   * Filterable by status and date range with financial impact stats
   */
  static async getRefundReport({ page = 1, limit = 20, startDate, endDate, status }) {
    const pageNum = Math.max(1, parseInt(page, 10));
    const pageSize = Math.max(1, Math.min(100, parseInt(limit, 10)));
    const skip = (pageNum - 1) * pageSize;

    const where = {};
    const dateFilter = DashboardService.parseDateRange(startDate, endDate);
    if (dateFilter) where.createdAt = dateFilter;
    if (status) where.status = status;

    const [totalRecords, refunds, totalRefundedSum] = await Promise.all([
      prisma.refund.count({ where }),
      prisma.refund.findMany({
        where,
        skip,
        take: pageSize,
        orderBy: { createdAt: 'desc' },
        include: {
          client: { select: { id: true, clientCode: true, companyName: true } },
          project: { select: { id: true, projectCode: true, name: true } },
          payment: { select: { paymentNumber: true, amount: true } },
          requestedBy: { select: { firstName: true, lastName: true } },
          approvedBy: { select: { firstName: true, lastName: true } },
          processedBy: { select: { firstName: true, lastName: true } }
        }
      }),
      prisma.refund.aggregate({
        where: { ...where, status: 'REFUNDED' },
        _sum: { amount: true }
      })
    ]);

    const data = refunds.map(r => ({
      id: r.id,
      refundNumber: r.refundNumber,
      amount: parseFloat(r.amount),
      reason: r.reason,
      status: r.status,
      transactionRef: r.transactionRef,
      paymentNumber: r.payment?.paymentNumber,
      client: r.client ? `${r.client.clientCode} - ${r.client.companyName}` : 'N/A',
      project: r.project ? `${r.project.projectCode} - ${r.project.name}` : 'N/A',
      requestedBy: r.requestedBy ? `${r.requestedBy.firstName} ${r.requestedBy.lastName}` : null,
      approvedBy: r.approvedBy ? `${r.approvedBy.firstName} ${r.approvedBy.lastName}` : null,
      processedBy: r.processedBy ? `${r.processedBy.firstName} ${r.processedBy.lastName}` : null,
      processedAt: r.processedAt,
      createdAt: r.createdAt
    }));

    return {
      summary: {
        totalCompletedRefundsAmount: parseFloat((totalRefundedSum._sum.amount || 0).toFixed(2))
      },
      pagination: {
        page: pageNum,
        limit: pageSize,
        totalRecords,
        totalPages: Math.ceil(totalRecords / pageSize)
      },
      data
    };
  }

  /**
   * Preserved: Recent System Activities & Audit Trail
   */
  static async getRecentActivities(limit = 15) {
    const take = Math.max(1, Math.min(50, parseInt(limit, 10) || 15));
    return prisma.activityLog.findMany({
      take,
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            role: true,
            avatarUrl: true
          }
        }
      }
    });
  }

  /**
   * Preserved: Announcements & Notifications for user
   */
  static async getUserNotifications(userId) {
    const [notifications, announcements] = await Promise.all([
      prisma.notification.findMany({
        where: { userId },
        take: 20,
        orderBy: { createdAt: 'desc' }
      }),
      prisma.announcement.findMany({
        where: { isPublished: true },
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: {
          createdBy: { select: { firstName: true, lastName: true } }
        }
      })
    ]);

    return { notifications, announcements };
  }

  static async markNotificationRead(id, userId) {
    return prisma.notification.updateMany({
      where: { id, userId },
      data: { isRead: true }
    });
  }

  static async createAnnouncement({ title, content, isPublished = true, createdById }) {
    return prisma.announcement.create({
      data: {
        title: title.trim(),
        content: content.trim(),
        isPublished,
        createdById: createdById || null
      }
    });
  }
}
