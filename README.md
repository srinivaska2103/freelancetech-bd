# VEXA TECH Business Management System - Backend API

Production-ready enterprise ERP & CRM backend built with Node.js, Express, PostgreSQL, Prisma ORM, Nodemailer, and PDFKit.

---

## 🌟 System Architecture & Features

1. **Authentication & RBAC**:
   - Access & Refresh tokens via JWT.
   - Dual-token cookie / header flow with automatic token revocation.
   - 7 distinct roles: `CEO`, `HR_MANAGER`, `PROJECT_MANAGER`, `TEAM_LEADER`, `EMPLOYEE`, `FINANCE_MANAGER`, `CLIENT`.
2. **Employee Management**:
   - Department, Designation, and auto-generated codes (`EMP-0001`...).
   - Self-referencing organizational reporting tree.
3. **Client CRM & Leads**:
   - Multiple contact persons, lead qualification stages, follow-up scheduling, and 1-click lead-to-client conversion.
4. **Client Onboarding & Quotations**:
   - Server-side tax & discount calculation engine with PDFKit quote generation.
   - Multi-stage onboarding workflows linked to verified advance payments.
5. **Project & Task Management**:
   - Fixed & Recurring projects with auto-generated project and task codes (`PRJ-0001`..., `TSK-0001`...).
   - Milestone tracking, member assignments, document management, and activity auditing.
6. **Finance & Payment Management**:
   - Advance, Milestone, Final, and Recurring payment handling.
   - Payment allocation validation preventing over-allocation and double counting.
   - Printable PDF payment receipts.
7. **Refund Management**:
   - 6-stage auditable lifecycle (`REQUESTED` -> `UNDER_REVIEW` -> `APPROVED` -> `REJECTED` -> `PROCESSING` -> `REFUNDED`).
   - Only `REFUNDED` status reduces net cash collections.
8. **Invoices & Company Expenses**:
   - Tax-compliant line item invoicing with automatic balance deduction upon payment allocation.
   - Multi-category expense tracking with receipt upload and project attribution.
9. **HRM Operations**:
   - Attendance check-in/out with location verification and total hours calculation.
   - Multi-day leave requests with approval workflow and balance tracking.
   - Monthly payroll generation, payslips, deductions, bonuses, and net salary.
10. **Transactional Email Outbox Automation**:
    - Reliable email delivery using Nodemailer and Prisma `EmailOutbox`.
    - Never blocks HTTP requests or database transactions.
    - Idempotency key deduplication and auto-retry capabilities.
11. **CEO Analytics & Executive Reports**:
    - High-level business, financial, employee, and project metrics.
    - Export-ready reports: Monthly Revenue, Client Financials, Project Profitability, Employee Performance, Attendance, Expenses, and Refunds.

---

## 🛠️ Prerequisites

- **Node.js**: v18.0.0 or higher (v20+ LTS recommended)
- **PostgreSQL**: v14.0 or higher
- **npm** or **pnpm**

---

## 🚀 Local Development Setup

1. **Clone the repository and navigate to backend**:
   ```bash
   cd backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   ```bash
   cp .env.example .env
   # Update DATABASE_URL, JWT secrets, and SMTP settings in .env
   ```

4. **Run Prisma Migrations & Generate Client**:
   ```bash
   npx prisma migrate dev --name init
   npx prisma generate
   ```

5. **Bootstrap Default CEO Account**:
   ```bash
   npm run seed:ceo
   ```

6. **Start Development Server**:
   ```bash
   npm run dev
   ```
   API runs at: `http://localhost:5000/api/v1`

---

## 🧪 Production Startup Scripts

```bash
# Start in cluster mode using PM2
pm2 start ecosystem.config.cjs --env production

# Check cluster status
pm2 status

# Monitor logs
pm2 logs vexa-tech-backend

# Restart / Reload with zero-downtime
pm2 reload vexa-tech-backend
```

---

## 🏥 Health Check

- **URL**: `GET /api/v1/health`
- **Response**:
  ```json
  {
    "success": true,
    "message": "VEXA TECH Backend is running",
    "status": "healthy"
  }
  ```
