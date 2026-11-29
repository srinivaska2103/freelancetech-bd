import { OnboardingService } from './onboarding.service.js';
import { recordActivity } from '../../utils/activityLogger.js';

export class OnboardingController {
  /**
   * GET /api/v1/onboardings
   */
  static async listOnboardings(req, res, next) {
    try {
      const { page, limit, search, status } = req.query;
      const result = await OnboardingService.listOnboardings({ page, limit, search, status });
      return res.status(200).json({
        success: true,
        data: result.onboardings,
        pagination: result.pagination
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/onboardings/stats
   */
  static async getOnboardingStats(req, res, next) {
    try {
      const stats = await OnboardingService.getOnboardingStats();
      return res.status(200).json({
        success: true,
        data: stats
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PATCH /api/v1/onboardings/client/:clientId
   */
  static async updateOnboarding(req, res, next) {
    try {
      const { clientId } = req.params;
      const updated = await OnboardingService.updateOnboarding(clientId, req.body);
      await recordActivity({
        userId: req.user?.id,
        action: 'ONBOARDING_UPDATED',
        module: 'ONBOARDING',
        recordId: updated.id,
        details: { clientId },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });
      return res.status(200).json({
        success: true,
        message: 'Onboarding details updated successfully.',
        data: updated
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/onboardings/client/:clientId/cancel
   */
  static async cancelOnboarding(req, res, next) {
    try {
      const { clientId } = req.params;
      const { reason } = req.body;
      const cancelled = await OnboardingService.cancelOnboarding(clientId, reason);
      await recordActivity({
        userId: req.user?.id,
        action: 'ONBOARDING_CANCELLED',
        module: 'ONBOARDING',
        recordId: cancelled.id,
        details: { clientId, reason },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });
      return res.status(200).json({
        success: true,
        message: 'Onboarding cancelled successfully.',
        data: cancelled
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/onboardings
   */
  static async createOrLinkOnboarding(req, res, next) {
    try {
      const onboarding = await OnboardingService.createOrLinkOnboarding(req.body);

      await recordActivity({
        userId: req.user?.id,
        action: 'ONBOARDING_INITIALIZED',
        module: 'ONBOARDING',
        recordId: onboarding.id,
        details: { clientId: onboarding.clientId },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(201).json({
        success: true,
        message: 'Client onboarding initiated successfully.',
        data: onboarding
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/onboardings/client/:clientId
   */
  static async getOnboardingByClientId(req, res, next) {
    try {
      const { clientId } = req.params;
      const onboarding = await OnboardingService.getOnboardingByClientId(clientId);

      return res.status(200).json({
        success: true,
        data: onboarding
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/onboardings/client/:clientId/agreement
   */
  static async uploadAgreement(req, res, next) {
    try {
      const { clientId } = req.params;
      if (!req.file) {
        return res.status(400).json({ success: false, message: 'Agreement file is required.' });
      }

      const fileUrl = `/uploads/${req.file.filename}`;
      const onboarding = await OnboardingService.uploadAgreement(clientId, fileUrl);

      await recordActivity({
        userId: req.user?.id,
        action: 'ONBOARDING_AGREEMENT_UPLOADED',
        module: 'ONBOARDING',
        recordId: onboarding.id,
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: 'Agreement uploaded successfully.',
        data: onboarding
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/onboardings/client/:clientId/requirements
   */
  static async collectRequirements(req, res, next) {
    try {
      const { clientId } = req.params;
      const requirementsDocUrl = req.file ? `/uploads/${req.file.filename}` : undefined;
      const { requirementsNotes } = req.body;

      const onboarding = await OnboardingService.collectRequirements(clientId, {
        requirementsNotes,
        requirementsDocUrl
      });

      await recordActivity({
        userId: req.user?.id,
        action: 'ONBOARDING_REQUIREMENTS_COLLECTED',
        module: 'ONBOARDING',
        recordId: onboarding.id,
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: 'Requirements recorded successfully.',
        data: onboarding
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PATCH /api/v1/onboardings/client/:clientId/assign-pm
   */
  static async assignProjectManager(req, res, next) {
    try {
      const { clientId } = req.params;
      const { projectManagerId } = req.body;
      if (!projectManagerId) {
        return res.status(400).json({ success: false, message: 'Project Manager ID is required.' });
      }

      const onboarding = await OnboardingService.assignProjectManager(clientId, projectManagerId);

      await recordActivity({
        userId: req.user?.id,
        action: 'ONBOARDING_PM_ASSIGNED',
        module: 'ONBOARDING',
        recordId: onboarding.id,
        details: { projectManagerId },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: 'Project Manager assigned successfully.',
        data: onboarding
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/onboardings/client/:clientId/record-advance
   */
  static async recordAdvanceFromPayment(req, res, next) {
    try {
      const { clientId } = req.params;
      const { paymentId } = req.body;
      if (!paymentId) {
        return res.status(400).json({ success: false, message: 'Completed Payment ID is required.' });
      }

      const onboarding = await OnboardingService.recordAdvanceFromPayment(clientId, paymentId);

      await recordActivity({
        userId: req.user?.id,
        action: 'ONBOARDING_ADVANCE_CONFIRMED',
        module: 'ONBOARDING',
        recordId: onboarding.id,
        details: { paymentId },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: 'Advance payment validated and recorded successfully.',
        data: onboarding
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/onboardings/client/:clientId/complete
   */
  static async completeOnboarding(req, res, next) {
    try {
      const { clientId } = req.params;
      const onboarding = await OnboardingService.completeOnboarding(clientId);

      await recordActivity({
        userId: req.user?.id,
        action: 'ONBOARDING_COMPLETED',
        module: 'ONBOARDING',
        recordId: onboarding.id,
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: 'Client onboarding completed successfully.',
        data: onboarding
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * DELETE /api/v1/onboardings/client/:clientId
   */
  static async deleteOnboarding(req, res, next) {
    try {
      const { clientId } = req.params;
      await OnboardingService.deleteOnboarding(clientId);

      await recordActivity({
        userId: req.user?.id,
        action: 'ONBOARDING_DELETED',
        module: 'ONBOARDING',
        recordId: clientId,
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: 'Onboarding record deleted successfully.'
      });
    } catch (error) {
      next(error);
    }
  }
}

