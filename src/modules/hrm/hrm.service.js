import prisma from '../../config/prisma.js';
import { AttendanceStatuses, LeaveStatuses, PayrollStatuses, BreakTypes } from '../../utils/constants.js';
import { generatePayslipPdf } from '../../utils/payslipPdfGenerator.js';
import NotificationEngine from '../../services/notificationEngine.js';
import { getIO } from '../../realtime/socket.js';

async function emitAttendanceStatus(employeeId, status, activityStatus) {
  try {
    const emp = await prisma.employee.findUnique({
      where: { id: employeeId },
      select: { userId: true }
    });
    if (!emp?.userId) return;
    const io = getIO();
    io?.emit('user:status', {
      userId: emp.userId,
      status,
      activityStatus
    });
  } catch {
    // Ignore socket emit errors
  }
}

// Helper to normalize calendar date to UTC midnight for PostgreSQL @db.Date consistency
function getNormalizedDate(dateInput) {
  if (dateInput) {
    if (typeof dateInput === 'string') {
      const parts = dateInput.split('T')[0].split('-');
      if (parts.length === 3) {
        return new Date(Date.UTC(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10)));
      }
    }
    const d = new Date(dateInput);
    return new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  }
  const now = new Date();
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
}

export class HrmService {
  /**
   * HR Operations Overview (Daily Attendance, Leave, Payroll Highlights)
   */
  static async getHrOperationsOverview() {
    const today = getNormalizedDate();
    const tomorrow = new Date(today);
    tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);

    const [employees, todayAttendance, pendingLeaves, upcomingHolidays, payrolls] = await Promise.all([
      prisma.employee.findMany({
        where: { status: 'ACTIVE' },
        include: { user: { select: { firstName: true, lastName: true } }, department: true }
      }),
      prisma.attendance.findMany({
        where: { date: today },
        include: { employee: { include: { user: true, department: true } } }
      }),
      prisma.leaveRequest.findMany({
        where: { status: 'PENDING' },
        include: { employee: { include: { user: true } }, leaveType: true }
      }),
      prisma.holiday.findMany({
        where: { date: { gte: today } },
        take: 5,
        orderBy: { date: 'asc' }
      }),
      prisma.payroll.findMany({
        where: { month: today.getMonth() + 1, year: today.getFullYear() },
        select: { basicSalary: true, allowances: true, deductions: true, bonus: true, netSalary: true, status: true }
      })
    ]);

    const totalActive = employees.length;
    let presentToday = 0;
    let lateToday = 0;
    let halfDayToday = 0;

    todayAttendance.forEach((att) => {
      if (att.status === 'PRESENT') presentToday++;
      else if (att.status === 'LATE') {
        presentToday++;
        lateToday++;
      } else if (att.status === 'HALF_DAY') {
        halfDayToday++;
        presentToday += 0.5;
      }
    });

    const absentToday = Math.max(0, totalActive - todayAttendance.length);
    const attendancePct = totalActive > 0 ? ((presentToday / totalActive) * 100).toFixed(1) : '0.0';

    // Payroll Totals for Current Month
    let totalGrossSalary = 0;
    let totalDeductions = 0;
    let totalNetSalary = 0;
    let pendingPayrollCount = 0;

    payrolls.forEach((pr) => {
      const basic = parseFloat(pr.basicSalary || 0);
      const allow = parseFloat(pr.allowances || 0);
      const deduct = parseFloat(pr.deductions || 0);
      const bon = parseFloat(pr.bonus || 0);
      const net = parseFloat(pr.netSalary || 0);

      totalGrossSalary += basic + allow + bon;
      totalDeductions += deduct;
      totalNetSalary += net;
      if (pr.status !== 'PAID') pendingPayrollCount++;
    });

    return {
      attendance: {
        totalActive,
        presentToday,
        absentToday,
        lateToday,
        halfDayToday,
        attendancePercentage: parseFloat(attendancePct)
      },
      leave: {
        pendingCount: pendingLeaves.length,
        pendingRequests: pendingLeaves.slice(0, 5)
      },
      payroll: {
        currentMonth: today.getMonth() + 1,
        currentYear: today.getFullYear(),
        employeesIncluded: payrolls.length,
        totalGrossSalary: parseFloat(totalGrossSalary.toFixed(2)),
        totalDeductions: parseFloat(totalDeductions.toFixed(2)),
        totalNetSalary: parseFloat(totalNetSalary.toFixed(2)),
        pendingPayments: pendingPayrollCount
      },
      upcomingHolidays
    };
  }

  /**
   * Leave Types
   */
  static async listLeaveTypes() {
    let types = await prisma.leaveType.findMany({
      include: { _count: { select: { leaveRequests: true } } },
      orderBy: { name: 'asc' }
    });
    if (types.length === 0) {
      await prisma.leaveType.createMany({
        data: [
          { name: 'Casual Leave', daysAllowed: 12, isPaid: true, description: 'Personal and casual time off' },
          { name: 'Sick Leave', daysAllowed: 10, isPaid: true, description: 'Medical and health recovery leave' },
          { name: 'Earned Leave', daysAllowed: 15, isPaid: true, description: 'Annual privilege / vacation leave' },
          { name: 'Unpaid Leave', daysAllowed: 30, isPaid: false, description: 'Loss of pay leave' }
        ],
        skipDuplicates: true
      });
      types = await prisma.leaveType.findMany({
        include: { _count: { select: { leaveRequests: true } } },
        orderBy: { name: 'asc' }
      });
    }
    return types;
  }

  static async createLeaveType(data) {
    const { name, daysAllowed = 12, isPaid = true, description } = data;
    return prisma.leaveType.create({
      data: {
        name: name.trim(),
        daysAllowed: parseInt(daysAllowed, 10) || 12,
        isPaid: Boolean(isPaid),
        description: description ? description.trim() : null
      }
    });
  }

  /**
   * Holiday Calendar
   */
  static async listHolidays() {
    return prisma.holiday.findMany({
      orderBy: { date: 'asc' }
    });
  }

  static async createHoliday(data) {
    const { name, date, type = 'NATIONAL', description } = data;
    return prisma.holiday.create({
      data: {
        name: name.trim(),
        date: new Date(date),
        type,
        description: description ? description.trim() : null
      }
    });
  }

  /**
   * Work Schedules
   */
  static async listWorkSchedules() {
    const schedules = await prisma.workSchedule.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return schedules.map(s => ({
      ...s,
      workingDays: typeof s.workingDays === 'string'
        ? s.workingDays.split(',').map(d => d.trim()).filter(Boolean)
        : Array.isArray(s.workingDays) ? s.workingDays : []
    }));
  }

  static async createWorkSchedule(data) {
    const { name, startTime = '09:00', endTime = '18:00', gracePeriod = 15, breakMinutes = 60, workingDays } = data;
    const workingDaysStr = Array.isArray(workingDays)
      ? workingDays.join(',')
      : (typeof workingDays === 'string' ? workingDays : 'Monday,Tuesday,Wednesday,Thursday,Friday');

    const created = await prisma.workSchedule.create({
      data: {
        name: name.trim(),
        startTime,
        endTime,
        gracePeriod: parseInt(gracePeriod, 10) || 15,
        breakMinutes: parseInt(breakMinutes, 10) || 60,
        workingDays: workingDaysStr
      }
    });

    return {
      ...created,
      workingDays: created.workingDays.split(',').map(d => d.trim()).filter(Boolean)
    };
  }

  static async updateWorkSchedule(id, data) {
    const existing = await prisma.workSchedule.findUnique({ where: { id } });
    if (!existing) {
      throw { status: 404, message: 'Work schedule not found.' };
    }

    const { name, startTime, endTime, gracePeriod, breakMinutes, workingDays, isDefault } = data;
    const updatePayload = {};

    if (name !== undefined) updatePayload.name = name.trim();
    if (startTime !== undefined) updatePayload.startTime = startTime;
    if (endTime !== undefined) updatePayload.endTime = endTime;
    if (gracePeriod !== undefined) updatePayload.gracePeriod = parseInt(gracePeriod, 10) || 15;
    if (breakMinutes !== undefined) updatePayload.breakMinutes = parseInt(breakMinutes, 10) || 60;
    if (isDefault !== undefined) updatePayload.isDefault = Boolean(isDefault);
    if (workingDays !== undefined) {
      updatePayload.workingDays = Array.isArray(workingDays)
        ? workingDays.join(',')
        : (typeof workingDays === 'string' ? workingDays : 'Monday,Tuesday,Wednesday,Thursday,Friday');
    }

    const updated = await prisma.workSchedule.update({
      where: { id },
      data: updatePayload
    });

    return {
      ...updated,
      workingDays: updated.workingDays ? updated.workingDays.split(',').map(d => d.trim()).filter(Boolean) : []
    };
  }

  static async deleteWorkSchedule(id) {
    const existing = await prisma.workSchedule.findUnique({ where: { id } });
    if (!existing) {
      throw { status: 404, message: 'Work schedule not found.' };
    }

    await prisma.workSchedule.delete({ where: { id } });
    return { id, message: 'Work schedule deleted successfully.' };
  }

  /**
   * Salary Structures
   */
  static async listSalaryStructures() {
    return prisma.salaryStructure.findMany({
      orderBy: { updatedAt: 'desc' }
    });
  }

  static async getSalaryStructure(employeeId) {
    return prisma.salaryStructure.findUnique({
      where: { employeeId }
    });
  }

  static async upsertSalaryStructure(data) {
    const {
      employeeId,
      basicSalary,
      hra = 0,
      specialAllowance = 0,
      otherAllowances = 0,
      epfDeduction = 0,
      profTaxDeduction = 0,
      tdsDeduction = 0
    } = data;

    return prisma.salaryStructure.upsert({
      where: { employeeId },
      update: {
        basicSalary: parseFloat(basicSalary),
        hra: parseFloat(hra),
        specialAllowance: parseFloat(specialAllowance),
        otherAllowances: parseFloat(otherAllowances),
        epfDeduction: parseFloat(epfDeduction),
        profTaxDeduction: parseFloat(profTaxDeduction),
        tdsDeduction: parseFloat(tdsDeduction),
        updatedAt: new Date()
      },
      create: {
        employeeId,
        basicSalary: parseFloat(basicSalary),
        hra: parseFloat(hra),
        specialAllowance: parseFloat(specialAllowance),
        otherAllowances: parseFloat(otherAllowances),
        epfDeduction: parseFloat(epfDeduction),
        profTaxDeduction: parseFloat(profTaxDeduction),
        tdsDeduction: parseFloat(tdsDeduction)
      }
    });
  }

  static async resolveEmployeeSchedule(employeeId) {
    const employee = await prisma.employee.findUnique({
      where: { id: employeeId },
      include: { department: true }
    });
    const schedules = await prisma.workSchedule.findMany({ orderBy: { createdAt: 'asc' } });
    if (!schedules.length) {
      return { name: 'Default Shift', startTime: '10:00', endTime: '17:00', gracePeriod: 30, breakMinutes: 60 };
    }
    if (employee?.employeeCode) {
      const empSched = schedules.find((s) => s.name.includes(employee.employeeCode));
      if (empSched) return empSched;
    }
    if (employee?.department?.name) {
      const deptSched = schedules.find((s) =>
        s.name.toLowerCase().includes(employee.department.name.toLowerCase())
      );
      if (deptSched) return deptSched;
    }
    return schedules[0];
  }

  /**
   * Employee Check-In (with dynamic WorkSchedule & grace period calculation)
   */
  static async checkIn(employeeId, { latitude, longitude, location, remarks }) {
    const employee = await prisma.employee.findUnique({
      where: { id: employeeId },
      include: { user: { select: { role: true } } }
    });
    if (!employee) throw { status: 404, message: 'Employee not found.' };

    const today = getNormalizedDate();

    const existing = await prisma.attendance.findUnique({
      where: {
        employeeId_date: {
          employeeId,
          date: today
        }
      }
    });

    if (existing && existing.checkIn) {
      throw { status: 400, message: 'Employee is already checked in for today.' };
    }

    const schedule = await this.resolveEmployeeSchedule(employeeId);
    const [startH, startM] = (schedule.startTime || '10:00').split(':').map((n) => parseInt(n, 10) || 0);
    const graceMins = Number(schedule.gracePeriod) || 0;
    const scheduledStartMins = startH * 60 + startM;
    const graceCutoffMins = scheduledStartMins + graceMins;

    const now = new Date();
    const actualMins = now.getHours() * 60 + now.getMinutes();
    const empRole = (employee.user?.role || '').toUpperCase();
    const isExempt = ['CEO', 'ADMIN'].includes(empRole);
    const isLate = !isExempt && actualMins > graceCutoffMins;
    const lateByMins = isLate ? actualMins - scheduledStartMins : 0;
    const status = isLate ? AttendanceStatuses.LATE : AttendanceStatuses.PRESENT;

    const scheduleNote = isExempt
      ? `Exempt (${empRole})`
      : isLate
      ? `Late by ${lateByMins} min(s) (Shift ${schedule.startTime}, ${graceMins}m grace)`
      : `On Time (Shift ${schedule.startTime}, ${graceMins}m grace)`;
    const combinedRemarks = remarks ? `${remarks} | ${scheduleNote}` : scheduleNote;

    const dataPayload = {
      employeeId,
      date: today,
      checkIn: now,
      status,
      latitude: latitude ? parseFloat(latitude) : null,
      longitude: longitude ? parseFloat(longitude) : null,
      location: location || null,
      remarks: combinedRemarks
    };

    const saved = existing
      ? await prisma.attendance.update({
          where: { id: existing.id },
          data: dataPayload,
          include: { breaks: true }
        })
      : await prisma.attendance.create({ data: dataPayload, include: { breaks: true } });

    await emitAttendanceStatus(employeeId, 'ONLINE', 'ACTIVE');
    return saved;
  }

  /**
   * Start General Break
   */
  static async startBreak(employeeId, { remarks }) {
    const today = getNormalizedDate();
    const attendance = await prisma.attendance.findUnique({
      where: { employeeId_date: { employeeId, date: today } },
      include: { breaks: true }
    });

    if (!attendance || !attendance.checkIn) {
      throw { status: 400, message: 'Must check in before taking a break.' };
    }
    if (attendance.checkOut) {
      throw { status: 400, message: 'Cannot start a break after checking out.' };
    }
    if (attendance.status === AttendanceStatuses.ON_BREAK) {
      throw { status: 400, message: 'A break session is already active.' };
    }
    if (attendance.status === AttendanceStatuses.ON_LUNCH) {
      throw { status: 400, message: 'Cannot start general break while on lunch break.' };
    }

    const now = new Date();
    await prisma.$transaction([
      prisma.attendanceBreak.create({
        data: {
          attendanceId: attendance.id,
          type: BreakTypes.BREAK,
          startTime: now,
          remarks: remarks || null
        }
      }),
      prisma.attendance.update({
        where: { id: attendance.id },
        data: {
          status: AttendanceStatuses.ON_BREAK,
          breakStart: now
        }
      })
    ]);

    const updated = await prisma.attendance.findUnique({
      where: { id: attendance.id },
      include: { breaks: { orderBy: { startTime: 'desc' } } }
    });
    await emitAttendanceStatus(employeeId, 'ONLINE', 'ON_BREAK');
    return updated;
  }

  /**
   * End General Break
   */
  static async endBreak(employeeId) {
    const today = getNormalizedDate();
    const attendance = await prisma.attendance.findUnique({
      where: { employeeId_date: { employeeId, date: today } },
      include: { breaks: { where: { type: BreakTypes.BREAK, endTime: null }, orderBy: { startTime: 'desc' }, take: 1 } }
    });

    if (!attendance || attendance.status !== AttendanceStatuses.ON_BREAK) {
      throw { status: 400, message: 'No active break session to end.' };
    }

    const activeBreak = attendance.breaks?.[0];
    const now = new Date();
    let durationMins = 0;
    if (activeBreak) {
      const diffMs = now.getTime() - new Date(activeBreak.startTime).getTime();
      durationMins = Math.max(1, Math.round(diffMs / (1000 * 60)));
      await prisma.attendanceBreak.update({
        where: { id: activeBreak.id },
        data: {
          endTime: now,
          durationMins
        }
      });
    }

    // Recalculate total break minutes
    const allBreaks = await prisma.attendanceBreak.findMany({
      where: { attendanceId: attendance.id, type: BreakTypes.BREAK, endTime: { not: null } }
    });
    const totalBreakMinutes = allBreaks.reduce((sum, b) => sum + (b.durationMins || 0), 0);

    const updated = await prisma.attendance.update({
      where: { id: attendance.id },
      data: {
        status: AttendanceStatuses.PRESENT,
        breakEnd: now,
        totalBreakMinutes
      },
      include: { breaks: { orderBy: { startTime: 'desc' } } }
    });
    await emitAttendanceStatus(employeeId, 'ONLINE', 'ACTIVE');
    return updated;
  }

  /**
   * Start Lunch Break (Lunch Check In)
   */
  static async startLunch(employeeId, { remarks }) {
    const today = getNormalizedDate();
    const attendance = await prisma.attendance.findUnique({
      where: { employeeId_date: { employeeId, date: today } },
      include: { breaks: true }
    });

    if (!attendance || !attendance.checkIn) {
      throw { status: 400, message: 'Must check in before starting lunch.' };
    }
    if (attendance.checkOut) {
      throw { status: 400, message: 'Cannot start lunch after checking out.' };
    }
    if (attendance.status === AttendanceStatuses.ON_LUNCH) {
      throw { status: 400, message: 'Lunch break is already active.' };
    }
    if (attendance.status === AttendanceStatuses.ON_BREAK) {
      throw { status: 400, message: 'Please end your general break before starting lunch.' };
    }

    const now = new Date();
    await prisma.$transaction([
      prisma.attendanceBreak.create({
        data: {
          attendanceId: attendance.id,
          type: BreakTypes.LUNCH,
          startTime: now,
          remarks: remarks || null
        }
      }),
      prisma.attendance.update({
        where: { id: attendance.id },
        data: {
          status: AttendanceStatuses.ON_LUNCH,
          lunchStart: now
        }
      })
    ]);

    const updated = await prisma.attendance.findUnique({
      where: { id: attendance.id },
      include: { breaks: { orderBy: { startTime: 'desc' } } }
    });
    await emitAttendanceStatus(employeeId, 'ONLINE', 'ON_LUNCH');
    return updated;
  }

  /**
   * End Lunch Break (Lunch Check Out)
   */
  static async endLunch(employeeId) {
    const today = getNormalizedDate();
    const attendance = await prisma.attendance.findUnique({
      where: { employeeId_date: { employeeId, date: today } },
      include: { breaks: { where: { type: BreakTypes.LUNCH, endTime: null }, orderBy: { startTime: 'desc' }, take: 1 } }
    });

    if (!attendance || attendance.status !== AttendanceStatuses.ON_LUNCH) {
      throw { status: 400, message: 'No active lunch session to end.' };
    }

    const activeLunch = attendance.breaks?.[0];
    const now = new Date();
    let durationMins = 0;
    if (activeLunch) {
      const diffMs = now.getTime() - new Date(activeLunch.startTime).getTime();
      durationMins = Math.max(1, Math.round(diffMs / (1000 * 60)));
      await prisma.attendanceBreak.update({
        where: { id: activeLunch.id },
        data: {
          endTime: now,
          durationMins
        }
      });
    }

    // Recalculate total lunch minutes
    const allLunches = await prisma.attendanceBreak.findMany({
      where: { attendanceId: attendance.id, type: BreakTypes.LUNCH, endTime: { not: null } }
    });
    const totalLunchMinutes = allLunches.reduce((sum, b) => sum + (b.durationMins || 0), 0);

    const updated = await prisma.attendance.update({
      where: { id: attendance.id },
      data: {
        status: AttendanceStatuses.PRESENT,
        lunchEnd: now,
        totalLunchMinutes
      },
      include: { breaks: { orderBy: { startTime: 'desc' } } }
    });
    await emitAttendanceStatus(employeeId, 'ONLINE', 'ACTIVE');
    return updated;
  }

  /**
   * Employee Check-Out (Working hours calculation & break deduction)
   */
  static async checkOut(employeeId, { remarks }) {
    const today = getNormalizedDate();

    const attendance = await prisma.attendance.findUnique({
      where: {
        employeeId_date: {
          employeeId,
          date: today
        }
      },
      include: { breaks: true }
    });

    if (!attendance || !attendance.checkIn) {
      throw { status: 400, message: 'No check-in record found for today.' };
    }

    if (attendance.checkOut) {
      throw { status: 400, message: 'Employee is already checked out for today.' };
    }

    if (attendance.status === AttendanceStatuses.ON_BREAK) {
      throw { status: 400, message: 'Please end your active break before checking out.' };
    }

    if (attendance.status === AttendanceStatuses.ON_LUNCH) {
      throw { status: 400, message: 'Please end your active lunch break before checking out.' };
    }

    const now = new Date();
    const grossDiffMs = now.getTime() - new Date(attendance.checkIn).getTime();
    const grossMinutes = Math.max(0, grossDiffMs / (1000 * 60));

    // Deduct total break and lunch duration from active working time
    const totalBreakMins = attendance.totalBreakMinutes || 0;
    const totalLunchMins = attendance.totalLunchMinutes || 0;
    const netWorkingMinutes = Math.max(0, grossMinutes - totalBreakMins - totalLunchMins);
    const netWorkingHours = parseFloat((netWorkingMinutes / 60).toFixed(2));

    const finalStatus = netWorkingHours < 4 ? AttendanceStatuses.HALF_DAY : AttendanceStatuses.CHECKED_OUT;

    const updated = await prisma.attendance.update({
      where: { id: attendance.id },
      data: {
        checkOut: now,
        totalHours: netWorkingHours,
        status: finalStatus,
        remarks: remarks || attendance.remarks
      },
      include: { breaks: { orderBy: { startTime: 'desc' } } }
    });

    await emitAttendanceStatus(employeeId, 'OFFLINE', 'OFFLINE');
    return updated;
  }

  /**
   * Attendance history with filters
   */
  static async listAttendance({ employeeId, startDate, endDate, status, page = 1, limit = 20 }) {
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10) || 20));
    const skip = (pageNum - 1) * limitNum;

    const where = {};
    if (employeeId) where.employeeId = employeeId;
    if (status) where.status = status;
    if (startDate || endDate) {
      where.date = {};
      if (startDate) where.date.gte = getNormalizedDate(startDate);
      if (endDate) where.date.lte = getNormalizedDate(endDate);
    }

    const [total, records] = await Promise.all([
      prisma.attendance.count({ where }),
      prisma.attendance.findMany({
        where,
        skip,
        take: limitNum,
        include: {
          employee: {
            select: {
              id: true,
              employeeCode: true,
              user: { select: { firstName: true, lastName: true, email: true } },
              department: { select: { name: true } }
            }
          },
          breaks: {
            orderBy: { startTime: 'asc' }
          }
        },
        orderBy: { date: 'desc' }
      })
    ]);

    return { records, pagination: { page: pageNum, limit: limitNum, total, totalPages: Math.ceil(total / limitNum) } };
  }

  /**
   * Monthly Attendance Report for an employee or entire company
   */
  static async getMonthlyAttendanceReport(month, year, employeeId) {
    const m = parseInt(month, 10);
    const y = parseInt(year, 10);

    const startDate = new Date(y, m - 1, 1);
    const endDate = new Date(y, m, 0, 23, 59, 59, 999);

    const where = {
      date: {
        gte: startDate,
        lte: endDate
      }
    };
    if (employeeId) where.employeeId = employeeId;

    const records = await prisma.attendance.findMany({
      where,
      include: {
        employee: {
          select: {
            id: true,
            employeeCode: true,
            user: { select: { firstName: true, lastName: true } }
          }
        }
      }
    });

    let presentCount = 0;
    let lateCount = 0;
    let halfDayCount = 0;
    let absentCount = 0;
    let totalWorkingHours = 0;

    for (const r of records) {
      if (r.status === AttendanceStatuses.PRESENT) presentCount++;
      else if (r.status === AttendanceStatuses.LATE) lateCount++;
      else if (r.status === AttendanceStatuses.HALF_DAY) halfDayCount++;
      else if (r.status === AttendanceStatuses.ABSENT) absentCount++;

      totalWorkingHours += parseFloat(r.totalHours || 0);
    }

    return {
      month: m,
      year: y,
      totalRecords: records.length,
      presentDays: presentCount,
      lateDays: lateCount,
      halfDays: halfDayCount,
      absentDays: absentCount,
      totalWorkingHours: parseFloat(totalWorkingHours.toFixed(2)),
      records
    };
  }

  /**
   * Apply for leave (Hierarchical Approval Workflow)
   */
  static async requestLeave({ employeeId, leaveTypeId, startDate, endDate, reason, totalDays }) {
    const employee = await prisma.employee.findUnique({
      where: { id: employeeId },
      include: { user: true }
    });
    if (!employee) throw { status: 404, message: 'Employee not found.' };

    const leaveType = await prisma.leaveType.findUnique({ where: { id: leaveTypeId } });
    if (!leaveType) throw { status: 404, message: 'Leave type not found.' };

    const start = new Date(startDate);
    const end = new Date(endDate);
    if (end < start) {
      throw { status: 400, message: 'End date cannot be earlier than start date.' };
    }

    const diffDays = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    const requestedDays = totalDays != null && parseFloat(totalDays) > 0 ? parseFloat(totalDays) : diffDays;

    // Check Leave Balance
    const approvedLeaves = await prisma.leaveRequest.findMany({
      where: {
        employeeId,
        leaveTypeId,
        status: LeaveStatuses.APPROVED,
        startDate: { gte: new Date(new Date().getFullYear(), 0, 1) }
      }
    });

    let daysUsed = 0;
    for (const l of approvedLeaves) {
      daysUsed += parseFloat(l.totalDays);
    }

    const remainingBalance = leaveType.daysAllowed - daysUsed;
    if (requestedDays > remainingBalance) {
      throw {
        status: 400,
        message: `Requested ${requestedDays} days exceeds remaining leave balance of ${remainingBalance} days.`
      };
    }

    const newLeave = await prisma.leaveRequest.create({
      data: {
        employeeId,
        leaveTypeId,
        startDate: start,
        endDate: end,
        totalDays: requestedDays,
        reason: reason.trim(),
        status: LeaveStatuses.PENDING
      },
      include: {
        employee: { select: { id: true, employeeCode: true, user: { select: { id: true, firstName: true, lastName: true, role: true } } } },
        leaveType: true
      }
    });

    // Hierarchical Notifications:
    // HR is an employee too. If requester is HR_MANAGER, notify CEO.
    // If requester is any other role (EMPLOYEE, PROJECT_MANAGER, TEAM_LEADER, FINANCE_MANAGER, etc.), notify HR.
    const requesterRole = employee.user?.role;
    const requesterName = `${employee.user?.firstName || ''} ${employee.user?.lastName || ''}`.trim() || employee.employeeCode;

    try {
      const leaveTypeRecord = await prisma.leaveType.findUnique({ where: { id: leaveTypeId } });
      const leaveTypeName = leaveTypeRecord?.name || 'Leave';

      if (requesterRole === 'HR_MANAGER') {
        // Notify CEO
        const ceos = await prisma.user.findMany({ where: { role: 'CEO', status: 'ACTIVE' } });
        for (const ceo of ceos) {
          await NotificationEngine.trigger({
            eventKey: 'leave.submitted',
            recipientEmail: ceo.email,
            recipientName: `${ceo.firstName || ''} ${ceo.lastName || ''}`.trim() || 'CEO',
            userId: ceo.id,
            variables: {
              employee_name: requesterName,
              leave_type: leaveTypeName,
              leave_start_date: start.toLocaleDateString('en-IN'),
              leave_end_date: end.toLocaleDateString('en-IN'),
              reason: reason || 'Not specified',
              action_url: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/freelance-tech/ceo/leave-management`
            },
            inAppTitle: 'HR Leave Request Submitted',
            inAppMessage: `HR Manager ${requesterName} applied for ${diffDays} day(s) of ${leaveTypeName} (${start.toLocaleDateString('en-IN')} to ${end.toLocaleDateString('en-IN')}).`,
            category: 'LEAVE',
            triggerSource: 'Leave Management'
          });
        }
      } else {
        // Notify HR Managers & CEO
        const approvers = await prisma.user.findMany({
          where: { role: { in: ['HR_MANAGER', 'CEO'] }, status: 'ACTIVE' }
        });
        for (const approver of approvers) {
          const roleUrl = approver.role === 'CEO' ? '/freelance-tech/ceo/leave-management' : '/freelance-tech/hr/leave-management';
          await NotificationEngine.trigger({
            eventKey: 'leave.submitted',
            recipientEmail: approver.email,
            recipientName: `${approver.firstName || ''} ${approver.lastName || ''}`.trim(),
            userId: approver.id,
            variables: {
              employee_name: requesterName,
              leave_type: leaveTypeName,
              leave_start_date: start.toLocaleDateString('en-IN'),
              leave_end_date: end.toLocaleDateString('en-IN'),
              reason: reason || 'Not specified',
              action_url: `${process.env.FRONTEND_URL || 'http://localhost:3000'}${roleUrl}`
            },
            inAppTitle: 'New Leave Request Received',
            inAppMessage: `${requesterName} submitted a ${leaveTypeName} request for ${diffDays} day(s) (${start.toLocaleDateString('en-IN')} to ${end.toLocaleDateString('en-IN')}).`,
            category: 'LEAVE',
            triggerSource: 'Leave Management'
          });
        }
      }
    } catch (notifErr) {
      console.error('Failed to trigger leave notification:', notifErr.message);
    }

    return newLeave;
  }

  /**
   * Leave Balance & Summary
   */
  static async getLeaveBalance(employeeId) {
    const employee = await prisma.employee.findUnique({ where: { id: employeeId } });
    if (!employee) throw { status: 404, message: 'Employee not found.' };

    const leaveTypes = await prisma.leaveType.findMany();
    const currentYear = new Date().getFullYear();

    const balances = await Promise.all(
      leaveTypes.map(async (lt) => {
        const approved = await prisma.leaveRequest.findMany({
          where: {
            employeeId,
            leaveTypeId: lt.id,
            status: LeaveStatuses.APPROVED,
            startDate: { gte: new Date(currentYear, 0, 1) }
          }
        });
        let used = 0;
        for (const a of approved) {
          used += parseFloat(a.totalDays);
        }
        return {
          leaveTypeId: lt.id,
          name: lt.name,
          allowedDays: lt.daysAllowed,
          usedDays: used,
          remainingDays: Math.max(0, lt.daysAllowed - used)
        };
      })
    );

    return { employeeId, year: currentYear, balances };
  }

  /**
   * Approve or reject leave (Strict Hierarchical Workflow & Security)
   */
  static async updateLeaveStatus(leaveRequestId, { status, approvedById, approvalRemarks }) {
    const leave = await prisma.leaveRequest.findUnique({
      where: { id: leaveRequestId },
      include: {
        employee: { include: { user: true } },
        leaveType: true
      }
    });
    if (!leave) throw { status: 404, message: 'Leave request not found.' };

    if (![LeaveStatuses.APPROVED, LeaveStatuses.REJECTED, LeaveStatuses.CANCELLED].includes(status)) {
      throw { status: 400, message: 'Invalid leave status.' };
    }

    // Approver must be authenticated
    const approver = await prisma.user.findUnique({
      where: { id: approvedById },
      include: { employee: true }
    });
    if (!approver) throw { status: 401, message: 'Approver authentication required.' };

    const requesterUser = leave.employee?.user;
    const isHrLeave = requesterUser?.role === 'HR_MANAGER';

    // 1. Strict Self-Approval Prohibition:
    // No one (including HR, CEO, or managers) can approve their own personal leave requests.
    if (approver.id === requesterUser?.id || (approver.employee?.id && approver.employee.id === leave.employeeId)) {
      throw { status: 403, message: 'Unauthorized: You cannot approve or reject your own leave request.' };
    }

    // 2. HR Personal Leave Rule:
    // HR is also an employee. HR personal leave requests must only be approved/rejected by CEO.
    if (isHrLeave && approver.role !== 'CEO' && approver.role !== 'ADMIN') {
      throw { status: 403, message: 'Unauthorized: HR personal leave requests can only be approved by the CEO.' };
    }

    // 3. Regular Employee / Manager Leave Rule:
    // Other roles can be approved by HR_MANAGER, CEO, or ADMIN.
    if (!['CEO', 'ADMIN', 'HR_MANAGER'].includes(approver.role)) {
      throw { status: 403, message: 'Unauthorized: You do not have permission to review leave requests.' };
    }

    // Prevent duplicate approval actions
    if (leave.status !== LeaveStatuses.PENDING && leave.status === status) {
      throw { status: 400, message: `Leave request has already been ${status.toLowerCase()}.` };
    }

    const updated = await prisma.leaveRequest.update({
      where: { id: leaveRequestId },
      data: {
        status,
        approvedById: approver.id,
        approvalRemarks: approvalRemarks ? approvalRemarks.trim() : null,
        approvedAt: new Date()
      },
      include: { employee: { include: { user: true } }, leaveType: true, approvedBy: true }
    });

    // Notify requester of decision via NotificationEngine
    try {
      if (requesterUser?.id) {
        const isApproved = status === LeaveStatuses.APPROVED;
        const eventKey = isApproved ? 'leave.approved' : 'leave.rejected';
        const decisionText = isApproved ? 'Approved' : 'Rejected';
        const approverDisplayName = approver.firstName ? `${approver.firstName} ${approver.lastName || ''}`.trim() : approver.role;
        const roleNamespace = requesterUser.role === 'HR_MANAGER' ? '/freelance-tech/hr/leave-management' : '/freelance-tech/employee/leave-history';

        await NotificationEngine.trigger({
          eventKey,
          recipientEmail: requesterUser.email,
          recipientName: `${requesterUser.firstName || ''} ${requesterUser.lastName || ''}`.trim(),
          userId: requesterUser.id,
          variables: {
            employee_name: `${requesterUser.firstName || ''} ${requesterUser.lastName || ''}`.trim(),
            leave_type: leave.leaveType?.name || 'Leave',
            leave_start_date: new Date(leave.startDate).toLocaleDateString('en-IN'),
            leave_end_date: new Date(leave.endDate).toLocaleDateString('en-IN'),
            approver_name: approverDisplayName,
            rejection_reason: approvalRemarks || 'Administrative policy constraints',
            action_url: `${process.env.FRONTEND_URL || 'http://localhost:3000'}${roleNamespace}`
          },
          inAppTitle: `Leave Request ${decisionText}`,
          inAppMessage: `Your leave request for ${leave.totalDays} day(s) from ${new Date(leave.startDate).toLocaleDateString('en-IN')} has been ${decisionText.toLowerCase()} by ${approverDisplayName}.${approvalRemarks ? ` Remarks: ${approvalRemarks}` : ''}`,
          category: 'LEAVE',
          type: isApproved ? 'SUCCESS' : 'WARNING',
          triggerSource: 'Leave Approval Workflow'
        });
      }
    } catch (notifErr) {
      console.error('Failed to notify requester of decision:', notifErr.message);
    }

    return updated;
  }

  /**
   * Cancel Leave (by Employee)
   */
  static async cancelLeave(leaveRequestId, employeeId) {
    const leave = await prisma.leaveRequest.findUnique({ where: { id: leaveRequestId } });
    if (!leave) throw { status: 404, message: 'Leave request not found.' };

    if (leave.employeeId !== employeeId) {
      throw { status: 403, message: 'You can only cancel your own leave requests.' };
    }

    if (leave.status !== LeaveStatuses.PENDING) {
      throw { status: 400, message: `Only PENDING leave requests can be cancelled (current status: ${leave.status}).` };
    }

    return prisma.leaveRequest.update({
      where: { id: leaveRequestId },
      data: { status: LeaveStatuses.CANCELLED }
    });
  }

  /**
   * Leave History (with Employee role & approval remarks)
   */
  static async listLeaves({ employeeId, status, page = 1, limit = 10, roleFilter }) {
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10) || 10));
    const skip = (pageNum - 1) * limitNum;

    const where = {};
    if (employeeId) where.employeeId = employeeId;
    if (status) where.status = status;
    if (roleFilter) {
      where.employee = { user: { role: roleFilter } };
    }

    const [total, leaves] = await Promise.all([
      prisma.leaveRequest.count({ where }),
      prisma.leaveRequest.findMany({
        where,
        skip,
        take: limitNum,
        include: {
          employee: {
            select: {
              id: true,
              employeeCode: true,
              user: { select: { firstName: true, lastName: true, email: true, role: true } },
              department: { select: { name: true } }
            }
          },
          leaveType: true,
          approvedBy: { select: { id: true, firstName: true, lastName: true, role: true } }
        },
        orderBy: { createdAt: 'desc' }
      })
    ]);

    return { leaves, pagination: { page: pageNum, limit: limitNum, total, totalPages: Math.ceil(total / limitNum) } };
  }

  /**
   * Monthly Payroll Generation with Payslip PDF Generation
   */
  static async generatePayroll(data) {
    const {
      employeeId,
      month,
      year,
      basicSalary,
      allowances = 0,
      deductions = 0,
      bonus = 0,
      remarks
    } = data;

    const employee = await prisma.employee.findUnique({
      where: { id: employeeId },
      include: {
        user: { select: { firstName: true, lastName: true, email: true } },
        department: true,
        designation: true
      }
    });
    if (!employee) throw { status: 404, message: 'Employee not found.' };

    const m = parseInt(month, 10);
    const y = parseInt(year, 10);

    // Look up employee's salary structure
    const salaryStructure = await prisma.salaryStructure.findUnique({
      where: { employeeId }
    });

    let basic = parseFloat(basicSalary);
    let structureAllowances = 0;
    let structureDeductions = 0;

    if (salaryStructure) {
      // If basicSalary was not explicitly provided or is NaN or 0, use basicSalary from structure
      if (isNaN(basic) || basic === 0) {
        basic = parseFloat(salaryStructure.basicSalary) || 0;
      }
      structureAllowances = (parseFloat(salaryStructure.hra) || 0) +
                            (parseFloat(salaryStructure.specialAllowance) || 0) +
                            (parseFloat(salaryStructure.otherAllowances) || 0);
      structureDeductions = (parseFloat(salaryStructure.epfDeduction) || 0) +
                            (parseFloat(salaryStructure.profTaxDeduction) || 0) +
                            (parseFloat(salaryStructure.tdsDeduction) || 0);
    } else {
      // If no salary structure, check if employee has baseSalary, else fallback
      if (isNaN(basic) || basic === 0) {
        basic = parseFloat(employee.baseSalary) || 25000;
      }
    }

    // Allowances passed from request can be ad-hoc or 0; add to structure allowances
    const reqAllowances = allowances !== undefined && allowances !== null && allowances !== '' ? parseFloat(allowances) : 0;
    const allow = (!isNaN(reqAllowances) && reqAllowances > 0 ? reqAllowances : 0) + structureAllowances;

    // Deductions passed from request can be ad-hoc or 0; add to structure deductions
    const reqDeductions = deductions !== undefined && deductions !== null && deductions !== '' ? parseFloat(deductions) : 0;
    const deduct = (!isNaN(reqDeductions) && reqDeductions > 0 ? reqDeductions : 0) + structureDeductions;

    const bon = parseFloat(bonus) || 0;
    const net = Math.max(0, basic + allow + bon - deduct);

    const existing = await prisma.payroll.findUnique({
      where: {
        employeeId_month_year: { employeeId, month: m, year: y }
      }
    });

    if (existing) {
      throw { status: 400, message: `Payroll record for ${m}/${y} already exists for this employee.` };
    }

    const count = await prisma.payroll.count();
    const payrollNo = `PAYROLL-${y}-${m.toString().padStart(2, '0')}-${(count + 1).toString().padStart(4, '0')}`;

    const payroll = await prisma.$transaction(async (tx) => {
      return tx.payroll.create({
        data: {
          payrollNo,
          employee: {
            connect: { id: employeeId }
          },
          month: m,
          year: y,
          basicSalary: basic,
          allowances: allow,
          deductions: deduct,
          bonus: bon,
          netSalary: net,
          status: PayrollStatuses.DRAFT,
          remarks: remarks || null
        },
        include: {
          employee: {
            include: {
              user: { select: { firstName: true, lastName: true, email: true } },
              department: true,
              designation: true
            }
          }
        }
      });
    });

    // Generate Payslip PDF
    try {
      const payslipUrl = await generatePayslipPdf(payroll);
      return await prisma.payroll.update({
        where: { id: payroll.id },
        data: { payslipUrl },
        include: {
          employee: {
            include: {
              user: { select: { firstName: true, lastName: true, email: true } },
              department: true,
              designation: true
            }
          }
        }
      });
    } catch (pdfErr) {
      console.error('Payslip PDF notice:', pdfErr.message);
      return payroll;
    }
  }

  /**
   * Update Payroll Status (Mark PAID / Processed)
   */
  static async updatePayrollStatus(id, { status, paymentDate, paymentMethod, paymentReference }) {
    const payroll = await prisma.payroll.findUnique({
      where: { id },
      include: {
        employee: {
          include: {
            user: true,
            department: true,
            designation: true
          }
        }
      }
    });
    if (!payroll) throw { status: 404, message: 'Payroll record not found.' };

    const effectivePayDate = paymentDate ? new Date(paymentDate) : new Date();

    const updated = await prisma.payroll.update({
      where: { id },
      data: {
        status,
        paymentDate: effectivePayDate,
        paymentMethod: paymentMethod || undefined
      },
      include: {
        employee: {
          include: {
            user: { select: { id: true, firstName: true, lastName: true, email: true } },
            department: true,
            designation: true
          }
        }
      }
    });

    // When status is confirmed as PAID, automatically trigger salary.credited notification
    if (status === 'PAID' && updated.employee?.user) {
      setImmediate(async () => {
        try {
          const empUser = updated.employee.user;
          const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
          const monthStr = `${monthNames[(updated.month || 1) - 1]} ${updated.year}`;

          await NotificationEngine.trigger({
            eventKey: 'salary.credited',
            recipientEmail: empUser.email,
            recipientName: `${empUser.firstName || ''} ${empUser.lastName || ''}`.trim(),
            userId: empUser.id,
            variables: {
              employee_name: `${empUser.firstName || ''} ${empUser.lastName || ''}`.trim(),
              salary_month: monthStr,
              salary_amount: Number(updated.netSalary || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 }),
              payment_date: effectivePayDate.toLocaleDateString('en-IN'),
              payment_reference: paymentReference || updated.payrollNo,
              action_url: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/freelance-tech/employee/payroll`
            },
            inAppTitle: `Salary Credited: ${monthStr}`,
            inAppMessage: `Your net salary of ₹${Number(updated.netSalary || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })} for ${monthStr} has been credited.`,
            category: 'SALARY',
            type: 'SUCCESS',
            triggerSource: 'Payroll Disbursement'
          });
        } catch (salErr) {
          console.error('Failed to trigger salary.credited notification:', salErr.message);
        }
      });
    }

    return updated;
  }

  /**
   * Delete Payroll Record
   */
  static async deletePayroll(id) {
    const payroll = await prisma.payroll.findUnique({ where: { id } });
    if (!payroll) throw { status: 404, message: 'Payroll record not found.' };

    return prisma.payroll.delete({
      where: { id }
    });
  }

  /**
   * List Payroll records
   */
  static async listPayrolls({ employeeId, month, year, status, page = 1, limit = 10 }) {
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10) || 10));
    const skip = (pageNum - 1) * limitNum;

    const where = {};
    if (employeeId) where.employeeId = employeeId;
    if (month) where.month = parseInt(month, 10);
    if (year) where.year = parseInt(year, 10);
    if (status) where.status = status;

    const [total, payrolls] = await Promise.all([
      prisma.payroll.count({ where }),
      prisma.payroll.findMany({
        where,
        skip,
        take: limitNum,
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
        },
        orderBy: [{ year: 'desc' }, { month: 'desc' }]
      })
    ]);

    return { payrolls, pagination: { page: pageNum, limit: limitNum, total, totalPages: Math.ceil(total / limitNum) } };
  }

  /**
   * Calculate Attendance & Active Streak for an Employee
   * Excludes weekends and recognized company holidays.
   */
  static async getEmployeeStreak(employeeId) {
    const employee = await prisma.employee.findUnique({
      where: { id: employeeId },
      include: {
        Company: true,
        user: { select: { role: true, firstName: true, lastName: true } }
      }
    });

    if (!employee) {
      throw { status: 404, message: 'Employee not found.' };
    }

    // Role Guard: CEO and ADMIN do not have employee streaks
    const role = employee.user?.role;
    if (role === 'CEO' || role === 'ADMIN') {
      return {
        eligible: false,
        role,
        currentStreak: 0,
        longestStreak: 0,
        message: 'Streaks are active for Employee, HR, PM, and TL roles only.'
      };
    }

    // Fetch company holidays
    const holidays = await prisma.holiday.findMany({
      where: employee.companyId ? { companyId: employee.companyId } : {}
    });
    const holidayDateStrings = new Set(
      holidays.map(h => (h.date ? new Date(h.date).toISOString().split('T')[0] : null)).filter(Boolean)
    );

    // Fetch employee's past attendance records sorted newest to oldest
    const attendanceRecords = await prisma.attendance.findMany({
      where: {
        employeeId,
        checkIn: { not: null }
      },
      orderBy: { date: 'desc' }
    });

    const attendedDateStrings = new Set(
      attendanceRecords.map(a => new Date(a.date).toISOString().split('T')[0])
    );

    const now = new Date();
    const todayStr = getNormalizedDate(now).toISOString().split('T')[0];

    // Helper: is non-working day (Weekend or Holiday)
    const isOffDay = (dateObj) => {
      const day = dateObj.getUTCDay();
      const dateStr = dateObj.toISOString().split('T')[0];
      return day === 0 || day === 6 || holidayDateStrings.has(dateStr);
    };

    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;

    // 1. Calculate Current Streak backwards from today/yesterday
    let cursor = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
    const checkedInToday = attendedDateStrings.has(todayStr);

    if (!checkedInToday) {
      // If employee hasn't checked in yet today, check if yesterday was attended or if today is weekend
      cursor.setUTCDate(cursor.getUTCDate() - 1);
      while (isOffDay(cursor)) {
        cursor.setUTCDate(cursor.getUTCDate() - 1);
      }
    }

    // Walk back and count uninterrupted working days
    while (true) {
      const dateStr = cursor.toISOString().split('T')[0];
      if (isOffDay(cursor)) {
        // Off-days (weekends/holidays) do not break the streak
        cursor.setUTCDate(cursor.getUTCDate() - 1);
        continue;
      }

      if (attendedDateStrings.has(dateStr)) {
        currentStreak++;
        cursor.setUTCDate(cursor.getUTCDate() - 1);
      } else {
        break; // Streak broken
      }

      // Safety bound (max 365 days lookback)
      if (currentStreak > 365) break;
    }

    // 2. Calculate Longest Streak from all attendance records
    if (attendanceRecords.length > 0) {
      const sortedAscDates = Array.from(attendedDateStrings).sort();
      tempStreak = 1;
      longestStreak = 1;

      for (let i = 1; i < sortedAscDates.length; i++) {
        const prev = new Date(sortedAscDates[i - 1]);
        const curr = new Date(sortedAscDates[i]);

        // Check if every day between prev and curr was either attended or an off-day
        let check = new Date(prev);
        check.setUTCDate(check.getUTCDate() + 1);
        let continuous = true;

        while (check < curr) {
          if (!isOffDay(check) && !attendedDateStrings.has(check.toISOString().split('T')[0])) {
            continuous = false;
            break;
          }
          check.setUTCDate(check.getUTCDate() + 1);
        }

        if (continuous) {
          tempStreak++;
          if (tempStreak > longestStreak) longestStreak = tempStreak;
        } else {
          tempStreak = 1;
        }
      }
    }

    if (currentStreak > longestStreak) {
      longestStreak = currentStreak;
    }

    // Generate badge/rank title
    let badge = 'Active Starter';
    if (currentStreak >= 30) badge = '🏆 Elite Champion (30+ Days)';
    else if (currentStreak >= 14) badge = '🔥 Super Dedicated (2 Weeks)';
    else if (currentStreak >= 7) badge = '⚡ Consistent Achiever (7 Days)';
    else if (currentStreak >= 3) badge = '✨ On Fire (3+ Days)';

    return {
      eligible: true,
      role,
      employeeId,
      currentStreak,
      longestStreak,
      checkedInToday,
      badge,
      lastCheckedIn: attendanceRecords[0]?.date || null
    };
  }

  /**
   * Daily & Monthly Late Attendance Report
   */
  static async getLateAttendanceReport({ date, month, year, departmentId } = {}) {
    const where = { status: AttendanceStatuses.LATE };
    if (date) {
      where.date = getNormalizedDate(date);
    } else if (month && year) {
      const m = parseInt(month, 10);
      const y = parseInt(year, 10);
      where.date = {
        gte: new Date(Date.UTC(y, m - 1, 1)),
        lte: new Date(Date.UTC(y, m, 0, 23, 59, 59, 999))
      };
    }
    if (departmentId) {
      where.employee = { departmentId };
    }

    const records = await prisma.attendance.findMany({
      where,
      include: {
        employee: {
          select: {
            id: true,
            employeeCode: true,
            user: { select: { firstName: true, lastName: true, email: true } },
            department: { select: { id: true, name: true } }
          }
        }
      },
      orderBy: [{ date: 'desc' }, { checkIn: 'desc' }],
      take: 100
    });

    return {
      totalLate: records.length,
      records
    };
  }
}
