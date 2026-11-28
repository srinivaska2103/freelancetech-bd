import prisma from '../../config/prisma.js';

export class DepartmentService {
  /**
   * Create department
   */
  static async createDepartment({ name, code, description, status = 'ACTIVE' }) {
    const existingName = await prisma.department.findUnique({ where: { name: name.trim() } });
    if (existingName) {
      throw { status: 400, message: 'Department with this name already exists.' };
    }

    // Auto-generate code if not provided
    let upperCode = code ? code.toUpperCase().trim() : name.trim().replace(/[^A-Za-z0-9]/g, '').slice(0, 6).toUpperCase();
    if (!upperCode) upperCode = 'DEPT-' + Date.now().toString().slice(-4);

    let existingCode = await prisma.department.findUnique({ where: { code: upperCode } });
    let counter = 1;
    while (existingCode) {
      upperCode = `${upperCode.slice(0, 5)}${counter}`;
      existingCode = await prisma.department.findUnique({ where: { code: upperCode } });
      counter++;
    }

    return prisma.department.create({
      data: {
        name: name.trim(),
        code: upperCode,
        description: description ? description.trim() : null,
        status: status || 'ACTIVE'
      }
    });
  }

  /**
   * List all departments with designations and employee counts
   */
  static async listDepartments({ search, status } = {}) {
    const where = {};
    if (status) {
      where.status = status;
    }
    if (search && search.trim()) {
      where.OR = [
        { name: { contains: search.trim(), mode: 'insensitive' } },
        { code: { contains: search.trim(), mode: 'insensitive' } },
        { description: { contains: search.trim(), mode: 'insensitive' } }
      ];
    }

    return prisma.department.findMany({
      where,
      include: {
        designations: {
          select: {
            id: true,
            title: true,
            code: true,
            status: true,
            _count: { select: { employees: true } }
          }
        },
        _count: {
          select: { employees: true }
        }
      },
      orderBy: { name: 'asc' }
    });
  }

  /**
   * Get single department by ID
   */
  static async getDepartmentById(id) {
    const dept = await prisma.department.findUnique({
      where: { id },
      include: {
        designations: {
          include: {
            _count: { select: { employees: true } }
          }
        },
        employees: {
          select: {
            id: true,
            employeeCode: true,
            user: { select: { firstName: true, lastName: true, email: true, avatarUrl: true } },
            designation: { select: { title: true } }
          }
        },
        _count: { select: { employees: true, designations: true } }
      }
    });

    if (!dept) {
      throw { status: 404, message: 'Department not found.' };
    }
    return dept;
  }

  /**
   * Update department
   */
  static async updateDepartment(id, { name, description, status }) {
    const dept = await prisma.department.findUnique({ where: { id } });
    if (!dept) {
      throw { status: 404, message: 'Department not found.' };
    }

    if (name && name.trim() !== dept.name) {
      const existingName = await prisma.department.findUnique({ where: { name: name.trim() } });
      if (existingName) {
        throw { status: 400, message: 'Department with this name already exists.' };
      }
    }

    const data = {};
    if (name) data.name = name.trim();
    if (description !== undefined) data.description = description ? description.trim() : null;
    if (status) data.status = status;

    return prisma.department.update({
      where: { id },
      data,
      include: {
        _count: { select: { employees: true, designations: true } }
      }
    });
  }

  /**
   * Delete department (only if 0 employees assigned)
   */
  static async deleteDepartment(id) {
    const dept = await prisma.department.findUnique({
      where: { id },
      include: {
        _count: { select: { employees: true, designations: true } }
      }
    });

    if (!dept) {
      throw { status: 404, message: 'Department not found.' };
    }

    if (dept._count.employees > 0) {
      throw {
        status: 400,
        message: `Cannot delete department: ${dept._count.employees} employee(s) are currently assigned to this department. Please reassign them first.`
      };
    }

    return prisma.department.delete({
      where: { id }
    });
  }
}


