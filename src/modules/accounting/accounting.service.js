import prisma from '../../config/prisma.js';
import { generateTaxInvoicePdf } from '../../utils/taxInvoicePdfGenerator.js';
import { sendEmailNotification } from '../../utils/emailService.js';

export class AccountingService {
  /**
   * Safe Invoice Number Generator: INV-2026-0001
   */
  static async generateInvoiceNumber() {
    const year = new Date().getFullYear();
    const count = await prisma.invoice.count();
    let num = count + 1;
    let code = `INV-${year}-${num.toString().padStart(4, '0')}`;

    let exists = await prisma.invoice.findUnique({ where: { invoiceNo: code } });
    while (exists) {
      num++;
      code = `INV-${year}-${num.toString().padStart(4, '0')}`;
      exists = await prisma.invoice.findUnique({ where: { invoiceNo: code } });
    }
    return code;
  }

  /**
   * Safe Credit Note Number Generator: CN-2026-0001
   */
  static async generateCreditNoteNumber() {
    const year = new Date().getFullYear();
    const count = await prisma.creditNote.count();
    let num = count + 1;
    let code = `CN-${year}-${num.toString().padStart(4, '0')}`;

    let exists = await prisma.creditNote.findUnique({ where: { creditNoteNo: code } });
    while (exists) {
      num++;
      code = `CN-${year}-${num.toString().padStart(4, '0')}`;
      exists = await prisma.creditNote.findUnique({ where: { creditNoteNo: code } });
    }
    return code;
  }

  /**
   * Safe Expense Number Generator: EXP-2026-0001
   */
  static async generateExpenseNumber() {
    const year = new Date().getFullYear();
    const count = await prisma.expense.count();
    let num = count + 1;
    let code = `EXP-${year}-${num.toString().padStart(4, '0')}`;

    let exists = await prisma.expense.findUnique({ where: { expenseNo: code } });
    while (exists) {
      num++;
      code = `EXP-${year}-${num.toString().padStart(4, '0')}`;
      exists = await prisma.expense.findUnique({ where: { expenseNo: code } });
    }
    return code;
  }

  /**
   * Authoritative Tax & Invoice Totals Calculator (Backend-enforced)
   */
  static calculateInvoiceTotals({ items = [], discountRate = 0, taxRate = 18, isInterState = false }) {
    let subtotal = 0;
    const computedItems = items.map((item) => {
      const qty = parseInt(item.quantity, 10) || 1;
      const unit = parseFloat(item.unitPrice) || 0;
      const itemDisc = parseFloat(item.discount) || 0;
      const itemTaxRate = item.taxRate !== undefined ? parseFloat(item.taxRate) : parseFloat(taxRate) || 18;
      
      const lineBase = qty * unit;
      const lineTaxable = Math.max(0, lineBase - itemDisc);
      const lineTotal = lineTaxable + (lineTaxable * (itemTaxRate / 100));

      subtotal += lineBase;

      return {
        description: (item.description || '').trim(),
        hsnSac: item.hsnSac ? item.hsnSac.trim() : '998314',
        quantity: qty,
        unit: item.unit || 'unit',
        unitPrice: unit,
        discount: itemDisc,
        taxRate: itemTaxRate,
        taxableAmount: parseFloat(lineTaxable.toFixed(2)),
        totalPrice: parseFloat(lineTotal.toFixed(2))
      };
    });

    const dRate = parseFloat(discountRate) || 0;
    const globalDiscount = (subtotal * dRate) / 100;
    const taxableAmount = Math.max(0, subtotal - globalDiscount);

    const tRate = parseFloat(taxRate) || 18;
    const totalTax = (taxableAmount * tRate) / 100;

    let cgstAmount = 0;
    let sgstAmount = 0;
    let igstAmount = 0;

    if (isInterState) {
      igstAmount = totalTax;
    } else {
      cgstAmount = totalTax / 2;
      sgstAmount = totalTax / 2;
    }

    const totalAmount = taxableAmount + totalTax;

    return {
      computedItems,
      subtotal: parseFloat(subtotal.toFixed(2)),
      discountRate: parseFloat(dRate.toFixed(2)),
      discount: parseFloat(globalDiscount.toFixed(2)),
      taxRate: parseFloat(tRate.toFixed(2)),
      taxAmount: parseFloat(totalTax.toFixed(2)),
      cgstAmount: parseFloat(cgstAmount.toFixed(2)),
      sgstAmount: parseFloat(sgstAmount.toFixed(2)),
      igstAmount: parseFloat(igstAmount.toFixed(2)),
      totalAmount: parseFloat(totalAmount.toFixed(2))
    };
  }

  /**
   * Create Draft or Issued Invoice
   */
  static async createInvoice(data, userId) {
    const {
      clientId,
      projectId,
      items = [],
      discountRate = 0,
      taxRate = 18,
      dueDate,
      placeOfSupply = 'Within State (Telangana)',
      billingAddress,
      clientGstin,
      terms,
      notes,
      issueImmediately = false
    } = data;

    const client = await prisma.client.findUnique({ where: { id: clientId } });
    if (!client) throw { status: 404, message: 'Selected client not found.' };

    if (projectId) {
      const proj = await prisma.project.findUnique({ where: { id: projectId } });
      if (!proj) throw { status: 404, message: 'Selected project not found.' };
    }

    if (!Array.isArray(items) || items.length === 0) {
      throw { status: 400, message: 'Invoice must contain at least one billable line item.' };
    }

    const isInterState = placeOfSupply && placeOfSupply.toLowerCase().includes('inter-state');
    const totals = this.calculateInvoiceTotals({ items, discountRate, taxRate, isInterState });

    const invoiceNo = await this.generateInvoiceNumber();
    const due = dueDate ? new Date(dueDate) : new Date(Date.now() + 15 * 24 * 60 * 60 * 1000);
    const initialStatus = issueImmediately ? 'SENT' : 'DRAFT';

    const invoice = await prisma.$transaction(async (tx) => {
      const created = await tx.invoice.create({
        data: {
          invoiceNo,
          clientId,
          projectId: projectId || null,
          status: initialStatus,
          issueDate: new Date(),
          dueDate: due,
          placeOfSupply,
          billingAddress: billingAddress || client.address || 'Corporate Billing Address',
          clientGstin: clientGstin || client.taxNumber || null,
          subtotal: totals.subtotal,
          discountRate: totals.discountRate,
          discount: totals.discount,
          taxRate: totals.taxRate,
          taxAmount: totals.taxAmount,
          cgstAmount: totals.cgstAmount,
          sgstAmount: totals.sgstAmount,
          igstAmount: totals.igstAmount,
          totalAmount: totals.totalAmount,
          paidAmount: 0.00,
          creditNoteAmount: 0.00,
          terms: terms || 'Standard net 15 payment terms apply.',
          notes: notes || null,
          sentAt: issueImmediately ? new Date() : null,
          items: {
            create: totals.computedItems
          }
        },
        include: {
          client: true,
          project: true,
          items: true
        }
      });
      return created;
    });

    // Generate PDF
    try {
      const pdfUrl = await generateTaxInvoicePdf(invoice);
      const updated = await prisma.invoice.update({
        where: { id: invoice.id },
        data: { pdfUrl },
        include: { client: true, project: true, items: true }
      });

      // Send email if issued
      if (issueImmediately && client.email) {
        sendEmailNotification({
          to: client.email,
          subject: `[VEXA TECH] Tax Invoice ${invoice.invoiceNo} Issued`,
          html: `<p>Dear ${client.companyName},</p><p>Please find attached Tax Invoice <strong>${invoice.invoiceNo}</strong> for amount <strong>₹${invoice.totalAmount}</strong> due on <strong>${new Date(invoice.dueDate).toLocaleDateString('en-IN')}</strong>.</p>`
        }).catch(err => console.error('Invoice email notice:', err.message));
      }

      return updated;
    } catch (err) {
      console.error('Invoice PDF Generation:', err.message);
      return invoice;
    }
  }

  /**
   * Issue a Draft Invoice
   */
  static async issueInvoice(id) {
    const invoice = await prisma.invoice.findUnique({
      where: { id },
      include: { client: true, project: true, items: true }
    });
    if (!invoice) throw { status: 404, message: 'Invoice not found.' };
    if (invoice.status !== 'DRAFT') {
      throw { status: 400, message: `Invoice is already in ${invoice.status} status.` };
    }

    const pdfUrl = await generateTaxInvoicePdf(invoice);
    const updated = await prisma.invoice.update({
      where: { id },
      data: {
        status: 'SENT',
        sentAt: new Date(),
        pdfUrl
      },
      include: { client: true, project: true, items: true }
    });

    if (invoice.client?.email) {
      sendEmailNotification({
        to: invoice.client.email,
        subject: `[VEXA TECH] Tax Invoice ${invoice.invoiceNo} Issued`,
        html: `<p>Dear ${invoice.client.companyName},</p><p>Invoice <strong>${invoice.invoiceNo}</strong> has been issued for <strong>₹${invoice.totalAmount}</strong>.</p>`
      }).catch(err => console.error('Invoice email err:', err.message));
    }

    return updated;
  }

  /**
   * Cancel an Invoice with Audit Reason
   */
  static async cancelInvoice(id, reason) {
    const invoice = await prisma.invoice.findUnique({ where: { id } });
    if (!invoice) throw { status: 404, message: 'Invoice not found.' };

    if (parseFloat(invoice.paidAmount) > 0) {
      throw { status: 400, message: 'Cannot cancel an invoice with allocated payments. Issue a Credit Note or Refund instead.' };
    }

    return prisma.invoice.update({
      where: { id },
      data: {
        status: 'CANCELLED',
        cancelReason: reason || 'Cancelled by finance manager',
        cancelledAt: new Date()
      }
    });
  }

  /**
   * List Invoices with Search, Filter & Pagination
   */
  static async listInvoices({ page = 1, limit = 10, search = '', clientId, projectId, status }) {
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10) || 10));
    const skip = (pageNum - 1) * limitNum;

    const where = {};
    if (clientId) where.clientId = clientId;
    if (projectId) where.projectId = projectId;
    if (status && status !== 'ALL') where.status = status;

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
          client: { select: { id: true, companyName: true, clientCode: true, email: true, phone: true } },
          project: { select: { id: true, name: true, projectCode: true } },
          items: true,
          creditNotes: true,
          allocations: {
            include: {
              payment: { select: { id: true, paymentNumber: true, paymentDate: true, paymentMethod: true } }
            }
          }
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
   * Get Single Invoice Details
   */
  static async getInvoiceById(id) {
    const invoice = await prisma.invoice.findUnique({
      where: { id },
      include: {
        client: true,
        project: true,
        items: true,
        creditNotes: true,
        allocations: {
          include: {
            payment: {
              select: {
                id: true,
                paymentNumber: true,
                paymentDate: true,
                paymentMethod: true,
                referenceNumber: true,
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

  /**
   * Create Credit Note against an Issued Invoice
   */
  static async createCreditNote({ invoiceId, amount, reason, userId }) {
    const invoice = await prisma.invoice.findUnique({
      where: { id: invoiceId },
      include: { client: true, creditNotes: true }
    });
    if (!invoice) throw { status: 404, message: 'Target invoice not found.' };

    if (invoice.status === 'DRAFT' || invoice.status === 'CANCELLED') {
      throw { status: 400, message: `Cannot issue credit note against ${invoice.status} invoice.` };
    }

    const cnAmount = parseFloat(amount);
    if (!cnAmount || cnAmount <= 0) {
      throw { status: 400, message: 'Valid positive credit note amount is required.' };
    }

    const currentTotal = parseFloat(invoice.totalAmount);
    const currentPaid = parseFloat(invoice.paidAmount);
    const existingCN = parseFloat(invoice.creditNoteAmount || 0);
    const maxAdjustable = Math.max(0, currentTotal - existingCN);

    if (cnAmount > maxAdjustable) {
      throw {
        status: 400,
        message: `Credit note amount (₹${cnAmount}) exceeds remaining adjustable balance (₹${maxAdjustable.toFixed(2)}).`
      };
    }

    const creditNoteNo = await this.generateCreditNoteNumber();

    const creditNote = await prisma.$transaction(async (tx) => {
      const cn = await tx.creditNote.create({
        data: {
          creditNoteNo,
          invoiceId,
          amount: cnAmount,
          taxAmount: 0.00,
          totalAmount: cnAmount,
          reason: reason ? reason.trim() : 'Accounting adjustment / rebate',
          status: 'ISSUED',
          issuedById: userId || null
        }
      });

      const newCreditTotal = existingCN + cnAmount;
      const newBalanceDue = Math.max(0, currentTotal - currentPaid - newCreditTotal);
      let newInvoiceStatus = invoice.status;
      if (newBalanceDue === 0 && currentPaid > 0) {
        newInvoiceStatus = 'PAID';
      }

      await tx.invoice.update({
        where: { id: invoiceId },
        data: {
          creditNoteAmount: newCreditTotal,
          status: newInvoiceStatus
        }
      });

      return cn;
    });

    return creditNote;
  }

  /**
   * List All Credit Notes
   */
  static async listCreditNotes({ page = 1, limit = 10 }) {
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10) || 10));
    const skip = (pageNum - 1) * limitNum;

    const [total, creditNotes] = await Promise.all([
      prisma.creditNote.count(),
      prisma.creditNote.findMany({
        skip,
        take: limitNum,
        include: {
          invoice: {
            select: {
              id: true,
              invoiceNo: true,
              totalAmount: true,
              client: { select: { id: true, companyName: true, clientCode: true } }
            }
          },
          issuedBy: { select: { id: true, firstName: true, lastName: true } }
        },
        orderBy: { createdAt: 'desc' }
      })
    ]);

    return {
      creditNotes,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum)
      }
    };
  }

  /**
   * Expense Management: Create Corporate Expense
   */
  static async createExpense(data, userId) {
    const {
      title,
      description,
      category,
      vendorName,
      vendorGstin,
      amount,
      gstRate = 0,
      paymentMethod = 'BANK_TRANSFER',
      paymentRef,
      projectId,
      expenseDate,
      receiptUrl
    } = data;

    if (!title || !title.trim()) {
      throw { status: 400, message: 'Expense title is required.' };
    }
    if (!category || !category.trim()) {
      throw { status: 400, message: 'Expense category is required.' };
    }

    const baseAmount = parseFloat(amount);
    if (!baseAmount || baseAmount <= 0) {
      throw { status: 400, message: 'Valid expense amount greater than zero is required.' };
    }

    const gRate = parseFloat(gstRate) || 0;
    const gstAmount = parseFloat(((baseAmount * gRate) / 100).toFixed(2));
    const totalAmount = parseFloat((baseAmount + gstAmount).toFixed(2));

    if (projectId) {
      const proj = await prisma.project.findUnique({ where: { id: projectId } });
      if (!proj) throw { status: 404, message: 'Project not found.' };
    }

    const expenseNo = await this.generateExpenseNumber();

    return prisma.expense.create({
      data: {
        expenseNo,
        title: title.trim(),
        description: description ? description.trim() : null,
        category: category.trim(),
        vendorName: vendorName ? vendorName.trim() : null,
        vendorGstin: vendorGstin ? vendorGstin.trim() : null,
        amount: baseAmount,
        gstRate: gRate,
        gstAmount,
        totalAmount,
        paymentMethod,
        paymentRef: paymentRef ? paymentRef.trim() : null,
        projectId: projectId || null,
        expenseDate: expenseDate ? new Date(expenseDate) : new Date(),
        receiptUrl: receiptUrl || null,
        status: 'PENDING',
        createdById: userId || null
      },
      include: {
        project: { select: { id: true, name: true, projectCode: true } },
        createdBy: { select: { id: true, firstName: true, lastName: true, email: true } }
      }
    });
  }

  /**
   * Approve or Reject Expense
   */
  static async updateExpenseStatus(id, { status, rejectionReason, userId }) {
    const expense = await prisma.expense.findUnique({ where: { id } });
    if (!expense) throw { status: 404, message: 'Expense not found.' };

    const valid = ['APPROVED', 'REJECTED', 'REIMBURSED'];
    if (!valid.includes(status)) {
      throw { status: 400, message: `Status must be one of: ${valid.join(', ')}` };
    }

    if (status === 'REJECTED' && (!rejectionReason || !rejectionReason.trim())) {
      throw { status: 400, message: 'Rejection reason is required when rejecting an expense.' };
    }

    return prisma.expense.update({
      where: { id },
      data: {
        status,
        rejectionReason: status === 'REJECTED' ? rejectionReason.trim() : null,
        approvedById: userId || null
      },
      include: {
        project: { select: { id: true, name: true, projectCode: true } },
        createdBy: { select: { id: true, firstName: true, lastName: true, email: true } },
        approvedBy: { select: { id: true, firstName: true, lastName: true } }
      }
    });
  }

  /**
   * List Expenses with Filters & Pagination
   */
  static async listExpenses({ page = 1, limit = 10, category, status, projectId, startDate, endDate, search }) {
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10) || 10));
    const skip = (pageNum - 1) * limitNum;

    const where = {};
    if (category && category !== 'ALL') where.category = category;
    if (status && status !== 'ALL') where.status = status;
    if (projectId) where.projectId = projectId;

    if (search && search.trim()) {
      const q = search.trim();
      where.OR = [
        { expenseNo: { contains: q, mode: 'insensitive' } },
        { title: { contains: q, mode: 'insensitive' } },
        { vendorName: { contains: q, mode: 'insensitive' } }
      ];
    }

    if (startDate || endDate) {
      where.expenseDate = {};
      if (startDate) where.expenseDate.gte = new Date(startDate);
      if (endDate) where.expenseDate.lte = new Date(endDate);
    }

    const [total, expenses] = await Promise.all([
      prisma.expense.count({ where }),
      prisma.expense.findMany({
        where,
        skip,
        take: limitNum,
        include: {
          project: { select: { id: true, name: true, projectCode: true } },
          createdBy: { select: { id: true, firstName: true, lastName: true } },
          approvedBy: { select: { id: true, firstName: true, lastName: true } }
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
   * Accounting Overview Statistics (Authoritative Backend Aggregate)
   */
  static async getAccountingOverview() {
    const [invoices, expenses, creditNotes] = await Promise.all([
      prisma.invoice.findMany({
        select: {
          status: true,
          subtotal: true,
          discount: true,
          taxAmount: true,
          totalAmount: true,
          paidAmount: true,
          creditNoteAmount: true,
          createdAt: true
        }
      }),
      prisma.expense.findMany({
        select: {
          status: true,
          category: true,
          amount: true,
          gstAmount: true,
          totalAmount: true,
          expenseDate: true
        }
      }),
      prisma.creditNote.findMany({
        select: {
          amount: true,
          createdAt: true
        }
      })
    ]);

    // Invoice Stats
    let totalInvoices = invoices.length;
    let draftInvoices = 0;
    let sentInvoices = 0;
    let partiallyPaidInvoices = 0;
    let paidInvoices = 0;
    let overdueInvoices = 0;
    let cancelledInvoices = 0;

    let totalInvoicedAmount = 0;
    let totalAmountCollected = 0;
    let totalTaxCollected = 0;
    let totalDiscounts = 0;
    let totalCreditNotesVal = 0;

    invoices.forEach((inv) => {
      if (inv.status === 'DRAFT') draftInvoices++;
      else if (inv.status === 'SENT') sentInvoices++;
      else if (inv.status === 'PARTIALLY_PAID') partiallyPaidInvoices++;
      else if (inv.status === 'PAID') paidInvoices++;
      else if (inv.status === 'OVERDUE') overdueInvoices++;
      else if (inv.status === 'CANCELLED') cancelledInvoices++;

      if (inv.status !== 'CANCELLED') {
        totalInvoicedAmount += parseFloat(inv.totalAmount || 0);
        totalAmountCollected += parseFloat(inv.paidAmount || 0);
        totalTaxCollected += parseFloat(inv.taxAmount || 0);
        totalDiscounts += parseFloat(inv.discount || 0);
      }
    });

    creditNotes.forEach((cn) => {
      totalCreditNotesVal += parseFloat(cn.amount || 0);
    });

    const totalOutstanding = Math.max(0, totalInvoicedAmount - totalAmountCollected - totalCreditNotesVal);

    // Expense Stats
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    let totalExpensesAmount = 0;
    let thisMonthExpenses = 0;
    let pendingExpenseApprovals = 0;
    let approvedExpensesCount = 0;
    let rejectedExpensesCount = 0;
    const expenseCategoryMap = {};

    expenses.forEach((exp) => {
      const expDate = new Date(exp.expenseDate);
      const isCurrentMonth = expDate.getMonth() === currentMonth && expDate.getFullYear() === currentYear;
      const tot = parseFloat(exp.totalAmount || exp.amount || 0);

      if (exp.status === 'PENDING') pendingExpenseApprovals++;
      else if (exp.status === 'APPROVED' || exp.status === 'REIMBURSED') {
        approvedExpensesCount++;
        totalExpensesAmount += tot;
        if (isCurrentMonth) thisMonthExpenses += tot;

        expenseCategoryMap[exp.category] = (expenseCategoryMap[exp.category] || 0) + tot;
      } else if (exp.status === 'REJECTED') {
        rejectedExpensesCount++;
      }
    });

    return {
      invoices: {
        total: totalInvoices,
        draft: draftInvoices,
        sent: sentInvoices,
        partiallyPaid: partiallyPaidInvoices,
        paid: paidInvoices,
        overdue: overdueInvoices,
        cancelled: cancelledInvoices
      },
      financials: {
        totalInvoicedAmount: parseFloat(totalInvoicedAmount.toFixed(2)),
        totalAmountCollected: parseFloat(totalAmountCollected.toFixed(2)),
        totalOutstanding: parseFloat(totalOutstanding.toFixed(2)),
        totalTaxCollected: parseFloat(totalTaxCollected.toFixed(2)),
        totalDiscounts: parseFloat(totalDiscounts.toFixed(2)),
        totalCreditNotes: parseFloat(totalCreditNotesVal.toFixed(2))
      },
      expenses: {
        totalExpenses: parseFloat(totalExpensesAmount.toFixed(2)),
        thisMonthExpenses: parseFloat(thisMonthExpenses.toFixed(2)),
        pendingApprovals: pendingExpenseApprovals,
        approved: approvedExpensesCount,
        rejected: rejectedExpensesCount,
        categoryBreakdown: expenseCategoryMap
      }
    };
  }
}
