import prisma from '../../config/prisma.js';
import { QuotationStatuses, ProjectStatuses, ProjectTypes } from '../../utils/constants.js';
import { generateQuotationPdf } from '../../utils/quotationPdfGenerator.js';
import { sendEmailNotification } from '../../utils/emailService.js';
import { EmailTemplates } from '../../utils/emailTemplates.js';

export class QuotationService {
  /**
   * Auto-generate Quotation Number: QT-0001, QT-0002...
   */
  static async generateQuotationNumber() {
    const count = await prisma.quotation.count();
    const sequence = (count + 1).toString().padStart(4, '0');
    let code = `QT-${sequence}`;

    let exists = await prisma.quotation.findUnique({ where: { quotationNo: code } });
    let counter = 1;
    while (exists) {
      code = `QT-${(count + 1 + counter).toString().padStart(4, '0')}`;
      exists = await prisma.quotation.findUnique({ where: { quotationNo: code } });
      counter++;
    }

    return code;
  }

  /**
   * Backend calculation of Subtotal, Discount, Tax and Total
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
   * Create Quotation
   */
  static async createQuotation(data) {
    const {
      clientId,
      leadId,
      items,
      discountRate = 0,
      taxRate = 18,
      validDays = 30,
      terms,
      notes
    } = data;

    if (!clientId && !leadId) {
      throw { status: 400, message: 'Either a clientId or a leadId is required.' };
    }

    if (!Array.isArray(items) || items.length === 0) {
      throw { status: 400, message: 'Quotation must include at least one service/item.' };
    }

    if (clientId) {
      const client = await prisma.client.findUnique({ where: { id: clientId } });
      if (!client) throw { status: 404, message: 'Client not found.' };
    }

    if (leadId) {
      const lead = await prisma.lead.findUnique({ where: { id: leadId } });
      if (!lead) throw { status: 404, message: 'Lead not found.' };
    }

    const quotationNo = await this.generateQuotationNumber();
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + (parseInt(validDays, 10) || 30));

    const {
      computedItems,
      subtotal,
      discountRate: computedDiscountRate,
      discount,
      taxRate: computedTaxRate,
      taxAmount,
      totalAmount
    } = this.calculateTotals(items, discountRate, taxRate);

    const quotation = await prisma.$transaction(async (tx) => {
      const created = await tx.quotation.create({
        data: {
          quotationNo,
          clientId: clientId || null,
          leadId: leadId || null,
          status: QuotationStatuses.DRAFT,
          expiryDate,
          subtotal,
          discountRate: computedDiscountRate,
          discount,
          taxRate: computedTaxRate,
          taxAmount,
          totalAmount,
          terms: terms || 'Payment terms: 50% advance upon agreement signing.',
          notes: notes || null,
          items: {
            create: computedItems
          }
        },
        include: {
          items: true,
          client: true,
          lead: true
        }
      });

      return created;
    });

    // Generate PDF asynchronously
    try {
      const pdfUrl = await generateQuotationPdf(quotation);
      return await prisma.quotation.update({
        where: { id: quotation.id },
        data: { pdfUrl },
        include: { items: true, client: true, lead: true }
      });
    } catch (pdfErr) {
      console.error('PDF generation notice:', pdfErr.message);
      return quotation;
    }
  }

  /**
   * List quotations with pagination & status filters
   */
  static async listQuotations({ page = 1, limit = 10, search = '', status, clientId, leadId }) {
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10) || 10));
    const skip = (pageNum - 1) * limitNum;

    const where = {};
    if (status) where.status = status;
    if (clientId) where.clientId = clientId;
    if (leadId) where.leadId = leadId;

    if (search && search.trim() !== '') {
      const query = search.trim();
      where.OR = [
        { quotationNo: { contains: query, mode: 'insensitive' } },
        { client: { companyName: { contains: query, mode: 'insensitive' } } },
        { lead: { title: { contains: query, mode: 'insensitive' } } }
      ];
    }

    const [total, quotations] = await Promise.all([
      prisma.quotation.count({ where }),
      prisma.quotation.findMany({
        where,
        skip,
        take: limitNum,
        include: {
          client: { select: { id: true, companyName: true, clientCode: true } },
          lead: { select: { id: true, title: true, contactName: true } },
          _count: { select: { items: true } }
        },
        orderBy: { createdAt: 'desc' }
      })
    ]);

    return {
      quotations,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum)
      }
    };
  }

  /**
   * Get quotation by ID
   */
  static async getQuotationById(id) {
    const quotation = await prisma.quotation.findUnique({
      where: { id },
      include: {
        client: true,
        lead: true,
        items: true,
        onboardings: true
      }
    });

    if (!quotation) throw { status: 404, message: 'Quotation not found.' };
    return quotation;
  }

  /**
   * Approve or reject quotation
   */
  static async updateQuotationStatus(id, { status, notes }) {
    const quotation = await prisma.quotation.findUnique({ where: { id } });
    if (!quotation) throw { status: 404, message: 'Quotation not found.' };

    const validStatuses = [QuotationStatuses.ACCEPTED, QuotationStatuses.REJECTED, QuotationStatuses.SENT];
    if (!validStatuses.includes(status)) {
      throw { status: 400, message: `Status must be one of: ${validStatuses.join(', ')}` };
    }

    return prisma.quotation.update({
      where: { id },
      data: {
        status,
        notes: notes !== undefined ? notes : undefined
      },
      include: {
        client: true,
        lead: true,
        items: true
      }
    });
  }

  /**
   * Get Quotation Dashboard Statistics
   */
  static async getQuotationStats() {
    const [
      total,
      draft,
      sent,
      accepted,
      rejected,
      expired,
      aggregated
    ] = await Promise.all([
      prisma.quotation.count(),
      prisma.quotation.count({ where: { status: QuotationStatuses.DRAFT } }),
      prisma.quotation.count({ where: { status: QuotationStatuses.SENT } }),
      prisma.quotation.count({ where: { status: QuotationStatuses.ACCEPTED } }),
      prisma.quotation.count({ where: { status: QuotationStatuses.REJECTED } }),
      prisma.quotation.count({ where: { status: QuotationStatuses.EXPIRED } }),
      prisma.quotation.aggregate({
        _sum: { totalAmount: true }
      })
    ]);

    const acceptedSum = await prisma.quotation.aggregate({
      where: { status: QuotationStatuses.ACCEPTED },
      _sum: { totalAmount: true }
    });

    return {
      total,
      draft,
      sent,
      approved: accepted,
      rejected,
      expired,
      totalQuotedValue: parseFloat(aggregated._sum.totalAmount || 0),
      totalApprovedValue: parseFloat(acceptedSum._sum.totalAmount || 0)
    };
  }

  /**
   * Send quotation to client via email
   */
  static async sendQuotationEmail(id) {
    const quotation = await prisma.quotation.findUnique({
      where: { id },
      include: { client: true, lead: true, items: true }
    });

    if (!quotation) throw { status: 404, message: 'Quotation not found.' };

    const targetEmail = quotation.client?.email || quotation.lead?.email;
    const clientName = quotation.client?.companyName || quotation.lead?.contactName || 'Valued Client';

    if (!targetEmail) {
      throw { status: 400, message: 'No recipient email associated with this quotation.' };
    }

    const baseAppUrl = process.env.APP_URL || process.env.FRONTEND_URL || 'http://localhost:5000';
    const emailPayload = EmailTemplates.quotationSent({
      clientName,
      quotationNo: quotation.quotationNo,
      totalAmount: quotation.totalAmount,
      expiryDate: quotation.expiryDate,
      viewUrl: quotation.pdfUrl ? `${baseAppUrl}${quotation.pdfUrl}` : null
    });

    await sendEmailNotification({
      to: targetEmail,
      subject: emailPayload.subject,
      html: emailPayload.html,
      text: `Quotation ${quotation.quotationNo} total: ₹ ${quotation.totalAmount}. Valid until ${new Date(quotation.expiryDate).toLocaleDateString()}.`
    });

    // Mark as SENT if currently DRAFT
    if (quotation.status === QuotationStatuses.DRAFT) {
      await prisma.quotation.update({
        where: { id },
        data: { status: QuotationStatuses.SENT }
      });
    }

    return {
      success: true,
      sentTo: targetEmail,
      quotationNo: quotation.quotationNo
    };
  }

  /**
   * Convert Approved Quotation into Project with Transaction
   */
  static async convertToProject(id, { name, projectManagerId, startDate, endDate, description, members = [] }, createdById) {
    const quotation = await prisma.quotation.findUnique({
      where: { id },
      include: {
        client: true,
        items: true,
        projects: true
      }
    });

    if (!quotation) throw { status: 404, message: 'Quotation not found.' };

    if (quotation.status !== QuotationStatuses.ACCEPTED) {
      throw {
        status: 400,
        message: `Only ACCEPTED quotations can be converted to projects (current status: ${quotation.status}).`
      };
    }

    if (quotation.projects && quotation.projects.length > 0) {
      throw {
        status: 400,
        message: `Project already created from this quotation (Code: ${quotation.projects[0].projectCode}). Duplicate conversions are prohibited.`
      };
    }

    if (!quotation.clientId) {
      throw {
        status: 400,
        message: 'Quotation must have an associated client to convert to a project.'
      };
    }

    // Auto-generate project code
    const count = await prisma.project.count();
    const sequence = (count + 1).toString().padStart(4, '0');
    let projectCode = `PRJ-${sequence}`;
    let exists = await prisma.project.findUnique({ where: { projectCode } });
    let counter = 1;
    while (exists) {
      projectCode = `PRJ-${(count + 1 + counter).toString().padStart(4, '0')}`;
      exists = await prisma.project.findUnique({ where: { projectCode } });
      counter++;
    }

    const projectName = name || `${quotation.client.companyName} - Project`;
    const totalValue = parseFloat(quotation.totalAmount);

    return prisma.$transaction(async (tx) => {
      const project = await tx.project.create({
        data: {
          projectCode,
          name: projectName,
          description: description || quotation.notes || null,
          type: ProjectTypes.FIXED,
          clientId: quotation.clientId,
          quotationId: quotation.id,
          projectManagerId: projectManagerId || null,
          priority: 'MEDIUM',
          status: ProjectStatuses.NEW,
          startDate: startDate ? new Date(startDate) : new Date(),
          endDate: endDate ? new Date(endDate) : null,
          totalValue,
          budget: totalValue,
          createdById: createdById || null
        }
      });

      // Assign project manager
      if (projectManagerId) {
        await tx.projectMember.create({
          data: {
            projectId: project.id,
            employeeId: projectManagerId,
            role: 'PROJECT_MANAGER'
          }
        });
      }

      // Assign other members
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

      return tx.project.findUnique({
        where: { id: project.id },
        include: {
          client: true,
          projectManager: {
            select: {
              id: true,
              employeeCode: true,
              user: { select: { firstName: true, lastName: true, email: true } }
            }
          },
          members: true
        }
      });
    });
  }

  /**
   * Duplicate or Revise Quotation
   */
  static async duplicateQuotation(id) {
    const original = await prisma.quotation.findUnique({
      where: { id },
      include: { items: true }
    });

    if (!original) throw { status: 404, message: 'Original quotation not found.' };

    const items = original.items.map((it) => ({
      description: it.description,
      quantity: it.quantity,
      unitPrice: it.unitPrice
    }));

    return this.createQuotation({
      clientId: original.clientId,
      leadId: original.leadId,
      items,
      discountRate: original.discountRate,
      taxRate: original.taxRate,
      terms: original.terms,
      notes: `Revised / duplicated from ${original.quotationNo}`
    });
  }
}

