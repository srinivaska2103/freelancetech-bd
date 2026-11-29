import prisma from '../../config/prisma.js';
import { OnboardingStatuses, QuotationStatuses } from '../../utils/constants.js';

export class OnboardingService {
  /**
   * Create or link client onboarding with an approved quotation
   */
  static async createOrLinkOnboarding({
    clientId,
    quotationId,
    projectManagerId,
    advanceRequired,
    notes
  }) {
    const client = await prisma.client.findUnique({ where: { id: clientId } });
    if (!client) throw { status: 404, message: 'Client not found.' };

    if (quotationId) {
      const quotation = await prisma.quotation.findUnique({ where: { id: quotationId } });
      if (!quotation) throw { status: 404, message: 'Quotation not found.' };
      if (quotation.status !== QuotationStatuses.ACCEPTED) {
        throw {
          status: 400,
          message: `Quotation must be ACCEPTED to link to onboarding (current status: ${quotation.status}).`
        };
      }
    }

    if (projectManagerId) {
      const pm = await prisma.employee.findUnique({ where: { id: projectManagerId } });
      if (!pm) throw { status: 404, message: 'Assigned Project Manager not found.' };
    }

    // Default advance is 50% if quotation linked and no advance specified
    let calculatedAdvance = advanceRequired ? parseFloat(advanceRequired) : null;
    if (calculatedAdvance === null && quotationId) {
      const quote = await prisma.quotation.findUnique({ where: { id: quotationId } });
      calculatedAdvance = parseFloat((parseFloat(quote.totalAmount) * 0.5).toFixed(2));
    }

    return prisma.clientOnboarding.upsert({
      where: { clientId },
      create: {
        clientId,
        quotationId: quotationId || null,
        projectManagerId: projectManagerId || null,
        status: OnboardingStatuses.DOCUMENTS_PENDING,
        advanceRequired: calculatedAdvance,
        notes: notes || null,
        totalSteps: 5,
        completedSteps: 1,
        checklist: {
          quotationAccepted: !!quotationId,
          agreementUploaded: false,
          requirementsCollected: false,
          advanceReceived: false,
          projectManagerAssigned: !!projectManagerId
        }
      },
      update: {
        quotationId: quotationId || undefined,
        projectManagerId: projectManagerId || undefined,
        advanceRequired: calculatedAdvance || undefined,
        notes: notes || undefined
      },
      include: {
        client: true,
        quotation: true,
        projectManager: {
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
   * Upload signed agreement
   */
  static async uploadAgreement(clientId, agreementUrl) {
    const onboarding = await prisma.clientOnboarding.findUnique({ where: { clientId } });
    if (!onboarding) throw { status: 404, message: 'Client onboarding not found.' };

    const checklist = typeof onboarding.checklist === 'object' && onboarding.checklist !== null
      ? { ...onboarding.checklist, agreementUploaded: true }
      : { agreementUploaded: true };

    const completedSteps = Object.values(checklist).filter(Boolean).length;

    return prisma.clientOnboarding.update({
      where: { clientId },
      data: {
        agreementUrl,
        checklist,
        completedSteps,
        status: OnboardingStatuses.REQUIREMENTS_PENDING
      },
      include: { client: true, quotation: true, projectManager: true }
    });
  }

  /**
   * Collect requirements documentation and notes
   */
  static async collectRequirements(clientId, { requirementsNotes, requirementsDocUrl }) {
    const onboarding = await prisma.clientOnboarding.findUnique({ where: { clientId } });
    if (!onboarding) throw { status: 404, message: 'Client onboarding not found.' };

    const checklist = typeof onboarding.checklist === 'object' && onboarding.checklist !== null
      ? { ...onboarding.checklist, requirementsCollected: true }
      : { requirementsCollected: true };

    const completedSteps = Object.values(checklist).filter(Boolean).length;

    return prisma.clientOnboarding.update({
      where: { clientId },
      data: {
        requirementsNotes: requirementsNotes || undefined,
        requirementsDocUrl: requirementsDocUrl || undefined,
        checklist,
        completedSteps,
        status: OnboardingStatuses.ADVANCE_PENDING
      },
      include: { client: true, quotation: true, projectManager: true }
    });
  }

  /**
   * Assign Project Manager
   */
  static async assignProjectManager(clientId, projectManagerId) {
    const onboarding = await prisma.clientOnboarding.findUnique({ where: { clientId } });
    if (!onboarding) throw { status: 404, message: 'Client onboarding not found.' };

    const pm = await prisma.employee.findUnique({ where: { id: projectManagerId } });
    if (!pm) throw { status: 404, message: 'Project Manager employee not found.' };

    const checklist = typeof onboarding.checklist === 'object' && onboarding.checklist !== null
      ? { ...onboarding.checklist, projectManagerAssigned: true }
      : { projectManagerAssigned: true };

    const completedSteps = Object.values(checklist).filter(Boolean).length;

    return prisma.clientOnboarding.update({
      where: { clientId },
      data: {
        projectManagerId,
        checklist,
        completedSteps
      },
      include: {
        client: true,
        projectManager: {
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
   * Record advance payment link (verifies payment record exists and is COMPLETED)
   */
  static async recordAdvanceFromPayment(clientId, paymentId) {
    const onboarding = await prisma.clientOnboarding.findUnique({ where: { clientId } });
    if (!onboarding) throw { status: 404, message: 'Client onboarding not found.' };

    // RULE: Do not automatically mark an advance as received without a completed payment record.
    const payment = await prisma.payment.findUnique({ where: { id: paymentId } });
    if (!payment) {
      throw { status: 404, message: 'Payment record not found.' };
    }
    if (payment.clientId !== clientId) {
      throw { status: 400, message: 'Payment record does not belong to this client.' };
    }
    if (payment.status !== 'COMPLETED') {
      throw {
        status: 400,
        message: `Advance payment must be in COMPLETED status (current status: ${payment.status}).`
      };
    }

    const currentPaid = parseFloat(onboarding.advancePaid) + parseFloat(payment.amount);
    const required = parseFloat(onboarding.advanceRequired) || 0;
    const isAdvanceReceived = currentPaid >= required;

    const checklist = typeof onboarding.checklist === 'object' && onboarding.checklist !== null
      ? { ...onboarding.checklist, advanceReceived: isAdvanceReceived }
      : { advanceReceived: isAdvanceReceived };

    const completedSteps = Object.values(checklist).filter(Boolean).length;

    return prisma.clientOnboarding.update({
      where: { clientId },
      data: {
        advancePaid: currentPaid,
        isAdvanceReceived,
        checklist,
        completedSteps
      },
      include: { client: true, quotation: true, projectManager: true }
    });
  }

  /**
   * Complete onboarding
   */
  static async completeOnboarding(clientId) {
    const onboarding = await prisma.clientOnboarding.findUnique({ where: { clientId } });
    if (!onboarding) throw { status: 404, message: 'Client onboarding not found.' };

    if (!onboarding.isAdvanceReceived) {
      throw {
        status: 400,
        message: 'Cannot mark onboarding completed without advance payment received and confirmed via completed payment record.'
      };
    }

    return prisma.clientOnboarding.update({
      where: { clientId },
      data: {
        status: OnboardingStatuses.COMPLETED,
        completedDate: new Date(),
        completedSteps: onboarding.totalSteps
      },
      include: { client: true, quotation: true, projectManager: true }
    });
  }

  /**
   * Get onboarding by client ID
   */
  static async getOnboardingByClientId(clientId) {
    const onboarding = await prisma.clientOnboarding.findUnique({
      where: { clientId },
      include: {
        client: true,
        quotation: {
          include: { items: true }
        },
        projectManager: {
          include: {
            user: { select: { firstName: true, lastName: true, email: true } }
          }
        }
      }
    });

    if (!onboarding) throw { status: 404, message: 'Client onboarding not found.' };
    return onboarding;
  }

  /**
   * List client onboardings with filtering, searching, and pagination
   */
  static async listOnboardings({ page = 1, limit = 10, search = '', status }) {
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10) || 10));
    const skip = (pageNum - 1) * limitNum;

    const where = {};
    if (status) where.status = status;

    if (search && search.trim() !== '') {
      const query = search.trim();
      where.OR = [
        { client: { companyName: { contains: query, mode: 'insensitive' } } },
        { client: { clientCode: { contains: query, mode: 'insensitive' } } },
        { quotation: { quotationNo: { contains: query, mode: 'insensitive' } } }
      ];
    }

    const [total, onboardings] = await Promise.all([
      prisma.clientOnboarding.count({ where }),
      prisma.clientOnboarding.findMany({
        where,
        skip,
        take: limitNum,
        include: {
          client: {
            select: {
              id: true,
              companyName: true,
              clientCode: true,
              email: true,
              phone: true,
              contacts: { where: { isPrimary: true }, take: 1 }
            }
          },
          quotation: {
            select: {
              id: true,
              quotationNo: true,
              totalAmount: true,
              status: true
            }
          },
          projectManager: {
            select: {
              id: true,
              employeeCode: true,
              user: { select: { firstName: true, lastName: true, email: true } }
            }
          }
        },
        orderBy: { createdAt: 'desc' }
      })
    ]);

    return {
      onboardings,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum)
      }
    };
  }

  /**
   * Get onboarding summary metrics
   */
  static async getOnboardingStats() {
    const [
      total,
      pending,
      documentsPending,
      requirementsPending,
      advancePending,
      completed,
      cancelled
    ] = await Promise.all([
      prisma.clientOnboarding.count(),
      prisma.clientOnboarding.count({ where: { status: OnboardingStatuses.PENDING } }),
      prisma.clientOnboarding.count({ where: { status: OnboardingStatuses.DOCUMENTS_PENDING } }),
      prisma.clientOnboarding.count({ where: { status: OnboardingStatuses.REQUIREMENTS_PENDING } }),
      prisma.clientOnboarding.count({ where: { status: OnboardingStatuses.ADVANCE_PENDING } }),
      prisma.clientOnboarding.count({ where: { status: OnboardingStatuses.COMPLETED } }),
      prisma.clientOnboarding.count({ where: { status: OnboardingStatuses.CANCELLED } })
    ]);

    return {
      total,
      pending,
      documentsPending,
      requirementsPending,
      advancePending,
      completed,
      cancelled
    };
  }

  /**
   * Update onboarding status or notes
   */
  static async updateOnboarding(clientId, { status, notes, startDate, targetCompletionDate }) {
    const onboarding = await prisma.clientOnboarding.findUnique({ where: { clientId } });
    if (!onboarding) throw { status: 404, message: 'Client onboarding not found.' };

    const updateData = {};
    if (status) updateData.status = status;
    if (notes !== undefined) updateData.notes = notes;
    if (startDate) updateData.startDate = new Date(startDate);

    return prisma.clientOnboarding.update({
      where: { clientId },
      data: updateData,
      include: {
        client: true,
        quotation: true,
        projectManager: {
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
   * Cancel onboarding with confirmation notes
   */
  static async cancelOnboarding(clientId, reason) {
    const onboarding = await prisma.clientOnboarding.findUnique({ where: { clientId } });
    if (!onboarding) throw { status: 404, message: 'Client onboarding not found.' };

    return prisma.clientOnboarding.update({
      where: { clientId },
      data: {
        status: OnboardingStatuses.CANCELLED,
        notes: reason ? `${onboarding.notes ? onboarding.notes + ' | ' : ''}Cancelled reason: ${reason}` : onboarding.notes
      },
      include: { client: true, quotation: true, projectManager: true }
    });
  }

  /**
   * Delete onboarding record permanently
   */
  static async deleteOnboarding(clientId) {
    const onboarding = await prisma.clientOnboarding.findUnique({ where: { clientId } });
    if (!onboarding) throw { status: 404, message: 'Client onboarding not found.' };

    return prisma.clientOnboarding.delete({
      where: { clientId }
    });
  }
}

