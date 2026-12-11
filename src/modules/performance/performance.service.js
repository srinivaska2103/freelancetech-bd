import prisma from '../../config/prisma.js';

const DEFAULT_WEIGHTS = {
  attendance: 20,
  taskCompletion: 30,
  projectContribution: 25,
  deadlineAdherence: 15,
  workQuality: 10
};

export class PerformanceService {
  static async getAnalytics({ user, month, year, departmentId, search }) {
    const companyId = user.companyId;
    const role = (user.role || '').toUpperCase();
    const now = new Date();
    const targetYear = year ? parseInt(year, 10) : now.getFullYear();
    const targetMonth = month ? parseInt(month, 10) - 1 : now.getMonth();

    const periodStart = new Date(targetYear, targetMonth, 1);
    const periodEnd = new Date(targetYear, targetMonth + 1, 0, 23, 59, 59, 999);

    // Role-based employee scope
    const empWhere = {
      companyId,
      status: 'ACTIVE'
    };

    if (departmentId) {
      empWhere.departmentId = departmentId;
    }

    if (role === 'EMPLOYEE') {
      empWhere.userId = user.id;
    } else if (role === 'PROJECT_MANAGER' || role === 'TEAM_LEADER') {
      const myProjects = await prisma.projectMember.findMany({
        where: { employee: { userId: user.id } },
        select: { projectId: true }
      });
      const projectIds = myProjects.map((p) => p.projectId);
      if (projectIds.length > 0) {
        empWhere.projectMemberships = {
          some: { projectId: { in: projectIds } }
        };
      } else {
        empWhere.userId = user.id;
      }
    }

    const employees = await prisma.employee.findMany({
      where: empWhere,
      include: {
        user: { select: { id: true, firstName: true, lastName: true, email: true, role: true } },
        department: { select: { id: true, name: true } },
        designation: { select: { id: true, title: true } },
        attendanceRecords: {
          where: { date: { gte: periodStart, lte: periodEnd } }
        },
        leaveRequests: {
          where: {
            status: 'APPROVED',
            startDate: { lte: periodEnd },
            endDate: { gte: periodStart }
          }
        },
        projectMemberships: {
          include: {
            project: { select: { id: true, name: true, status: true } }
          }
        }
      }
    });

    const filteredEmployees = search
      ? employees.filter((e) => {
          const fullName = `${e.user?.firstName || ''} ${e.user?.lastName || ''}`.toLowerCase();
          const q = search.toLowerCase();
          return (
            fullName.includes(q) ||
            (e.employeeCode || '').toLowerCase().includes(q) ||
            (e.department?.name || '').toLowerCase().includes(q) ||
            (e.designation?.title || '').toLowerCase().includes(q)
          );
        })
      : employees;

    const allTasks = await prisma.task.findMany({
      where: {
        companyId,
        createdAt: { lte: periodEnd }
      }
    });

    const evaluated = filteredEmployees.map((emp) => {
      const fullName = `${emp.user?.firstName || ''} ${emp.user?.lastName || ''}`.trim() || emp.employeeCode;
      const empTasks = allTasks.filter((t) => t.assignedToId === emp.id || t.assigneeId === emp.id);

      // 1. Attendance & Punctuality (20%) - exclude approved leaves from penalties
      const totalAtt = emp.attendanceRecords.length;
      const onTimeAtt = emp.attendanceRecords.filter((a) => !a.isLate).length;
      const approvedLeaveDays = emp.leaveRequests.reduce((sum, l) => sum + (Number(l.totalDays) || 1), 0);
      const attendanceScore = totalAtt > 0
        ? Math.round((onTimeAtt / totalAtt) * 100)
        : approvedLeaveDays > 0
        ? 100
        : 75;

      // 2. Task Completion (30%) - exclude blocked/ON_HOLD & CANCELLED
      const eligibleTasks = empTasks.filter((t) => t.status !== 'CANCELLED' && t.status !== 'ON_HOLD');
      const completedTasks = eligibleTasks.filter((t) => t.status === 'COMPLETED');
      const overdueTasks = eligibleTasks.filter(
        (t) => t.status !== 'COMPLETED' && t.dueDate && new Date(t.dueDate) < now
      );
      const taskScore = eligibleTasks.length > 0
        ? Math.round((completedTasks.length / eligibleTasks.length) * 100)
        : 80;

      // 3. Project Contribution (25%)
      const activeProjects = emp.projectMemberships.length;
      const projectScore = activeProjects > 0 ? Math.min(100, 60 + activeProjects * 15) : 70;

      // 4. Deadline Adherence (15%)
      const tasksWithDue = eligibleTasks.filter((t) => t.dueDate);
      const onTimeTasks = tasksWithDue.filter(
        (t) => t.status === 'COMPLETED' && (!t.updatedAt || new Date(t.updatedAt) <= new Date(t.dueDate))
      );
      const deadlineScore = tasksWithDue.length > 0
        ? Math.round((onTimeTasks.length / tasksWithDue.length) * 100)
        : 85;

      // 5. Work Quality & Manager Review (10%)
      const qualityScore = eligibleTasks.length > 0
        ? Math.min(100, Math.round(((completedTasks.length + empTasks.filter((t) => t.status === 'IN_REVIEW').length * 0.8) / eligibleTasks.length) * 100))
        : 85;

      const overallScore = Math.round(
        (attendanceScore * DEFAULT_WEIGHTS.attendance +
          taskScore * DEFAULT_WEIGHTS.taskCompletion +
          projectScore * DEFAULT_WEIGHTS.projectContribution +
          deadlineScore * DEFAULT_WEIGHTS.deadlineAdherence +
          qualityScore * DEFAULT_WEIGHTS.workQuality) /
          100
      );

      const strengths = [];
      const suggestions = [];
      if (attendanceScore >= 90) strengths.push('Consistent punctuality & attendance');
      else if (attendanceScore < 75) suggestions.push('Improve check-in punctuality');

      if (taskScore >= 85) strengths.push('High task completion rate');
      else if (taskScore < 70) suggestions.push('Focus on completing assigned deliverables');

      if (deadlineScore >= 85) strengths.push('Strong deadline adherence');
      else if (overdueTasks.length > 0) suggestions.push(`Resolve ${overdueTasks.length} overdue task(s)`);

      if (activeProjects >= 2) strengths.push('Active multi-project contributor');

      return {
        employeeId: emp.id,
        employeeCode: emp.employeeCode,
        name: fullName,
        email: emp.user?.email,
        role: emp.user?.role,
        department: emp.department?.name || 'General',
        designation: emp.designation?.title || 'Team Member',
        overallScore,
        metrics: {
          attendanceScore,
          taskScore,
          projectScore,
          deadlineScore,
          qualityScore
        },
        counts: {
          attendanceDays: totalAtt,
          approvedLeaveDays,
          totalTasks: eligibleTasks.length,
          completedTasks: completedTasks.length,
          overdueTasks: overdueTasks.length,
          activeProjects
        },
        strengths: strengths.length > 0 ? strengths : ['Steady contributor'],
        suggestions: suggestions.length > 0 ? suggestions : ['Maintain current momentum']
      };
    });

    evaluated.sort((a, b) => b.overallScore - a.overallScore);

    const evaluatedCount = evaluated.length;
    const overallScore = evaluatedCount > 0
      ? Math.round(evaluated.reduce((s, e) => s + e.overallScore, 0) / evaluatedCount)
      : 0;
    const topPerformersCount = evaluated.filter((e) => e.overallScore >= 85).length;
    const needsSupportCount = evaluated.filter((e) => e.overallScore < 70).length;

    // Department-wise breakdown
    const deptMap = {};
    for (const e of evaluated) {
      if (!deptMap[e.department]) deptMap[e.department] = { department: e.department, total: 0, count: 0 };
      deptMap[e.department].total += e.overallScore;
      deptMap[e.department].count += 1;
    }
    const departmentBreakdown = Object.values(deptMap).map((d) => ({
      department: d.department,
      averageScore: Math.round(d.total / d.count),
      employeeCount: d.count
    }));

    return {
      weights: DEFAULT_WEIGHTS,
      period: { month: targetMonth + 1, year: targetYear },
      summary: {
        overallScore,
        evaluatedCount,
        topPerformersCount,
        needsSupportCount
      },
      departmentBreakdown,
      employees: evaluated
    };
  }
}
