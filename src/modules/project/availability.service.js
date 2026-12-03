import prisma from '../../config/prisma.js';
import { AttendanceStatuses, LeaveStatuses } from '../../utils/constants.js';

function getTodayUtc() {
  const now = new Date();
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
}

export class AvailabilityService {
  /**
   * Calculate real-time availability, attendance, leave, workload, and skills for all company employees
   */
  static async getEmployeesAvailability({ statusFilter, departmentId, search } = {}) {
    const today = getTodayUtc();

    const employeeWhere = {
      status: 'ACTIVE',
      user: {
        role: { not: 'CEO' }
      }
    };

    if (departmentId) {
      employeeWhere.departmentId = departmentId;
    }

    if (search && search.trim()) {
      const q = search.trim();
      employeeWhere.OR = [
        { employeeCode: { contains: q, mode: 'insensitive' } },
        { user: { firstName: { contains: q, mode: 'insensitive' } } },
        { user: { lastName: { contains: q, mode: 'insensitive' } } },
        { user: { email: { contains: q, mode: 'insensitive' } } },
        { department: { name: { contains: q, mode: 'insensitive' } } },
        { designation: { title: { contains: q, mode: 'insensitive' } } }
      ];
    }

    const employees = await prisma.employee.findMany({
      where: employeeWhere,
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
        },
        department: { select: { id: true, name: true, code: true } },
        designation: { select: { id: true, title: true, code: true } },
        attendanceRecords: {
          where: { date: today },
          take: 1
        }
      },
      orderBy: { employeeCode: 'asc' }
    });

    const empIds = employees.map((e) => e.id);
    const userIds = employees.map((e) => e.user?.id).filter(Boolean);

    const [approvedLeaves, activeAssignments, managedProjects, projectMemberships, teamMemberships, activeTasks] = await Promise.all([
      empIds.length > 0
        ? prisma.leaveRequest.findMany({
            where: {
              employeeId: { in: empIds },
              status: LeaveStatuses.APPROVED,
              startDate: { lte: today },
              endDate: { gte: today }
            },
            select: { employeeId: true }
          })
        : [],
      empIds.length > 0
        ? prisma.projectAssignment.findMany({
            where: {
              employeeId: { in: empIds }
            },
            include: {
              project: { select: { id: true, name: true, projectCode: true, status: true, priority: true } }
            }
          })
        : [],
      empIds.length > 0
        ? prisma.project.findMany({
            where: { projectManagerId: { in: empIds } },
            select: { id: true, name: true, projectCode: true, status: true, priority: true, projectManagerId: true }
          })
        : [],
      empIds.length > 0
        ? prisma.projectMember.findMany({
            where: { employeeId: { in: empIds } },
            include: {
              project: { select: { id: true, name: true, projectCode: true, status: true, priority: true } }
            }
          })
        : [],
      empIds.length > 0
        ? prisma.projectTeamMember.findMany({
            where: { employeeId: { in: empIds } },
            include: {
              projectTeam: {
                include: {
                  project: { select: { id: true, name: true, projectCode: true, status: true, priority: true } }
                }
              }
            }
          })
        : [],
      userIds.length > 0
        ? prisma.task.findMany({
            where: {
              assignedToId: { in: userIds },
              status: { in: ['TODO', 'IN_PROGRESS', 'IN_REVIEW'] }
            },
            select: { id: true, assignedToId: true, title: true, priority: true, dueDate: true, projectId: true }
          })
        : []
    ]);

    const onLeaveSet = new Set(approvedLeaves.map((l) => l.employeeId));
    const assignmentsByEmp = new Map();
    const addProjectForEmp = (empId, proj, roleLabel, assignmentId) => {
      if (!empId || !proj?.id) return;
      if (['COMPLETED', 'CANCELLED'].includes(proj.status)) return;
      if (!assignmentsByEmp.has(empId)) assignmentsByEmp.set(empId, new Map());
      const map = assignmentsByEmp.get(empId);
      if (!map.has(proj.id)) {
        map.set(proj.id, {
          assignmentId: assignmentId || proj.id,
          project: proj,
          role: roleLabel
        });
      }
    };

    for (const a of activeAssignments) {
      addProjectForEmp(a.employeeId, a.project, a.role || 'Assigned', a.id);
    }
    for (const p of managedProjects) {
      addProjectForEmp(p.projectManagerId, p, 'Project Manager', p.id);
    }
    for (const m of projectMemberships) {
      addProjectForEmp(m.employeeId, m.project, m.role || 'Member', m.id);
    }
    for (const tm of teamMemberships) {
      addProjectForEmp(tm.employeeId, tm.projectTeam?.project, tm.responsibility || 'Team Member', tm.id);
    }

    const tasksByUser = new Map();
    for (const t of activeTasks) {
      if (!tasksByUser.has(t.assignedToId)) tasksByUser.set(t.assignedToId, []);
      tasksByUser.get(t.assignedToId).push(t);
    }

    const results = employees.map((emp) => {
      const todayAtt = emp.attendanceRecords?.[0] || null;
      const isOnLeave = onLeaveSet.has(emp.id);
      const isCheckedIn = Boolean(todayAtt && todayAtt.checkIn && !todayAtt.checkOut);
      const isPresent = Boolean(todayAtt && todayAtt.checkIn);

      const empProjMap = assignmentsByEmp.get(emp.id);
      const assignments = empProjMap ? Array.from(empProjMap.values()) : [];
      const userTasks = tasksByUser.get(emp.user?.id) || [];

      const activeAssignmentsCount = assignments.length;
      const activeTasksCount = userTasks.length;
      const workloadPercent = Math.min(100, activeAssignmentsCount * 35 + activeTasksCount * 10);

      let availabilityStatus = 'Not Checked In';
      if (isOnLeave) {
        availabilityStatus = 'On Leave';
      } else if (!isCheckedIn) {
        availabilityStatus = 'Not Checked In';
      } else if (workloadPercent >= 80 || activeAssignmentsCount >= 2 || activeTasksCount >= 5) {
        availabilityStatus = 'Busy';
      } else {
        availabilityStatus = 'Available';
      }

      const skills = [
        emp.designation?.title,
        emp.department?.name,
        emp.user?.role?.replace(/_/g, ' ')
      ].filter(Boolean);

      return {
        employeeId: emp.id,
        userId: emp.user?.id,
        employeeCode: emp.employeeCode,
        name: `${emp.user?.firstName || ''} ${emp.user?.lastName || ''}`.trim(),
        email: emp.user?.email,
        role: emp.user?.role,
        department: emp.department?.name || 'Unassigned',
        departmentId: emp.departmentId,
        designation: emp.designation?.title || 'Unassigned',
        employmentType: emp.employmentType,
        skills,
        availabilityStatus,
        isPresent,
        isCheckedIn,
        isOnLeave,
        attendance: todayAtt
          ? {
              checkIn: todayAtt.checkIn,
              checkOut: todayAtt.checkOut,
              status: todayAtt.status
            }
          : null,
        activeAssignmentsCount,
        activeTasksCount,
        workloadPercent,
        activeProjects: assignments.map((a) => ({
          assignmentId: a.id,
          projectId: a.project?.id,
          projectName: a.project?.name,
          projectCode: a.project?.projectCode,
          role: a.role,
          priority: a.project?.priority
        }))
      };
    });

    const filtered = statusFilter && statusFilter !== 'ALL'
      ? results.filter((r) => {
          if (statusFilter === 'Present') return r.isPresent;
          return r.availabilityStatus === statusFilter;
        })
      : results;

    const summary = {
      total: results.length,
      available: results.filter((r) => r.availabilityStatus === 'Available').length,
      busy: results.filter((r) => r.availabilityStatus === 'Busy').length,
      onLeave: results.filter((r) => r.availabilityStatus === 'On Leave').length,
      notCheckedIn: results.filter((r) => r.availabilityStatus === 'Not Checked In').length,
      present: results.filter((r) => r.isPresent).length
    };

    return { employees: filtered, summary };
  }

  /**
   * Validate an employee before assigning to a project
   */
  static async validateAssignment({ employeeId, projectId, startDate, endDate }) {
    if (!employeeId) {
      throw { status: 400, message: 'employeeId is required for validation.' };
    }

    const { employees } = await this.getEmployeesAvailability({});
    const emp = employees.find((e) => e.employeeId === employeeId);
    if (!emp) {
      throw { status: 404, message: 'Employee not found or not eligible for assignment.' };
    }

    const warnings = [];
    const blockers = [];

    if (emp.isOnLeave) {
      blockers.push('Employee has an approved leave today.');
    }

    if (startDate && endDate) {
      const overlappingLeave = await prisma.leaveRequest.findFirst({
        where: {
          employeeId,
          status: LeaveStatuses.APPROVED,
          startDate: { lte: new Date(endDate) },
          endDate: { gte: new Date(startDate) }
        }
      });
      if (overlappingLeave) {
        blockers.push('Employee has approved leave overlapping the selected assignment dates.');
      }
    }

    if (!emp.isCheckedIn && !emp.isOnLeave) {
      warnings.push('Employee is currently Not Checked In today.');
    }

    if (emp.workloadPercent >= 80) {
      warnings.push(`Employee workload is high (${emp.workloadPercent}%).`);
    }

    if (projectId) {
      const alreadyAssigned = emp.activeProjects.some((p) => p.projectId === projectId);
      if (alreadyAssigned) {
        warnings.push('Employee is already assigned to this project.');
      }
    }

    return {
      eligible: blockers.length === 0,
      blockers,
      warnings,
      availability: emp
    };
  }
}
