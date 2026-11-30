import { InvoiceService, ExpenseService } from './invoiceExpense.service.js';
import { FinanceService } from './finance.service.js';
import { recordActivity } from '../../utils/activityLogger.js';

export class FinanceController {
  /**
   * Invoices
   */
  static async createInvoice(req, res, next) {
    try {
      const invoice = await InvoiceService.createInvoice(req.body);

      await recordActivity({
        userId: req.user?.id,
        action: 'INVOICE_CREATED',
        module: 'FINANCE',
        recordId: invoice.id,
        details: { invoiceNo: invoice.invoiceNo, totalAmount: invoice.totalAmount },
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
      const result = await InvoiceService.listInvoices({ page, limit, search, clientId, projectId, status });
      return res.status(200).json({ success: true, data: result.invoices, pagination: result.pagination });
    } catch (error) {
      next(error);
    }
  }

  static async getInvoiceById(req, res, next) {
    try {
      const { id } = req.params;
      const invoice = await InvoiceService.getInvoiceById(id);
      return res.status(200).json({ success: true, data: invoice });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Payments
   */
  static async recordPayment(req, res, next) {
    try {
      const payment = await FinanceService.recordPayment(req.body);

      await recordActivity({
        userId: req.user?.id,
        action: 'PAYMENT_RECORDED',
        module: 'FINANCE',
        recordId: payment.id,
        details: { paymentNumber: payment.paymentNumber, amount: payment.amount, type: payment.type },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(201).json({
        success: true,
        message: 'Payment recorded and allocated successfully.',
        data: payment
      });
    } catch (error) {
      next(error);
    }
  }

  static async listPayments(req, res, next) {
    try {
      const { page, limit, clientId, type, status, startDate, endDate } = req.query;
      const result = await FinanceService.listPayments({
        page,
        limit,
        clientId,
        type,
        status,
        startDate,
        endDate
      });
      return res.status(200).json({ success: true, data: result.payments, pagination: result.pagination });
    } catch (error) {
      next(error);
    }
  }

  static async getPaymentReceipt(req, res, next) {
    try {
      const { id } = req.params;
      const filePath = await FinanceService.getPaymentReceipt(id);
      return res.sendFile(filePath);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Expenses
   */
  static async createExpense(req, res, next) {
    try {
      const receiptUrl = req.file ? `/uploads/${req.file.filename}` : undefined;
      const expense = await ExpenseService.createExpense(
        { ...req.body, receiptUrl },
        req.user?.id
      );

      await recordActivity({
        userId: req.user?.id,
        action: 'EXPENSE_RECORDED',
        module: 'FINANCE',
        recordId: expense.id,
        details: { expenseNo: expense.expenseNo, amount: expense.amount, category: expense.category },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(201).json({
        success: true,
        message: 'Expense recorded successfully.',
        data: expense
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateExpenseStatus(req, res, next) {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const expense = await ExpenseService.updateExpenseStatus(id, {
        status,
        approvedById: req.user?.id,
        currentUser: req.user
      });

      await recordActivity({
        userId: req.user?.id,
        action: `EXPENSE_${status}`,
        module: 'FINANCE',
        recordId: id,
        details: { status },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: `Expense status updated to ${status}.`,
        data: expense
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateExpense(req, res, next) {
    try {
      const { id } = req.params;
      let receiptUrl = undefined;
      if (req.file) {
        receiptUrl = `/uploads/${req.file.filename}`;
      }

      const expense = await ExpenseService.updateExpense(
        id,
        { ...req.body, ...(receiptUrl && { receiptUrl }) },
        req.user
      );

      await recordActivity({
        userId: req.user?.id,
        action: 'EXPENSE_UPDATED',
        module: 'FINANCE',
        recordId: id,
        details: { title: expense.title, amount: expense.amount },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: 'Expense claim updated successfully.',
        data: expense
      });
    } catch (error) {
      next(error);
    }
  }

  static async deleteExpense(req, res, next) {
    try {
      const { id } = req.params;
      await ExpenseService.deleteExpense(id, req.user);

      await recordActivity({
        userId: req.user?.id,
        action: 'EXPENSE_DELETED',
        module: 'FINANCE',
        recordId: id,
        details: {},
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: 'Expense claim deleted successfully.'
      });
    } catch (error) {
      next(error);
    }
  }

  static async listExpenses(req, res, next) {
    try {
      const { page, limit, category, status, projectId, startDate, endDate, myClaimsOnly } = req.query;
      const result = await ExpenseService.listExpenses({
        page,
        limit,
        category,
        status,
        projectId,
        startDate,
        endDate,
        myClaimsOnly,
        currentUser: req.user
      });
      return res.status(200).json({ success: true, data: result.expenses, pagination: result.pagination });
    } catch (error) {
      next(error);
    }
  }

  static async getExpenditureSummary(req, res, next) {
    try {
      const summary = await ExpenseService.getExpenditureSummary();
      return res.status(200).json({ success: true, data: summary });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Project Financials & Outstanding Balances
   */
  static async getProjectFinancials(req, res, next) {
    try {
      const { projectId } = req.params;
      const financials = await FinanceService.getProjectFinancials(projectId);
      return res.status(200).json({ success: true, data: financials });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Financial Executive Summary
   */
  static async getFinancialSummary(req, res, next) {
    try {
      const summary = await FinanceService.getFinancialSummary();
      return res.status(200).json({ success: true, data: summary });
    } catch (error) {
      next(error);
    }
  }
}
