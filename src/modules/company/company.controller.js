import { CompanyService } from './company.service.js';
import { recordActivity } from '../../utils/activityLogger.js';

export class CompanyController {
  /**
   * GET /api/v1/company/profile
   */
  static async getCompany(req, res, next) {
    try {
      const companyId = req.companyId || req.user?.companyId;
      if (!companyId) {
        return res.status(400).json({ success: false, message: 'Company ID missing from session.' });
      }
      const company = await CompanyService.getCompany(companyId);
      return res.status(200).json({
        success: true,
        data: company
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/company/public/:slug
   */
  static async getCompanyBySlug(req, res, next) {
    try {
      const { slug } = req.params;
      const company = await CompanyService.getCompanyBySlug(slug);
      return res.status(200).json({
        success: true,
        data: company
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /api/v1/company/profile
   */
  static async updateCompany(req, res, next) {
    try {
      const companyId = req.companyId || req.user?.companyId;
      const updated = await CompanyService.updateCompany(companyId, req.body);

      await recordActivity({
        userId: req.user?.id,
        action: 'COMPANY_SETTINGS_UPDATED',
        module: 'SETTINGS',
        recordId: companyId,
        details: req.body,
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: 'Company profile updated successfully.',
        data: updated
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/company/logo
   */
  static async uploadLogo(req, res, next) {
    try {
      const companyId = req.companyId || req.user?.companyId;
      if (!req.file) {
        return res.status(400).json({ success: false, message: 'Please select a company logo image.' });
      }

      const logoUrl = `/uploads/${req.file.filename}`;
      const updated = await CompanyService.updateCompany(companyId, { logoUrl });

      await recordActivity({
        userId: req.user?.id,
        action: 'COMPANY_LOGO_UPDATED',
        module: 'SETTINGS',
        recordId: companyId,
        details: { logoUrl },
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });

      return res.status(200).json({
        success: true,
        message: 'Company logo uploaded and updated successfully.',
        data: { logoUrl, company: updated }
      });
    } catch (error) {
      next(error);
    }
  }
}
