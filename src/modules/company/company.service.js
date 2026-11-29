import prisma from '../../config/prisma.js';

export class CompanyService {
  /**
   * Get current company profile & branding
   */
  static async getCompany(companyId) {
    const company = await prisma.company.findUnique({
      where: { id: companyId }
    });
    if (!company) {
      throw { status: 404, message: 'Company not found.' };
    }
    return company;
  }

  /**
   * Get public company info by slug (for logo/branding before login)
   */
  static async getCompanyBySlug(slug) {
    const company = await prisma.company.findUnique({
      where: { companySlug: slug },
      select: {
        id: true,
        companyName: true,
        companySlug: true,
        logoUrl: true,
        status: true
      }
    });
    return company;
  }

  /**
   * Update company logo or details
   */
  static async updateCompany(companyId, data) {
    const company = await prisma.company.findUnique({
      where: { id: companyId }
    });
    if (!company) {
      throw { status: 404, message: 'Company not found.' };
    }

    const updated = await prisma.company.update({
      where: { id: companyId },
      data: {
        ...data,
        updatedAt: new Date()
      }
    });

    return updated;
  }
}
