import prisma from '../../config/prisma.js';
import bcrypt from 'bcrypt';
import { sendEmailNotification } from '../../utils/emailService.js';

const SALT_ROUNDS = 12;

export class HrService {
  /**
   * Safe Employee Request Number Generator: REQ-2026-0001
   */
  static async generateRequestNumber() {
    const year = new Date().getFullYear();
    const count = await prisma.employeeRequest.count();
    let num = count + 1;
    let code = `REQ-${year}-${num.toString().padStart(4, '0')}`;

    let exists = await prisma.employeeRequest.findUnique({ where: { requestNo: code } });
    while (exists) {
      num++;
      code = `REQ-${year}-${num.toString().padStart(4, '0')}`;
      exists = await prisma.employeeRequest.findUnique({ where: { requestNo: code } });
    }
    return code;
  }

  /**
   * HR Overview Dashboard Statistics
   */
  static async getOverview() {
    const [employees, departments, requests, leaves] = await Promise.all([
      prisma.employee.findMany({
        include: {
          user: { select: { status: true, createdAt: true } },
          department: { select: { id: true, name: true } },
          designation: { select: { id: true, title: true } }
        }
      }),
      prisma.department.findMany({
        include: {
          _count: { select: { employees: true } }
        }
      }),
      prisma.employeeRequest.findMany({
        where: { status: 'PENDING' }
      }),
      prisma.leaveRequest.findMany({
        where: {
          status: 'APPROVED',
          startDate: { lte: new Date() },
          endDate: { gte: new Date() }
        }
      })
    ]);

    const totalEmployees = employees.length;
    let activeEmployees = 0;
    let inactiveEmployees = 0;

    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    let newThisMonth = 0;

    const departmentMap = {};

    employees.forEach((emp) => {
      if (emp.status === 'ACTIVE') activeEmployees++;
      else inactiveEmployees++;

      const joinDate = new Date(emp.dateOfJoining);
      if (joinDate.getMonth() === currentMonth && joinDate.getFullYear() === currentYear) {
        newThisMonth++;
      }

      const deptName = emp.department?.name || 'Unassigned';
      departmentMap[deptName] = (departmentMap[deptName] || 0) + 1;
    });

    return {
      totalEmployees,
      activeEmployees,
      inactiveEmployees,
      newThisMonth,
      employeesOnLeave: leaves.length,
      pendingRequests: requests.length,
      departmentCount: departments.length,
      departmentDistribution: departmentMap,
      departments: departments.map((d) => ({
        id: d.id,
        name: d.name,
        code: d.code,
        employeeCount: d._count.employees
      }))
    };
  }

  /**
   * Complete Employee Profile Workspace with All Associated Modules
   */
  static async getEmployeeFullProfile(id) {
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (!id || !uuidRegex.test(id)) {
      throw { status: 404, message: `Employee with ID '${id}' not found.` };
    }

    const employee = await prisma.employee.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            role: true,
            status: true,
            avatarUrl: true,
            lastLoginAt: true,
            createdAt: true
          }
        },
        department: true,
        designation: true,
        manager: {
          include: {
            user: { select: { firstName: true, lastName: true, email: true } }
          }
        },
        directReports: {
          include: {
            user: { select: { firstName: true, lastName: true, email: true } },
            designation: true
          }
        },
        projectMemberships: {
          include: {
            project: {
              select: {
                id: true,
                projectCode: true,
                name: true,
                status: true,
                priority: true,
                startDate: true,
                endDate: true
              }
            }
          }
        },
        documents: {
          orderBy: { createdAt: 'desc' }
        },
        requests: {
          orderBy: { createdAt: 'desc' }
        },
        leaveRequests: {
          include: { leaveType: true },
          orderBy: { createdAt: 'desc' }
        },
        attendanceRecords: {
          take: 30,
          orderBy: { date: 'desc' }
        },
        payrolls: {
          orderBy: { createdAt: 'desc' }
        }
      }
    });

    if (!employee) throw { status: 404, message: 'Employee not found.' };

    // Also fetch tasks assigned to this user
    const tasks = await prisma.task.findMany({
      where: { assignedToId: employee.userId },
      include: {
        project: { select: { name: true, projectCode: true } }
      },
      orderBy: { createdAt: 'desc' }
    });

    return {
      ...employee,
      tasks
    };
  }

  /**
   * Upload Document for Employee
   */
  static async addEmployeeDocument({ employeeId, title, documentType, fileUrl, fileSize, uploadedBy, expiryDate, description }) {
    const employee = await prisma.employee.findUnique({ where: { id: employeeId } });
    if (!employee) throw { status: 404, message: 'Employee not found.' };

    return prisma.employeeDocument.create({
      data: {
        employeeId,
        title: title.trim(),
        documentType: documentType || 'Other',
        fileUrl,
        fileSize: fileSize || null,
        uploadedBy: uploadedBy || null,
        expiryDate: expiryDate ? new Date(expiryDate) : null,
        description: description ? description.trim() : null
      }
    });
  }

  /**
   * Submit Employee Request (Profile update, Work from Home, Equipment, etc.)
   */
  static async submitRequest({ employeeId, type, description }) {
    const employee = await prisma.employee.findUnique({ where: { id: employeeId } });
    if (!employee) throw { status: 404, message: 'Employee not found.' };

    const requestNo = await this.generateRequestNumber();

    return prisma.employeeRequest.create({
      data: {
        requestNo,
        employeeId,
        type: type || 'General HR Request',
        description: description.trim(),
        status: 'PENDING'
      },
      include: {
        employee: {
          include: { user: { select: { firstName: true, lastName: true, email: true } } }
        }
      }
    });
  }

  /**
   * Review Employee Request (Approve / Reject)
   */
  static async reviewRequest(id, { status, comments, reviewerId }) {
    const req = await prisma.employeeRequest.findUnique({
      where: { id },
      include: {
        employee: { include: { user: true } }
      }
    });
    if (!req) throw { status: 404, message: 'Request not found.' };

    const validStatuses = ['APPROVED', 'REJECTED'];
    if (!validStatuses.includes(status)) {
      throw { status: 400, message: 'Status must be APPROVED or REJECTED.' };
    }

    const updated = await prisma.employeeRequest.update({
      where: { id },
      data: {
        status,
        comments: comments ? comments.trim() : null,
        reviewerId: reviewerId || null
      },
      include: {
        employee: { include: { user: true } },
        reviewer: { select: { firstName: true, lastName: true } }
      }
    });

    if (req.employee?.user?.email) {
      sendEmailNotification({
        to: req.employee.user.email,
        subject: `[VEXA TECH] HR Request ${req.requestNo} Update: ${status}`,
        html: `<p>Hello ${req.employee.user.firstName},</p><p>Your request <strong>${req.requestNo} (${req.type})</strong> has been <strong>${status}</strong>.</p>${comments ? `<p><strong>Reviewer Comments:</strong> ${comments}</p>` : ''}`
      }).catch(err => console.error('HR request email err:', err.message));
    }

    return updated;
  }

  /**
   * List all Employee Requests with filters
   */
  static async listRequests({ page = 1, limit = 10, status, type, employeeId }) {
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10) || 10));
    const skip = (pageNum - 1) * limitNum;

    const where = {};
    if (status && status !== 'ALL') where.status = status;
    if (type && type !== 'ALL') where.type = type;
    if (employeeId) where.employeeId = employeeId;

    const [total, requests] = await Promise.all([
      prisma.employeeRequest.count({ where }),
      prisma.employeeRequest.findMany({
        where,
        skip,
        take: limitNum,
        include: {
          employee: {
            include: {
              user: { select: { firstName: true, lastName: true, email: true, avatarUrl: true } },
              department: { select: { name: true } },
              designation: { select: { title: true } }
            }
          },
          reviewer: { select: { firstName: true, lastName: true } }
        },
        orderBy: { createdAt: 'desc' }
      })
    ]);

    return {
      requests,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum)
      }
    };
  }

  /**
   * Organization Hierarchy Tree
   */
  static async getOrganizationHierarchy() {
    const employees = await prisma.employee.findMany({
      where: { status: 'ACTIVE' },
      include: {
        user: { select: { id: true, firstName: true, lastName: true, email: true, role: true, avatarUrl: true } },
        department: { select: { id: true, name: true, code: true } },
        designation: { select: { id: true, title: true, code: true } }
      }
    });

    return employees;
  }
}

