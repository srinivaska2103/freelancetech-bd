# VEXA TECH Business Management System - REST API Documentation

Base URL: `http://localhost:5000/api/v1` (or your domain `/api/v1`)  
All requests and responses use JSON format (`Content-Type: application/json`) unless uploading multipart files.

---

## 1. Authentication (`/api/v1/auth`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/login` | Public | Authenticate with email & password. Returns access token & refresh token. |
| POST | `/refresh-token` | Public | Generate new access token using a valid refresh token. |
| POST | `/logout` | Authenticated | Revoke refresh token and clear auth cookies. |
| GET | `/me` | Authenticated | Fetch currently logged-in user profile with employee details. |
| POST | `/forgot-password` | Public | Request password reset token via email. |
| POST | `/reset-password` | Public | Reset password using valid reset token. |

---

## 2. Employees & Hierarchy (`/api/v1/employees`, `/api/v1/departments`, `/api/v1/designations`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/employees` | HR_MANAGER, CEO | List paginated employees with search & filtering by department / status. |
| POST | `/employees` | HR_MANAGER, CEO | Register new employee and create user credentials. |
| GET | `/employees/:id` | Staff | View employee profile, reporting manager, and department details. |
| PUT | `/employees/:id` | HR_MANAGER, CEO | Update employee profile, manager, or designation. |
| PATCH | `/employees/:id/status` | HR_MANAGER, CEO | Activate or deactivate employee status. |
| POST | `/employees/:id/documents` | HR_MANAGER, CEO | Upload employee identification and verification documents. |
| GET | `/departments` | Authenticated | List all company departments. |
| POST | `/departments` | HR_MANAGER, CEO | Create new department. |
| GET | `/designations` | Authenticated | List designations with parent department. |
| POST | `/designations` | HR_MANAGER, CEO | Create designation. |

---

## 3. CRM & Lead Management (`/api/v1/clients`, `/api/v1/leads`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/clients` | Staff | List clients with search, status filtering, and pagination. |
| POST | `/clients` | Staff | Register client, company details, tax ID, and generate `CLI-XXXX`. |
| GET | `/clients/:id` | Staff | View client profile, contacts, projects, and documents. |
| PUT | `/clients/:id` | Staff | Update client contact details and company information. |
| POST | `/clients/:id/contacts` | Staff | Add additional contact persons to client. |
| POST | `/clients/:id/documents` | Staff | Attach client contracts, briefs, or verification documents. |
| GET | `/leads` | Staff | List leads with status (`NEW`, `CONTACTED`, `QUALIFIED`, `PROPOSAL_SENT`, `CONVERTED`, `LOST`). |
| POST | `/leads` | Staff | Create new lead with assigned sales rep and estimated value. |
| PATCH | `/leads/:id/convert` | Staff | Convert lead directly into active client. |

---

## 4. Quotations & Client Onboarding (`/api/v1/quotations`, `/api/v1/onboardings`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/quotations` | Staff | List quotations with client and lead associations. |
| POST | `/quotations` | Staff | Create quotation with backend tax (18% GST), discounts, and line items. |
| GET | `/quotations/:id` | Staff | View detailed quotation pricing breakdown. |
| GET | `/quotations/:id/pdf` | Staff | Generate and download quotation PDF. |
| PATCH | `/quotations/:id/status` | CEO, PM | Approve, reject, or mark quotation accepted. |
| GET | `/onboardings` | Staff | List client onboarding pipelines. |
| POST | `/onboardings` | Staff | Initialize onboarding from approved quotation. |
| PATCH | `/onboardings/:id` | PM, CEO | Update checklist, advance payment confirmation, and stage. |

---

## 5. Projects & Tasks (`/api/v1/projects`, `/api/v1/tasks`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/projects` | Staff | List projects with status, type, and PM filters. |
| POST | `/projects` | CEO, PM | Create fixed or recurring project with contract value and budget. |
| GET | `/projects/:id` | Staff | Detailed project view with milestones, tasks, and budget metrics. |
| PUT | `/projects/:id` | CEO, PM | Update project details, deadlines, and status. |
| POST | `/projects/:id/members` | CEO, PM | Assign employee team members with project roles. |
| POST | `/projects/:id/milestones`| CEO, PM | Create milestone with target date and payment allocation. |
| GET | `/tasks` | Staff | List tasks assigned to user or filtered by project. |
| POST | `/projects/:id/tasks` | Staff | Create task under milestone or project with priority and due date. |
| PATCH | `/tasks/:id/status` | Assigned, PM | Update task status (`TODO`, `IN_PROGRESS`, `IN_REVIEW`, `COMPLETED`). |
| POST | `/tasks/:id/comments` | Project Team | Post comments on tasks. |

---

## 6. Finance, Payments & Receipts (`/api/v1/finance`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/finance/payments` | Finance, CEO | List payment transactions with date and client filters. |
| POST | `/finance/payments` | Finance, CEO | Record client payment (`ADVANCE`, `MILESTONE`, `FINAL`, `RECURRING`). |
| GET | `/finance/payments/:id` | Finance, CEO | View payment details, allocations, and receipts. |
| POST | `/finance/payments/:id/allocate` | Finance, CEO | Allocate collected payment to project and milestone (capped at payment balance). |
| GET | `/finance/payments/:id/receipt` | Finance, CEO | Generate and download branded PDF receipt. |
| GET | `/finance/invoices` | Finance, CEO | List invoices and payment statuses. |
| POST | `/finance/invoices` | Finance, CEO | Generate tax invoice with auto line-item calculations. |
| GET | `/finance/invoices/:id/pdf` | Staff | Download invoice PDF. |
| GET | `/finance/expenses` | Staff | List company expenses. |
| POST | `/finance/expenses` | Staff | Record expenditure with receipt attachment and project attribution. |
| PATCH | `/finance/expenses/:id/approve` | Finance, CEO | Approve or reject expense request. |

---

## 7. Dedicated Refund Management (`/api/v1/refunds`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/refunds` | Staff | List refund requests and lifecycle states. |
| POST | `/refunds` | Staff | Submit refund request against an original payment. |
| GET | `/refunds/:id` | Staff | View refund details, reason, and transaction reference. |
| PATCH | `/refunds/:id/review` | Finance | Mark refund `UNDER_REVIEW`. |
| PATCH | `/refunds/:id/approve` | CEO | Approve or reject refund (CEO only). |
| PATCH | `/refunds/:id/process` | Finance | Complete refund disbursement with transaction reference. Reduces net revenue. |

---

## 8. HRM Operations (`/api/v1/hrm`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/hrm/attendance/check-in` | Employee | Daily check-in with timestamp and optional GPS coordinates. |
| POST | `/hrm/attendance/check-out` | Employee | Daily check-out with automatic working hours computation. |
| GET | `/hrm/attendance/my` | Employee | View personal monthly attendance records. |
| GET | `/hrm/attendance` | HR, CEO | List organization attendance with date and department filters. |
| POST | `/hrm/leaves` | Employee | Apply for leave specifying dates and leave type. |
| GET | `/hrm/leaves` | HR, CEO | List submitted leave requests. |
| PATCH | `/hrm/leaves/:id/decision` | HR, CEO | Approve or reject leave request. |
| GET | `/hrm/payroll` | HR, CEO, Finance | List monthly employee payroll records. |
| POST | `/hrm/payroll/generate` | HR, Finance | Generate monthly payroll with basic salary, allowances, deductions, and bonuses. |
| GET | `/hrm/payroll/:id/payslip` | Staff | Download official PDF payslip. |

---

## 9. CEO Analytics & Reporting (`/api/v1/dashboard`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/dashboard/stats` | CEO, Managers | Comprehensive business, financial, employee, and project dashboard metrics. |
| GET | `/dashboard/reports/revenue` | CEO, Finance | Monthly revenue, collections, expenses, and cash surplus report. |
| GET | `/dashboard/reports/client-financials` | CEO, Finance | Client contract values, paid amounts, refunds, and receivables. |
| GET | `/dashboard/reports/project-profitability`| CEO, Finance, PM | Project revenue collected vs expenses with profit margins. |
| GET | `/dashboard/reports/employee-performance`| CEO, HR, PM | Employee task completion rates, workload, and attendance rate. |
| GET | `/dashboard/reports/attendance` | CEO, HR | Organization attendance report with date and status filters. |
| GET | `/dashboard/reports/expenses` | CEO, Finance | Company expense report with categories and project attribution. |
| GET | `/dashboard/reports/refunds` | CEO, Finance | Completed and pending refund financial analysis. |
| GET | `/dashboard/activities` | CEO, HR | System-wide audit trail and activity log. |

---

## 10. Notifications & Email Outbox (`/api/v1/notifications`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/notifications` | Authenticated | List paginated notifications for current user. |
| GET | `/notifications/unread-count` | Authenticated | Fetch count of unread notifications. |
| PATCH | `/notifications/:id/read` | Authenticated | Mark individual notification as read. |
| PATCH | `/notifications/read-all` | Authenticated | Mark all notifications as read. |
| POST | `/notifications/announcements` | CEO, HR | Publish organization-wide announcement. |

