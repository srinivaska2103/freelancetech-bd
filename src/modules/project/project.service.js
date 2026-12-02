import prisma from '../../config/prisma.js';
import { ProjectStatuses, ProjectTypes, QuotationStatuses } from '../../utils/constants.js';
import NotificationEngine from '../../services/notificationEngine.js';

export class ProjectService {
  /**
   * Auto-generate Project Code: PRJ-0001, PRJ-0002...
   */
  static async generateProjectCode() {
    const count = await prisma.project.count();
    const sequence = (count + 1).toString().padStart(4, '0');
    let code = `PRJ-${sequence}`;

    let exists = await prisma.project.findUnique({ where: { projectCode: code } });
    let counter = 1;
    while (exists) {
      code = `PRJ-${(count + 1 + counter).toString().padStart(4, '0')}`;
      exists = await prisma.project.findUnique({ where: { projectCode: code } });
      counter++;
    }

    return code;
  }

  /**
   * Create Project (from approved quotation or manually)
   */
  static async createProject(data, createdById) {
    const {
      name,
      description,
      type = ProjectTypes.FIXED,
      clientId,
      quotationId,
      projectManagerId,
      priority = 'MEDIUM',
      startDate,
      endDate,
      totalValue,
      budget,
      members = [],
      milestones = []
    } = data;

    let targetClientId = clientId;
    let computedTotalValue = totalValue ? parseFloat(totalValue) : null;

    // If created from quotation, populate details
    if (quotationId) {
      const quote = await prisma.quotation.findUnique({
        where: { id: quotationId },
        include: { items: true }
      });
      if (!quote) throw { status: 404, message: 'Quotation not found.' };
      if (quote.status !== QuotationStatuses.ACCEPTED) {
        throw {
          status: 400,
          message: `Quotation must be ACCEPTED to create project (current status: ${quote.status}).`
        };
      }
      if (!targetClientId) targetClientId = quote.clientId;
      if (computedTotalValue === null) computedTotalValue = parseFloat(quote.totalAmount);
    }

    if (!targetClientId) {
      throw { status: 400, message: 'Valid client is required for project creation.' };
    }

    const client = await prisma.client.findUnique({ where: { id: targetClientId } });
    if (!client) throw { status: 404, message: 'Client not found.' };

    if (projectManagerId) {
      const pm = await prisma.employee.findUnique({ where: { id: projectManagerId } });
      if (!pm) throw { status: 404, message: 'Project Manager not found.' };
    }

    const projectCode = await this.generateProjectCode();

    return prisma.$transaction(async (tx) => {
      const project = await tx.project.create({
        data: {
          projectCode,
          name: name.trim(),
          description: description || null,
          type,
          clientId: targetClientId,
          quotationId: quotationId || null,
          projectManagerId: projectManagerId || null,
          priority,
          status: ProjectStatuses.NEW,
          startDate: startDate ? new Date(startDate) : null,
          endDate: endDate ? new Date(endDate) : null,
          totalValue: computedTotalValue,
          budget: budget ? parseFloat(budget) : null,
          createdById: createdById || null
        }
      });

      // Auto-assign project manager as a member if specified
      if (projectManagerId) {
        await tx.projectMember.create({
          data: {
            projectId: project.id,
            employeeId: projectManagerId,
            role: 'PROJECT_MANAGER'
          }
        });
      }

      // Assign multiple employees
      for (const m of members) {
        const empId = typeof m === 'string' ? m : m.employeeId;
        const role = typeof m === 'object' && m.role ? m.role : 'MEMBER';
        if (empId && empId !== projectManagerId) {
          const empExists = await tx.employee.findUnique({ where: { id: empId } });
          if (empExists) {
            await tx.projectMember.create({
              data: {
                projectId: project.id,
                employeeId: empId,
                role
              }
            });
          }
        }
      }

      // Create initial milestones
      for (const ms of milestones) {
        if (ms.title) {
          await tx.projectMilestone.create({
            data: {
              projectId: project.id,
              title: ms.title.trim(),
              description: ms.description || null,
              dueDate: ms.dueDate ? new Date(ms.dueDate) : null,
              amount: ms.amount ? parseFloat(ms.amount) : null
            }
          });
        }
      }

      return tx.project.findUnique({
        where: { id: project.id },
        include: {
          client: { select: { id: true, companyName: true, clientCode: true } },
          projectManager: {
            select: {
              id: true,
              employeeCode: true,
              user: { select: { firstName: true, lastName: true, email: true } }
            }
          },
          quotation: { select: { id: true, quotationNo: true, totalAmount: true } },
          members: {
            include: {
              employee: {
                select: {
                  id: true,
                  employeeCode: true,
                  user: { select: { firstName: true, lastName: true, email: true } }
                }
              }
            }
          },
          milestones: true
        }
      });
    });
  }

  /**
   * List projects with pagination, searching and filters
   */
  static async listProjects({
    page = 1,
    limit = 10,
    search = '',
    status,
    clientId,
    type,
    priority,
    employeeId,
    userId
  }) {
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10) || 10));
    const skip = (pageNum - 1) * limitNum;

    const where = {};
    const andConditions = [];
    if (status) where.status = status;
    if (clientId) where.clientId = clientId;
    if (type) where.type = type;
    if (priority) where.priority = priority;
    if (employeeId || userId) {
      const roleOr = [];
      if (employeeId) {
        roleOr.push(
          { projectManagerId: employeeId },
          { members: { some: { employeeId } } },
          { projectTeams: { some: { members: { some: { employeeId } } } } },
          { assignments: { some: { employeeId } } }
        );
      }
      if (userId) {
        roleOr.push({ tasks: { some: { assignedToId: userId } } });
      }
      andConditions.push({ OR: roleOr });
    }

    if (search && search.trim() !== '') {
      const query = search.trim();
      andConditions.push({
        OR: [
          { name: { contains: query, mode: 'insensitive' } },
          { projectCode: { contains: query, mode: 'insensitive' } },
          { client: { companyName: { contains: query, mode: 'insensitive' } } }
        ]
      });
    }

    if (andConditions.length > 0) {
      where.AND = andConditions;
    }

    const [total, projects] = await Promise.all([
      prisma.project.count({ where }),
      prisma.project.findMany({
        where,
        skip,
        take: limitNum,
        include: {
          client: { select: { id: true, companyName: true, clientCode: true } },
          projectManager: {
            select: {
              id: true,
              employeeCode: true,
              user: { select: { firstName: true, lastName: true, email: true } }
            }
          },
          _count: { select: { members: true, tasks: true, milestones: true, documents: true } }
        },
        orderBy: { createdAt: 'desc' }
      })
    ]);

    return {
      projects,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum)
      }
    };
  }

  /**
   * Get single project details
   */
  static async getProjectById(id) {
    // Validate UUID format before querying Prisma to prevent P2023 DB crash
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (!id || !uuidRegex.test(id)) {
      throw { status: 404, message: `Project with ID '${id}' not found.` };
    }

    const project = await prisma.project.findUnique({
      where: { id },
      include: {
        client: true,
        projectManager: {
          include: {
            user: { select: { firstName: true, lastName: true, email: true } }
          }
        },
        quotation: true,
        members: {
          include: {
            employee: {
              select: {
                id: true,
                employeeCode: true,
                user: { select: { id: true, firstName: true, lastName: true, email: true } }
              }
            }
          }
        },
        milestones: {
          include: {
            _count: { select: { tasks: true } }
          },
          orderBy: { dueDate: 'asc' }
        },
        documents: true,
        tasks: {
          select: {
            id: true,
            taskCode: true,
            title: true,
            status: true,
            priority: true,
            dueDate: true,
            assignedTo: { select: { id: true, firstName: true, lastName: true } }
          },
          orderBy: { createdAt: 'desc' }
        }
      }
    });

    if (!project) {
      const err = new Error('Project not found.');
      err.statusCode = 404;
      throw err;
    }
    return project;
  }

  /**
   * Update project details & status
   */
  static async updateProject(id, data) {
    const project = await prisma.project.findUnique({ where: { id } });
    if (!project) {
      const err = new Error('Project not found.');
      err.statusCode = 404;
      throw err;
    }

    const updates = {};
    if (data.name) updates.name = data.name.trim();
    if (data.description !== undefined) updates.description = data.description;
    if (data.type) updates.type = data.type;
    if (data.status) {
      if (!Object.values(ProjectStatuses).includes(data.status)) {
        throw {
          status: 400,
          message: `Status must be one of: ${Object.values(ProjectStatuses).join(', ')}`
        };
      }
      updates.status = data.status;
    }
    if (data.priority) updates.priority = data.priority;
    if (data.startDate !== undefined) updates.startDate = data.startDate ? new Date(data.startDate) : null;
    if (data.endDate !== undefined) updates.endDate = data.endDate ? new Date(data.endDate) : null;
    if (data.totalValue !== undefined) updates.totalValue = data.totalValue ? parseFloat(data.totalValue) : null;
    if (data.budget !== undefined) updates.budget = data.budget ? parseFloat(data.budget) : null;
    if (data.projectManagerId !== undefined) {
      if (data.projectManagerId) {
        const pm = await prisma.employee.findUnique({ where: { id: data.projectManagerId } });
        if (!pm) throw { status: 404, message: 'Project Manager not found.' };
      }
      updates.projectManagerId = data.projectManagerId || null;
    }

    return prisma.project.update({
      where: { id },
      data: updates,
      include: {
        client: { select: { id: true, companyName: true } },
        projectManager: true,
        members: true
      }
    });
  }

  /**
   * List project members
   */
  static async getMembers(projectId) {
    const project = await prisma.project.findUnique({ where: { id: projectId } });
    if (!project) {
      const err = new Error('Project not found.');
      err.statusCode = 404;
      throw err;
    }

    return prisma.projectMember.findMany({
      where: { projectId },
      include: {
        employee: {
          select: {
            id: true,
            employeeCode: true,
            user: { select: { id: true, firstName: true, lastName: true, email: true, role: true } }
          }
        }
      }
    });
  }

  /**
   * Assign employee to project
   */
  static async addMember(projectId, { employeeId, role = 'MEMBER' }) {
    const project = await prisma.project.findUnique({ where: { id: projectId } });
    if (!project) {
      const err = new Error('Project not found.');
      err.statusCode = 404;
      throw err;
    }

    const employee = await prisma.employee.findUnique({ where: { id: employeeId } });
    if (!employee) throw { status: 404, message: 'Employee not found.' };

    const existing = await prisma.projectMember.findUnique({
      where: { projectId_employeeId: { projectId, employeeId } }
    });
    if (existing) {
      throw { status: 400, message: 'Employee is already assigned to this project.' };
    }

    const member = await prisma.projectMember.create({
      data: { projectId, employeeId, role },
      include: {
        employee: {
          select: {
            id: true,
            employeeCode: true,
            user: { select: { id: true, firstName: true, lastName: true, email: true } }
          }
        }
      }
    });

    // Fire event: project.member_added
    if (member.employee?.user) {
      setImmediate(async () => {
        try {
          const u = member.employee.user;
          await NotificationEngine.trigger({
            eventKey: 'project.member_added',
            recipientEmail: u.email,
            recipientName: `${u.firstName || ''} ${u.lastName || ''}`.trim(),
            userId: u.id,
            variables: {
              employee_name: `${u.firstName || ''} ${u.lastName || ''}`.trim(),
              project_name: project.name,
              added_by: 'Project Leadership',
              action_url: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/freelance-tech/employee/projects`
            },
            inAppTitle: `Added to Project: ${project.name}`,
            inAppMessage: `You have been added to the project team for ${project.name} (${project.projectCode}).`,
            category: 'PROJECTS',
            triggerSource: 'Project Management'
          });
        } catch (memErr) {
          console.error('Failed to trigger project.member_added:', memErr.message);
        }
      });
    }

    return member;
  }

  /**
   * Create project milestone with deadline
   */
  static async addMilestone(projectId, { title, description, dueDate, amount }) {
    const project = await prisma.project.findUnique({ where: { id: projectId } });
    if (!project) {
      const err = new Error('Project not found.');
      err.statusCode = 404;
      throw err;
    }

    return prisma.projectMilestone.create({
      data: {
        projectId,
        title: title.trim(),
        description: description || null,
        dueDate: dueDate ? new Date(dueDate) : null,
        amount: amount ? parseFloat(amount) : null
      }
    });
  }

  /**
   * Upload project file
   */
  static async addDocument(projectId, { title, fileUrl, fileType, fileSize, uploadedBy }) {
    const project = await prisma.project.findUnique({ where: { id: projectId } });
    if (!project) {
      const err = new Error('Project not found.');
      err.statusCode = 404;
      throw err;
    }

    return prisma.projectDocument.create({
      data: {
        projectId,
        title: title.trim(),
        fileUrl,
        fileType: fileType || null,
        fileSize: fileSize || null,
        uploadedBy: uploadedBy || null
      }
    });
  }

  /**
   * Get Project Overview KPI Statistics
   */
  static async getProjectStats() {
    const [
      total,
      newCount,
      planning,
      inProgress,
      review,
      clientApproval,
      onHold,
      completed,
      cancelled,
      allProjects,
      totalPayments,
      totalExpenses
    ] = await Promise.all([
      prisma.project.count(),
      prisma.project.count({ where: { status: ProjectStatuses.NEW } }),
      prisma.project.count({ where: { status: ProjectStatuses.PLANNING } }),
      prisma.project.count({ where: { status: ProjectStatuses.IN_PROGRESS } }),
      prisma.project.count({ where: { status: ProjectStatuses.REVIEW } }),
      prisma.project.count({ where: { status: ProjectStatuses.CLIENT_APPROVAL } }),
      prisma.project.count({ where: { status: ProjectStatuses.ON_HOLD } }),
      prisma.project.count({ where: { status: ProjectStatuses.COMPLETED } }),
      prisma.project.count({ where: { status: ProjectStatuses.CANCELLED } }),
      prisma.project.findMany({
        select: {
          id: true,
          status: true,
          endDate: true,
          totalValue: true,
          budget: true
        }
      }),
      prisma.payment.findMany({
        where: { status: { in: ['COMPLETED', 'PARTIALLY_REFUNDED'] } },
        select: { amount: true, type: true }
      }),
      prisma.expense.findMany({
        select: { amount: true }
      })
    ]);

    const now = new Date();
    // Delayed projects: not COMPLETED/CANCELLED and endDate < now
    const delayed = allProjects.filter(
      (p) => p.status !== ProjectStatuses.COMPLETED && p.status !== ProjectStatuses.CANCELLED && p.endDate && new Date(p.endDate) < now
    ).length;

    const totalProjectValue = allProjects.reduce((acc, p) => acc + (parseFloat(p.totalValue || p.budget || 0)), 0);
    const totalPaymentsReceived = totalPayments.reduce((acc, py) => acc + (parseFloat(py.amount || 0)), 0);
    const totalAdvanceReceived = totalPayments.filter((py) => py.type === 'ADVANCE').reduce((acc, py) => acc + (parseFloat(py.amount || 0)), 0);
    const totalExpensesAmount = totalExpenses.reduce((acc, ex) => acc + (parseFloat(ex.amount || 0)), 0);
    const outstandingAmount = Math.max(totalProjectValue - totalPaymentsReceived, 0);
    const netCashPosition = totalPaymentsReceived - totalExpensesAmount;

    return {
      total,
      notStarted: newCount + planning,
      activeProjects: inProgress + review + clientApproval,
      inProgress,
      onHold,
      completed,
      delayed,
      cancelled,
      financials: {
        totalProjectValue,
        totalAdvanceReceived,
        totalPaymentsReceived,
        outstandingAmount,
        totalExpenses: totalExpensesAmount,
        netCashPosition
      }
    };
  }

  /**
   * List all milestones across projects with status and filters
   */
  static async listMilestones({ projectId, status }) {
    const where = {};
    if (projectId) where.projectId = projectId;
    if (status) where.status = status;

    return prisma.projectMilestone.findMany({
      where,
      include: {
        project: {
          select: {
            id: true,
            name: true,
            projectCode: true,
            projectManager: {
              select: {
                id: true,
                employeeCode: true,
                user: { select: { firstName: true, lastName: true } }
              }
            }
          }
        },
        _count: { select: { tasks: true } }
      },
      orderBy: { dueDate: 'asc' }
    });
  }

  /**
   * Update milestone status / details
   */
  static async updateMilestone(milestoneId, data) {
    const updates = {};
    if (data.title) updates.title = data.title.trim();
    if (data.description !== undefined) updates.description = data.description;
    if (data.dueDate !== undefined) updates.dueDate = data.dueDate ? new Date(data.dueDate) : null;
    if (data.status) updates.status = data.status;
    if (data.amount !== undefined) updates.amount = data.amount ? parseFloat(data.amount) : null;

    return prisma.projectMilestone.update({
      where: { id: milestoneId },
      data: updates,
      include: { project: true }
    });
  }

  /**
   * List all project documents with category filtering
   */
  static async listDocuments({ projectId, search }) {
    const where = {};
    if (projectId) where.projectId = projectId;
    if (search && search.trim()) {
      where.title = { contains: search.trim(), mode: 'insensitive' };
    }

    return prisma.projectDocument.findMany({
      where,
      include: {
        project: { select: { id: true, name: true, projectCode: true } }
      },
      orderBy: { createdAt: 'desc' }
    });
  }

  /**
   * Get calendar timeline items (projects, milestones, tasks)
   */
  static async getCalendarEvents({ projectId, employeeId }) {
    const projectWhere = {};
    if (projectId) projectWhere.id = projectId;
    if (employeeId) {
      projectWhere.OR = [
        { projectManagerId: employeeId },
        { members: { some: { employeeId } } }
      ];
    }

    const [projects, milestones, tasks] = await Promise.all([
      prisma.project.findMany({
        where: projectWhere,
        select: {
          id: true,
          name: true,
          projectCode: true,
          startDate: true,
          endDate: true,
          status: true,
          priority: true
        }
      }),
      prisma.projectMilestone.findMany({
        where: projectId ? { projectId } : {},
        select: {
          id: true,
          title: true,
          dueDate: true,
          status: true,
          project: { select: { id: true, name: true, projectCode: true } }
        }
      }),
      prisma.task.findMany({
        where: projectId ? { projectId } : {},
        select: {
          id: true,
          title: true,
          taskCode: true,
          dueDate: true,
          status: true,
          priority: true,
          project: { select: { id: true, name: true, projectCode: true } },
          assignedTo: { select: { id: true, firstName: true, lastName: true } }
        }
      })
    ]);

    return {
      projects,
      milestones,
      tasks
    };
  }

  /**
   * Delete a project and its dependent records cleanly
   */
  static async deleteProject(id) {
    const existing = await prisma.project.findUnique({ where: { id } });
    if (!existing) {
      throw { status: 404, message: 'Project not found.' };
    }

    return prisma.$transaction(async (tx) => {
      await tx.taskComment.deleteMany({ where: { task: { projectId: id } } });
      await tx.task.deleteMany({ where: { projectId: id } });
      await tx.projectTeamMember.deleteMany({ where: { projectTeam: { projectId: id } } });
      await tx.projectTeam.deleteMany({ where: { projectId: id } });
      await tx.projectAssignment.deleteMany({ where: { projectId: id } });
      await tx.projectMember.deleteMany({ where: { projectId: id } });
      await tx.projectMilestone.deleteMany({ where: { projectId: id } });
      await tx.projectDocument.deleteMany({ where: { projectId: id } });
      await tx.invoice.updateMany({ where: { projectId: id }, data: { projectId: null } });
      await tx.expense.updateMany({ where: { projectId: id }, data: { projectId: null } });
      return tx.project.delete({ where: { id } });
    });
  }

  /**
   * Transition Project Lifecycle with role validation, task completion guard, and audit log
   */
  static async transitionLifecycle(id, { action, comment }, user) {
    const project = await prisma.project.findUnique({
      where: { id },
      include: {
        projectManager: { include: { user: true } }
      }
    });
    if (!project) {
      const err = new Error('Project not found.');
      err.statusCode = 404;
      throw err;
    }

    const actionMap = {
      ACCEPT: 'PLANNING',
      START: 'IN_PROGRESS',
      PAUSE: 'ON_HOLD',
      RESUME: 'IN_PROGRESS',
      SUBMIT_FOR_REVIEW: 'REVIEW',
      APPROVE: 'COMPLETED',
      REQUEST_REVISION: 'IN_PROGRESS'
    };

    const nextStatus = actionMap[action];
    if (!nextStatus) {
      const err = new Error(`Invalid lifecycle action: ${action}`);
      err.statusCode = 400;
      throw err;
    }

    if (user.role === 'EMPLOYEE') {
      if (project.projectManagerId || !['START', 'APPROVE'].includes(action)) {
        const err = new Error('Employees can only start or complete projects when no Project Manager is assigned.');
        err.statusCode = 403;
        throw err;
      }
    } else if (['APPROVE', 'REQUEST_REVISION'].includes(action)) {
      if (!['CEO', 'ADMIN', 'PROJECT_MANAGER'].includes(user.role)) {
        const err = new Error('Only CEO, Admin, or Project Manager can approve or request revisions.');
        err.statusCode = 403;
        throw err;
      }
    }

    if (action === 'APPROVE') {
      const incompleteCount = await prisma.task.count({
        where: {
          projectId: id,
          status: { notIn: ['COMPLETED', 'CANCELLED'] }
        }
      });
      if (incompleteCount > 0) {
        const err = new Error(`Cannot complete project while ${incompleteCount} task(s) remain incomplete.`);
        err.statusCode = 400;
        throw err;
      }
    }

    const previousStatus = project.status;
    const updated = await prisma.project.update({
      where: { id },
      data: {
        status: nextStatus,
        ...(action === 'START' && !project.startDate ? { startDate: new Date() } : {}),
        ...(action === 'APPROVE' ? { endDate: new Date() } : {})
      }
    });

    await prisma.activityLog.create({
      data: {
        userId: user.id,
        companyId: user.companyId || project.companyId,
        action: `PROJECT_LIFECYCLE_${action}`,
        module: 'PROJECT',
        recordId: id,
        details: {
          previousStatus,
          newStatus: nextStatus,
          comment: comment || null,
          role: user.role
        }
      }
    }).catch(() => {});

    return updated;
  }
}
