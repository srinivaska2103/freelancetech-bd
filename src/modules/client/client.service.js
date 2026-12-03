import prisma from '../../config/prisma.js';
import { ClientStatuses } from '../../utils/constants.js';

export class ClientService {
  /**
   * Auto-generate Client Code: CLI-0001, CLI-0002...
   */
  static async generateClientCode() {
    const count = await prisma.client.count();
    const sequence = (count + 1).toString().padStart(4, '0');
    let code = `CLI-${sequence}`;

    let exists = await prisma.client.findUnique({ where: { clientCode: code } });
    let counter = 1;
    while (exists) {
      code = `CLI-${(count + 1 + counter).toString().padStart(4, '0')}`;
      exists = await prisma.client.findUnique({ where: { clientCode: code } });
      counter++;
    }

    return code;
  }

  /**
   * Register client with contacts and optional onboarding record
   */
  static async createClient(data) {
    const {
      companyName,
      email,
      alternateEmail,
      phone,
      alternatePhone,
      website,
      address,
      city,
      state,
      country,
      postalCode,
      taxNumber,
      status = ClientStatuses.ACTIVE,
      notes,
      primaryContact,
      additionalContacts = []
    } = data;

    const normalizedEmail = email && email.trim() ? email.toLowerCase().trim() : null;
    if (normalizedEmail) {
      const existingEmail = await prisma.client.findFirst({
        where: { email: normalizedEmail }
      });
      if (existingEmail) {
        throw { status: 400, message: 'Client with this email already exists.' };
      }
    }

    const clientCode = await this.generateClientCode();

    return prisma.$transaction(async (tx) => {
      const client = await tx.client.create({
        data: {
          companyName: companyName.trim(),
          clientCode,
          email: normalizedEmail,
          alternateEmail: alternateEmail ? alternateEmail.toLowerCase() : null,
          phone: phone || null,
          alternatePhone: alternatePhone || null,
          website: website || null,
          address: address || null,
          city: city || null,
          state: state || null,
          country: country || null,
          postalCode: postalCode || null,
          taxNumber: taxNumber || null,
          status,
          notes: notes || null
        }
      });

      // Insert primary contact if provided
      if (primaryContact) {
        await tx.clientContact.create({
          data: {
            clientId: client.id,
            name: primaryContact.name,
            email: primaryContact.email.toLowerCase(),
            phone: primaryContact.phone || null,
            designation: primaryContact.designation || null,
            isPrimary: true
          }
        });
      }

      // Insert additional contacts if provided
      for (const contact of additionalContacts) {
        if (contact && contact.name && contact.email) {
          await tx.clientContact.create({
            data: {
              clientId: client.id,
              name: contact.name,
              email: contact.email.toLowerCase(),
              phone: contact.phone || null,
              designation: contact.designation || null,
              isPrimary: false
            }
          });
        }
      }

      // Initialize client onboarding record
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

      return tx.client.findUnique({
        where: { id: client.id },
        include: {
          contacts: true,
          onboarding: true
        }
      });
    });
  }

  /**
   * List clients with pagination, searching and status filter
   */
  static async listClients({ page = 1, limit = 10, search = '', status }) {
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10) || 10));
    const skip = (pageNum - 1) * limitNum;

    const where = {};
    if (status) {
      where.status = status;
    }

    if (search && search.trim() !== '') {
      const query = search.trim();
      where.OR = [
        { companyName: { contains: query, mode: 'insensitive' } },
        { clientCode: { contains: query, mode: 'insensitive' } },
        { email: { contains: query, mode: 'insensitive' } },
        { phone: { contains: query, mode: 'insensitive' } },
        { contacts: { some: { name: { contains: query, mode: 'insensitive' } } } }
      ];
    }

    const [total, clients] = await Promise.all([
      prisma.client.count({ where }),
      prisma.client.findMany({
        where,
        skip,
        take: limitNum,
        include: {
          contacts: true,
          onboarding: { select: { status: true, completedSteps: true, totalSteps: true } },
          _count: {
            select: { projects: true, invoices: true, payments: true, documents: true }
          }
        },
        orderBy: { createdAt: 'desc' }
      })
    ]);

    return {
      clients,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum)
      }
    };
  }

  /**
   * Get complete client details
   */
  static async getClientById(id) {
    const client = await prisma.client.findUnique({
      where: { id },
      include: {
        contacts: true,
        documents: true,
        onboarding: true,
        convertedLead: {
          select: { id: true, title: true, source: true, status: true }
        },
        projects: {
          select: {
            id: true,
            projectCode: true,
            name: true,
            status: true,
            budget: true
          }
        },
        invoices: {
          select: {
            id: true,
            invoiceNo: true,
            status: true,
            totalAmount: true,
            paidAmount: true
          }
        },
        payments: {
          select: {
            id: true,
            paymentNumber: true,
            amount: true,
            status: true,
            paymentDate: true
          }
        }
      }
    });

    if (!client) {
      throw { status: 404, message: 'Client not found.' };
    }

    return client;
  }

  /**
   * Update client details and notes
   */
  static async updateClient(id, data) {
    const client = await prisma.client.findUnique({ where: { id } });
    if (!client) {
      throw { status: 404, message: 'Client not found.' };
    }

    const updates = {};
    if (data.companyName) updates.companyName = data.companyName.trim();
    if (data.email !== undefined) updates.email = data.email ? data.email.toLowerCase().trim() : '';
    if (data.alternateEmail !== undefined) updates.alternateEmail = data.alternateEmail;
    if (data.phone !== undefined) updates.phone = data.phone;
    if (data.alternatePhone !== undefined) updates.alternatePhone = data.alternatePhone;
    if (data.website !== undefined) updates.website = data.website;
    if (data.address !== undefined) updates.address = data.address;
    if (data.city !== undefined) updates.city = data.city;
    if (data.state !== undefined) updates.state = data.state;
    if (data.country !== undefined) updates.country = data.country;
    if (data.postalCode !== undefined) updates.postalCode = data.postalCode;
    if (data.taxNumber !== undefined) updates.taxNumber = data.taxNumber;
    if (data.status) updates.status = data.status;
    if (data.notes !== undefined) updates.notes = data.notes;

    return prisma.client.update({
      where: { id },
      data: updates,
      include: {
        contacts: true,
        onboarding: true
      }
    });
  }

  /**
   * Add contact person to client
   */
  static async addContact(clientId, contactData) {
    const client = await prisma.client.findUnique({ where: { id: clientId } });
    if (!client) throw { status: 404, message: 'Client not found.' };

    if (contactData.isPrimary) {
      await prisma.clientContact.updateMany({
        where: { clientId },
        data: { isPrimary: false }
      });
    }

    return prisma.clientContact.create({
      data: {
        clientId,
        name: contactData.name.trim(),
        email: contactData.email.toLowerCase().trim(),
        phone: contactData.phone || null,
        designation: contactData.designation || null,
        isPrimary: contactData.isPrimary || false
      }
    });
  }

  /**
   * Upload client document
   */
  static async addDocument(clientId, { title, fileUrl, fileType, fileSize, uploadedBy }) {
    const client = await prisma.client.findUnique({ where: { id: clientId } });
    if (!client) throw { status: 404, message: 'Client not found.' };

    return prisma.clientDocument.create({
      data: {
        clientId,
        title: title.trim(),
        fileUrl,
        fileType: fileType || null,
        fileSize: fileSize || null,
        uploadedBy: uploadedBy || null
      }
    });
  }

  /**
   * Delete Client with comprehensive dependency cleanup
   */
  static async deleteClient(id) {
    const client = await prisma.client.findUnique({
      where: { id },
      include: {
        contacts: true,
        documents: true,
        onboarding: true,
        projects: { select: { id: true } },
        invoices: { select: { id: true } },
        payments: { select: { id: true } },
        quotations: { select: { id: true } },
        refunds: { select: { id: true } }
      }
    });

    if (!client) {
      throw { status: 404, message: 'Client not found.' };
    }

    return prisma.$transaction(async (tx) => {
      // 1. Delete associated refunds
      await tx.refund.deleteMany({ where: { clientId: id } });

      // 2. Delete associated payments
      await tx.payment.deleteMany({ where: { clientId: id } });

      // 3. Delete invoice line items, then invoices
      const invoiceIds = client.invoices.map(inv => inv.id);
      if (invoiceIds.length > 0) {
        await tx.invoiceItem.deleteMany({ where: { invoiceId: { in: invoiceIds } } });
        await tx.creditNote.deleteMany({ where: { invoiceId: { in: invoiceIds } } });
        await tx.invoice.deleteMany({ where: { id: { in: invoiceIds } } });
      }

      // 4. Delete client onboarding workflow
      await tx.clientOnboarding.deleteMany({ where: { clientId: id } });

      // 5. Delete quotation items, then quotations
      const quoteIds = client.quotations.map(q => q.id);
      if (quoteIds.length > 0) {
        await tx.quotationItem.deleteMany({ where: { quotationId: { in: quoteIds } } });
        await tx.quotation.deleteMany({ where: { id: { in: quoteIds } } });
      }

      // 6. Delete project tasks, team assignments, members, then projects
      const projectIds = client.projects.map(p => p.id);
      if (projectIds.length > 0) {
        await tx.taskComment.deleteMany({ where: { task: { projectId: { in: projectIds } } } });
        await tx.task.deleteMany({ where: { projectId: { in: projectIds } } });
        await tx.projectTeamMember.deleteMany({ where: { projectTeam: { projectId: { in: projectIds } } } });
        await tx.projectTeam.deleteMany({ where: { projectId: { in: projectIds } } });
        await tx.projectAssignment.deleteMany({ where: { projectId: { in: projectIds } } });
        await tx.projectMember.deleteMany({ where: { projectId: { in: projectIds } } });
        await tx.project.deleteMany({ where: { id: { in: projectIds } } });
      }

      // 7. Unlink converted lead if any
      await tx.lead.updateMany({
        where: { convertedClientId: id },
        data: { convertedClientId: null }
      });

      // 8. Delete contacts and documents
      await tx.clientContact.deleteMany({ where: { clientId: id } });
      await tx.clientDocument.deleteMany({ where: { clientId: id } });

      // 9. Finally delete the client record
      return tx.client.delete({ where: { id } });
    });
  }
}
