import prisma from '../../config/prisma.js';
import { LeadStatuses, ClientStatuses } from '../../utils/constants.js';
import { ClientService } from '../client/client.service.js';

export class LeadService {
  /**
   * Create lead
   */
  static async createLead(data) {
    const {
      title,
      companyName,
      contactName,
      email,
      phone,
      alternatePhone,
      alternateEmail,
      source,
      estimatedValue,
      notes,
      followUpDate,
      assignedToId
    } = data;

    if (assignedToId) {
      const employee = await prisma.employee.findUnique({ where: { id: assignedToId } });
      if (!employee) throw { status: 404, message: 'Assigned employee not found.' };
    }

    return prisma.lead.create({
      data: {
        title: title.trim(),
        companyName: companyName ? companyName.trim() : null,
        contactName: contactName.trim(),
        email: email.toLowerCase().trim(),
        phone: phone || null,
        alternatePhone: alternatePhone || null,
        alternateEmail: alternateEmail ? alternateEmail.toLowerCase().trim() : null,
        source: source ? source.trim() : null,
        estimatedValue: estimatedValue ? parseFloat(estimatedValue) : null,
        notes: notes || null,
        followUpDate: followUpDate ? new Date(followUpDate) : null,
        assignedToId: assignedToId || null,
        status: LeadStatuses.NEW
      },
      include: {
        assignedTo: {
          select: {
            id: true,
            employeeCode: true,
            user: { select: { firstName: true, lastName: true, email: true } }
          }
        }
      }
    });
  }

  /**
   * List leads with filtering, search and pagination
   */
  static async listLeads({ page = 1, limit = 10, search = '', status, source, assignedToId }) {
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10) || 10));
    const skip = (pageNum - 1) * limitNum;

    const where = {};
    if (status) where.status = status;
    if (source) where.source = source;
    if (assignedToId) where.assignedToId = assignedToId;

    if (search && search.trim() !== '') {
      const query = search.trim();
      where.OR = [
        { title: { contains: query, mode: 'insensitive' } },
        { companyName: { contains: query, mode: 'insensitive' } },
        { contactName: { contains: query, mode: 'insensitive' } },
        { email: { contains: query, mode: 'insensitive' } },
        { phone: { contains: query, mode: 'insensitive' } }
      ];
    }

    const [total, leads] = await Promise.all([
      prisma.lead.count({ where }),
      prisma.lead.findMany({
        where,
        skip,
        take: limitNum,
        include: {
          assignedTo: {
            select: {
              id: true,
              employeeCode: true,
              user: { select: { firstName: true, lastName: true, email: true } }
            }
          },
          convertedClient: {
            select: { id: true, clientCode: true, companyName: true }
          }
        },
        orderBy: { createdAt: 'desc' }
      })
    ]);

    return {
      leads,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum)
      }
    };
  }

  /**
   * Get lead by ID
   */
  static async getLeadById(id) {
    const lead = await prisma.lead.findUnique({
      where: { id },
      include: {
        assignedTo: {
          select: {
            id: true,
            employeeCode: true,
            user: { select: { firstName: true, lastName: true, email: true } }
          }
        },
        convertedClient: true,
        quotations: true
      }
    });

    if (!lead) throw { status: 404, message: 'Lead not found.' };
    return lead;
  }

  /**
   * Update lead details, schedule follow-ups, reassign employees
   */
  static async updateLead(id, data) {
    const lead = await prisma.lead.findUnique({ where: { id } });
    if (!lead) throw { status: 404, message: 'Lead not found.' };

    const updates = {};
    if (data.title) updates.title = data.title.trim();
    if (data.companyName !== undefined) updates.companyName = data.companyName;
    if (data.contactName) updates.contactName = data.contactName.trim();
    if (data.email) updates.email = data.email.toLowerCase().trim();
    if (data.phone !== undefined) updates.phone = data.phone;
    if (data.alternatePhone !== undefined) updates.alternatePhone = data.alternatePhone;
    if (data.alternateEmail !== undefined) updates.alternateEmail = data.alternateEmail;
    if (data.source !== undefined) updates.source = data.source;
    if (data.status) updates.status = data.status;
    if (data.estimatedValue !== undefined) {
      updates.estimatedValue = data.estimatedValue ? parseFloat(data.estimatedValue) : null;
    }
    if (data.notes !== undefined) updates.notes = data.notes;
    if (data.followUpDate !== undefined) {
      updates.followUpDate = data.followUpDate ? new Date(data.followUpDate) : null;
    }
    if (data.assignedToId !== undefined) {
      if (data.assignedToId) {
        const emp = await prisma.employee.findUnique({ where: { id: data.assignedToId } });
        if (!emp) throw { status: 404, message: 'Assigned employee not found.' };
      }
      updates.assignedToId = data.assignedToId || null;
    }

    return prisma.lead.update({
      where: { id },
      data: updates,
      include: {
        assignedTo: {
          select: {
            id: true,
            employeeCode: true,
            user: { select: { firstName: true, lastName: true, email: true } }
          }
        }
      }
    });
  }

  /**
   * Convert Lead into an Active Client
   */
  static async convertLeadToClient(leadId, additionalClientData = {}) {
    const lead = await prisma.lead.findUnique({
      where: { id: leadId },
      include: { convertedClient: true }
    });

    if (!lead) throw { status: 404, message: 'Lead not found.' };
    if (lead.convertedClientId) {
      throw { status: 400, message: 'This lead has already been converted into a client.' };
    }

    const companyName = additionalClientData.companyName || lead.companyName || lead.contactName;
    const clientCode = await ClientService.generateClientCode();

    return prisma.$transaction(async (tx) => {
      const client = await tx.client.create({
        data: {
          companyName: companyName.trim(),
          clientCode,
          email: additionalClientData.email ? additionalClientData.email.toLowerCase() : lead.email,
          alternateEmail: lead.alternateEmail || null,
          phone: additionalClientData.phone || lead.phone,
          alternatePhone: lead.alternatePhone || null,
          address: additionalClientData.address || null,
          city: additionalClientData.city || null,
          state: additionalClientData.state || null,
          country: additionalClientData.country || null,
          postalCode: additionalClientData.postalCode || null,
          taxNumber: additionalClientData.taxNumber || null,
          status: ClientStatuses.ACTIVE,
          notes: additionalClientData.notes || lead.notes
        }
      });

      // Add lead contact as primary contact
      await tx.clientContact.create({
        data: {
          clientId: client.id,
          name: lead.contactName,
          email: lead.email,
          phone: lead.phone,
          isPrimary: true
        }
      });

      // Initialize client onboarding
      await tx.clientOnboarding.create({
        data: {
          clientId: client.id,
          totalSteps: 5,
          completedSteps: 0,
          checklist: {
            ndaSigned: false,
            contractSigned: false,
            requirementsGathered: false,
            kickoffMeetingCompleted: false,
            initialInvoiceSent: false
          }
        }
      });

      // Mark lead as WON and link to converted client
      const updatedLead = await tx.lead.update({
        where: { id: leadId },
        data: {
          status: LeadStatuses.WON,
          convertedClientId: client.id
        }
      });

      return {
        client,
        lead: updatedLead
      };
    });
  }
}

