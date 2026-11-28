/**
 * Central Multi-Tenant URL Builder for Emails, In-App Notifications & CTAs
 * Handles localhost vs live production domain and resolves company-specific paths or subdomains.
 */

export function getBaseFrontendUrl(companySlug = null) {
  // If in production, e.g. FRONTEND_URL="https://growmarketings.in" or "https://vexatech.in"
  // Default to development: http://localhost:3000
  const baseUrl = (process.env.FRONTEND_URL || 'http://localhost:3000').replace(/\/+$/, '');

  // If subdomains are active (SUBDOMAIN_ENABLED=true) and companySlug is provided:
  if (process.env.SUBDOMAIN_ENABLED === 'true' && companySlug) {
    try {
      const url = new URL(baseUrl);
      // Replace host with subdomain, e.g. freelancetech.growmarketings.in
      url.host = `${companySlug}.${url.host}`;
      return url.origin;
    } catch (e) {
      // Fallback to path if URL parsing fails
    }
  }

  return baseUrl;
}

export function buildCompanyUrl(companySlug, path = '') {
  const base = getBaseFrontendUrl(companySlug);
  const cleanPath = path.startsWith('/') ? path : `/${path}`;

  // If subdomains are active, path doesn't need /:companySlug prefix
  if (process.env.SUBDOMAIN_ENABLED === 'true' && companySlug) {
    return `${base}${cleanPath}`;
  }

  // Path-based multi-tenancy: http://localhost:3000/:companySlug/path
  const slug = companySlug || 'freelance-tech';
  return `${base}/${slug}${cleanPath}`;
}
