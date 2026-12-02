import bcrypt from 'bcrypt';
import prisma from '../../config/prisma.js';
import { UserRoles, UserStatuses, EmploymentStatuses, EmploymentTypes } from '../../utils/constants.js';
import NotificationEngine from '../../services/notificationEngine.js';

const SALT_ROUNDS = 12;

export class EmployeeService {
  /**
   * Automatically generate next employee code per company: EMP-0001, EMP-0002... or CEO-0001, CEO-0002...
   */
  static async generateEmployeeCode(role = 'EMPLOYEE', companyId = null) {
    const isCeo = role === UserRoles.CEO || role === 'CEO';
    const prefix = isCeo ? 'CEO' : 'EMP';

    const whereClause = {
      employeeCode: { startsWith: `${prefix}-` }
    };
    if (companyId) {
      whereClause.companyId = companyId;
    }

    const count = await prisma.employee.count({
      where: whereClause
    });
    const sequence = (count + 1).toString().padStart(4, '0');
    let code = `${prefix}-${sequence}`;

    let exists = await prisma.employee.findFirst({
      where: companyId ? { companyId, employeeCode: code } : { employeeCode: code }
    });
    let counter = 1;
    while (exists) {
      code = `${prefix}-${(count + 1 + counter).toString().padStart(4, '0')}`;
      exists = await prisma.employee.findFirst({
        where: companyId ? { companyId, employeeCode: code } : { employeeCode: code }
      });
      counter++;
    }

    return code;
  }

  /**
   * Create new employee with user credentials and employee profile
   */
  static async createEmployee({
    email,
    password,
    firstName,
    lastName,
    role = UserRoles.EMPLOYEE,
    departmentId,
    designationId,
    managerId,
    employmentType = EmploymentTypes.FULL_TIME,
    dateOfJoining = new Date(),
    phone,
    address,
    emergencyContact,
    companyId = null
  }) {
    // Check if email already in use
    const existing = await prisma.user.findUnique({
      where: { email: email.toLowerCase() }
    });
    if (existing) {
      throw { status: 400, message: 'Email address is already in use.' };
    }

    // Validate department
    if (departmentId) {
      const dep = await prisma.department.findUnique({ where: { id: departmentId } });
      if (!dep) throw { status: 404, message: 'Department not found.' };
    }

    // Validate designation
    if (designationId) {
      const des = await prisma.designation.findUnique({ where: { id: designationId } });
      if (!des) throw { status: 404, message: 'Designation not found.' };
    }

    // Validate reporting manager
    if (managerId) {
      const mgr = await prisma.employee.findUnique({ where: { id: managerId } });
      if (!mgr) throw { status: 404, message: 'Reporting manager employee not found.' };
    }

    const employeeCode = await this.generateEmployeeCode(role, companyId);

    // If registering a CEO and no dept/designation specified, assign default Executive Leadership & CEO designation
    if ((role === UserRoles.CEO || role === 'CEO') && !departmentId && !designationId) {
      const execDept = await prisma.department.findFirst({
        where: { name: { contains: 'Executive Leadership', mode: 'insensitive' } }
      });
      const ceoDesig = await prisma.designation.findFirst({
        where: { title: { contains: 'Chief Executive Officer', mode: 'insensitive' } }
      });
      if (execDept) departmentId = execDept.id;
      if (ceoDesig) designationId = ceoDesig.id;
    }
    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    const createdEmployee = await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          email: email.toLowerCase(),
          passwordHash,
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          role,
          status: UserStatuses.ACTIVE,
          companyId: companyId || null
        }
      });

      const employee = await tx.employee.create({
        data: {
          userId: user.id,
          employeeCode,
          companyId: companyId || null,
          departmentId: departmentId || null,
          designationId: designationId || null,
          managerId: managerId || null,
          employmentType,
          status: EmploymentStatuses.ACTIVE,
          dateOfJoining: new Date(dateOfJoining),
          phone: phone || null,
          address: address || null,
          emergencyContact: emergencyContact || null
        },
        include: {
          user: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
              role: true,
              status: true
            }
          },
          department: true,
          designation: true,
          manager: {
            include: {
              user: {
                select: { id: true, firstName: true, lastName: true, email: true }
              }
            }
          }
        }
      });

      return employee;
    });

    // Fire event: employee.welcome
    setImmediate(async () => {
      try {
        await NotificationEngine.trigger({
          eventKey: 'employee.welcome',
          recipientEmail: createdEmployee.user?.email,
          recipientName: `${createdEmployee.user?.firstName || ''} ${createdEmployee.user?.lastName || ''}`.trim(),
          userId: createdEmployee.user?.id,
          variables: {
            employee_name: `${createdEmployee.user?.firstName || ''} ${createdEmployee.user?.lastName || ''}`.trim(),
            employee_email: createdEmployee.user?.email,
            department: createdEmployee.department?.name || 'General Staff',
            designation: createdEmployee.designation?.title || 'Team Member',
            action_url: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/freelance-tech/employee/dashboard`
          },
          inAppTitle: 'Welcome to Freelance Tech!',
          inAppMessage: `Welcome to the team! Your profile as ${createdEmployee.designation?.title || 'Staff'} in ${createdEmployee.department?.name || 'Department'} has been created.`,
          category: 'HR',
          triggerSource: 'Employee Onboarding'
        });
      } catch (err) {
        console.error('Failed to trigger employee.welcome notification:', err.message);
      }
    });

    return createdEmployee;
  }

  /**
   * List all employees with pagination, search, and department/designation filters
   */
  static async listEmployees({
    page = 1,
    limit = 10,
    search = '',
    departmentId,
    designationId,
    status,
    callerRole = ''
  }) {
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10) || 10));
    const skip = (pageNum - 1) * limitNum;

    const where = {};

    // Don't show CEO accounts in HR, PM, TL, or other roles dashboards
    const isExecutive = ['CEO', 'ADMIN'].includes(callerRole);
    if (!isExecutive) {
      where.user = {
        role: {
          not: 'CEO'
        }
      };
    }

    if (departmentId) {
      where.departmentId = departmentId;
    }

    if (designationId) {
      where.designationId = designationId;
    }

    if (status) {
      where.status = status;
    }

    if (search && search.trim() !== '') {
      const query = search.trim();
      const searchConditions = [
        { employeeCode: { contains: query, mode: 'insensitive' } },
        { phone: { contains: query, mode: 'insensitive' } },
        {
          user: {
            OR: [
              { firstName: { contains: query, mode: 'insensitive' } },
              { lastName: { contains: query, mode: 'insensitive' } },
              { email: { contains: query, mode: 'insensitive' } }
            ]
          }
        }
      ];

      where.AND = [
        ...(where.AND || []),
        { OR: searchConditions }
      ];
    }

    const [total, employees] = await Promise.all([
      prisma.employee.count({ where }),
      prisma.employee.findMany({
        where,
        skip,
        take: limitNum,
        include: {
          user: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
              role: true,
              status: true,
              avatarUrl: true
            }
          },
          department: {
            select: { id: true, name: true, code: true }
          },
          designation: {
            select: { id: true, title: true, code: true }
          },
          manager: {
            select: {
              id: true,
              employeeCode: true,
              user: {
                select: { id: true, firstName: true, lastName: true, email: true }
              }
            }
          }
        },
        orderBy: { createdAt: 'desc' }
      })
    ]);

    return {
      employees,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum)
      }
    };
  }

  /**
   * Get complete employee details by ID
   */
  static async getEmployeeById(id) {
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
          select: {
            id: true,
            employeeCode: true,
            user: {
              select: { id: true, firstName: true, lastName: true, email: true }
            }
          }
        },
        directReports: {
          select: {
            id: true,
            employeeCode: true,
            user: {
              select: { id: true, firstName: true, lastName: true, email: true }
            }
          }
        },
        documents: true
      }
    });

    if (!employee) {
      throw { status: 404, message: 'Employee not found.' };
    }

    return employee;
  }

  /**
   * Update employee details
   */
  static async updateEmployee(id, data) {
    const employee = await prisma.employee.findUnique({
      where: { id },
      include: { user: true }
    });

    if (!employee) {
      throw { status: 404, message: 'Employee not found.' };
    }

    // Check manager cycle
    if (data.managerId) {
      if (data.managerId === id) {
        throw { status: 400, message: 'An employee cannot be their own reporting manager.' };
      }
      const mgr = await prisma.employee.findUnique({ where: { id: data.managerId } });
      if (!mgr) throw { status: 404, message: 'Reporting manager not found.' };
    }

    // Split updates between User model and Employee model
    const userUpdates = {};
    if (data.firstName) userUpdates.firstName = data.firstName.trim();
    if (data.lastName) userUpdates.lastName = data.lastName.trim();
    if (data.email && data.email.trim().toLowerCase() !== employee.user.email) {
      const normalizedEmail = data.email.trim().toLowerCase();
      const existingEmail = await prisma.user.findUnique({ where: { email: normalizedEmail } });
      if (existingEmail && existingEmail.id !== employee.userId) {
        throw { status: 400, message: 'Another user with this email already exists.' };
      }
      userUpdates.email = normalizedEmail;
    }
    if (data.avatarUrl !== undefined) userUpdates.avatarUrl = data.avatarUrl;
    if (data.role) {
      // Safeguard: protect CEO account from being downgraded
      if (employee.user.role === UserRoles.CEO && data.role !== UserRoles.CEO) {
        throw { status: 403, message: 'The Chief Executive Officer (CEO) account role cannot be changed or downgraded.' };
      }
      userUpdates.role = data.role;
    }

    const employeeUpdates = {};
    if (data.departmentId !== undefined) employeeUpdates.departmentId = data.departmentId || null;
    if (data.designationId !== undefined) employeeUpdates.designationId = data.designationId || null;
    if (data.managerId !== undefined) employeeUpdates.managerId = data.managerId || null;
    if (data.employmentType) employeeUpdates.employmentType = data.employmentType;
    if (data.phone !== undefined) employeeUpdates.phone = data.phone;
    if (data.address !== undefined) employeeUpdates.address = data.address;
    if (data.emergencyContact !== undefined) employeeUpdates.emergencyContact = data.emergencyContact;
    if (data.dateOfJoining) employeeUpdates.dateOfJoining = new Date(data.dateOfJoining);
    if (data.dateOfLeaving) employeeUpdates.dateOfLeaving = new Date(data.dateOfLeaving);

    return prisma.$transaction(async (tx) => {
      if (Object.keys(userUpdates).length > 0) {
        await tx.user.update({
          where: { id: employee.userId },
          data: userUpdates
        });
      }

      const updatedEmp = await tx.employee.update({
        where: { id },
        data: employeeUpdates,
        include: {
          user: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
              role: true,
              status: true,
              avatarUrl: true
            }
          },
          department: true,
          designation: true,
          manager: {
            select: {
              id: true,
              employeeCode: true,
              user: {
                select: { id: true, firstName: true, lastName: true, email: true }
              }
            }
          }
        }
      });

      return updatedEmp;
    });
  }

  /**
   * Activate / Deactivate employee
   */
  static async updateEmployeeStatus(id, { status }) {
    const employee = await prisma.employee.findUnique({
      where: { id },
      include: { user: true }
    });

    if (!employee) {
      throw { status: 404, message: 'Employee not found.' };
    }

    const newEmploymentStatus = status === 'ACTIVE' ? EmploymentStatuses.ACTIVE : EmploymentStatuses.RESIGNED;
    const newUserStatus = status === 'ACTIVE' ? UserStatuses.ACTIVE : UserStatuses.INACTIVE;

    return prisma.$transaction(async (tx) => {
      await tx.user.update({
        where: { id: employee.userId },
        data: { status: newUserStatus }
      });

      if (newUserStatus !== UserStatuses.ACTIVE) {
        await tx.refreshToken.updateMany({
          where: { userId: employee.userId },
          data: { isRevoked: true }
        });
      }

      return tx.employee.update({
        where: { id },
        data: { status: newEmploymentStatus },
        include: {
          user: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
              role: true,
              status: true
            }
          }
        }
      });
    });
  }

  /**
   * Delete an employee (and cascading user account)
   */
  static async deleteEmployee(id) {
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (!id || !uuidRegex.test(id)) {
      throw { status: 404, message: `Employee with ID '${id}' not found.` };
    }

    const employee = await prisma.employee.findUnique({
      where: { id },
      include: {
        user: true,
        directReports: { select: { id: true } }
      }
    });

    if (!employee) {
      throw { status: 404, message: 'Employee not found.' };
    }

    // Safety check: Prevent deleting active CEO
    if (employee.user?.role === UserRoles.CEO) {
      throw { status: 403, message: 'Security restriction: CEO account cannot be deleted.' };
    }

    return prisma.$transaction(async (tx) => {
      // Reassign any direct reports to have no manager before deletion
      if (employee.directReports?.length > 0) {
        await tx.employee.updateMany({
          where: { managerId: id },
          data: { managerId: null }
        });
      }

      // Delete attendance, payrolls, leaves, assignments associated with employee
      await tx.attendance.deleteMany({ where: { employeeId: id } });
      await tx.leaveRequest.deleteMany({ where: { employeeId: id } });
      await tx.payroll.deleteMany({ where: { employeeId: id } });
      await tx.projectAssignment.deleteMany({ where: { employeeId: id } });
      await tx.projectMember.deleteMany({ where: { employeeId: id } });
      await tx.projectTeamMember.deleteMany({ where: { employeeId: id } });
      await tx.employeeDocument.deleteMany({ where: { employeeId: id } });

      // Delete employee record
      await tx.employee.delete({ where: { id } });

      // Delete corresponding user record if exists
      if (employee.userId) {
        // Also revoke all refresh tokens and sessions
        await tx.session?.deleteMany?.({ where: { userId: employee.userId } }).catch(() => {});
        await tx.refreshToken.deleteMany({ where: { userId: employee.userId } });
        await tx.notification.deleteMany({ where: { userId: employee.userId } });
        await tx.activityLog.deleteMany({ where: { userId: employee.userId } });
        await tx.user.delete({ where: { id: employee.userId } });
      }

      return { success: true, message: `Employee ${employee.employeeCode} and user account deleted successfully.` };
    });
  }
}

