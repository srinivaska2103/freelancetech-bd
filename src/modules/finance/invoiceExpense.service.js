import prisma from '../../config/prisma.js';
import { InvoiceStatuses, ExpenseStatuses, UserRoles } from '../../utils/constants.js';
import { generateInvoicePdf } from '../../utils/invoicePdfGenerator.js';
import NotificationEngine from '../../services/notificationEngine.js';

export class InvoiceService {
  /**
   * Auto-generate Invoice Number: INV-0001, INV-0002...
   */
  static async generateInvoiceNumber() {
    const count = await prisma.invoice.count();
    const sequence = (count + 1).toString().padStart(4, '0');
    let code = `INV-${sequence}`;

    let exists = await prisma.invoice.findUnique({ where: { invoiceNo: code } });
    let counter = 1;
    while (exists) {
      code = `INV-${(count + 1 + counter).toString().padStart(4, '0')}`;
      exists = await prisma.invoice.findUnique({ where: { invoiceNo: code } });
      counter++;
    }

    return code;
  }

  /**
   * Calculate invoice financials
   */
  static calculateTotals(items, discountRate = 0, taxRate = 18) {
    let subtotal = 0;
    const computedItems = items.map((item) => {
      const qty = parseInt(item.quantity, 10) || 1;
      const unit = parseFloat(item.unitPrice) || 0;
      const total = qty * unit;
      subtotal += total;
      return {
        description: item.description.trim(),
        quantity: qty,
        unitPrice: unit,
        totalPrice: total
      };
    });

    const dRate = parseFloat(discountRate) || 0;
    const discount = (subtotal * dRate) / 100;
    const taxableAmount = subtotal - discount;

    const tRate = parseFloat(taxRate) || 0;
    const taxAmount = (taxableAmount * tRate) / 100;

    const totalAmount = taxableAmount + taxAmount;

    return {
      computedItems,
      subtotal: parseFloat(subtotal.toFixed(2)),
      discountRate: parseFloat(dRate.toFixed(2)),
      discount: parseFloat(discount.toFixed(2)),
      taxRate: parseFloat(tRate.toFixed(2)),
      taxAmount: parseFloat(taxAmount.toFixed(2)),
      totalAmount: parseFloat(totalAmount.toFixed(2))
    };
  }

  /**
   * Create Invoice with full calculations and PDF generation
   */
  static async createInvoice(data) {
    const {
      clientId,
      projectId,
      items = [],
      discountRate = 0,
      taxRate = 18,
      dueDate,
      terms,
      notes
    } = data;

    const client = await prisma.client.findUnique({ where: { id: clientId } });
    if (!client) throw { status: 404, message: 'Client not found.' };

    if (projectId) {
      const project = await prisma.project.findUnique({ where: { id: projectId } });
      if (!project) throw { status: 404, message: 'Project not found.' };
      if (project.clientId !== clientId) {
        throw { status: 400, message: 'Project does not belong to the selected client.' };
      }
    }

    if (!Array.isArray(items) || items.length === 0) {
      throw { status: 400, message: 'Invoice must contain at least one line item.' };
    }

    const {
      computedItems,
      subtotal,
      discountRate: computedDiscountRate,
      discount,
      taxRate: computedTaxRate,
      taxAmount,
      totalAmount
    } = this.calculateTotals(items, discountRate, taxRate);

    const invoiceNo = await this.generateInvoiceNumber();
    const due = dueDate ? new Date(dueDate) : new Date(Date.now() + 15 * 24 * 60 * 60 * 1000);

    const invoice = await prisma.$transaction(async (tx) => {
      return tx.invoice.create({
        data: {
          invoiceNo,
          clientId,
          projectId: projectId || null,
          status: InvoiceStatuses.SENT,
          dueDate: due,
          subtotal,
          discountRate: computedDiscountRate,
          discount,
          taxRate: computedTaxRate,
          taxAmount,
          totalAmount,
          paidAmount: 0.00, // CRITICAL: Never count invoice as collected revenue until payment recorded
          terms: terms || 'Payment due within 15 days of invoice date.',
          notes: notes || null,
          items: { create: computedItems }
        },
        include: {
          client: { select: { id: true, companyName: true, clientCode: true, email: true } },
          project: { select: { id: true, name: true, projectCode: true } },
          items: true
        }
      });
    });

    // Generate Invoice PDF
    try {
      const pdfUrl = await generateInvoicePdf(invoice);
      return await prisma.invoice.update({
        where: { id: invoice.id },
        data: { pdfUrl },
        include: { client: true, project: true, items: true }
      });
    } catch (pdfErr) {
      console.error('Invoice PDF Notice:', pdfErr.message);
      return invoice;
    }
  }

  /**
   * List invoices with filters and balance calculations
   */
  static async listInvoices({ page = 1, limit = 10, search = '', clientId, projectId, status }) {
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10) || 10));
    const skip = (pageNum - 1) * limitNum;

    const where = {};
    if (clientId) where.clientId = clientId;
    if (projectId) where.projectId = projectId;
    if (status) where.status = status;

    if (search && search.trim() !== '') {
      const query = search.trim();
      where.OR = [
        { invoiceNo: { contains: query, mode: 'insensitive' } },
        { client: { companyName: { contains: query, mode: 'insensitive' } } }
      ];
    }

    const [total, invoices] = await Promise.all([
      prisma.invoice.count({ where }),
      prisma.invoice.findMany({
        where,
        skip,
        take: limitNum,
        include: {
          client: { select: { id: true, companyName: true, clientCode: true } },
          project: { select: { id: true, name: true, projectCode: true } },
          allocations: {
            include: {
              payment: { select: { id: true, paymentNumber: true, paymentDate: true, paymentMethod: true } }
            }
          },
          _count: { select: { items: true } }
        },
        orderBy: { createdAt: 'desc' }
      })
    ]);

    return {
      invoices,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum)
      }
    };
  }

  /**
   * Get single invoice details
   */
  static async getInvoiceById(id) {
    const invoice = await prisma.invoice.findUnique({
      where: { id },
      include: {
        client: true,
        project: true,
        items: true,
        allocations: {
          include: {
            payment: {
              select: {
                id: true,
                paymentNumber: true,
                amount: true,
                paymentMethod: true,
                paymentDate: true,
                status: true
              }
            }
          }
        }
      }
    });

    if (!invoice) throw { status: 404, message: 'Invoice not found.' };
    return invoice;
  }
}

export class ExpenseService {
  /**
   * Auto-generate Expense Number: EXP-0001, EXP-0002...
   */
  static async generateExpenseNumber() {
    const count = await prisma.expense.count();
    const sequence = (count + 1).toString().padStart(4, '0');
    let code = `EXP-${sequence}`;

    let exists = await prisma.expense.findUnique({ where: { expenseNo: code } });
    let counter = 1;
    while (exists) {
      code = `EXP-${(count + 1 + counter).toString().padStart(4, '0')}`;
      exists = await prisma.expense.findUnique({ where: { expenseNo: code } });
      counter++;
    }

    return code;
  }

  /**
   * Create expense record
   */
  static async createExpense(data, createdById) {
    const { 
      title, 
      category, 
      amount, 
      projectId, 
      expenseDate, 
      receiptUrl,
      description,
      vendorName,
      vendorGstin,
      gstRate = 0,
      paymentMethod = 'BANK_TRANSFER',
      paymentRef
    } = data;

    if (!title || typeof title !== 'string' || title.trim() === '') {
      throw { status: 400, message: 'Expense title is required.' };
    }
    if (!category || typeof category !== 'string' || category.trim() === '') {
      throw { status: 400, message: 'Expense category is required.' };
    }

    const expAmount = parseFloat(amount);
    if (!expAmount || expAmount <= 0) {
      throw { status: 400, message: 'Valid expense amount greater than zero is required.' };
    }

    const parsedGstRate = parseFloat(gstRate) || 0;
    const gstAmount = parseFloat(((expAmount * parsedGstRate) / 100).toFixed(2));
    const totalAmount = parseFloat((expAmount + gstAmount).toFixed(2));

    if (projectId) {
      const project = await prisma.project.findUnique({ where: { id: projectId } });
      if (!project) throw { status: 404, message: 'Project not found.' };
    }

    const expenseNo = await this.generateExpenseNumber();

    return prisma.expense.create({
      data: {
        expenseNo,
        title: title.trim(),
        description: description ? description.trim() : null,
        category: category.trim(),
        vendorName: vendorName || null,
        vendorGstin: vendorGstin || null,
        amount: expAmount,
        gstRate: parsedGstRate,
        gstAmount,
        totalAmount,
        paymentMethod: paymentMethod || 'BANK_TRANSFER',
        paymentRef: paymentRef || null,
        projectId: projectId || null,
        expenseDate: expenseDate ? new Date(expenseDate) : new Date(),
        receiptUrl: receiptUrl || null,
        status: ExpenseStatuses.PENDING,
        createdById: createdById || null
      },
      include: {
        project: { select: { id: true, name: true, projectCode: true } },
        createdBy: { select: { id: true, firstName: true, lastName: true, email: true } }
      }
    });
  }

  /**
   * Approve or reject expense
   * Rule: HR Manager approves claims for employees, TLs, PMs, and Finance.
   * However, claims submitted by HR Manager must be approved by CEO (or Admin).
   */
  static async updateExpenseStatus(id, { status, approvedById, currentUser }) {
    const expense = await prisma.expense.findUnique({
      where: { id },
      include: { createdBy: true }
    });
    if (!expense) throw { status: 404, message: 'Expense not found.' };

    const validStatuses = [ExpenseStatuses.APPROVED, ExpenseStatuses.REJECTED, ExpenseStatuses.REIMBURSED];
    if (!validStatuses.includes(status)) {
      throw { status: 400, message: `Status must be one of: ${validStatuses.join(', ')}` };
    }

    // Role-based approval authority validation
    if (currentUser) {
      const isCreatorHr = expense.createdBy?.role === UserRoles.HR_MANAGER;
      const isApproverCeoOrAdmin = currentUser.role === UserRoles.CEO || currentUser.role === 'ADMIN';
      const isApproverHr = currentUser.role === UserRoles.HR_MANAGER;
      const isApproverFinance = currentUser.role === UserRoles.FINANCE_MANAGER;

      if (isCreatorHr) {
        // HR's claims MUST be approved by CEO/Admin
        if (!isApproverCeoOrAdmin) {
          throw {
            status: 403,
            message: 'Expense claims submitted by HR Manager must be reviewed and approved by the CEO.'
          };
        }
      } else {
        // General staff claims can be approved by HR Manager, Finance Manager, or CEO/Admin
        if (!isApproverHr && !isApproverCeoOrAdmin && !isApproverFinance) {
          throw {
            status: 403,
            message: 'You are not authorized to approve or reject expense claims.'
          };
        }
      }
    }

    const updated = await prisma.expense.update({
      where: { id },
      data: {
        status,
        approvedById: approvedById || null
      },
      include: {
        project: { select: { id: true, name: true, projectCode: true } },
        createdBy: { select: { id: true, firstName: true, lastName: true, email: true, role: true } },
        approvedBy: { select: { id: true, firstName: true, lastName: true, role: true } }
      }
    });

    // Fire events for expense status updates
    if (updated.createdBy?.email) {
      setImmediate(async () => {
        try {
          const owner = updated.createdBy;
          const approverName = updated.approvedBy ? `${updated.approvedBy.firstName} ${updated.approvedBy.lastName || ''}`.trim() : 'Finance Manager';

          if (status === ExpenseStatuses.APPROVED) {
            await NotificationEngine.trigger({
              eventKey: 'claim.approved',
              recipientEmail: owner.email,
              recipientName: `${owner.firstName || ''} ${owner.lastName || ''}`.trim(),
              userId: owner.id,
              variables: {
                employee_name: `${owner.firstName || ''} ${owner.lastName || ''}`.trim(),
                claim_number: updated.title,
                amount: Number(updated.amount || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 }),
                approver_name: approverName,
                action_url: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/freelance-tech/finance/expenses`
              },
              inAppTitle: `Expense Claim Approved: ${updated.title}`,
              inAppMessage: `Your expense claim "${updated.title}" for ₹${Number(updated.amount).toLocaleString('en-IN')} has been approved by ${approverName}.`,
              category: 'FINANCE',
              type: 'SUCCESS',
              triggerSource: 'Expense Approval'
            });
          } else if (status === ExpenseStatuses.REJECTED) {
            await NotificationEngine.trigger({
              eventKey: 'claim.rejected',
              recipientEmail: owner.email,
              recipientName: `${owner.firstName || ''} ${owner.lastName || ''}`.trim(),
              userId: owner.id,
              variables: {
                employee_name: `${owner.firstName || ''} ${owner.lastName || ''}`.trim(),
                claim_number: updated.title,
                amount: Number(updated.amount || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 }),
                rejection_reason: 'Does not comply with expenditure policy',
                approver_name: approverName,
                action_url: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/freelance-tech/finance/expenses`
              },
              inAppTitle: `Expense Claim Declined: ${updated.title}`,
              inAppMessage: `Your expense claim "${updated.title}" was declined by ${approverName}.`,
              category: 'FINANCE',
              type: 'WARNING',
              triggerSource: 'Expense Approval'
            });
          } else if (status === ExpenseStatuses.REIMBURSED) {
            await NotificationEngine.trigger({
              eventKey: 'reimbursement.processed',
              recipientEmail: owner.email,
              recipientName: `${owner.firstName || ''} ${owner.lastName || ''}`.trim(),
              userId: owner.id,
              variables: {
                employee_name: `${owner.firstName || ''} ${owner.lastName || ''}`.trim(),
                claim_number: updated.title,
                amount: Number(updated.amount || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 }),
                transaction_ref: `FT-REIMB-${Date.now().toString().slice(-6)}`,
                action_url: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/freelance-tech/finance/expenses`
              },
              inAppTitle: `Reimbursement Paid: ₹${Number(updated.amount).toLocaleString('en-IN')}`,
              inAppMessage: `The reimbursement of ₹${Number(updated.amount).toLocaleString('en-IN')} for claim "${updated.title}" has been settled.`,
              category: 'FINANCE',
              type: 'SUCCESS',
              triggerSource: 'Finance Settlement'
            });
          }
        } catch (expErr) {
          console.error('Failed to trigger expense status notification:', expErr.message);
        }
      });
    }

    return updated;
  }

  /**
   * List company expenses with filters and aggregations
   */
  static async listExpenses({ page = 1, limit = 10, category, status, projectId, startDate, endDate, myClaimsOnly, currentUser }) {
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10) || 10));
    const skip = (pageNum - 1) * limitNum;

    const where = {};
    if (category) where.category = category;
    if (status) where.status = status;
    if (projectId) where.projectId = projectId;

    if (startDate || endDate) {
      where.expenseDate = {};
      if (startDate) where.expenseDate.gte = new Date(startDate);
      if (endDate) where.expenseDate.lte = new Date(endDate);
    }

    // Role-based visibility scoping:
    // HR Manager, Finance Manager, CEO, and Admin can review all organization claims.
    // Employees, Team Leaders, and PMs (when viewing their own claims) view claims they created.
    const isReviewer = currentUser && [UserRoles.HR_MANAGER, UserRoles.FINANCE_MANAGER, UserRoles.CEO, 'ADMIN'].includes(currentUser.role);
    if (!isReviewer || myClaimsOnly === 'true' || myClaimsOnly === true) {
      if (currentUser?.id) {
        where.createdById = currentUser.id;
      }
    }

    const [total, expenses] = await Promise.all([
      prisma.expense.count({ where }),
      prisma.expense.findMany({
        where,
        skip,
        take: limitNum,
        include: {
          project: { select: { id: true, name: true, projectCode: true } },
          createdBy: { select: { id: true, firstName: true, lastName: true, email: true, role: true } },
          approvedBy: { select: { id: true, firstName: true, lastName: true, role: true } }
        },
        orderBy: { expenseDate: 'desc' }
      })
    ]);

    return {
      expenses,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum)
      }
    };
  }

  /**
   * Company expenditure summary by category and project
   */
  static async getExpenditureSummary() {
    const approvedExpenses = await prisma.expense.findMany({
      where: { status: { in: [ExpenseStatuses.APPROVED, ExpenseStatuses.REIMBURSED] } },
      include: { project: { select: { id: true, name: true, projectCode: true } } }
    });

    let totalExpenditure = 0;
    const byCategory = {};
    const byProject = {};

    for (const exp of approvedExpenses) {
      const amt = parseFloat(exp.amount);
      totalExpenditure += amt;

      // Category breakdown
      byCategory[exp.category] = (byCategory[exp.category] || 0) + amt;

      // Project breakdown
      const projKey = exp.project ? `${exp.project.name} (${exp.project.projectCode})` : 'General / Overhead';
      byProject[projKey] = (byProject[projKey] || 0) + amt;
    }

    return {
      totalExpenditure: parseFloat(totalExpenditure.toFixed(2)),
      breakdownByCategory: byCategory,
      breakdownByProject: byProject
    };
  }

  /**
   * Update expense record details
   */
  static async updateExpense(id, data, currentUser) {
    const expense = await prisma.expense.findUnique({
      where: { id }
    });

    if (!expense) {
      throw { status: 404, message: 'Expense claim not found.' };
    }

    const isOwner = currentUser && expense.createdById === currentUser.id;
    const isExecutive = currentUser && [UserRoles.CEO, 'ADMIN', UserRoles.FINANCE_MANAGER].includes(currentUser.role);

    if (!isOwner && !isExecutive) {
      throw { status: 403, message: 'You are not authorized to edit this expense claim.' };
    }

    // Disallow editing if already approved or reimbursed unless executive
    if (expense.status !== ExpenseStatuses.PENDING && !isExecutive) {
      throw { status: 400, message: 'Only pending expense claims can be modified.' };
    }

    const { title, category, amount, description, expenseDate, projectId, receiptUrl } = data;

    return prisma.expense.update({
      where: { id },
      data: {
        ...(title && { title: title.trim() }),
        ...(category && { category }),
        ...(amount !== undefined && { amount: parseFloat(amount) }),
        ...(description !== undefined && { description: description?.trim() || null }),
        ...(expenseDate && { expenseDate: new Date(expenseDate) }),
        ...(projectId !== undefined && { projectId: projectId || null }),
        ...(receiptUrl !== undefined && { receiptUrl })
      },
      include: {
        project: { select: { id: true, name: true, projectCode: true } },
        createdBy: { select: { id: true, firstName: true, lastName: true, email: true, role: true } }
      }
    });
  }

  /**
   * Delete expense record
   */
  static async deleteExpense(id, currentUser) {
    const expense = await prisma.expense.findUnique({
      where: { id }
    });

    if (!expense) {
      throw { status: 404, message: 'Expense claim not found.' };
    }

    const isOwner = currentUser && expense.createdById === currentUser.id;
    const isExecutive = currentUser && [UserRoles.CEO, 'ADMIN', UserRoles.FINANCE_MANAGER].includes(currentUser.role);

    if (!isOwner && !isExecutive) {
      throw { status: 403, message: 'You are not authorized to delete this expense claim.' };
    }

    // Disallow deleting if already reimbursed
    if (expense.status === ExpenseStatuses.REIMBURSED && !isExecutive) {
      throw { status: 400, message: 'Reimbursed claims cannot be deleted.' };
    }

    return prisma.expense.delete({
      where: { id }
    });
  }
}

