import { AccountingService } from './accounting.service.js';
import { recordActivity } from '../../utils/activityLogger.js';

export class AccountingController {
  // Overview Dashboard Statistics
  static async getOverview(req, res, next) {
    try {
      const overview = await AccountingService.getAccountingOverview();
      return res.status(200).json({ success: true, data: overview });
    } catch (error) {
      next(error);
    }
  }

  // Invoices
  static async createInvoice(req, res, next) {
    try {
      const invoice = await AccountingService.createInvoice(req.body, req.user?.id);

      await recordActivity({
        userId: req.user?.id,
        action: 'INVOICE_CREATED',
        module: 'ACCOUNTING',
        recordId: invoice.id,
        details: { invoiceNo: invoice.invoiceNo, totalAmount: invoice.totalAmount, status: invoice.status },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(201).json({
        success: true,
        message: 'Invoice created successfully.',
        data: invoice
      });
    } catch (error) {
      next(error);
    }
  }

  static async listInvoices(req, res, next) {
    try {
      const { page, limit, search, clientId, projectId, status } = req.query;
      const result = await AccountingService.listInvoices({ page, limit, search, clientId, projectId, status });
      return res.status(200).json({ success: true, data: result.invoices, pagination: result.pagination });
    } catch (error) {
      next(error);
    }
  }

  static async getInvoiceById(req, res, next) {
    try {
      const { id } = req.params;
      const invoice = await AccountingService.getInvoiceById(id);
      return res.status(200).json({ success: true, data: invoice });
    } catch (error) {
      next(error);
    }
  }

  static async issueInvoice(req, res, next) {
    try {
      const { id } = req.params;
      const invoice = await AccountingService.issueInvoice(id);

      await recordActivity({
        userId: req.user?.id,
        action: 'INVOICE_ISSUED',
        module: 'ACCOUNTING',
        recordId: id,
        details: { invoiceNo: invoice.invoiceNo },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: 'Invoice issued and sent to client.',
        data: invoice
      });
    } catch (error) {
      next(error);
    }
  }

  static async cancelInvoice(req, res, next) {
    try {
      const { id } = req.params;
      const { reason } = req.body;
      const invoice = await AccountingService.cancelInvoice(id, reason);

      await recordActivity({
        userId: req.user?.id,
        action: 'INVOICE_CANCELLED',
        module: 'ACCOUNTING',
        recordId: id,
        details: { invoiceNo: invoice.invoiceNo, reason },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: 'Invoice cancelled successfully.',
        data: invoice
      });
    } catch (error) {
      next(error);
    }
  }

  // Credit Notes
  static async createCreditNote(req, res, next) {
    try {
      const { invoiceId, amount, reason } = req.body;
      const creditNote = await AccountingService.createCreditNote({
        invoiceId,
        amount,
        reason,
        userId: req.user?.id
      });

      await recordActivity({
        userId: req.user?.id,
        action: 'CREDIT_NOTE_CREATED',
        module: 'ACCOUNTING',
        recordId: creditNote.id,
        details: { creditNoteNo: creditNote.creditNoteNo, amount: creditNote.amount },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(201).json({
        success: true,
        message: 'Credit note created and balance adjusted successfully.',
        data: creditNote
      });
    } catch (error) {
      next(error);
    }
  }

  static async listCreditNotes(req, res, next) {
    try {
      const { page, limit } = req.query;
      const result = await AccountingService.listCreditNotes({ page, limit });
      return res.status(200).json({ success: true, data: result.creditNotes, pagination: result.pagination });
    } catch (error) {
      next(error);
    }
  }

  // Expenses
  static async createExpense(req, res, next) {
    try {
      const receiptUrl = req.file ? `/uploads/${req.file.filename}` : undefined;
      const expense = await AccountingService.createExpense(
        { ...req.body, receiptUrl },
        req.user?.id
      );

      await recordActivity({
        userId: req.user?.id,
        action: 'EXPENSE_SUBMITTED',
        module: 'ACCOUNTING',
        recordId: expense.id,
        details: { expenseNo: expense.expenseNo, amount: expense.amount, category: expense.category },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(201).json({
        success: true,
        message: 'Expense submitted successfully.',
        data: expense
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateExpenseStatus(req, res, next) {
    try {
      const { id } = req.params;
      const { status, rejectionReason } = req.body;
      const expense = await AccountingService.updateExpenseStatus(id, {
        status,
        rejectionReason,
        userId: req.user?.id
      });

      await recordActivity({
        userId: req.user?.id,
        action: `EXPENSE_${status}`,
        module: 'ACCOUNTING',
        recordId: id,
        details: { status, rejectionReason },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: `Expense ${status.toLowerCase()} successfully.`,
        data: expense
      });
    } catch (error) {
      next(error);
    }
  }

  static async listExpenses(req, res, next) {
    try {
      const { page, limit, category, status, projectId, startDate, endDate, search } = req.query;
      const result = await AccountingService.listExpenses({
        page,
        limit,
        category,
        status,
        projectId,
        startDate,
        endDate,
        search
      });
      return res.status(200).json({ success: true, data: result.expenses, pagination: result.pagination });
    } catch (error) {
      next(error);
    }
  }
}

