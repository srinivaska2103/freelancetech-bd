import prisma from '../../config/prisma.js';

export class DesignationService {
  /**
   * Create designation under a department
   */
  static async createDesignation({ title, code, description, departmentId, status = 'ACTIVE' }) {
    if (!departmentId) {
      throw { status: 400, message: 'Department ID is required.' };
    }

    const department = await prisma.department.findUnique({ where: { id: departmentId } });
    if (!department) {
      throw { status: 404, message: 'Department not found.' };
    }

    const cleanTitle = title.trim();

    // Prevent duplicate designation names within the same department
    const existingInDept = await prisma.designation.findFirst({
      where: {
        departmentId,
        title: { equals: cleanTitle, mode: 'insensitive' }
      }
    });
    if (existingInDept) {
      throw { status: 400, message: `A designation named '${cleanTitle}' already exists in the '${department.name}' department.` };
    }

    // Auto-generate unique code if not provided
    let upperCode = code ? code.toUpperCase().trim() : cleanTitle.replace(/[^A-Za-z0-9]/g, '').slice(0, 6).toUpperCase();
    if (!upperCode) upperCode = 'DESIG-' + Date.now().toString().slice(-4);

    let existingCode = await prisma.designation.findUnique({ where: { code: upperCode } });
    let counter = 1;
    while (existingCode) {
      upperCode = `${upperCode.slice(0, 5)}${counter}`;
      existingCode = await prisma.designation.findUnique({ where: { code: upperCode } });
      counter++;
    }

    return prisma.designation.create({
      data: {
        title: cleanTitle,
        code: upperCode,
        description: description ? description.trim() : null,
        departmentId,
        status: status || 'ACTIVE'
      },
      include: {
        department: {
          select: { id: true, name: true, code: true }
        }
      }
    });
  }

  /**
   * List all designations with department info and employee counts
   */
  static async listDesignations({ departmentId, search, status, callerRole } = {}) {
    const where = {};
    if (departmentId) {
      where.departmentId = departmentId;
    }
    if (status) {
      where.status = status;
    }
    if (callerRole === 'HR_MANAGER' || callerRole === 'EMPLOYEE') {
      where.NOT = [
        { code: { equals: 'CEO', mode: 'insensitive' } },
        { title: { contains: 'Chief Executive Officer', mode: 'insensitive' } },
        { department: { name: { contains: 'Executive Leadership', mode: 'insensitive' } } }
      ];
    }
    if (search && search.trim()) {
      where.OR = [
        { title: { contains: search.trim(), mode: 'insensitive' } },
        { code: { contains: search.trim(), mode: 'insensitive' } },
        { description: { contains: search.trim(), mode: 'insensitive' } },
        { department: { name: { contains: search.trim(), mode: 'insensitive' } } }
      ];
    }

    return prisma.designation.findMany({
      where,
      include: {
        department: {
          select: { id: true, name: true, code: true }
        },
        _count: {
          select: { employees: true }
        }
      },
      orderBy: [
        { department: { name: 'asc' } },
        { title: 'asc' }
      ]
    });
  }

  /**
   * Get single designation by ID
   */
  static async getDesignationById(id) {
    const desig = await prisma.designation.findUnique({
      where: { id },
      include: {
        department: true,
        employees: {
          select: {
            id: true,
            employeeCode: true,
            user: { select: { firstName: true, lastName: true, email: true, avatarUrl: true } }
          }
        },
        _count: { select: { employees: true } }
      }
    });

    if (!desig) {
      throw { status: 404, message: 'Designation not found.' };
    }
    return desig;
  }

  /**
   * Update designation
   */
  static async updateDesignation(id, { title, description, departmentId, status }) {
    const desig = await prisma.designation.findUnique({ where: { id } });
    if (!desig) {
      throw { status: 404, message: 'Designation not found.' };
    }

    const targetDeptId = departmentId || desig.departmentId;
    const cleanTitle = title ? title.trim() : desig.title;

    if (title && (cleanTitle !== desig.title || targetDeptId !== desig.departmentId)) {
      const existingInDept = await prisma.designation.findFirst({
        where: {
          id: { not: id },
          departmentId: targetDeptId,
          title: { equals: cleanTitle, mode: 'insensitive' }
        }
      });
      if (existingInDept) {
        throw { status: 400, message: `A designation named '${cleanTitle}' already exists in this department.` };
      }
    }

    const data = {};
    if (title) data.title = cleanTitle;
    if (description !== undefined) data.description = description ? description.trim() : null;
    if (departmentId) data.departmentId = departmentId;
    if (status) data.status = status;

    return prisma.designation.update({
      where: { id },
      data,
      include: {
        department: { select: { id: true, name: true, code: true } },
        _count: { select: { employees: true } }
      }
    });
  }

  /**
   * Delete designation (only if 0 employees assigned)
   */
  static async deleteDesignation(id) {
    const desig = await prisma.designation.findUnique({
      where: { id },
      include: {
        _count: { select: { employees: true } }
      }
    });

    if (!desig) {
      throw { status: 404, message: 'Designation not found.' };
    }

    if (desig._count.employees > 0) {
      throw {
        status: 400,
        message: `Cannot delete designation: ${desig._count.employees} employee(s) currently hold this designation. Please reassign them first.`
      };
    }

    return prisma.designation.delete({
      where: { id }
    });
  }
}


