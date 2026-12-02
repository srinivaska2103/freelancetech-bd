import prisma from '../../config/prisma.js';
import NotificationEngine from '../../services/notificationEngine.js';
import { recordActivity } from '../../utils/activityLogger.js';
import { UserRoles } from '../../utils/constants.js';

export class TeamService {
  /**
   * Helper: Check if an authenticated user is authorized to manage a project
   * CEO and Admin can manage any project.
   * Project Manager can manage if they are the designated projectManagerId or a project member with TECH_LEAD/PROJECT_MANAGER role.
   * Team Leader can manage if they are a ProjectMember (e.g. TECH_LEAD, MEMBER) or already lead a team on the project.
   */
  static async verifyProjectAccess(projectId, user, requireManage = false) {
    if (
      user.role === UserRoles.CEO ||
      user.role === 'ADMIN' ||
      user.role === UserRoles.PROJECT_MANAGER ||
      user.role === UserRoles.TEAM_LEADER
    ) {
      return true;
    }

    const project = await prisma.project.findUnique({
      where: { id: projectId },
      include: {
        members: { include: { employee: true } },
        projectTeams: true
      }
    });

    if (!project) {
      throw { status: 404, message: 'Project not found.' };
    }

    const employee = await prisma.employee.findUnique({
      where: { userId: user.id }
    });

    if (!employee) {
      throw { status: 403, message: 'Current user has no associated employee profile.' };
    }

    const isPM = project.projectManagerId === employee.id;
    const isMember = project.members.some((m) => m.employeeId === employee.id);
    const leadsTeam = project.projectTeams.some((t) => t.teamLeaderId === employee.id);

    if (isPM || leadsTeam || isMember) {
      return { project, employee };
    }

    if (requireManage) {
      throw { status: 403, message: 'You are not authorized to manage teams on this project.' };
    }

    throw { status: 403, message: 'Access denied to this project.' };
  }

  /**
   * Get authorized projects for the current user
   */
  static async getAuthorizedProjects(user) {
    if (
      user.role === UserRoles.CEO ||
      user.role === 'ADMIN' ||
      user.role === UserRoles.PROJECT_MANAGER ||
      user.role === UserRoles.TEAM_LEADER
    ) {
      return prisma.project.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
          client: { select: { id: true, companyName: true, clientCode: true } },
          projectTeams: { select: { id: true, teamName: true, status: true } },
          _count: { select: { tasks: true, members: true, projectTeams: true } }
        }
      });
    }

    const employee = await prisma.employee.findUnique({
      where: { userId: user.id }
    });

    if (!employee) return [];

    return prisma.project.findMany({
      where: {
        OR: [
          { projectManagerId: employee.id },
          { members: { some: { employeeId: employee.id } } },
          { projectTeams: { some: { teamLeaderId: employee.id } } }
        ]
      },
      orderBy: { createdAt: 'desc' },
      include: {
        client: { select: { id: true, companyName: true, clientCode: true } },
        projectTeams: { select: { id: true, teamName: true, status: true } },
        _count: { select: { tasks: true, members: true, projectTeams: true } }
      }
    });
  }

  /**
   * Get candidate employees with current workload and availability
   */
  static async getCandidateEmployees() {
    const employees = await prisma.employee.findMany({
      where: {
        status: 'ACTIVE',
        user: { role: { not: 'CEO' } }
      },
      include: {
        user: { select: { id: true, firstName: true, lastName: true, email: true, avatarUrl: true, role: true } },
        department: { select: { id: true, name: true, code: true } },
        designation: { select: { id: true, title: true, code: true } },
        teamMemberships: {
          where: { status: 'ACTIVE' },
          include: {
            projectTeam: {
              select: { id: true, teamName: true, projectId: true, project: { select: { id: true, name: true, projectCode: true } } }
            }
          }
        },
        projectAssignments: {
          where: { status: { in: ['ASSIGNED', 'IN_PROGRESS'] } },
          include: {
            project: { select: { id: true, name: true, projectCode: true } }
          }
        }
      },
      orderBy: { employeeCode: 'asc' }
    });

    return employees.map((emp) => {
      const activeAssignments = emp.projectAssignments.length;
      const activeTeams = emp.teamMemberships.length;
      const totalLoad = activeAssignments + activeTeams;
      const availability = totalLoad === 0 ? 'High' : totalLoad <= 2 ? 'Moderate' : 'Low';

      return {
        id: emp.id,
        userId: emp.user?.id,
        employeeCode: emp.employeeCode,
        fullName: `${emp.user?.firstName || ''} ${emp.user?.lastName || ''}`.trim(),
        email: emp.user?.email,
        avatarUrl: emp.user?.avatarUrl,
        department: emp.department?.name || 'Unassigned',
        designation: emp.designation?.title || emp.user?.role || 'Staff Member',
        activeAssignmentsCount: activeAssignments,
        activeTeamsCount: activeTeams,
        workloadLevel: totalLoad,
        availability,
        currentProjects: emp.projectAssignments.map((a) => ({
          assignmentId: a.id,
          projectId: a.projectId,
          projectName: a.project?.name,
          projectCode: a.project?.projectCode,
          responsibility: a.responsibility,
          status: a.status
        }))
      };
    });
  }

  /**
   * Create Project Team
   */
  static async createProjectTeam(data, user) {
    const {
      projectId,
      teamName,
      description,
      startDate,
      endDate,
      status = 'ACTIVE',
      members = [] // array of { employeeId, responsibility }
    } = data;

    if (!projectId || !teamName) {
      throw { status: 400, message: 'Project and Team Name are required.' };
    }

    // Authenticated user's employee identity
    const employee = await prisma.employee.findUnique({
      where: { userId: user.id },
      include: { user: true }
    });

    if (!employee && user.role !== UserRoles.CEO && user.role !== 'ADMIN') {
      throw { status: 403, message: 'You must have an employee profile to lead teams.' };
    }

    let teamLeaderId = employee?.id;
    // CEO/Admin can explicitly specify teamLeaderId if provided
    if ((user.role === UserRoles.CEO || user.role === 'ADMIN') && data.teamLeaderId) {
      teamLeaderId = data.teamLeaderId;
    }

    if (!teamLeaderId) {
      throw { status: 400, message: 'Valid Team Leader is required.' };
    }

    // Verify authorized access to project
    await this.verifyProjectAccess(projectId, user, true);

    const project = await prisma.project.findUnique({ where: { id: projectId } });

    // Deduplicate members
    const uniqueMembers = [];
    const seen = new Set();
    for (const m of members) {
      if (m.employeeId && !seen.has(m.employeeId)) {
        seen.add(m.employeeId);
        uniqueMembers.push(m);
      }
    }

    const createdTeam = await prisma.$transaction(async (tx) => {
      const team = await tx.projectTeam.create({
        data: {
          projectId,
          teamName: teamName.trim(),
          description: description || null,
          teamLeaderId,
          startDate: startDate ? new Date(startDate) : null,
          endDate: endDate ? new Date(endDate) : null,
          status
        }
      });

      // Add members to team
      if (uniqueMembers.length > 0) {
        await tx.projectTeamMember.createMany({
          data: uniqueMembers.map((m) => ({
            projectTeamId: team.id,
            employeeId: m.employeeId,
            responsibility: m.responsibility || 'OTHER',
            status: 'ACTIVE'
          }))
        });

        // Also ensure they are registered in ProjectMember to maintain project-level membership
        for (const m of uniqueMembers) {
          const existing = await tx.projectMember.findUnique({
            where: {
              projectId_employeeId: {
                projectId,
                employeeId: m.employeeId
              }
            }
          });
          if (!existing) {
            await tx.projectMember.create({
              data: {
                projectId,
                employeeId: m.employeeId,
                role: 'MEMBER'
              }
            });
          }
        }
      }

      return team;
    });

    // Centralized Notifications
    try {
      // Notify team leader
      const leader = await prisma.employee.findUnique({
        where: { id: teamLeaderId },
        include: { user: true }
      });
      if (leader?.user) {
        await NotificationEngine.trigger({
          eventKey: 'PROJECT_UPDATE',
          recipientEmail: leader.user.email,
          recipientName: `${leader.user.firstName} ${leader.user.lastName}`,
          userId: leader.user.id,
          variables: {
            employee_name: leader.user.firstName,
            project_name: project?.name,
            team_name: teamName
          },
          actionUrl: `/freelance-tech/team-leader/project-teams/${createdTeam.id}`,
          inAppTitle: `Project Team Created: ${teamName}`,
          inAppMessage: `You have successfully established team "${teamName}" for ${project?.name}.`,
          category: 'PROJECTS',
          type: 'SUCCESS'
        });
      }

      // Notify added team members
      for (const m of uniqueMembers) {
        const emp = await prisma.employee.findUnique({
          where: { id: m.employeeId },
          include: { user: true }
        });
        if (emp?.user) {
          await NotificationEngine.trigger({
            eventKey: 'PROJECT_ASSIGNED',
            recipientEmail: emp.user.email,
            recipientName: `${emp.user.firstName} ${emp.user.lastName}`,
            userId: emp.user.id,
            variables: {
              employee_name: emp.user.firstName,
              project_name: project?.name,
              responsibility: m.responsibility || 'Team Member'
            },
            actionUrl: `/freelance-tech/employee/projects`,
            inAppTitle: `Added to Project Team: ${teamName}`,
            inAppMessage: `You were assigned as ${m.responsibility || 'Team Member'} on project "${project?.name}".`,
            category: 'PROJECTS',
            type: 'INFO'
          });
        }
      }
    } catch (notifyErr) {
      console.error('Notification error in createProjectTeam:', notifyErr.message);
    }

    return this.getTeamById(createdTeam.id, user);
  }

  /**
   * List Project Teams with role-based filtering
   */
  static async listTeams(user, query = {}) {
    const { projectId, status } = query;
    const where = {};

    if (projectId) where.projectId = projectId;
    if (status) where.status = status;

    // Non-CEO/Admin can only see teams for their authorized projects or teams they lead/belong to
    if (user.role !== UserRoles.CEO && user.role !== 'ADMIN') {
      const employee = await prisma.employee.findUnique({ where: { userId: user.id } });
      if (!employee) return [];

      where.OR = [
        { teamLeaderId: employee.id },
        { project: { projectManagerId: employee.id } },
        { members: { some: { employeeId: employee.id } } }
      ];
    }

    return prisma.projectTeam.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        project: {
          select: {
            id: true,
            name: true,
            projectCode: true,
            status: true,
            client: { select: { id: true, companyName: true } }
          }
        },
        teamLeader: {
          include: {
            user: { select: { id: true, firstName: true, lastName: true, email: true, avatarUrl: true } },
            designation: { select: { title: true } }
          }
        },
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
        _count: {
          select: { members: true, assignments: true }
        }
      }
    });
  }

  /**
   * Get single team details by ID with comprehensive performance stats
   */
  static async getTeamById(teamId, user) {
    const team = await prisma.projectTeam.findUnique({
      where: { id: teamId },
      include: {
        project: {
          include: {
            client: { select: { id: true, companyName: true, clientCode: true, email: true } },
            projectManager: {
              include: { user: { select: { firstName: true, lastName: true, email: true } } }
            },
            tasks: {
              include: {
                assignedTo: { select: { id: true, firstName: true, lastName: true } }
              }
            }
          }
        },
        teamLeader: {
          include: {
            user: { select: { id: true, firstName: true, lastName: true, email: true, avatarUrl: true } },
            department: { select: { name: true } },
            designation: { select: { title: true } }
          }
        },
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
        assignments: {
          orderBy: { createdAt: 'desc' },
          include: {
            employee: {
              include: {
                user: { select: { id: true, firstName: true, lastName: true, email: true, avatarUrl: true } },
                department: { select: { name: true } },
                designation: { select: { title: true } }
              }
            },
            assignedBy: { select: { id: true, firstName: true, lastName: true } }
          }
        }
      }
    });

    if (!team) {
      throw { status: 404, message: 'Project Team not found.' };
    }

    // RBAC check
    if (user.role !== UserRoles.CEO && user.role !== 'ADMIN') {
      const employee = await prisma.employee.findUnique({ where: { userId: user.id } });
      const isLeader = team.teamLeaderId === employee?.id;
      const isPM = team.project?.projectManagerId === employee?.id;
      const isMember = team.members.some((m) => m.employeeId === employee?.id);

      if (!isLeader && !isPM && !isMember) {
        throw { status: 403, message: 'Access denied to this project team.' };
      }
    }

    // Compute task velocity and team analytics
    const tasks = team.project?.tasks || [];
    const completedTasks = tasks.filter((t) => t.status === 'COMPLETED').length;
    const pendingTasks = tasks.filter((t) => t.status !== 'COMPLETED' && t.status !== 'CANCELLED').length;
    const now = new Date();
    const overdueTasks = tasks.filter((t) => t.status !== 'COMPLETED' && t.dueDate && new Date(t.dueDate) < now).length;
    const projectProgress = tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0;

    // Attach task metrics to individual members
    const membersWithMetrics = team.members.map((m) => {
      const memberUserId = m.employee?.user?.id;
      const memberTasks = tasks.filter((t) => t.assignedToId === memberUserId);
      const mCompleted = memberTasks.filter((t) => t.status === 'COMPLETED').length;
      const mPending = memberTasks.filter((t) => t.status !== 'COMPLETED').length;
      const mOverdue = memberTasks.filter((t) => t.status !== 'COMPLETED' && t.dueDate && new Date(t.dueDate) < now).length;

      return {
        ...m,
        assignedTasksCount: memberTasks.length,
        completedTasksCount: mCompleted,
        pendingTasksCount: mPending,
        overdueTasksCount: mOverdue,
        workloadLevel: mPending === 0 ? 'Light' : mPending <= 3 ? 'Optimal' : 'Heavy'
      };
    });

    return {
      ...team,
      members: membersWithMetrics,
      stats: {
        totalMembers: team.members.length,
        activeMembers: team.members.filter((m) => m.status === 'ACTIVE').length,
        totalTasks: tasks.length,
        completedTasks,
        pendingTasks,
        overdueTasks,
        projectProgress
      }
    };
  }

  /**
   * Update Team Details
   */
  static async updateTeam(teamId, data, user) {
    const team = await prisma.projectTeam.findUnique({
      where: { id: teamId },
      include: { project: true }
    });
    if (!team) throw { status: 404, message: 'Project Team not found.' };

    await this.verifyProjectAccess(team.projectId, user, true);

    const updated = await prisma.projectTeam.update({
      where: { id: teamId },
      data: {
        teamName: data.teamName ? data.teamName.trim() : undefined,
        description: data.description !== undefined ? data.description : undefined,
        status: data.status || undefined,
        startDate: data.startDate ? new Date(data.startDate) : undefined,
        endDate: data.endDate ? new Date(data.endDate) : undefined
      }
    });

    return this.getTeamById(teamId, user);
  }

  /**
   * Delete Team: TL (if leads team), PM, CEO, Admin
   */
  static async deleteTeam(teamId, user) {
    const team = await prisma.projectTeam.findUnique({
      where: { id: teamId },
      include: { project: true }
    });
    if (!team) throw { status: 404, message: 'Project Team not found.' };

    await this.verifyProjectAccess(team.projectId, user, true);

    await prisma.projectTeam.delete({
      where: { id: teamId }
    });

    return { success: true, message: `Project Team "${team.teamName}" deleted successfully.` };
  }

  /**
   * Add Member to Team
   */
  static async addTeamMember(teamId, { employeeId, responsibility = 'OTHER' }, user) {
    const team = await prisma.projectTeam.findUnique({
      where: { id: teamId },
      include: { project: true }
    });
    if (!team) throw { status: 404, message: 'Project Team not found.' };

    await this.verifyProjectAccess(team.projectId, user, true);

    const employee = await prisma.employee.findUnique({
      where: { id: employeeId },
      include: { user: true }
    });
    if (!employee || employee.status !== 'ACTIVE') {
      throw { status: 400, message: 'Employee not found or inactive.' };
    }

    const existingMember = await prisma.projectTeamMember.findUnique({
      where: {
        projectTeamId_employeeId: {
          projectTeamId: teamId,
          employeeId
        }
      }
    });

    if (existingMember) {
      throw { status: 400, message: 'Employee is already a member of this project team.' };
    }

    await prisma.$transaction(async (tx) => {
      await tx.projectTeamMember.create({
        data: {
          projectTeamId: teamId,
          employeeId,
          responsibility,
          status: 'ACTIVE'
        }
      });

      // Ensure project-level membership
      const pmExists = await tx.projectMember.findUnique({
        where: {
          projectId_employeeId: {
            projectId: team.projectId,
            employeeId
          }
        }
      });
      if (!pmExists) {
        await tx.projectMember.create({
          data: {
            projectId: team.projectId,
            employeeId,
            role: 'MEMBER'
          }
        });
      }
    });

    // Notify employee
    try {
      if (employee.user) {
        await NotificationEngine.trigger({
          eventKey: 'PROJECT_ASSIGNED',
          recipientEmail: employee.user.email,
          recipientName: `${employee.user.firstName} ${employee.user.lastName}`,
          userId: employee.user.id,
          variables: {
            employee_name: employee.user.firstName,
            project_name: team.project?.name,
            responsibility
          },
          actionUrl: `/freelance-tech/employee/projects`,
          inAppTitle: `Added to ${team.teamName}`,
          inAppMessage: `You were assigned as ${responsibility} on project "${team.project?.name}".`,
          category: 'PROJECTS',
          type: 'INFO'
        });
      }
    } catch (err) {
      console.error('Notification error in addTeamMember:', err.message);
    }

    return this.getTeamById(teamId, user);
  }

  /**
   * Update Team Member Responsibility
   */
  static async updateTeamMember(teamId, memberId, { responsibility, status }, user) {
    const team = await prisma.projectTeam.findUnique({ where: { id: teamId } });
    if (!team) throw { status: 404, message: 'Project Team not found.' };

    await this.verifyProjectAccess(team.projectId, user, true);

    const member = await prisma.projectTeamMember.findUnique({
      where: { id: memberId },
      include: { employee: { include: { user: true } } }
    });
    if (!member || member.projectTeamId !== teamId) {
      throw { status: 404, message: 'Team member record not found.' };
    }

    const updated = await prisma.projectTeamMember.update({
      where: { id: memberId },
      data: {
        responsibility: responsibility || undefined,
        status: status || undefined
      }
    });

    // Notify member if responsibility changed
    if (responsibility && responsibility !== member.responsibility && member.employee?.user) {
      try {
        await NotificationEngine.trigger({
          eventKey: 'PROJECT_UPDATE',
          recipientEmail: member.employee.user.email,
          recipientName: `${member.employee.user.firstName} ${member.employee.user.lastName}`,
          userId: member.employee.user.id,
          variables: {
            employee_name: member.employee.user.firstName,
            project_name: team.teamName,
            responsibility
          },
          actionUrl: `/freelance-tech/employee/projects`,
          inAppTitle: `Responsibility Updated: ${team.teamName}`,
          inAppMessage: `Your role has been updated to "${responsibility}" on team "${team.teamName}".`,
          category: 'PROJECTS',
          type: 'INFO'
        });
      } catch (err) {
        console.error('Notification err in updateTeamMember:', err.message);
      }
    }

    return updated;
  }

  /**
   * Remove Member from Team
   */
  static async removeTeamMember(teamId, memberId, user) {
    const team = await prisma.projectTeam.findUnique({
      where: { id: teamId },
      include: { project: true }
    });
    if (!team) throw { status: 404, message: 'Project Team not found.' };

    await this.verifyProjectAccess(team.projectId, user, true);

    const member = await prisma.projectTeamMember.findUnique({
      where: { id: memberId },
      include: { employee: { include: { user: true } } }
    });
    if (!member || member.projectTeamId !== teamId) {
      throw { status: 404, message: 'Team member record not found.' };
    }

    await prisma.projectTeamMember.delete({ where: { id: memberId } });

    // Notify removed employee
    if (member.employee?.user) {
      try {
        await NotificationEngine.trigger({
          eventKey: 'PROJECT_UPDATE',
          recipientEmail: member.employee.user.email,
          recipientName: `${member.employee.user.firstName} ${member.employee.user.lastName}`,
          userId: member.employee.user.id,
          variables: {
            employee_name: member.employee.user.firstName,
            project_name: team.project?.name,
            team_name: team.teamName
          },
          inAppTitle: `Removed from ${team.teamName}`,
          inAppMessage: `You have been removed from team "${team.teamName}" on project "${team.project?.name}".`,
          category: 'PROJECTS',
          type: 'WARNING'
        });
      } catch (err) {
        console.error('Notification err in removeTeamMember:', err.message);
      }
    }

    return { success: true, message: 'Member removed from project team.' };
  }

  // -------------------------------------------------------------
  // PROJECT ASSIGNMENTS
  // -------------------------------------------------------------

  /**
   * Create Project Assignment
   */
  static async createAssignment(data, user) {
    const {
      projectId,
      employeeId,
      projectTeamId,
      responsibility = 'OTHER',
      description,
      priority = 'MEDIUM',
      status = 'ASSIGNED',
      assignedAt,
      expectedCompletionDate
    } = data;

    if (!projectId || !employeeId) {
      throw { status: 400, message: 'Project and Employee are required for assignment.' };
    }

    await this.verifyProjectAccess(projectId, user, true);

    const project = await prisma.project.findUnique({ where: { id: projectId } });
    const employee = await prisma.employee.findUnique({
      where: { id: employeeId },
      include: { user: true }
    });

    if (!employee || employee.status !== 'ACTIVE') {
      throw { status: 400, message: 'Target employee not found or inactive.' };
    }

    const assignment = await prisma.$transaction(async (tx) => {
      const created = await tx.projectAssignment.create({
        data: {
          projectId,
          employeeId,
          projectTeamId: projectTeamId || null,
          assignedById: user.id,
          responsibility,
          description: description || null,
          priority,
          status,
          assignedAt: assignedAt ? new Date(assignedAt) : new Date(),
          expectedCompletionDate: expectedCompletionDate ? new Date(expectedCompletionDate) : null
        }
      });

      // Maintain project member record
      const pm = await tx.projectMember.findUnique({
        where: {
          projectId_employeeId: {
            projectId,
            employeeId
          }
        }
      });
      if (!pm) {
        await tx.projectMember.create({
          data: {
            projectId,
            employeeId,
            role: 'MEMBER'
          }
        });
      }

      // If projectTeamId is specified, ensure team membership exists
      if (projectTeamId) {
        const teamMem = await tx.projectTeamMember.findUnique({
          where: {
            projectTeamId_employeeId: {
              projectTeamId,
              employeeId
            }
          }
        });
        if (!teamMem) {
          await tx.projectTeamMember.create({
            data: {
              projectTeamId,
              employeeId,
              responsibility,
              status: 'ACTIVE'
            }
          });
        }
      }

      return created;
    });

    // Notify employee
    try {
      if (employee.user) {
        await NotificationEngine.trigger({
          eventKey: 'PROJECT_ASSIGNED',
          recipientEmail: employee.user.email,
          recipientName: `${employee.user.firstName} ${employee.user.lastName}`,
          userId: employee.user.id,
          variables: {
            employee_name: employee.user.firstName,
            project_name: project?.name,
            responsibility,
            deadline: expectedCompletionDate ? new Date(expectedCompletionDate).toLocaleDateString() : 'Ongoing'
          },
          actionUrl: `/freelance-tech/employee/projects`,
          inAppTitle: `New Project Assignment: ${project?.name}`,
          inAppMessage: `You have been assigned to project "${project?.name}" as ${responsibility} (Priority: ${priority}).`,
          category: 'PROJECTS',
          type: 'INFO'
        });
      }
    } catch (err) {
      console.error('Notification err in createAssignment:', err.message);
    }

    await recordActivity({
      userId: user?.id,
      action: 'PROJECT_ASSIGNMENT_CREATED',
      module: 'PROJECT',
      recordId: assignment.id,
      details: {
        projectId: project?.id,
        projectName: project?.name,
        employeeId,
        employeeName: `${employee.user?.firstName || ''} ${employee.user?.lastName || ''}`.trim(),
        responsibility,
        priority
      }
    });

    return this.getAssignmentById(assignment.id, user);
  }

  /**
   * List Project Assignments
   */
  static async listAssignments(user, query = {}) {
    const { projectId, employeeId, projectTeamId, status } = query;
    const where = {};

    if (projectId) where.projectId = projectId;
    if (employeeId) where.employeeId = employeeId;
    if (projectTeamId) where.projectTeamId = projectTeamId;
    if (status) where.status = status;

    // RBAC: If Employee, lock to their own assignments
    if (user.role === UserRoles.EMPLOYEE) {
      const emp = await prisma.employee.findUnique({ where: { userId: user.id } });
      if (!emp) return [];
      where.employeeId = emp.id;
    } else if (user.role !== UserRoles.CEO && user.role !== 'ADMIN') {
      // Team Leader / PM sees assignments for projects they manage or lead
      const emp = await prisma.employee.findUnique({ where: { userId: user.id } });
      if (!emp) return [];

      where.project = {
        OR: [
          { projectManagerId: emp.id },
          { members: { some: { employeeId: emp.id } } },
          { projectTeams: { some: { teamLeaderId: emp.id } } }
        ]
      };
    }

    return prisma.projectAssignment.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        project: {
          select: {
            id: true,
            name: true,
            projectCode: true,
            status: true,
            client: { select: { id: true, companyName: true } }
          }
        },
        projectTeam: { select: { id: true, teamName: true, status: true } },
        employee: {
          include: {
            user: { select: { id: true, firstName: true, lastName: true, email: true, avatarUrl: true } },
            department: { select: { name: true } },
            designation: { select: { title: true } }
          }
        },
        assignedBy: { select: { id: true, firstName: true, lastName: true } }
      }
    });
  }

  /**
   * Get single assignment
   */
  static async getAssignmentById(id, user) {
    const assignment = await prisma.projectAssignment.findUnique({
      where: { id },
      include: {
        project: {
          include: {
            client: { select: { id: true, companyName: true } }
          }
        },
        projectTeam: true,
        employee: {
          include: {
            user: { select: { id: true, firstName: true, lastName: true, email: true, avatarUrl: true } },
            department: { select: { name: true } },
            designation: { select: { title: true } }
          }
        },
        assignedBy: { select: { id: true, firstName: true, lastName: true } }
      }
    });

    if (!assignment) throw { status: 404, message: 'Project Assignment not found.' };

    return assignment;
  }

  /**
   * Update Assignment
   */
  static async updateAssignment(id, data, user) {
    const assignment = await prisma.projectAssignment.findUnique({
      where: { id },
      include: { project: true, employee: { include: { user: true } } }
    });
    if (!assignment) throw { status: 404, message: 'Assignment not found.' };

    // Employee cannot change project assignment details
    if (user.role === UserRoles.EMPLOYEE) {
      throw { status: 403, message: 'Employees cannot edit project assignments.' };
    }

    await this.verifyProjectAccess(assignment.projectId, user, true);

    const updated = await prisma.projectAssignment.update({
      where: { id },
      data: {
        responsibility: data.responsibility || undefined,
        description: data.description !== undefined ? data.description : undefined,
        priority: data.priority || undefined,
        status: data.status || undefined,
        expectedCompletionDate: data.expectedCompletionDate ? new Date(data.expectedCompletionDate) : undefined
      }
    });

    // Notify employee of changes
    if (assignment.employee?.user) {
      try {
        await NotificationEngine.trigger({
          eventKey: 'PROJECT_UPDATE',
          recipientEmail: assignment.employee.user.email,
          recipientName: `${assignment.employee.user.firstName} ${assignment.employee.user.lastName}`,
          userId: assignment.employee.user.id,
          variables: {
            employee_name: assignment.employee.user.firstName,
            project_name: assignment.project?.name,
            status: data.status || assignment.status
          },
          actionUrl: `/freelance-tech/employee/projects`,
          inAppTitle: `Assignment Updated: ${assignment.project?.name}`,
          inAppMessage: `Your assignment status has been updated to "${data.status || assignment.status}".`,
          category: 'PROJECTS',
          type: 'INFO'
        });
      } catch (err) {
        console.error('Notification err in updateAssignment:', err.message);
      }
    }

    return this.getAssignmentById(id, user);
  }

  /**
   * Get all Team Leaders with their assigned projects and led teams
   */
  static async getTeamLeaders(user) {
    const tls = await prisma.employee.findMany({
      where: { user: { role: UserRoles.TEAM_LEADER } },
      include: {
        user: { select: { id: true, firstName: true, lastName: true, email: true, avatarUrl: true, status: true } },
        department: { select: { id: true, name: true, code: true } },
        designation: { select: { id: true, title: true, code: true } },
        ledProjectTeams: {
          include: {
            project: {
              select: {
                id: true,
                name: true,
                projectCode: true,
                status: true,
                members: {
                  include: {
                    employee: {
                      include: {
                        user: { select: { id: true, firstName: true, lastName: true, email: true, avatarUrl: true } }
                      }
                    }
                  }
                }
              }
            },
            members: {
              include: {
                employee: {
                  include: {
                    user: { select: { id: true, firstName: true, lastName: true, email: true, avatarUrl: true } }
                  }
                }
              }
            }
          }
        },
        projectMemberships: {
          include: {
            project: {
              select: {
                id: true,
                name: true,
                projectCode: true,
                status: true,
                client: { select: { companyName: true } }
              }
            }
          }
        }
      },
      orderBy: { employeeCode: 'asc' }
    });

    return tls.map((tl) => {
      const activeProjectsCount = tl.projectMemberships.length;
      const activeSquadsCount = tl.ledProjectProjectTeams?.length || tl.ledProjectTeams?.length || 0;

      return {
        id: tl.id,
        userId: tl.user?.id,
        employeeCode: tl.employeeCode,
        fullName: `${tl.user?.firstName || ''} ${tl.user?.lastName || ''}`.trim(),
        email: tl.user?.email,
        avatarUrl: tl.user?.avatarUrl,
        department: tl.department?.name || 'Engineering',
        designation: tl.designation?.title || 'Team Leader',
        status: tl.status,
        activeProjectsCount,
        activeSquadsCount,
        assignedProjects: tl.projectMemberships.map((pm) => ({
          projectId: pm.projectId,
          projectName: pm.project?.name,
          projectCode: pm.project?.projectCode,
          clientName: pm.project?.client?.companyName,
          status: pm.project?.status,
          role: pm.role,
          assignedAt: pm.assignedAt
        })),
        ledTeams: (tl.ledProjectTeams || []).map((t) => {
          const effectiveMembers = (t.members && t.members.length > 0) ? t.members : (t.project?.members || []);
          return {
            teamId: t.id,
            teamName: t.teamName,
            projectId: t.projectId,
            projectName: t.project?.name,
            projectCode: t.project?.projectCode,
            status: t.status,
            membersCount: effectiveMembers.length,
            members: effectiveMembers.map((m) => ({
              id: m.id,
              employeeId: m.employeeId,
              fullName: `${m.employee?.user?.firstName || ''} ${m.employee?.user?.lastName || ''}`.trim(),
              responsibility: m.responsibility || m.role || 'Member'
            }))
          };
        })
      };
    });
  }

  /**
   * Assign a project to a Team Leader
   */
  static async assignProjectToTeamLeader(data, user) {
    const { projectId, teamLeaderEmployeeId, teamName, description } = data;

    if (!projectId || !teamLeaderEmployeeId) {
      throw { status: 400, message: 'Project ID and Team Leader Employee ID are required.' };
    }

    // Verify current user has access to manage this project
    await this.verifyProjectAccess(projectId, user, true);

    const targetTL = await prisma.employee.findUnique({
      where: { id: teamLeaderEmployeeId },
      include: { user: true }
    });

    if (!targetTL) {
      throw { status: 404, message: 'Team Leader employee not found.' };
    }

    const project = await prisma.project.findUnique({ where: { id: projectId } });
    if (!project) {
      throw { status: 404, message: 'Project not found.' };
    }

    // 1. Ensure Team Leader is added to ProjectMember as TECH_LEAD
    const existingMembership = await prisma.projectMember.findUnique({
      where: {
        projectId_employeeId: {
          projectId,
          employeeId: teamLeaderEmployeeId
        }
      }
    });

    if (!existingMembership) {
      await prisma.projectMember.create({
        data: {
          projectId,
          employeeId: teamLeaderEmployeeId,
          role: 'TECH_LEAD'
        }
      });
    }

    // 2. Optionally create or link their dedicated Project Team if teamName provided
    let createdTeam = null;
    if (teamName && teamName.trim()) {
      createdTeam = await prisma.projectTeam.create({
        data: {
          projectId,
          teamLeaderId: teamLeaderEmployeeId,
          teamName: teamName.trim(),
          description: description?.trim() || `Dedicated team for ${project.name}`,
          status: 'ACTIVE'
        }
      });
    }

    // 3. Notify Team Leader
    if (targetTL.user) {
      try {
        await NotificationEngine.trigger({
          eventKey: 'PROJECT_ASSIGNED',
          recipientEmail: targetTL.user.email,
          recipientName: `${targetTL.user.firstName} ${targetTL.user.lastName}`,
          userId: targetTL.user.id,
          variables: {
            employee_name: targetTL.user.firstName,
            project_name: project.name,
            responsibility: 'Team Leader / Tech Lead'
          },
          actionUrl: `/freelance-tech/team-leader/projects`,
          inAppTitle: `Project Assigned: ${project.name}`,
          inAppMessage: `You have been assigned as Team Leader on project "${project.name}".`,
          category: 'PROJECTS',
          type: 'SUCCESS'
        });
      } catch (err) {
        console.error('Notification error in assignProjectToTeamLeader:', err.message);
      }
    }

    return {
      success: true,
      message: `Project ${project.name} successfully assigned to Team Leader ${targetTL.user?.firstName}.`,
      project,
      teamLeader: targetTL,
      team: createdTeam
    };
  }

  /**
   * Delete Assignment
   */
  static async deleteAssignment(id, user) {
    const assignment = await prisma.projectAssignment.findUnique({
      where: { id }
    });
    if (!assignment) throw { status: 404, message: 'Assignment not found.' };

    if (user.role === UserRoles.EMPLOYEE) {
      throw { status: 403, message: 'Employees cannot delete assignments.' };
    }

    await this.verifyProjectAccess(assignment.projectId, user, true);

    await prisma.projectAssignment.delete({ where: { id } });
    return { success: true, message: 'Project Assignment deleted successfully.' };
  }
}
