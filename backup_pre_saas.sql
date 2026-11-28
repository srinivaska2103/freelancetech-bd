--
-- PostgreSQL database dump
--

\restrict eE9ppJCnzQz58thgj1YKEY2FbMzs5vcNvKC2gOE1win096yDkOI1CnhpAwb42fX

-- Dumped from database version 18.4
-- Dumped by pg_dump version 18.4

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: pgcrypto; Type: EXTENSION; Schema: -; Owner: -
--

CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA public;


--
-- Name: EXTENSION pgcrypto; Type: COMMENT; Schema: -; Owner: 
--

COMMENT ON EXTENSION pgcrypto IS 'cryptographic functions';


--
-- Name: AssignmentPriority; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."AssignmentPriority" AS ENUM (
    'LOW',
    'MEDIUM',
    'HIGH',
    'URGENT'
);


ALTER TYPE public."AssignmentPriority" OWNER TO postgres;

--
-- Name: AssignmentStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."AssignmentStatus" AS ENUM (
    'ASSIGNED',
    'IN_PROGRESS',
    'ON_HOLD',
    'COMPLETED',
    'CANCELLED'
);


ALTER TYPE public."AssignmentStatus" OWNER TO postgres;

--
-- Name: AttendanceStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."AttendanceStatus" AS ENUM (
    'PRESENT',
    'ABSENT',
    'HALF_DAY',
    'LATE',
    'ON_LEAVE',
    'ON_BREAK',
    'ON_LUNCH',
    'CHECKED_OUT'
);


ALTER TYPE public."AttendanceStatus" OWNER TO postgres;

--
-- Name: BreakType; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."BreakType" AS ENUM (
    'BREAK',
    'LUNCH'
);


ALTER TYPE public."BreakType" OWNER TO postgres;

--
-- Name: ChatMessageType; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."ChatMessageType" AS ENUM (
    'TEXT',
    'IMAGE',
    'FILE',
    'AUDIO',
    'STICKER',
    'GIF'
);


ALTER TYPE public."ChatMessageType" OWNER TO postgres;

--
-- Name: ClientStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."ClientStatus" AS ENUM (
    'LEAD',
    'PROSPECT',
    'ACTIVE',
    'COMPLETED',
    'INACTIVE'
);


ALTER TYPE public."ClientStatus" OWNER TO postgres;

--
-- Name: ConversationMemberRole; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."ConversationMemberRole" AS ENUM (
    'OWNER',
    'ADMIN',
    'MEMBER'
);


ALTER TYPE public."ConversationMemberRole" OWNER TO postgres;

--
-- Name: ConversationType; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."ConversationType" AS ENUM (
    'DIRECT',
    'GROUP'
);


ALTER TYPE public."ConversationType" OWNER TO postgres;

--
-- Name: EmailOutboxStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."EmailOutboxStatus" AS ENUM (
    'PENDING',
    'PROCESSING',
    'SENT',
    'FAILED'
);


ALTER TYPE public."EmailOutboxStatus" OWNER TO postgres;

--
-- Name: EmploymentStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."EmploymentStatus" AS ENUM (
    'ACTIVE',
    'ON_LEAVE',
    'RESIGNED',
    'TERMINATED'
);


ALTER TYPE public."EmploymentStatus" OWNER TO postgres;

--
-- Name: EmploymentType; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."EmploymentType" AS ENUM (
    'FULL_TIME',
    'PART_TIME',
    'CONTRACT',
    'INTERN'
);


ALTER TYPE public."EmploymentType" OWNER TO postgres;

--
-- Name: ExpenseStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."ExpenseStatus" AS ENUM (
    'PENDING',
    'APPROVED',
    'REJECTED',
    'REIMBURSED'
);


ALTER TYPE public."ExpenseStatus" OWNER TO postgres;

--
-- Name: InvoiceStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."InvoiceStatus" AS ENUM (
    'DRAFT',
    'SENT',
    'PARTIALLY_PAID',
    'PAID',
    'OVERDUE',
    'CANCELLED'
);


ALTER TYPE public."InvoiceStatus" OWNER TO postgres;

--
-- Name: LeadStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."LeadStatus" AS ENUM (
    'NEW',
    'CONTACTED',
    'QUALIFIED',
    'PROPOSAL_SENT',
    'WON',
    'LOST'
);


ALTER TYPE public."LeadStatus" OWNER TO postgres;

--
-- Name: LeaveStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."LeaveStatus" AS ENUM (
    'PENDING',
    'APPROVED',
    'REJECTED',
    'CANCELLED'
);


ALTER TYPE public."LeaveStatus" OWNER TO postgres;

--
-- Name: MilestoneStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."MilestoneStatus" AS ENUM (
    'PENDING',
    'IN_PROGRESS',
    'COMPLETED',
    'DELAYED'
);


ALTER TYPE public."MilestoneStatus" OWNER TO postgres;

--
-- Name: NotificationType; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."NotificationType" AS ENUM (
    'INFO',
    'WARNING',
    'SUCCESS',
    'ERROR'
);


ALTER TYPE public."NotificationType" OWNER TO postgres;

--
-- Name: OnboardingStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."OnboardingStatus" AS ENUM (
    'PENDING',
    'DOCUMENTS_PENDING',
    'REQUIREMENTS_PENDING',
    'ADVANCE_PENDING',
    'COMPLETED',
    'CANCELLED'
);


ALTER TYPE public."OnboardingStatus" OWNER TO postgres;

--
-- Name: PaymentMethod; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."PaymentMethod" AS ENUM (
    'BANK_TRANSFER',
    'CREDIT_CARD',
    'DEBIT_CARD',
    'CASH',
    'CHECK',
    'ONLINE_GATEWAY'
);


ALTER TYPE public."PaymentMethod" OWNER TO postgres;

--
-- Name: PaymentStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."PaymentStatus" AS ENUM (
    'PENDING',
    'COMPLETED',
    'FAILED',
    'REFUNDED',
    'PARTIALLY_REFUNDED'
);


ALTER TYPE public."PaymentStatus" OWNER TO postgres;

--
-- Name: PaymentType; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."PaymentType" AS ENUM (
    'ADVANCE',
    'MILESTONE',
    'FINAL',
    'RECURRING',
    'OTHER'
);


ALTER TYPE public."PaymentType" OWNER TO postgres;

--
-- Name: PayrollStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."PayrollStatus" AS ENUM (
    'DRAFT',
    'PROCESSED',
    'PAID'
);


ALTER TYPE public."PayrollStatus" OWNER TO postgres;

--
-- Name: ProjectMemberRole; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."ProjectMemberRole" AS ENUM (
    'PROJECT_MANAGER',
    'TECH_LEAD',
    'DEVELOPER',
    'DESIGNER',
    'QA',
    'MEMBER'
);


ALTER TYPE public."ProjectMemberRole" OWNER TO postgres;

--
-- Name: ProjectPriority; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."ProjectPriority" AS ENUM (
    'LOW',
    'MEDIUM',
    'HIGH',
    'URGENT'
);


ALTER TYPE public."ProjectPriority" OWNER TO postgres;

--
-- Name: ProjectResponsibility; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."ProjectResponsibility" AS ENUM (
    'FRONTEND_DEVELOPER',
    'BACKEND_DEVELOPER',
    'FULLSTACK_DEVELOPER',
    'UI_UX_DESIGNER',
    'QA_TESTER',
    'PROJECT_COORDINATOR',
    'DEVOPS_ENGINEER',
    'CONTENT_DEVELOPER',
    'OTHER'
);


ALTER TYPE public."ProjectResponsibility" OWNER TO postgres;

--
-- Name: ProjectStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."ProjectStatus" AS ENUM (
    'NEW',
    'PLANNING',
    'IN_PROGRESS',
    'REVIEW',
    'CLIENT_APPROVAL',
    'ON_HOLD',
    'COMPLETED',
    'CANCELLED'
);


ALTER TYPE public."ProjectStatus" OWNER TO postgres;

--
-- Name: ProjectType; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."ProjectType" AS ENUM (
    'FIXED',
    'RECURRING'
);


ALTER TYPE public."ProjectType" OWNER TO postgres;

--
-- Name: QuotationStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."QuotationStatus" AS ENUM (
    'DRAFT',
    'SENT',
    'ACCEPTED',
    'REJECTED',
    'EXPIRED'
);


ALTER TYPE public."QuotationStatus" OWNER TO postgres;

--
-- Name: RefundStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."RefundStatus" AS ENUM (
    'REQUESTED',
    'UNDER_REVIEW',
    'APPROVED',
    'REJECTED',
    'PROCESSING',
    'REFUNDED'
);


ALTER TYPE public."RefundStatus" OWNER TO postgres;

--
-- Name: TaskPriority; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."TaskPriority" AS ENUM (
    'LOW',
    'MEDIUM',
    'HIGH',
    'URGENT'
);


ALTER TYPE public."TaskPriority" OWNER TO postgres;

--
-- Name: TaskStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."TaskStatus" AS ENUM (
    'TODO',
    'IN_PROGRESS',
    'IN_REVIEW',
    'COMPLETED',
    'CANCELLED'
);


ALTER TYPE public."TaskStatus" OWNER TO postgres;

--
-- Name: TeamStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."TeamStatus" AS ENUM (
    'ACTIVE',
    'INACTIVE',
    'ARCHIVED'
);


ALTER TYPE public."TeamStatus" OWNER TO postgres;

--
-- Name: UserRole; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."UserRole" AS ENUM (
    'CEO',
    'HR_MANAGER',
    'PROJECT_MANAGER',
    'TEAM_LEADER',
    'EMPLOYEE',
    'FINANCE_MANAGER',
    'CLIENT'
);


ALTER TYPE public."UserRole" OWNER TO postgres;

--
-- Name: UserStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."UserStatus" AS ENUM (
    'ACTIVE',
    'INACTIVE',
    'SUSPENDED'
);


ALTER TYPE public."UserStatus" OWNER TO postgres;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: ActivityLog; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."ActivityLog" (
    id uuid NOT NULL,
    "userId" uuid,
    action text NOT NULL,
    module text NOT NULL,
    "recordId" text,
    details jsonb,
    "ipAddress" text,
    "userAgent" text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public."ActivityLog" OWNER TO postgres;

--
-- Name: Announcement; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Announcement" (
    id uuid NOT NULL,
    title text NOT NULL,
    content text NOT NULL,
    "isPublished" boolean DEFAULT false NOT NULL,
    "createdById" uuid,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."Announcement" OWNER TO postgres;

--
-- Name: Attendance; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Attendance" (
    id uuid NOT NULL,
    "employeeId" uuid NOT NULL,
    date date NOT NULL,
    "checkIn" timestamp(3) without time zone,
    "checkOut" timestamp(3) without time zone,
    "totalHours" numeric(4,2),
    status public."AttendanceStatus" DEFAULT 'PRESENT'::public."AttendanceStatus" NOT NULL,
    latitude double precision,
    longitude double precision,
    location text,
    remarks text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL,
    "breakEnd" timestamp(3) without time zone,
    "breakStart" timestamp(3) without time zone,
    "lunchEnd" timestamp(3) without time zone,
    "lunchStart" timestamp(3) without time zone,
    "totalBreakMinutes" integer DEFAULT 0 NOT NULL,
    "totalLunchMinutes" integer DEFAULT 0 NOT NULL
);


ALTER TABLE public."Attendance" OWNER TO postgres;

--
-- Name: AttendanceBreak; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."AttendanceBreak" (
    id uuid NOT NULL,
    "attendanceId" uuid NOT NULL,
    type public."BreakType" DEFAULT 'BREAK'::public."BreakType" NOT NULL,
    "startTime" timestamp(3) without time zone NOT NULL,
    "endTime" timestamp(3) without time zone,
    "durationMins" integer,
    remarks text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."AttendanceBreak" OWNER TO postgres;

--
-- Name: ChatAttachment; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."ChatAttachment" (
    id uuid NOT NULL,
    "messageId" uuid NOT NULL,
    "fileName" text NOT NULL,
    "fileSize" integer NOT NULL,
    "mimeType" text NOT NULL,
    "storagePath" text NOT NULL,
    duration double precision,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public."ChatAttachment" OWNER TO postgres;

--
-- Name: ChatMessage; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."ChatMessage" (
    id uuid NOT NULL,
    "conversationId" uuid NOT NULL,
    "senderId" uuid NOT NULL,
    "messageType" public."ChatMessageType" DEFAULT 'TEXT'::public."ChatMessageType" NOT NULL,
    content text,
    "replyToId" uuid,
    "isEdited" boolean DEFAULT false NOT NULL,
    "deletedAt" timestamp(3) without time zone,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."ChatMessage" OWNER TO postgres;

--
-- Name: Client; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Client" (
    id uuid NOT NULL,
    "companyName" text NOT NULL,
    "clientCode" text NOT NULL,
    email text NOT NULL,
    "alternateEmail" text,
    phone text,
    "alternatePhone" text,
    website text,
    address text,
    city text,
    state text,
    country text,
    "postalCode" text,
    "taxNumber" text,
    status public."ClientStatus" DEFAULT 'ACTIVE'::public."ClientStatus" NOT NULL,
    notes text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."Client" OWNER TO postgres;

--
-- Name: ClientContact; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."ClientContact" (
    id uuid NOT NULL,
    "clientId" uuid NOT NULL,
    "userId" uuid,
    name text NOT NULL,
    email text NOT NULL,
    phone text,
    designation text,
    "isPrimary" boolean DEFAULT false NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."ClientContact" OWNER TO postgres;

--
-- Name: ClientDocument; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."ClientDocument" (
    id uuid NOT NULL,
    "clientId" uuid NOT NULL,
    title text NOT NULL,
    "fileUrl" text NOT NULL,
    "fileType" text,
    "fileSize" integer,
    "uploadedBy" uuid,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."ClientDocument" OWNER TO postgres;

--
-- Name: ClientOnboarding; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."ClientOnboarding" (
    id uuid NOT NULL,
    "clientId" uuid NOT NULL,
    "quotationId" uuid,
    "projectManagerId" uuid,
    status public."OnboardingStatus" DEFAULT 'PENDING'::public."OnboardingStatus" NOT NULL,
    "agreementUrl" text,
    "requirementsDocUrl" text,
    "requirementsNotes" text,
    "advanceRequired" numeric(15,2),
    "advancePaid" numeric(15,2) DEFAULT 0.00 NOT NULL,
    "isAdvanceReceived" boolean DEFAULT false NOT NULL,
    checklist jsonb,
    "completedSteps" integer DEFAULT 0 NOT NULL,
    "totalSteps" integer DEFAULT 5 NOT NULL,
    "startDate" timestamp(3) without time zone,
    "completedDate" timestamp(3) without time zone,
    notes text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."ClientOnboarding" OWNER TO postgres;

--
-- Name: Conversation; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Conversation" (
    id uuid NOT NULL,
    type public."ConversationType" DEFAULT 'DIRECT'::public."ConversationType" NOT NULL,
    name text,
    description text,
    "avatarUrl" text,
    "createdById" uuid,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."Conversation" OWNER TO postgres;

--
-- Name: ConversationMember; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."ConversationMember" (
    id uuid NOT NULL,
    "conversationId" uuid NOT NULL,
    "userId" uuid NOT NULL,
    role public."ConversationMemberRole" DEFAULT 'MEMBER'::public."ConversationMemberRole" NOT NULL,
    "isMuted" boolean DEFAULT false NOT NULL,
    "isPinned" boolean DEFAULT false NOT NULL,
    "lastReadAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "joinedAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."ConversationMember" OWNER TO postgres;

--
-- Name: CreditNote; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."CreditNote" (
    id uuid NOT NULL,
    "creditNoteNo" text NOT NULL,
    "invoiceId" uuid NOT NULL,
    amount numeric(15,2) NOT NULL,
    "taxAmount" numeric(15,2) DEFAULT 0.00 NOT NULL,
    "totalAmount" numeric(15,2) NOT NULL,
    reason text NOT NULL,
    status text DEFAULT 'ISSUED'::text NOT NULL,
    "issuedById" uuid,
    "pdfUrl" text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."CreditNote" OWNER TO postgres;

--
-- Name: CustomReport; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."CustomReport" (
    id uuid NOT NULL,
    title text NOT NULL,
    category text NOT NULL,
    description text,
    config jsonb NOT NULL,
    "createdById" uuid,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."CustomReport" OWNER TO postgres;

--
-- Name: Department; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Department" (
    id uuid NOT NULL,
    name text NOT NULL,
    code text NOT NULL,
    description text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL,
    status text DEFAULT 'ACTIVE'::text NOT NULL
);


ALTER TABLE public."Department" OWNER TO postgres;

--
-- Name: Designation; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Designation" (
    id uuid NOT NULL,
    title text NOT NULL,
    code text NOT NULL,
    "departmentId" uuid NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL,
    description text,
    status text DEFAULT 'ACTIVE'::text NOT NULL
);


ALTER TABLE public."Designation" OWNER TO postgres;

--
-- Name: EmailOutbox; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."EmailOutbox" (
    id uuid NOT NULL,
    "to" text NOT NULL,
    subject text NOT NULL,
    html text NOT NULL,
    text text,
    status public."EmailOutboxStatus" DEFAULT 'PENDING'::public."EmailOutboxStatus" NOT NULL,
    "retryCount" integer DEFAULT 0 NOT NULL,
    "maxRetries" integer DEFAULT 3 NOT NULL,
    "lastError" text,
    "idempotencyKey" text,
    "sentAt" timestamp(3) without time zone,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."EmailOutbox" OWNER TO postgres;

--
-- Name: EmailTemplate; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."EmailTemplate" (
    id uuid NOT NULL,
    name text NOT NULL,
    "eventKey" text NOT NULL,
    category text DEFAULT 'SYSTEM'::text NOT NULL,
    subject text NOT NULL,
    "htmlBody" text NOT NULL,
    "plainText" text,
    "dynamicVariables" jsonb NOT NULL,
    "isActive" boolean DEFAULT true NOT NULL,
    version integer DEFAULT 1 NOT NULL,
    description text,
    "updatedBy" uuid,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."EmailTemplate" OWNER TO postgres;

--
-- Name: Employee; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Employee" (
    id uuid NOT NULL,
    "userId" uuid NOT NULL,
    "employeeCode" text NOT NULL,
    "departmentId" uuid,
    "designationId" uuid,
    "managerId" uuid,
    "employmentType" public."EmploymentType" DEFAULT 'FULL_TIME'::public."EmploymentType" NOT NULL,
    status public."EmploymentStatus" DEFAULT 'ACTIVE'::public."EmploymentStatus" NOT NULL,
    "dateOfJoining" timestamp(3) without time zone NOT NULL,
    "dateOfLeaving" timestamp(3) without time zone,
    phone text,
    address text,
    "emergencyContact" text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."Employee" OWNER TO postgres;

--
-- Name: EmployeeDocument; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."EmployeeDocument" (
    id uuid NOT NULL,
    "employeeId" uuid NOT NULL,
    title text NOT NULL,
    "documentType" text,
    "fileUrl" text NOT NULL,
    "fileSize" integer,
    "uploadedBy" uuid,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL,
    description text,
    "expiryDate" timestamp(3) without time zone
);


ALTER TABLE public."EmployeeDocument" OWNER TO postgres;

--
-- Name: EmployeeRequest; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."EmployeeRequest" (
    id uuid NOT NULL,
    "requestNo" text NOT NULL,
    "employeeId" uuid NOT NULL,
    type text NOT NULL,
    description text NOT NULL,
    status text DEFAULT 'PENDING'::text NOT NULL,
    "reviewerId" uuid,
    comments text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."EmployeeRequest" OWNER TO postgres;

--
-- Name: Expense; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Expense" (
    id uuid NOT NULL,
    "expenseNo" text NOT NULL,
    title text NOT NULL,
    category text NOT NULL,
    amount numeric(15,2) NOT NULL,
    "projectId" uuid,
    status public."ExpenseStatus" DEFAULT 'PENDING'::public."ExpenseStatus" NOT NULL,
    "receiptUrl" text,
    "expenseDate" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "createdById" uuid,
    "approvedById" uuid,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL,
    description text,
    "gstAmount" numeric(15,2) DEFAULT 0.00 NOT NULL,
    "gstRate" numeric(5,2) DEFAULT 0.00 NOT NULL,
    "paymentMethod" text DEFAULT 'BANK_TRANSFER'::text NOT NULL,
    "paymentRef" text,
    "rejectionReason" text,
    "totalAmount" numeric(15,2) NOT NULL,
    "vendorGstin" text,
    "vendorName" text
);


ALTER TABLE public."Expense" OWNER TO postgres;

--
-- Name: Holiday; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Holiday" (
    id uuid NOT NULL,
    name text NOT NULL,
    date date NOT NULL,
    type text DEFAULT 'NATIONAL'::text NOT NULL,
    description text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."Holiday" OWNER TO postgres;

--
-- Name: Invoice; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Invoice" (
    id uuid NOT NULL,
    "invoiceNo" text NOT NULL,
    "clientId" uuid NOT NULL,
    "projectId" uuid,
    status public."InvoiceStatus" DEFAULT 'DRAFT'::public."InvoiceStatus" NOT NULL,
    "issueDate" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "dueDate" timestamp(3) without time zone NOT NULL,
    subtotal numeric(15,2) DEFAULT 0.00 NOT NULL,
    "discountRate" numeric(5,2) DEFAULT 0.00 NOT NULL,
    discount numeric(15,2) DEFAULT 0.00 NOT NULL,
    "taxRate" numeric(5,2) DEFAULT 18.00 NOT NULL,
    "taxAmount" numeric(15,2) DEFAULT 0.00 NOT NULL,
    "totalAmount" numeric(15,2) DEFAULT 0.00 NOT NULL,
    "paidAmount" numeric(15,2) DEFAULT 0.00 NOT NULL,
    "pdfUrl" text,
    terms text,
    notes text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL,
    "billingAddress" text,
    "cancelReason" text,
    "cancelledAt" timestamp(3) without time zone,
    "cgstAmount" numeric(15,2) DEFAULT 0.00 NOT NULL,
    "clientGstin" text,
    "creditNoteAmount" numeric(15,2) DEFAULT 0.00 NOT NULL,
    "igstAmount" numeric(15,2) DEFAULT 0.00 NOT NULL,
    "placeOfSupply" text DEFAULT 'Within State'::text,
    "sentAt" timestamp(3) without time zone,
    "sgstAmount" numeric(15,2) DEFAULT 0.00 NOT NULL
);


ALTER TABLE public."Invoice" OWNER TO postgres;

--
-- Name: InvoiceItem; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."InvoiceItem" (
    id uuid NOT NULL,
    "invoiceId" uuid NOT NULL,
    description text NOT NULL,
    quantity integer DEFAULT 1 NOT NULL,
    "unitPrice" numeric(15,2) NOT NULL,
    "totalPrice" numeric(15,2) NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL,
    discount numeric(15,2) DEFAULT 0.00 NOT NULL,
    "hsnSac" text,
    "taxRate" numeric(5,2) DEFAULT 18.00 NOT NULL,
    "taxableAmount" numeric(15,2) DEFAULT 0.00 NOT NULL,
    unit text DEFAULT 'unit'::text
);


ALTER TABLE public."InvoiceItem" OWNER TO postgres;

--
-- Name: Lead; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Lead" (
    id uuid NOT NULL,
    title text NOT NULL,
    "companyName" text,
    "contactName" text NOT NULL,
    email text NOT NULL,
    phone text,
    "alternatePhone" text,
    "alternateEmail" text,
    status public."LeadStatus" DEFAULT 'NEW'::public."LeadStatus" NOT NULL,
    source text,
    "estimatedValue" numeric(15,2),
    notes text,
    "followUpDate" timestamp(3) without time zone,
    "assignedToId" uuid,
    "convertedClientId" uuid,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."Lead" OWNER TO postgres;

--
-- Name: LeaveRequest; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."LeaveRequest" (
    id uuid NOT NULL,
    "employeeId" uuid NOT NULL,
    "leaveTypeId" uuid NOT NULL,
    "startDate" date NOT NULL,
    "endDate" date NOT NULL,
    "totalDays" numeric(4,1) NOT NULL,
    reason text NOT NULL,
    status public."LeaveStatus" DEFAULT 'PENDING'::public."LeaveStatus" NOT NULL,
    "approvedById" uuid,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL,
    "approvalRemarks" text,
    "approvedAt" timestamp(3) without time zone
);


ALTER TABLE public."LeaveRequest" OWNER TO postgres;

--
-- Name: LeaveType; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."LeaveType" (
    id uuid NOT NULL,
    name text NOT NULL,
    "daysAllowed" integer DEFAULT 0 NOT NULL,
    "isPaid" boolean DEFAULT true NOT NULL,
    description text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."LeaveType" OWNER TO postgres;

--
-- Name: MessageReaction; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."MessageReaction" (
    id uuid NOT NULL,
    "messageId" uuid NOT NULL,
    "userId" uuid NOT NULL,
    emoji text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public."MessageReaction" OWNER TO postgres;

--
-- Name: MessageReadReceipt; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."MessageReadReceipt" (
    id uuid NOT NULL,
    "messageId" uuid NOT NULL,
    "userId" uuid NOT NULL,
    "readAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public."MessageReadReceipt" OWNER TO postgres;

--
-- Name: Notification; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Notification" (
    id uuid NOT NULL,
    "userId" uuid NOT NULL,
    title text NOT NULL,
    message text NOT NULL,
    type public."NotificationType" DEFAULT 'INFO'::public."NotificationType" NOT NULL,
    "isRead" boolean DEFAULT false NOT NULL,
    "linkUrl" text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL,
    category text DEFAULT 'SYSTEM'::text,
    metadata jsonb
);


ALTER TABLE public."Notification" OWNER TO postgres;

--
-- Name: NotificationEventLog; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."NotificationEventLog" (
    id uuid NOT NULL,
    "eventKey" text NOT NULL,
    "templateId" uuid,
    "recipientEmail" text NOT NULL,
    "recipientName" text,
    "userId" uuid,
    subject text NOT NULL,
    "triggerSource" text,
    status text DEFAULT 'QUEUED'::text NOT NULL,
    "retryCount" integer DEFAULT 0 NOT NULL,
    "errorMessage" text,
    metadata jsonb,
    "idempotencyKey" text,
    "sentAt" timestamp(3) without time zone,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."NotificationEventLog" OWNER TO postgres;

--
-- Name: NotificationPreference; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."NotificationPreference" (
    id uuid NOT NULL,
    "userId" uuid NOT NULL,
    "inAppEnabled" boolean DEFAULT true NOT NULL,
    "emailEnabled" boolean DEFAULT true NOT NULL,
    "chatEmailEnabled" boolean DEFAULT false NOT NULL,
    "projectUpdatesEnabled" boolean DEFAULT true NOT NULL,
    "taskRemindersEnabled" boolean DEFAULT true NOT NULL,
    "leaveUpdatesEnabled" boolean DEFAULT true NOT NULL,
    "salaryUpdatesEnabled" boolean DEFAULT true NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."NotificationPreference" OWNER TO postgres;

--
-- Name: OtpCode; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."OtpCode" (
    id uuid NOT NULL,
    "userId" uuid NOT NULL,
    email text NOT NULL,
    "otpHash" text NOT NULL,
    "expiresAt" timestamp(3) without time zone NOT NULL,
    "isUsed" boolean DEFAULT false NOT NULL,
    attempts integer DEFAULT 0 NOT NULL,
    "maxAttempts" integer DEFAULT 5 NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."OtpCode" OWNER TO postgres;

--
-- Name: Payment; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Payment" (
    id uuid NOT NULL,
    "paymentNumber" text NOT NULL,
    "clientId" uuid NOT NULL,
    type public."PaymentType" DEFAULT 'ADVANCE'::public."PaymentType" NOT NULL,
    amount numeric(15,2) NOT NULL,
    "allocatedAmount" numeric(15,2) DEFAULT 0.00 NOT NULL,
    "refundedAmount" numeric(15,2) DEFAULT 0.00 NOT NULL,
    "refundableBalance" numeric(15,2) DEFAULT 0.00 NOT NULL,
    "paymentMethod" public."PaymentMethod" DEFAULT 'BANK_TRANSFER'::public."PaymentMethod" NOT NULL,
    "referenceNumber" text,
    status public."PaymentStatus" DEFAULT 'COMPLETED'::public."PaymentStatus" NOT NULL,
    "paymentDate" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    notes text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."Payment" OWNER TO postgres;

--
-- Name: PaymentAllocation; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."PaymentAllocation" (
    id uuid NOT NULL,
    "paymentId" uuid NOT NULL,
    "invoiceId" uuid,
    "projectId" uuid,
    "milestoneId" uuid,
    amount numeric(15,2) NOT NULL,
    notes text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."PaymentAllocation" OWNER TO postgres;

--
-- Name: PaymentReceipt; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."PaymentReceipt" (
    id uuid NOT NULL,
    "receiptNumber" text NOT NULL,
    "paymentId" uuid NOT NULL,
    "receiptUrl" text,
    "issuedAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."PaymentReceipt" OWNER TO postgres;

--
-- Name: Payroll; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Payroll" (
    id uuid NOT NULL,
    "payrollNo" text NOT NULL,
    "employeeId" uuid NOT NULL,
    month integer NOT NULL,
    year integer NOT NULL,
    "basicSalary" numeric(15,2) NOT NULL,
    allowances numeric(15,2) DEFAULT 0.00 NOT NULL,
    deductions numeric(15,2) DEFAULT 0.00 NOT NULL,
    bonus numeric(15,2) DEFAULT 0.00 NOT NULL,
    "netSalary" numeric(15,2) NOT NULL,
    status public."PayrollStatus" DEFAULT 'DRAFT'::public."PayrollStatus" NOT NULL,
    "payslipUrl" text,
    "paymentDate" timestamp(3) without time zone,
    "paymentMethod" public."PaymentMethod" DEFAULT 'BANK_TRANSFER'::public."PaymentMethod" NOT NULL,
    remarks text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."Payroll" OWNER TO postgres;

--
-- Name: PinnedMessage; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."PinnedMessage" (
    id uuid NOT NULL,
    "conversationId" uuid NOT NULL,
    "messageId" uuid NOT NULL,
    "pinnedById" uuid NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public."PinnedMessage" OWNER TO postgres;

--
-- Name: Project; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Project" (
    id uuid NOT NULL,
    "projectCode" text NOT NULL,
    name text NOT NULL,
    description text,
    type public."ProjectType" DEFAULT 'FIXED'::public."ProjectType" NOT NULL,
    "clientId" uuid NOT NULL,
    "quotationId" uuid,
    "projectManagerId" uuid,
    status public."ProjectStatus" DEFAULT 'NEW'::public."ProjectStatus" NOT NULL,
    priority public."ProjectPriority" DEFAULT 'MEDIUM'::public."ProjectPriority" NOT NULL,
    "startDate" timestamp(3) without time zone,
    "endDate" timestamp(3) without time zone,
    "totalValue" numeric(15,2),
    budget numeric(15,2),
    "createdById" uuid,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."Project" OWNER TO postgres;

--
-- Name: ProjectAssignment; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."ProjectAssignment" (
    id uuid NOT NULL,
    "projectId" uuid NOT NULL,
    "employeeId" uuid NOT NULL,
    "projectTeamId" uuid,
    "assignedById" uuid,
    responsibility public."ProjectResponsibility" DEFAULT 'OTHER'::public."ProjectResponsibility" NOT NULL,
    description text,
    priority public."AssignmentPriority" DEFAULT 'MEDIUM'::public."AssignmentPriority" NOT NULL,
    status public."AssignmentStatus" DEFAULT 'ASSIGNED'::public."AssignmentStatus" NOT NULL,
    "assignedAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "expectedCompletionDate" timestamp(3) without time zone,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."ProjectAssignment" OWNER TO postgres;

--
-- Name: ProjectDocument; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."ProjectDocument" (
    id uuid NOT NULL,
    "projectId" uuid NOT NULL,
    title text NOT NULL,
    "fileUrl" text NOT NULL,
    "fileType" text,
    "fileSize" integer,
    "uploadedBy" uuid,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."ProjectDocument" OWNER TO postgres;

--
-- Name: ProjectMember; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."ProjectMember" (
    id uuid NOT NULL,
    "projectId" uuid NOT NULL,
    "employeeId" uuid NOT NULL,
    role public."ProjectMemberRole" DEFAULT 'MEMBER'::public."ProjectMemberRole" NOT NULL,
    "assignedAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."ProjectMember" OWNER TO postgres;

--
-- Name: ProjectMilestone; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."ProjectMilestone" (
    id uuid NOT NULL,
    "projectId" uuid NOT NULL,
    title text NOT NULL,
    description text,
    "dueDate" timestamp(3) without time zone,
    status public."MilestoneStatus" DEFAULT 'PENDING'::public."MilestoneStatus" NOT NULL,
    amount numeric(15,2),
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."ProjectMilestone" OWNER TO postgres;

--
-- Name: ProjectTeam; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."ProjectTeam" (
    id uuid NOT NULL,
    "projectId" uuid NOT NULL,
    "teamName" text NOT NULL,
    description text,
    "teamLeaderId" uuid NOT NULL,
    "startDate" timestamp(3) without time zone,
    "endDate" timestamp(3) without time zone,
    status public."TeamStatus" DEFAULT 'ACTIVE'::public."TeamStatus" NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."ProjectTeam" OWNER TO postgres;

--
-- Name: ProjectTeamMember; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."ProjectTeamMember" (
    id uuid NOT NULL,
    "projectTeamId" uuid NOT NULL,
    "employeeId" uuid NOT NULL,
    responsibility public."ProjectResponsibility" DEFAULT 'OTHER'::public."ProjectResponsibility" NOT NULL,
    "joinedAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    status text DEFAULT 'ACTIVE'::text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."ProjectTeamMember" OWNER TO postgres;

--
-- Name: Quotation; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Quotation" (
    id uuid NOT NULL,
    "quotationNo" text NOT NULL,
    "clientId" uuid,
    "leadId" uuid,
    status public."QuotationStatus" DEFAULT 'DRAFT'::public."QuotationStatus" NOT NULL,
    "issueDate" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "expiryDate" timestamp(3) without time zone NOT NULL,
    subtotal numeric(15,2) DEFAULT 0.00 NOT NULL,
    "discountRate" numeric(5,2) DEFAULT 0.00 NOT NULL,
    discount numeric(15,2) DEFAULT 0.00 NOT NULL,
    "taxRate" numeric(5,2) DEFAULT 18.00 NOT NULL,
    "taxAmount" numeric(15,2) DEFAULT 0.00 NOT NULL,
    "totalAmount" numeric(15,2) DEFAULT 0.00 NOT NULL,
    terms text,
    notes text,
    "pdfUrl" text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."Quotation" OWNER TO postgres;

--
-- Name: QuotationItem; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."QuotationItem" (
    id uuid NOT NULL,
    "quotationId" uuid NOT NULL,
    description text NOT NULL,
    quantity integer DEFAULT 1 NOT NULL,
    "unitPrice" numeric(15,2) NOT NULL,
    "totalPrice" numeric(15,2) NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."QuotationItem" OWNER TO postgres;

--
-- Name: RefreshToken; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."RefreshToken" (
    id uuid NOT NULL,
    token text NOT NULL,
    "userId" uuid NOT NULL,
    "isRevoked" boolean DEFAULT false NOT NULL,
    "expiresAt" timestamp(3) without time zone NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."RefreshToken" OWNER TO postgres;

--
-- Name: Refund; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Refund" (
    id uuid NOT NULL,
    "refundNumber" text NOT NULL,
    "paymentId" uuid NOT NULL,
    "clientId" uuid,
    "projectId" uuid,
    amount numeric(15,2) NOT NULL,
    reason text NOT NULL,
    status public."RefundStatus" DEFAULT 'REQUESTED'::public."RefundStatus" NOT NULL,
    "requestedById" uuid,
    "approvedById" uuid,
    "processedById" uuid,
    "rejectionReason" text,
    "transactionRef" text,
    "processedAt" timestamp(3) without time zone,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."Refund" OWNER TO postgres;

--
-- Name: SalaryStructure; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."SalaryStructure" (
    id uuid NOT NULL,
    "employeeId" uuid NOT NULL,
    "basicSalary" numeric(15,2) NOT NULL,
    hra numeric(15,2) DEFAULT 0.00 NOT NULL,
    "specialAllowance" numeric(15,2) DEFAULT 0.00 NOT NULL,
    "otherAllowances" numeric(15,2) DEFAULT 0.00 NOT NULL,
    "epfDeduction" numeric(15,2) DEFAULT 0.00 NOT NULL,
    "profTaxDeduction" numeric(15,2) DEFAULT 0.00 NOT NULL,
    "tdsDeduction" numeric(15,2) DEFAULT 0.00 NOT NULL,
    "effectiveFrom" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."SalaryStructure" OWNER TO postgres;

--
-- Name: ScheduledReport; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."ScheduledReport" (
    id uuid NOT NULL,
    title text NOT NULL,
    "reportType" text NOT NULL,
    frequency text NOT NULL,
    "dateRange" text DEFAULT 'THIS_MONTH'::text NOT NULL,
    "recipientEmail" text NOT NULL,
    "fileFormat" text DEFAULT 'CSV'::text NOT NULL,
    "isActive" boolean DEFAULT true NOT NULL,
    "lastRunAt" timestamp(3) without time zone,
    "nextRunAt" timestamp(3) without time zone,
    "lastStatus" text,
    "lastError" text,
    "createdById" uuid,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."ScheduledReport" OWNER TO postgres;

--
-- Name: Task; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Task" (
    id uuid NOT NULL,
    "taskCode" text NOT NULL,
    "projectId" uuid NOT NULL,
    "milestoneId" uuid,
    title text NOT NULL,
    description text,
    status public."TaskStatus" DEFAULT 'TODO'::public."TaskStatus" NOT NULL,
    priority public."TaskPriority" DEFAULT 'MEDIUM'::public."TaskPriority" NOT NULL,
    "dueDate" timestamp(3) without time zone,
    "estimatedHours" numeric(6,2),
    "actualHours" numeric(6,2),
    "assignedToId" uuid,
    "createdById" uuid,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."Task" OWNER TO postgres;

--
-- Name: TaskAttachment; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."TaskAttachment" (
    id uuid NOT NULL,
    "taskId" uuid NOT NULL,
    "fileName" text NOT NULL,
    "fileUrl" text NOT NULL,
    "fileType" text,
    "fileSize" integer,
    "uploadedBy" uuid,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."TaskAttachment" OWNER TO postgres;

--
-- Name: TaskComment; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."TaskComment" (
    id uuid NOT NULL,
    "taskId" uuid NOT NULL,
    "userId" uuid NOT NULL,
    comment text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."TaskComment" OWNER TO postgres;

--
-- Name: User; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."User" (
    id uuid NOT NULL,
    email text NOT NULL,
    "passwordHash" text NOT NULL,
    "firstName" text NOT NULL,
    "lastName" text NOT NULL,
    role public."UserRole" DEFAULT 'EMPLOYEE'::public."UserRole" NOT NULL,
    status public."UserStatus" DEFAULT 'ACTIVE'::public."UserStatus" NOT NULL,
    "avatarUrl" text,
    "lastLoginAt" timestamp(3) without time zone,
    "passwordResetToken" text,
    "passwordResetExpiry" timestamp(3) without time zone,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."User" OWNER TO postgres;

--
-- Name: WorkSchedule; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."WorkSchedule" (
    id uuid NOT NULL,
    name text NOT NULL,
    "startTime" text DEFAULT '09:00'::text NOT NULL,
    "endTime" text DEFAULT '18:00'::text NOT NULL,
    "gracePeriod" integer DEFAULT 15 NOT NULL,
    "breakMinutes" integer DEFAULT 60 NOT NULL,
    "workingDays" text DEFAULT 'Monday,Tuesday,Wednesday,Thursday,Friday'::text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."WorkSchedule" OWNER TO postgres;

--
-- Name: _prisma_migrations; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public._prisma_migrations (
    id character varying(36) NOT NULL,
    checksum character varying(64) NOT NULL,
    finished_at timestamp with time zone,
    migration_name character varying(255) NOT NULL,
    logs text,
    rolled_back_at timestamp with time zone,
    started_at timestamp with time zone DEFAULT now() NOT NULL,
    applied_steps_count integer DEFAULT 0 NOT NULL
);


ALTER TABLE public._prisma_migrations OWNER TO postgres;

--
-- Data for Name: ActivityLog; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."ActivityLog" (id, "userId", action, module, "recordId", details, "ipAddress", "userAgent", "createdAt") FROM stdin;
6221f3f9-11dc-48b2-8d07-91570f092156	32cf9232-4238-4ca4-bc47-882f49f06435	CEO_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	\N	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36	2026-11-10 09:11:41.165
1a81bcf4-5e92-477f-b1e1-ec76277015ad	32cf9232-4238-4ca4-bc47-882f49f06435	CEO_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	\N	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36	2026-11-10 10:04:00.799
59fed6b7-c259-401a-8c3e-e356c09e2cd6	32cf9232-4238-4ca4-bc47-882f49f06435	EMPLOYEE_CREATED	EMPLOYEE	d1c8cd6e-9808-4109-8f21-f55daf8aa6dd	{"email": "kingsrinivas66@gmail.com", "employeeCode": "EMP-0002"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36	2026-11-10 14:00:06.755
f536eb86-ad08-4be2-82d6-d0f0a6a807e2	32cf9232-4238-4ca4-bc47-882f49f06435	CEO_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	\N	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-22 12:14:06.094
97d72167-e9ed-4af6-8cfd-7c60231b5e28	32cf9232-4238-4ca4-bc47-882f49f06435	LEAD_CREATED	CRM	2876017d-69f3-4052-aadd-b49c5c2fd921	{"title": "Srini", "source": "Website", "contactName": "Srini"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-22 12:18:39.153
60de9dc4-d7f2-4abf-9e33-d1567515d929	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-22 12:40:27.872
4e214cfa-b5ab-4f28-a442-a066a1e5cbdd	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	USER_OTP_LOGIN	AUTH	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	{"role": "EMPLOYEE"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-22 12:42:07.545
c9aa6a95-74d8-453e-8a54-bd51e66d6876	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	USER_LOGOUT	AUTH	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	\N	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-22 12:47:25.382
5b9b7864-6857-4022-8779-a3f153e319a4	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-22 12:59:44.07
0653a30b-2ae1-4a16-98ff-076fb936f31e	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	USER_OTP_LOGIN	AUTH	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	{"role": "EMPLOYEE"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-22 13:02:15.935
822b8111-f12f-4dc6-9a63-3130cb8045d6	32cf9232-4238-4ca4-bc47-882f49f06435	USER_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	\N	::1	\N	2026-11-22 13:41:16.987
9bb1fb15-b772-435a-92f5-fb6f80480f6b	32cf9232-4238-4ca4-bc47-882f49f06435	USER_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	\N	::1	\N	2026-11-22 13:43:07.158
89ccb7b3-0f54-47dd-a8ce-f5074045b98c	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-22 13:44:58.707
b9a522f5-4ab4-4a2e-8304-f8e92442fe5f	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	USER_OTP_LOGIN	AUTH	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	{"role": "EMPLOYEE"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-22 13:45:53.116
455bb10f-c870-4e97-9506-693a3be0e7fb	32cf9232-4238-4ca4-bc47-882f49f06435	USER_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	\N	::1	\N	2026-11-22 14:01:48.638
e2ae421a-c7c7-4c59-9d25-9f4048a1f5e6	32cf9232-4238-4ca4-bc47-882f49f06435	USER_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	\N	::1	\N	2026-11-22 14:02:26.98
76ef127f-aefe-4fa1-8858-6e93eacceac4	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	USER_LOGOUT	AUTH	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	\N	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-22 14:11:49.062
92943653-5155-4761-b3f8-bc29232f2eef	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-22 14:12:26.572
8f195317-16e2-44dd-8c82-409b73105c9e	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	USER_OTP_LOGIN	AUTH	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	{"role": "EMPLOYEE"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-22 14:13:33.845
ee51dc97-f5a1-4d84-a8d4-8a4ea899ce43	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-22 15:50:53.027
73f016ef-558a-4108-9654-618430fa759d	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	USER_OTP_LOGIN	AUTH	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	{"role": "EMPLOYEE"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-22 15:52:07.986
a1cab389-08ac-4e7b-9519-4b605890195f	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-22 16:23:13.89
f5eb6895-2f1c-4ba9-a8e0-fb5942fcf0b6	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	USER_OTP_LOGIN	AUTH	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	{"role": "EMPLOYEE"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-22 16:23:41.795
4db50311-da7b-4231-bed0-7d06065a1ea2	32cf9232-4238-4ca4-bc47-882f49f06435	USER_STATUS_UPDATED_TO_INACTIVE	AUTH	3faa5db6-6004-4c5c-a870-a35e064d195d	{"newStatus": "INACTIVE", "targetUserId": "3faa5db6-6004-4c5c-a870-a35e064d195d"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-22 16:24:11.83
709e8c4d-0897-4af7-bce0-e04d68231e6e	32cf9232-4238-4ca4-bc47-882f49f06435	USER_STATUS_UPDATED_TO_INACTIVE	AUTH	5ce91cf6-c6bd-481c-b256-8b303ca2fa49	{"newStatus": "INACTIVE", "targetUserId": "5ce91cf6-c6bd-481c-b256-8b303ca2fa49"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-22 16:24:13.484
32789d1c-96cf-4836-9c87-8e83e9b9af3c	32cf9232-4238-4ca4-bc47-882f49f06435	USER_STATUS_UPDATED_TO_INACTIVE	AUTH	198f4ab4-f736-4cab-863f-d06d8013681a	{"newStatus": "INACTIVE", "targetUserId": "198f4ab4-f736-4cab-863f-d06d8013681a"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-22 16:24:14.802
b6e35beb-f1d9-4f75-a85a-67ac41bb4113	32cf9232-4238-4ca4-bc47-882f49f06435	USER_STATUS_UPDATED_TO_INACTIVE	AUTH	111a81fb-bc70-46e5-b4c9-a867c0162e94	{"newStatus": "INACTIVE", "targetUserId": "111a81fb-bc70-46e5-b4c9-a867c0162e94"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-22 16:24:15.814
b1c6d3fe-7617-4655-80da-21ca9d4e77ed	32cf9232-4238-4ca4-bc47-882f49f06435	USER_STATUS_UPDATED_TO_INACTIVE	AUTH	023b78c7-78ab-4b1b-911b-1ff1a2f37666	{"newStatus": "INACTIVE", "targetUserId": "023b78c7-78ab-4b1b-911b-1ff1a2f37666"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-22 16:24:16.526
4a0d773b-f155-46af-aa8a-33eed43d5075	32cf9232-4238-4ca4-bc47-882f49f06435	USER_STATUS_UPDATED_TO_INACTIVE	AUTH	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	{"newStatus": "INACTIVE", "targetUserId": "1a4ef62d-a1a9-40c1-9793-aaaaeb301c45"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-22 16:24:17.488
3a866c52-9fe4-4240-810b-b53cc91e9069	32cf9232-4238-4ca4-bc47-882f49f06435	USER_STATUS_UPDATED_TO_ACTIVE	AUTH	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	{"newStatus": "ACTIVE", "targetUserId": "1a4ef62d-a1a9-40c1-9793-aaaaeb301c45"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-22 16:24:28.557
cede217e-b0db-4b93-9c12-bf5830e1c6db	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-22 16:39:33.012
738f443f-3da7-4f11-b70d-fa728a5f3a70	32cf9232-4238-4ca4-bc47-882f49f06435	EMPLOYEE_CREATED	EMPLOYEE	378bf02a-548b-44a8-98f0-b77d77a05d8a	{"email": "sari@gmail.com", "employeeCode": "EMP-0003"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-22 16:41:02.492
1f097f50-dccf-4abc-ab46-8a4ad94ee869	0210658e-062d-4ac9-9577-9ec3a6649855	USER_OTP_LOGIN	AUTH	0210658e-062d-4ac9-9577-9ec3a6649855	{"role": "HR_MANAGER"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-22 16:41:32.454
ee35ef27-7868-436d-89f4-b02e56c695f9	0210658e-062d-4ac9-9577-9ec3a6649855	USER_OTP_LOGIN	AUTH	0210658e-062d-4ac9-9577-9ec3a6649855	{"role": "HR_MANAGER"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-22 16:51:33.385
1eb14e64-7266-47ac-adb6-ee61797dccc8	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 05:04:08.708
bdf3469d-9123-4ad5-9c09-3c7142244a0a	0210658e-062d-4ac9-9577-9ec3a6649855	USER_LOGOUT	AUTH	0210658e-062d-4ac9-9577-9ec3a6649855	\N	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 05:08:44.827
b100e5a1-b141-49ba-8fa2-f85e14d051c2	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 05:23:42.101
142b02f5-6246-485f-8903-334e88b388d9	0210658e-062d-4ac9-9577-9ec3a6649855	USER_OTP_LOGIN	AUTH	0210658e-062d-4ac9-9577-9ec3a6649855	{"role": "HR_MANAGER"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 05:48:24.535
ab9da6df-1331-48ec-bd45-ba972552f53a	0210658e-062d-4ac9-9577-9ec3a6649855	USER_OTP_LOGIN	AUTH	0210658e-062d-4ac9-9577-9ec3a6649855	{"role": "HR_MANAGER"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 06:11:47.996
b48b4f62-b244-4f54-be94-6ba2a52c4c52	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 06:13:07.427
fda878fd-53aa-4e33-9ee2-32ad1b6cd8ca	32cf9232-4238-4ca4-bc47-882f49f06435	USER_LOGOUT	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	\N	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 06:39:06.6
21831581-3277-45a8-bcc3-5c8221cfd490	0210658e-062d-4ac9-9577-9ec3a6649855	USER_OTP_LOGIN	AUTH	0210658e-062d-4ac9-9577-9ec3a6649855	{"role": "HR_MANAGER"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 06:39:34.408
ab16b46a-cefc-4222-b2e1-f733d3743663	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 09:20:52.676
6b0facdf-96cd-437b-956d-1e573f0b4d8b	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	USER_OTP_LOGIN	AUTH	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	{"role": "EMPLOYEE"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 09:23:20.909
f8c906cc-fd6a-47bd-bf81-2f81927c399f	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 10:58:56.192
c7afc577-3a07-44ad-949c-c42cd695b5aa	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 11:04:24.69
45182efc-4a09-4588-ae7d-5d74ac783ef0	0210658e-062d-4ac9-9577-9ec3a6649855	USER_OTP_LOGIN	AUTH	0210658e-062d-4ac9-9577-9ec3a6649855	{"role": "HR_MANAGER"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 11:10:12.56
c8facd67-5528-43c0-bf46-a28db3a22d84	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	USER_OTP_LOGIN	AUTH	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	{"role": "EMPLOYEE"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 11:11:53.333
b361b16e-ee4c-4f07-ae32-ec8048c138ad	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 11:59:54.036
5666391f-011e-48ca-96c3-0d8d84867a01	0210658e-062d-4ac9-9577-9ec3a6649855	USER_OTP_LOGIN	AUTH	0210658e-062d-4ac9-9577-9ec3a6649855	{"role": "HR_MANAGER"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 12:00:36.49
9a0be5d9-9740-4e13-b4ee-e1d34eb7c9a0	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	USER_OTP_LOGIN	AUTH	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	{"role": "EMPLOYEE"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 12:02:00.396
7db84b5b-f655-452a-99da-6cbaa0014762	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 12:42:51.394
0cac8ee9-7076-44cf-bb1e-1ebfafa8a4c0	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	USER_OTP_LOGIN	AUTH	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	{"role": "EMPLOYEE"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 13:10:41.766
195cb1a7-9728-4a72-9753-199bea3d77f4	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 14:43:06.003
4b60999e-1d58-4c50-a09e-84b547a472b1	0210658e-062d-4ac9-9577-9ec3a6649855	USER_OTP_LOGIN	AUTH	0210658e-062d-4ac9-9577-9ec3a6649855	{"role": "HR_MANAGER"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 15:19:53.165
10d524a0-583d-4bb0-aca8-ba639fb97ef5	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 15:20:26.922
a8df3813-f61a-44bc-9cf8-1ffaae76ea75	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	USER_OTP_LOGIN	AUTH	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	{"role": "EMPLOYEE"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 15:21:01.351
38c2ca91-149c-4340-8419-cdfc8799d7df	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	USER_OTP_LOGIN	AUTH	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	{"role": "EMPLOYEE"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 15:23:37.047
34c7dad5-09ab-42b3-b1fc-8dc46280342e	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 15:37:25.091
c740d696-d490-4198-bfe9-312757745556	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 15:53:22.582
54c2ad43-55bf-4b7a-baaf-f9bd18b7d9e9	0210658e-062d-4ac9-9577-9ec3a6649855	USER_OTP_LOGIN	AUTH	0210658e-062d-4ac9-9577-9ec3a6649855	{"role": "HR_MANAGER"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 15:53:59.707
a550b495-adc4-4514-8a0a-df1b3ab88581	32cf9232-4238-4ca4-bc47-882f49f06435	LEAD_CONVERTED_TO_CLIENT	CRM	2876017d-69f3-4052-aadd-b49c5c2fd921	{"clientId": "dfdad0fd-22ad-4380-b6d9-07edccd37005", "clientCode": "CLI-0001"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 16:04:50.329
bb5d066e-b093-49a7-bc0c-baa1b4e637c3	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 16:40:45.554
1a6a99c2-637e-4f29-8fbd-f16bd8876ea9	32cf9232-4238-4ca4-bc47-882f49f06435	PROJECT_CREATED	PROJECT	f111f6d2-a6fe-41f2-9fe3-98853a8c20e9	{"name": "Shop Website", "type": "FIXED", "projectCode": "PRJ-0001"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 17:55:20.961
30a83e77-fe24-47e3-9e49-e09ceb2a92f0	32cf9232-4238-4ca4-bc47-882f49f06435	TASK_CREATED	TASK	0f225220-1885-4007-82fb-1ed7b536c488	{"title": "Start this project", "taskCode": "TSK-0001", "projectId": "f111f6d2-a6fe-41f2-9fe3-98853a8c20e9"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 17:56:14.384
b2a525ed-0ede-461d-8322-8a8dc24c0a81	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	USER_OTP_LOGIN	AUTH	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	{"role": "EMPLOYEE"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 17:57:30.372
c7c39e41-ae3c-46ad-9b89-40e14035d621	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	TASK_UPDATED	TASK	0f225220-1885-4007-82fb-1ed7b536c488	\N	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 18:00:00.691
b6aebd2a-6a3e-452c-8d14-1d6cd2ee84d5	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	TASK_UPDATED	TASK	0f225220-1885-4007-82fb-1ed7b536c488	\N	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 18:00:03.082
bb840990-a2f8-40b5-8531-95409d252b73	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	TASK_UPDATED	TASK	0f225220-1885-4007-82fb-1ed7b536c488	\N	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 18:00:04.493
67c6f3aa-1954-44c8-87ed-50bb902f6702	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 18:16:35.641
1232203d-f3ba-4c1f-95c7-26e953ae17bb	32cf9232-4238-4ca4-bc47-882f49f06435	USER_LOGOUT	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	\N	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 18:17:04.743
228f2ab7-ba1a-49e3-89c7-44f3a7d51fec	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-23 18:17:51.452
3891f1ce-f977-4aaa-b3e5-08379182125e	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-24 06:44:15.1
7ae6414e-6ecf-45ea-ae7c-df2947fd1336	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	USER_OTP_LOGIN	AUTH	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	{"role": "EMPLOYEE"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-24 06:46:25.237
f4c48a94-1474-4f7b-b23f-a97ba1afd3b3	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-24 07:19:00.073
77736997-61d7-432d-9d6b-ae175170834f	32cf9232-4238-4ca4-bc47-882f49f06435	INVOICE_CREATED	ACCOUNTING	6c9fd1a3-abe5-4431-b1f0-cdd846669cef	{"status": "SENT", "invoiceNo": "INV-2026-0001", "totalAmount": 11800.0}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-24 08:28:03.338
5e9e9be6-9d72-4052-8962-033573653662	32cf9232-4238-4ca4-bc47-882f49f06435	EMPLOYEE_UPDATED	EMPLOYEE	378bf02a-548b-44a8-98f0-b77d77a05d8a	\N	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-24 08:57:53.319
e76ec49b-353d-4459-88d9-908fbba3a8eb	32cf9232-4238-4ca4-bc47-882f49f06435	PAYROLL_GENERATED	HRM	0ec70a89-6ed2-449d-8c0a-723663e3ea8b	{"netSalary": 25000.0, "payrollNo": "PAYROLL-2026-11-0001"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-24 09:01:25.153
c804887a-8cff-4a56-820b-d08ed905fe15	32cf9232-4238-4ca4-bc47-882f49f06435	PAYROLL_GENERATED	HRM	818ac38f-4caf-4a8b-bd10-b50bfd4d3a4f	{"netSalary": 25000.0, "payrollNo": "PAYROLL-2026-11-0002"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-24 09:12:05.202
798d088a-674f-4256-b790-5784e5db5526	32cf9232-4238-4ca4-bc47-882f49f06435	EMPLOYEE_CREATED	EMPLOYEE	b3767d0d-d1b7-46ce-9c96-3f36fb1252e7	{"email": "dhar@gmail.com", "employeeCode": "EMP-0004"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-24 14:42:43.681
c21b40ba-c3c7-4ed2-a4c9-f6b1257b9fa6	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	USER_OTP_LOGIN	AUTH	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	{"role": "EMPLOYEE"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-24 14:43:22.648
af61e020-08f5-4b92-affc-38397f4a59d3	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-24 15:10:54.146
753d2d56-1ce8-4b3a-9b48-fc1f9c753528	32cf9232-4238-4ca4-bc47-882f49f06435	EMPLOYEE_UPDATED	EMPLOYEE	b3767d0d-d1b7-46ce-9c96-3f36fb1252e7	\N	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-24 15:12:32.42
abf9b138-6bf3-4d2e-8876-b7a0f03b9b1c	32cf9232-4238-4ca4-bc47-882f49f06435	EMPLOYEE_UPDATED	EMPLOYEE	b3767d0d-d1b7-46ce-9c96-3f36fb1252e7	\N	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-24 15:23:57.48
d2f91592-b254-4fca-8d91-5eec74b49c43	32cf9232-4238-4ca4-bc47-882f49f06435	EMPLOYEE_UPDATED	EMPLOYEE	b3767d0d-d1b7-46ce-9c96-3f36fb1252e7	{"role": "FINANCE_MANAGER"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-24 15:27:51.151
488e5678-8324-4dc1-8152-f327edec33fa	32cf9232-4238-4ca4-bc47-882f49f06435	EMPLOYEE_UPDATED	EMPLOYEE	b3767d0d-d1b7-46ce-9c96-3f36fb1252e7	{"role": "FINANCE_MANAGER"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-24 15:27:55.765
b15e4a97-c73f-46b1-8d01-fb864e2a1000	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	USER_OTP_LOGIN	AUTH	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	{"role": "FINANCE_MANAGER"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-24 15:28:37.805
bea49d90-8176-4035-a1fd-1f4fb0bc0c51	0210658e-062d-4ac9-9577-9ec3a6649855	USER_OTP_LOGIN	AUTH	0210658e-062d-4ac9-9577-9ec3a6649855	{"role": "HR_MANAGER"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-24 15:41:23.881
6cfa571f-ea83-4918-bed0-cd75ec356101	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-24 15:50:01.951
ff4fdd15-7863-4f31-bca3-2d164f93d4e0	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	USER_OTP_LOGIN	AUTH	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	{"role": "FINANCE_MANAGER"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-24 15:50:57.912
9fc4fd9f-2ca4-4081-a531-0f4353d62503	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	USER_OTP_LOGIN	AUTH	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	{"role": "EMPLOYEE"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-24 15:53:43.371
c8d05b16-bad2-45e1-9eca-f8c1eb2d4ba3	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-24 16:13:55.074
ac3cf750-8350-4a6f-859b-89e0bc0a1a82	0210658e-062d-4ac9-9577-9ec3a6649855	USER_OTP_LOGIN	AUTH	0210658e-062d-4ac9-9577-9ec3a6649855	{"role": "HR_MANAGER"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-24 16:47:44.42
52f405ff-eaf5-4572-89ea-776773c2055f	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-24 17:00:06.324
1f1f5979-2a61-4c14-b4b4-711003ec815b	32cf9232-4238-4ca4-bc47-882f49f06435	USER_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	\N	::1	node	2026-11-24 17:29:37.786
50d83289-b5bc-4d25-9672-d85dfc956ba3	32cf9232-4238-4ca4-bc47-882f49f06435	USER_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	\N	::1	node	2026-11-24 17:31:42.617
d3df852b-5168-48e3-8242-11ab9c44f734	32cf9232-4238-4ca4-bc47-882f49f06435	USER_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	\N	::1	node	2026-11-24 17:34:20.885
83b9fba6-810b-44a2-a7ca-594c13b6de94	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-24 17:38:59.217
c65278c2-135d-4bc2-8a80-f76b7a9a8d32	32cf9232-4238-4ca4-bc47-882f49f06435	PAYROLL_GENERATED	HRM	caab6bb6-d67a-458a-b71e-fc851f9f6ebc	{"netSalary": 18000.0, "payrollNo": "PAYROLL-2026-11-0001"}	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-24 18:19:36.679
03bffd33-0064-42af-8fb9-86b0251c5c14	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-25 04:59:30.321
01453ea7-3e2f-45b8-b1fb-337e6e71d9bb	32cf9232-4238-4ca4-bc47-882f49f06435	PAYMENT_RECORDED	FINANCE	98f6da8a-ee5e-408f-94c6-3278bb66819a	{"type": "ADVANCE", "amount": 5000.0, "paymentNumber": "PAY-0001"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-25 05:44:12.692
3fbe488c-4b6b-4b7b-86eb-2164431d694c	32cf9232-4238-4ca4-bc47-882f49f06435	REFUND_REQUESTED	REFUND	e8414adb-2d03-4d73-9c1c-f5aa94c60630	{"amount": 2000.0, "refundNumber": "REF-0001"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-25 05:45:12.733
cc22d018-83fa-4abf-8ad2-af7f59a19db9	96be0076-20a1-4dd6-b506-6694df05eb3d	USER_OTP_LOGIN	AUTH	96be0076-20a1-4dd6-b506-6694df05eb3d	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-25 07:55:08.138
f9f61b8c-f0ce-4656-b96b-c5a3d4cc57ba	96be0076-20a1-4dd6-b506-6694df05eb3d	EXPENSE_SUBMITTED	ACCOUNTING	4cb7fffc-7389-41df-a311-b193ad0a2d9d	{"amount": 1000.0, "category": "Software & Subscriptions", "expenseNo": "EXP-2026-0001"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-25 07:57:48.605
9812e434-b213-4db5-bb4b-3fccc97c03b0	96be0076-20a1-4dd6-b506-6694df05eb3d	EXPENSE_APPROVED	ACCOUNTING	4cb7fffc-7389-41df-a311-b193ad0a2d9d	{"status": "APPROVED"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-25 07:57:59.872
ed2d2539-fc5a-4eec-ae4c-f2013b50bfe2	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-25 08:15:21.675
5c7562b6-6354-446b-8055-9ef4ddf38aee	32cf9232-4238-4ca4-bc47-882f49f06435	CLIENT_DOCUMENT_UPLOADED	CRM	dfdad0fd-22ad-4380-b6d9-07edccd37005	{"title": "doc", "filename": "1795594905456-d244cded-81a6-48b2-bff5-7a83f8d01833.pdf"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-25 08:21:45.497
9750111e-9246-4d98-8420-b6a66f25330e	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-25 10:33:40.753
14a9494b-fddc-488f-8387-f5de014596fd	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	USER_OTP_LOGIN	AUTH	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	{"role": "EMPLOYEE"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-25 10:50:45.39
fe903f92-b462-4553-8ae5-eae854bfec61	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	USER_OTP_LOGIN	AUTH	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	{"role": "EMPLOYEE"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-25 10:56:29.537
57f46838-4d84-4e10-a618-6a62cb8a0d21	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	USER_OTP_LOGIN	AUTH	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	{"role": "EMPLOYEE"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-25 11:09:26.713
84652075-d6e1-4613-89c1-53ccc5bdf162	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-25 11:10:29.785
959f30cc-59d2-4e2b-9cf7-6032b9d8c9fc	32cf9232-4238-4ca4-bc47-882f49f06435	EMPLOYEE_CREATED	EMPLOYEE	f47acd36-440e-489f-9e50-1cf25ddf0a25	{"role": "TEAM_LEADER", "email": "siva@gmail.com", "employeeCode": "EMP-0006"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-25 11:16:39.149
368179ef-2064-447d-bc61-f8d3a43eee96	4f756241-156b-4b41-adea-23ce7d815d03	USER_OTP_LOGIN	AUTH	4f756241-156b-4b41-adea-23ce7d815d03	{"role": "TEAM_LEADER"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-25 11:17:22.864
3d26c10f-c3c9-4476-8ca9-c7ab096aa221	4f756241-156b-4b41-adea-23ce7d815d03	USER_OTP_LOGIN	AUTH	4f756241-156b-4b41-adea-23ce7d815d03	{"role": "TEAM_LEADER"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-25 11:44:38.112
24983f62-8066-4d60-9279-2e1f77bfcb1d	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-25 12:58:36.225
e19b13c8-43a7-4f88-8b3d-1e7190bfe506	32cf9232-4238-4ca4-bc47-882f49f06435	EMPLOYEE_CREATED	EMPLOYEE	f988fea3-06e2-45c6-911a-e9693c01f4ec	{"role": "PROJECT_MANAGER", "email": "ram@gmail.com", "employeeCode": "EMP-0007"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-25 13:00:43.925
77f95d9f-19a4-4647-9b86-0a724f823632	b48e4f26-3b49-4804-a018-05058fedc58f	USER_OTP_LOGIN	AUTH	b48e4f26-3b49-4804-a018-05058fedc58f	{"role": "PROJECT_MANAGER"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-25 13:08:31.614
d2c1dcbe-ddc9-495b-831b-9e62520514c7	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-25 15:19:15.98
5ec7cd67-d6d9-4802-bce3-7ca5e5ca6367	0210658e-062d-4ac9-9577-9ec3a6649855	USER_OTP_LOGIN	AUTH	0210658e-062d-4ac9-9577-9ec3a6649855	{"role": "HR_MANAGER"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-25 15:20:02.492
b286eb45-c320-4eb8-a6cb-2e2ea98eda0e	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	USER_OTP_LOGIN	AUTH	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	{"role": "FINANCE_MANAGER"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-25 15:21:04.142
767a4482-7059-423f-88ac-7c5bdaebf78d	b48e4f26-3b49-4804-a018-05058fedc58f	USER_OTP_LOGIN	AUTH	b48e4f26-3b49-4804-a018-05058fedc58f	{"role": "PROJECT_MANAGER"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-25 15:21:57.057
b30aca62-9537-4630-b91f-2c47b3e4c4e6	4f756241-156b-4b41-adea-23ce7d815d03	USER_OTP_LOGIN	AUTH	4f756241-156b-4b41-adea-23ce7d815d03	{"role": "TEAM_LEADER"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-25 15:22:33.643
e8ff532c-9b16-4157-b876-0d35dc87708f	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	USER_OTP_LOGIN	AUTH	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	{"role": "EMPLOYEE"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-25 15:23:04.827
0b674e42-a40b-4d99-9a0b-c63883458812	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	USER_OTP_LOGIN	AUTH	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	{"role": "EMPLOYEE"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-25 15:48:42.362
93a2727f-401d-4217-9d99-e64fd257a25e	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	EXPENSE_RECORDED	FINANCE	461b8108-8b37-433d-bccb-5bedb0773c97	{"amount": 150.0, "category": "TRAVEL", "expenseNo": "EXP-0002"}	::ffff:127.0.0.1	node	2026-11-25 16:26:14.608
ccf90693-9440-4861-a8a7-76b312f93cd9	0210658e-062d-4ac9-9577-9ec3a6649855	USER_OTP_LOGIN	AUTH	0210658e-062d-4ac9-9577-9ec3a6649855	{"role": "HR_MANAGER"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-25 17:15:16.107
2057b7c4-e2d2-4ac1-ab49-6db7632fdaca	0210658e-062d-4ac9-9577-9ec3a6649855	EXPENSE_APPROVED	FINANCE	461b8108-8b37-433d-bccb-5bedb0773c97	{"status": "APPROVED"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-25 17:15:34.578
6a1100a5-6083-4f49-bf9b-4312080ef5b4	0210658e-062d-4ac9-9577-9ec3a6649855	USER_LOGOUT	AUTH	0210658e-062d-4ac9-9577-9ec3a6649855	\N	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-25 17:15:51.506
143e4d10-10c7-4dd9-8872-95901474e769	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	USER_OTP_LOGIN	AUTH	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	{"role": "EMPLOYEE"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-25 17:16:32.234
c6b2adc8-bd4b-45d0-a703-984e45efbcce	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	USER_OTP_LOGIN	AUTH	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	{"role": "EMPLOYEE"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-26 06:08:38.652
28c84048-bedb-42e9-8534-3ab624eac0ac	4f756241-156b-4b41-adea-23ce7d815d03	USER_OTP_LOGIN	AUTH	4f756241-156b-4b41-adea-23ce7d815d03	{"role": "TEAM_LEADER"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-26 07:02:55.017
7cb50496-12c8-41c0-992b-ce7114206e3e	4f756241-156b-4b41-adea-23ce7d815d03	USER_LOGOUT	AUTH	4f756241-156b-4b41-adea-23ce7d815d03	\N	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-26 07:26:37.07
a4c049ff-fa29-44ec-a9c2-dadb282e762e	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	USER_OTP_LOGIN	AUTH	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	{"role": "EMPLOYEE"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-26 07:27:34.049
c41243c3-8e6f-486e-b41d-18a473c7bec5	4f756241-156b-4b41-adea-23ce7d815d03	USER_LOGOUT	AUTH	4f756241-156b-4b41-adea-23ce7d815d03	\N	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-26 07:27:47.082
11048883-f0f6-4f98-ace2-f767beca9d15	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	USER_OTP_LOGIN	AUTH	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	{"role": "EMPLOYEE"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-26 07:28:27.842
d9959ad6-ac7e-4618-9087-8880be9631af	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	TASK_UPDATED	TASK	0f225220-1885-4007-82fb-1ed7b536c488	\N	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-26 07:30:03.502
1ce76d0f-08ec-4cb1-85d8-13b1ab91a620	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-26 07:43:20.91
7cd4667f-76bf-41ce-98ce-3593e2abfa49	4f756241-156b-4b41-adea-23ce7d815d03	USER_OTP_LOGIN	AUTH	4f756241-156b-4b41-adea-23ce7d815d03	{"role": "TEAM_LEADER"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-26 08:14:50.164
6956b423-faa8-4b8c-94da-7f5a83e2a9d8	32cf9232-4238-4ca4-bc47-882f49f06435	USER_OTP_LOGIN	AUTH	32cf9232-4238-4ca4-bc47-882f49f06435	{"role": "CEO"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-26 08:51:00.237
9ffb6f83-c082-479d-89a6-1520724f6618	0210658e-062d-4ac9-9577-9ec3a6649855	USER_OTP_LOGIN	AUTH	0210658e-062d-4ac9-9577-9ec3a6649855	{"role": "HR_MANAGER"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-26 08:52:11.358
3f11f45a-e49b-463e-84d5-8cd6941ebbaa	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	USER_OTP_LOGIN	AUTH	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	{"role": "FINANCE_MANAGER"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-26 09:29:51.665
bfd6260c-3946-4776-9c15-c5e88e8294cb	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	EXPENSE_SUBMITTED	ACCOUNTING	837e67ab-6026-4942-8ba5-b61f23a19be2	{"amount": 10000.0, "category": "Software & Subscriptions", "expenseNo": "EXP-2026-0003"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-26 09:30:58.754
347064ba-934b-460f-ae54-dcc605d16d9d	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	EXPENSE_APPROVED	ACCOUNTING	837e67ab-6026-4942-8ba5-b61f23a19be2	{"status": "APPROVED"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-26 09:31:08.002
a085265d-aa37-4d42-8cdb-085a6a3a14c6	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	EXPENSE_RECORDED	FINANCE	60f74640-7d7d-49f4-8dfd-3375e7fa4b5c	{"amount": 10.0, "category": "TRAVEL", "expenseNo": "EXP-0004"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-26 09:32:42.241
dd01200c-8282-4a24-b45f-9d3f8fed9de0	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	EXPENSE_APPROVED	FINANCE	60f74640-7d7d-49f4-8dfd-3375e7fa4b5c	{"status": "APPROVED"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-26 09:32:48.145
69caba9a-5689-450b-9dc7-ed974e01675a	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	EXPENSE_SUBMITTED	ACCOUNTING	4812b5d8-8953-4c22-a4d1-6912b376f449	{"amount": 1000.0, "category": "Software & Subscriptions", "expenseNo": "EXP-2026-0005"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-26 09:42:14.085
9a1e302d-3567-42ed-87c3-89629a816de6	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	EXPENSE_APPROVED	ACCOUNTING	4812b5d8-8953-4c22-a4d1-6912b376f449	{"status": "APPROVED"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-26 09:42:20.566
52bed449-5a3c-41dd-8745-5360ee16e708	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	PAYROLL_GENERATED	HRM	84f1dec9-829d-4a08-8ee2-391c2c941d5e	{"netSalary": 1000.0, "payrollNo": "PAYROLL-2026-11-0002"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-26 09:43:59.156
628d3998-3b2c-430b-9299-5bc3cc40d617	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	PAYMENT_RECORDED	FINANCE	bc897eca-37f1-423f-8670-a65ec761642d	{"type": "ADVANCE", "amount": 11.0, "paymentNumber": "PAY-0002"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-26 09:44:21.608
563bf9bc-8d57-42fd-9255-bc0bcf8025de	b48e4f26-3b49-4804-a018-05058fedc58f	USER_OTP_LOGIN	AUTH	b48e4f26-3b49-4804-a018-05058fedc58f	{"role": "PROJECT_MANAGER"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-26 09:46:45.59
90f8c783-2bbf-4c52-85fa-690b8d8f6883	b48e4f26-3b49-4804-a018-05058fedc58f	CLIENT_REGISTERED	CRM	07e1f373-77a8-45c8-bd63-ae060d83ba6e	{"clientCode": "CLI-0002", "companyName": "dklekd"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-26 09:55:05.367
c1fea350-0bf8-44c7-b1eb-0a15093ece72	b48e4f26-3b49-4804-a018-05058fedc58f	EXPENSE_RECORDED	FINANCE	4d2c0484-1a4e-4601-b2ac-7142277e93a9	{"amount": 1.0, "category": "TRAVEL", "expenseNo": "EXP-0006"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-26 09:55:38.611
ba492165-51c5-422f-86f7-532affe9ac82	4f756241-156b-4b41-adea-23ce7d815d03	USER_OTP_LOGIN	AUTH	4f756241-156b-4b41-adea-23ce7d815d03	{"role": "TEAM_LEADER"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-26 09:56:54.441
d329aa4f-fb0e-4b60-bdcf-69438ed56787	4f756241-156b-4b41-adea-23ce7d815d03	PROJECT_CREATED	PROJECT	5dc2833a-abe7-4ac2-b77a-38390552c17f	{"name": "efwefewf", "type": "FIXED", "projectCode": "PRJ-0002"}	::1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	2026-11-26 10:34:25.537
\.


--
-- Data for Name: Announcement; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Announcement" (id, title, content, "isPublished", "createdById", "createdAt", "updatedAt") FROM stdin;
fbcbc881-b57f-48f2-bb20-ea16be09d631	testing tmrw is monday	tmrw is monday guys	t	32cf9232-4238-4ca4-bc47-882f49f06435	2026-11-22 16:46:52.373	2026-11-22 16:46:52.373
\.


--
-- Data for Name: Attendance; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Attendance" (id, "employeeId", date, "checkIn", "checkOut", "totalHours", status, latitude, longitude, location, remarks, "createdAt", "updatedAt", "breakEnd", "breakStart", "lunchEnd", "lunchStart", "totalBreakMinutes", "totalLunchMinutes") FROM stdin;
f62d5081-f347-4628-9e0c-31e8aa65eea7	d1c8cd6e-9808-4109-8f21-f55daf8aa6dd	2026-11-22	2026-11-22 16:13:53.725	2026-11-22 16:15:03.842	0.00	HALF_DAY	\N	\N	Web Client Portal	\N	2026-11-22 16:13:53.726	2026-11-22 16:15:03.844	2026-11-22 16:14:32.213	2026-11-22 16:14:10.263	2026-11-22 16:14:57.395	2026-11-22 16:14:37.233	1	1
c4a42ea8-1916-4bf6-a26d-2e5d11660229	378bf02a-548b-44a8-98f0-b77d77a05d8a	2026-11-23	2026-11-23 05:04:47.02	2026-11-23 05:58:05.898	0.89	HALF_DAY	\N	\N	Web Client Portal	\N	2026-11-23 05:04:47.021	2026-11-23 05:58:05.902	\N	\N	\N	\N	0	0
ee85889e-1f27-4266-b112-7b0cfc113b41	d1c8cd6e-9808-4109-8f21-f55daf8aa6dd	2026-11-23	2026-11-23 09:26:27.351	\N	\N	LATE	\N	\N	Web Client Portal	\N	2026-11-23 09:26:27.352	2026-11-23 09:26:27.352	\N	\N	\N	\N	0	0
e655b61a-1047-4e17-8459-7e3078c010e6	b3767d0d-d1b7-46ce-9c96-3f36fb1252e7	2026-11-24	2026-11-24 15:42:22.299	2026-11-24 15:51:36.569	0.14	HALF_DAY	\N	\N	Web Client Portal	\N	2026-11-24 15:42:22.3	2026-11-24 15:51:36.601	2026-11-24 15:51:34.942	2026-11-24 15:51:32.031	\N	\N	1	0
a5ed1d12-4d20-4213-8b83-0387fc86dad7	d1c8cd6e-9808-4109-8f21-f55daf8aa6dd	2026-11-26	2026-11-26 06:08:50.643	\N	\N	LATE	\N	\N	\N	\N	2026-11-26 06:08:50.645	2026-11-26 06:08:50.645	\N	\N	\N	\N	0	0
df572928-404f-4ad5-91b9-20f5e9d96795	f47acd36-440e-489f-9e50-1cf25ddf0a25	2026-11-26	2026-11-26 07:04:14.617	\N	\N	LATE	\N	\N	Web Client Portal	\N	2026-11-26 07:04:14.62	2026-11-26 07:04:14.62	\N	\N	\N	\N	0	0
24578cbb-1879-418e-a263-2e8e2e9ddbb5	378bf02a-548b-44a8-98f0-b77d77a05d8a	2026-11-26	2026-11-26 08:53:05.506	\N	\N	LATE	\N	\N	Web Client Portal	\N	2026-11-26 08:53:05.508	2026-11-26 08:53:05.508	\N	\N	\N	\N	0	0
ce03abd4-d769-4a41-9c4d-6da33074882c	b3767d0d-d1b7-46ce-9c96-3f36fb1252e7	2026-11-26	2026-11-26 09:30:12.88	\N	\N	LATE	\N	\N	Web Client Portal	\N	2026-11-26 09:30:12.881	2026-11-26 09:30:12.881	\N	\N	\N	\N	0	0
3e947cf0-e11d-4fee-836b-38a5d74a0ccb	f988fea3-06e2-45c6-911a-e9693c01f4ec	2026-11-26	2026-11-26 09:55:19.861	\N	\N	LATE	\N	\N	Web Client Portal	\N	2026-11-26 09:55:19.863	2026-11-26 09:55:19.863	\N	\N	\N	\N	0	0
\.


--
-- Data for Name: AttendanceBreak; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."AttendanceBreak" (id, "attendanceId", type, "startTime", "endTime", "durationMins", remarks, "createdAt", "updatedAt") FROM stdin;
71b46edd-aec7-4a11-bbaa-66fb641d7797	f62d5081-f347-4628-9e0c-31e8aa65eea7	BREAK	2026-11-22 16:14:10.263	2026-11-22 16:14:32.213	1	\N	2026-11-22 16:14:10.283	2026-11-22 16:14:32.215
27f27c11-3f23-4775-8d2a-396137b171c8	f62d5081-f347-4628-9e0c-31e8aa65eea7	LUNCH	2026-11-22 16:14:37.233	2026-11-22 16:14:57.395	1	\N	2026-11-22 16:14:37.235	2026-11-22 16:14:57.397
705b24b3-80a1-433c-9bb2-1fd112edf070	e655b61a-1047-4e17-8459-7e3078c010e6	BREAK	2026-11-24 15:51:32.031	2026-11-24 15:51:34.942	1	\N	2026-11-24 15:51:32.036	2026-11-24 15:51:34.944
\.


--
-- Data for Name: ChatAttachment; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."ChatAttachment" (id, "messageId", "fileName", "fileSize", "mimeType", "storagePath", duration, "createdAt") FROM stdin;
\.


--
-- Data for Name: ChatMessage; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."ChatMessage" (id, "conversationId", "senderId", "messageType", content, "replyToId", "isEdited", "deletedAt", "createdAt", "updatedAt") FROM stdin;
20300b1c-dbfa-4daf-a051-f44e5964611d	f0ea7c78-9b56-4dce-8e02-140f98ba4d1c	32cf9232-4238-4ca4-bc47-882f49f06435	TEXT	hi	\N	f	2026-11-26 08:51:18.637	2026-11-25 15:24:03.473	2026-11-26 08:51:18.638
7f16ce44-85ca-441f-b95f-e01e93a12f00	f0ea7c78-9b56-4dce-8e02-140f98ba4d1c	32cf9232-4238-4ca4-bc47-882f49f06435	TEXT	hi	\N	f	\N	2026-11-26 08:51:28.864	2026-11-26 08:51:28.864
\.


--
-- Data for Name: Client; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Client" (id, "companyName", "clientCode", email, "alternateEmail", phone, "alternatePhone", website, address, city, state, country, "postalCode", "taxNumber", status, notes, "createdAt", "updatedAt") FROM stdin;
dfdad0fd-22ad-4380-b6d9-07edccd37005	xyz	CLI-0001	sri@gmail.com	\N	1234567890	\N	\N	\N	\N	\N	\N	\N	\N	ACTIVE	nill	2026-11-23 16:04:50.292	2026-11-23 16:04:50.292
07e1f373-77a8-45c8-bd63-ae060d83ba6e	dklekd	CLI-0002	kefkwefl@gmail.com	\N	kl flkef	\N	\N	 l 	\N	\N	India	\N	\N	ACTIVE	\N	2026-11-26 09:55:05.348	2026-11-26 09:55:05.348
\.


--
-- Data for Name: ClientContact; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."ClientContact" (id, "clientId", "userId", name, email, phone, designation, "isPrimary", "createdAt", "updatedAt") FROM stdin;
6e698d21-bf05-41d7-84bb-975440c3ef34	dfdad0fd-22ad-4380-b6d9-07edccd37005	\N	Srini	sri@gmail.com	1234567890	\N	t	2026-11-23 16:04:50.3	2026-11-23 16:04:50.3
708c0d12-fc61-474b-9b0b-3aa9284f443d	07e1f373-77a8-45c8-bd63-ae060d83ba6e	\N	k dlew f		\N	Managing Director	t	2026-11-26 09:55:05.352	2026-11-26 09:55:05.352
\.


--
-- Data for Name: ClientDocument; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."ClientDocument" (id, "clientId", title, "fileUrl", "fileType", "fileSize", "uploadedBy", "createdAt", "updatedAt") FROM stdin;
922787ed-7f70-4e17-a050-1d649416bbeb	dfdad0fd-22ad-4380-b6d9-07edccd37005	doc	/uploads/1795594905456-d244cded-81a6-48b2-bff5-7a83f8d01833.pdf	application/pdf	61870	32cf9232-4238-4ca4-bc47-882f49f06435	2026-11-25 08:21:45.483	2026-11-25 08:21:45.483
\.


--
-- Data for Name: ClientOnboarding; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."ClientOnboarding" (id, "clientId", "quotationId", "projectManagerId", status, "agreementUrl", "requirementsDocUrl", "requirementsNotes", "advanceRequired", "advancePaid", "isAdvanceReceived", checklist, "completedSteps", "totalSteps", "startDate", "completedDate", notes, "createdAt", "updatedAt") FROM stdin;
1422e952-caba-4efc-969a-65b57a453a11	dfdad0fd-22ad-4380-b6d9-07edccd37005	\N	\N	PENDING	\N	\N	\N	\N	0.00	f	{"ndaSigned": false, "contractSigned": false, "initialInvoiceSent": false, "requirementsGathered": false, "kickoffMeetingCompleted": false}	0	5	\N	\N	\N	2026-11-23 16:04:50.31	2026-11-23 16:04:50.31
39449e00-fd18-4a29-a697-2c30611a3c96	07e1f373-77a8-45c8-bd63-ae060d83ba6e	\N	\N	PENDING	\N	\N	\N	\N	0.00	f	{"ndaSigned": false, "contractSigned": false, "initialInvoiceSent": false, "requirementsGathered": false, "kickoffMeetingCompleted": false}	0	5	\N	\N	\N	2026-11-26 09:55:05.356	2026-11-26 09:55:05.356
\.


--
-- Data for Name: Conversation; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Conversation" (id, type, name, description, "avatarUrl", "createdById", "createdAt", "updatedAt") FROM stdin;
f0ea7c78-9b56-4dce-8e02-140f98ba4d1c	GROUP	Freelance Tech Demo	\N	\N	32cf9232-4238-4ca4-bc47-882f49f06435	2026-11-25 15:24:00.125	2026-11-26 08:51:28.876
\.


--
-- Data for Name: ConversationMember; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."ConversationMember" (id, "conversationId", "userId", role, "isMuted", "isPinned", "lastReadAt", "joinedAt", "updatedAt") FROM stdin;
79812574-255d-489e-8f17-089e257bf17f	f0ea7c78-9b56-4dce-8e02-140f98ba4d1c	b48e4f26-3b49-4804-a018-05058fedc58f	MEMBER	f	f	2026-11-25 15:29:35.353	2026-11-25 15:24:00.125	2026-11-25 15:29:35.356
559aa6a9-b24b-49e0-be6a-69047b08339a	f0ea7c78-9b56-4dce-8e02-140f98ba4d1c	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	MEMBER	f	f	2026-11-25 15:29:35.567	2026-11-25 15:24:00.125	2026-11-25 15:29:35.569
09818b92-e0ed-43e1-b2aa-9a7d17035c22	f0ea7c78-9b56-4dce-8e02-140f98ba4d1c	4f756241-156b-4b41-adea-23ce7d815d03	MEMBER	f	f	2026-11-25 15:29:36.343	2026-11-25 15:24:00.125	2026-11-25 15:29:36.345
afbd1e67-4ce5-4fe4-a833-11d6cc5f198d	f0ea7c78-9b56-4dce-8e02-140f98ba4d1c	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	MEMBER	f	f	2026-11-26 07:00:51.469	2026-11-25 15:24:00.125	2026-11-26 07:00:51.472
89ec0985-4459-4ec5-a67d-0d264b185a92	f0ea7c78-9b56-4dce-8e02-140f98ba4d1c	32cf9232-4238-4ca4-bc47-882f49f06435	OWNER	f	f	2026-11-26 08:51:28.916	2026-11-25 15:24:00.125	2026-11-26 08:51:28.917
fc39ff20-c0a3-4d94-b185-3c4ca8b155d8	f0ea7c78-9b56-4dce-8e02-140f98ba4d1c	0210658e-062d-4ac9-9577-9ec3a6649855	MEMBER	f	f	2026-11-26 08:52:27.706	2026-11-25 15:24:00.125	2026-11-26 08:52:27.708
abc40337-ec07-44c0-801e-cc958cc0330b	f0ea7c78-9b56-4dce-8e02-140f98ba4d1c	96be0076-20a1-4dd6-b506-6694df05eb3d	MEMBER	f	f	2026-11-25 15:24:00.125	2026-11-25 15:24:00.125	2026-11-25 15:24:00.125
\.


--
-- Data for Name: CreditNote; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."CreditNote" (id, "creditNoteNo", "invoiceId", amount, "taxAmount", "totalAmount", reason, status, "issuedById", "pdfUrl", "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: CustomReport; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."CustomReport" (id, title, category, description, config, "createdById", "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: Department; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Department" (id, name, code, description, "createdAt", "updatedAt", status) FROM stdin;
3f85dad0-6d18-46c0-b5a2-941f75376ae2	Business Excutive	BE	\N	2026-11-10 13:57:32.626	2026-11-10 13:57:32.626	ACTIVE
07fe73a4-4667-48ca-a4a8-4ee372939742	HR	HR001	HR Department	2026-11-24 06:48:42.125	2026-11-24 06:48:42.125	ACTIVE
232b94ad-2757-495d-a798-ddc570c5df97	Finance Department	FD	\N	2026-11-24 14:41:30.994	2026-11-24 14:41:30.994	ACTIVE
e44dbe5f-ebdd-4949-867d-2bb6fbd7495d	Team leader	TL	\N	2026-11-25 11:14:22.469	2026-11-25 11:14:22.469	ACTIVE
b6f37f35-4449-49f8-9b29-942345bcef05	Project manager	PM	\N	2026-11-25 12:59:35.214	2026-11-25 12:59:35.214	ACTIVE
\.


--
-- Data for Name: Designation; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Designation" (id, title, code, "departmentId", "createdAt", "updatedAt", description, status) FROM stdin;
61705b76-9d07-4675-bab0-128f2b827d54	Business Analyst	BA	3f85dad0-6d18-46c0-b5a2-941f75376ae2	2026-11-10 13:58:52.258	2026-11-10 13:58:52.258	\N	ACTIVE
550cad57-e766-43eb-a047-d20c3bab127a	Human Resources	HUMANR	07fe73a4-4667-48ca-a4a8-4ee372939742	2026-11-24 08:56:31.15	2026-11-24 08:56:31.15	\N	ACTIVE
3e319c4a-bd94-4249-9085-6a0ba2e28741	Finiance Department Portal	FINIAN	232b94ad-2757-495d-a798-ddc570c5df97	2026-11-24 14:41:59.547	2026-11-24 14:41:59.547	\N	ACTIVE
86e8b6bb-ee8a-4f18-88f9-06ea23459f1c	Team Leader	TEAMLE	e44dbe5f-ebdd-4949-867d-2bb6fbd7495d	2026-11-25 11:15:47.663	2026-11-25 11:15:47.663	\N	ACTIVE
9122b9b4-5cdc-41da-a31f-eae7b4bffc65	New PM	NEWPM	b6f37f35-4449-49f8-9b29-942345bcef05	2026-11-25 12:59:50.412	2026-11-25 12:59:50.412	\N	ACTIVE
\.


--
-- Data for Name: EmailOutbox; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."EmailOutbox" (id, "to", subject, html, text, status, "retryCount", "maxRetries", "lastError", "idempotencyKey", "sentAt", "createdAt", "updatedAt") FROM stdin;
4d93480d-ca5d-4781-8827-e7ad589376c2	srinivaska2103@gmail.com	[ANNOUNCEMENT] testing tmrw is monday	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f4f6f8; margin: 0; padding: 20px; color: #333; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.05); }\n    .header { background: #1a202c; color: #ffffff; padding: 24px; text-align: center; }\n    .header h1 { margin: 0; font-size: 24px; letter-spacing: 0.5px; }\n    .header p { margin: 4px 0 0; font-size: 13px; color: #a0aec0; }\n    .content { padding: 32px 24px; line-height: 1.6; }\n    .card { background: #f7fafc; border-left: 4px solid #3182ce; padding: 16px; margin: 20px 0; border-radius: 4px; }\n    .footer { background: #edf2f7; color: #718096; padding: 16px; text-align: center; font-size: 12px; }\n    .button { display: inline-block; background: #3182ce; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 4px; font-weight: bold; margin-top: 16px; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <h1>VEXA TECH</h1>\n      <p>Business Management System</p>\n    </div>\n    <div class="content">\n      <h2>testing tmrw is monday</h2>\n      <div class="card" style="border-left-color: #38a169;">\n         tmrw is monday guys\n       </div>\n    </div>\n    <div class="footer">\n      &copy; 2026 VEXA TECH. Confidential communication.\n    </div>\n  </div>\n</body>\n</html>\n	\N	SENT	0	3	\N	user-32cf9232-4238-4ca4-bc47-882f49f06435-[ANNOUNCEMENT] testing tmrw is monday-2026-11-22	2026-11-22 16:47:28.456	2026-11-22 16:46:52.629	2026-11-22 16:47:28.458
311e9990-e388-45f4-9afd-f6ee6d6e7165	kingsrinivas66@gmail.com	[ANNOUNCEMENT] testing tmrw is monday	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f4f6f8; margin: 0; padding: 20px; color: #333; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.05); }\n    .header { background: #1a202c; color: #ffffff; padding: 24px; text-align: center; }\n    .header h1 { margin: 0; font-size: 24px; letter-spacing: 0.5px; }\n    .header p { margin: 4px 0 0; font-size: 13px; color: #a0aec0; }\n    .content { padding: 32px 24px; line-height: 1.6; }\n    .card { background: #f7fafc; border-left: 4px solid #3182ce; padding: 16px; margin: 20px 0; border-radius: 4px; }\n    .footer { background: #edf2f7; color: #718096; padding: 16px; text-align: center; font-size: 12px; }\n    .button { display: inline-block; background: #3182ce; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 4px; font-weight: bold; margin-top: 16px; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <h1>VEXA TECH</h1>\n      <p>Business Management System</p>\n    </div>\n    <div class="content">\n      <h2>testing tmrw is monday</h2>\n      <div class="card" style="border-left-color: #38a169;">\n         tmrw is monday guys\n       </div>\n    </div>\n    <div class="footer">\n      &copy; 2026 VEXA TECH. Confidential communication.\n    </div>\n  </div>\n</body>\n</html>\n	\N	SENT	0	3	\N	user-1a4ef62d-a1a9-40c1-9793-aaaaeb301c45-[ANNOUNCEMENT] testing tmrw is monday-2026-11-22	2026-11-22 16:47:00.814	2026-11-22 16:46:52.465	2026-11-22 16:47:00.817
4599ac8b-5847-4dc8-855c-350717e99d24	sari@gmail.com	[ANNOUNCEMENT] testing tmrw is monday	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f4f6f8; margin: 0; padding: 20px; color: #333; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.05); }\n    .header { background: #1a202c; color: #ffffff; padding: 24px; text-align: center; }\n    .header h1 { margin: 0; font-size: 24px; letter-spacing: 0.5px; }\n    .header p { margin: 4px 0 0; font-size: 13px; color: #a0aec0; }\n    .content { padding: 32px 24px; line-height: 1.6; }\n    .card { background: #f7fafc; border-left: 4px solid #3182ce; padding: 16px; margin: 20px 0; border-radius: 4px; }\n    .footer { background: #edf2f7; color: #718096; padding: 16px; text-align: center; font-size: 12px; }\n    .button { display: inline-block; background: #3182ce; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 4px; font-weight: bold; margin-top: 16px; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <h1>VEXA TECH</h1>\n      <p>Business Management System</p>\n    </div>\n    <div class="content">\n      <h2>testing tmrw is monday</h2>\n      <div class="card" style="border-left-color: #38a169;">\n         tmrw is monday guys\n       </div>\n    </div>\n    <div class="footer">\n      &copy; 2026 VEXA TECH. Confidential communication.\n    </div>\n  </div>\n</body>\n</html>\n	\N	SENT	0	3	\N	user-0210658e-062d-4ac9-9577-9ec3a6649855-[ANNOUNCEMENT] testing tmrw is monday-2026-11-22	2026-11-22 16:47:35.406	2026-11-22 16:46:52.641	2026-11-22 16:47:35.407
fb35760a-79e6-4c8f-ba7d-e322ee35c348	kingsrinivas66@gmail.com	Upcoming Deadline: Start this project is due on 27/11/2026	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Task Deadline Approaching</h2>\n      <p>Hello <strong>Srini K A</strong>,</p>\n       <p>This is a reminder that task <strong>Start this project</strong> under <strong>Shop Website</strong> is due on <strong>27/11/2026</strong>.</p>\n      <div class="btn-container"><a href="http://localhost:3000/freelance-tech/employee/tasks" class="btn">Open Task</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Reminder: Task Start this project in Shop Website is due on 27/11/2026. View: http://localhost:3000/freelance-tech/employee/tasks	SENT	0	3	\N	reminder-0f225220-1885-4007-82fb-1ed7b536c488-2d-2026-11-25	2026-11-25 05:38:03.348	2026-11-25 05:37:55.011	2026-11-25 05:38:03.349
87cb06ad-3649-4c06-a4bf-0911ea5ea9d1	siva@gmail.com	Welcome to Freelance Tech, Siva Rajam!	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Welcome to Freelance Tech!</h2>\n      <p>Dear <strong>Siva Rajam</strong>,</p>\n       <p>We are thrilled to welcome you to the <strong>Freelance Tech</strong> family! Your journey with us begins today, and we are excited about the innovation and expertise you bring to our team.</p>\n       <div class="card">\n         <strong>Employee Name:</strong> Siva Rajam<br>\n         <strong>Department:</strong> Team leader<br>\n         <strong>Designation:</strong> Team Leader<br>\n         <strong>Official Email:</strong> siva@gmail.com\n       </div>\n       <p>Please log in to your employee dashboard to review your orientation checklist, profile, and team directory.</p>\n      <div class="btn-container"><a href="http://localhost:3000/freelance-tech/employee/dashboard" class="btn">Access Employee Portal</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Welcome to Freelance Tech, Siva Rajam!\n\nDepartment: Team leader\nDesignation: Team Leader\nOfficial Email: siva@gmail.com\n\nLog in to your portal: http://localhost:3000/freelance-tech/employee/dashboard	SENT	0	3	\N	employee.welcome-siva@gmail.com-2026-11-25	2026-11-25 11:16:49.507	2026-11-25 11:16:39.233	2026-11-25 11:16:49.508
91b0f75a-37fa-4f66-8678-e2b90cc234ed	ram@gmail.com	Welcome to Freelance Tech, Ram Kumar!	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Welcome to Freelance Tech!</h2>\n      <p>Dear <strong>Ram Kumar</strong>,</p>\n       <p>We are thrilled to welcome you to the <strong>Freelance Tech</strong> family! Your journey with us begins today, and we are excited about the innovation and expertise you bring to our team.</p>\n       <div class="card">\n         <strong>Employee Name:</strong> Ram Kumar<br>\n         <strong>Department:</strong> Project manager<br>\n         <strong>Designation:</strong> New PM<br>\n         <strong>Official Email:</strong> ram@gmail.com\n       </div>\n       <p>Please log in to your employee dashboard to review your orientation checklist, profile, and team directory.</p>\n      <div class="btn-container"><a href="http://localhost:3000/freelance-tech/employee/dashboard" class="btn">Access Employee Portal</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Welcome to Freelance Tech, Ram Kumar!\n\nDepartment: Project manager\nDesignation: New PM\nOfficial Email: ram@gmail.com\n\nLog in to your portal: http://localhost:3000/freelance-tech/employee/dashboard	SENT	0	3	\N	employee.welcome-ram@gmail.com-2026-11-25	2026-11-25 13:00:53.618	2026-11-25 13:00:44.033	2026-11-25 13:00:53.619
08641f81-c96f-4a82-ae9d-0bd004502833	kingsrinivas66@gmail.com	Freelance Tech Live Email Notification Test (Employee)	<h2>Freelance Tech Notification Test</h2><p>This is a test notification confirming email delivery to kingsrinivas66@gmail.com.</p>	Freelance Tech Notification Test: This confirms email delivery to kingsrinivas66@gmail.com.	SENT	0	3	\N	test-email-2-1795626048866	2026-11-25 17:02:02.555	2026-11-25 17:00:48.976	2026-11-25 17:02:02.558
45569980-13aa-4c4c-8c45-fe2eab67b4bf	srinivaska2103@gmail.com	Freelance Tech Live Email Notification Test	<h2>Freelance Tech Notification Test</h2><p>This is a test notification confirming email delivery to your Gmail inbox.</p>	Freelance Tech Notification Test: This confirms email delivery to your Gmail inbox.	SENT	0	3	\N	test-email-1795626048681	2026-11-25 17:04:15.09	2026-11-25 17:00:48.859	2026-11-25 17:04:15.092
2a66d301-7523-4841-83d1-55d459bf07cc	srinivaska2103@gmail.com	Upcoming Deadline: Global Delivery Verification is due on 27/11/2026	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Task Deadline Approaching</h2>\n      <p>Hello <strong>Srinivas CEO</strong>,</p>\n       <p>This is a reminder that task <strong>Global Delivery Verification</strong> under <strong>Shop Website</strong> is due on <strong>27/11/2026</strong>.</p>\n      <div class="btn-container"><a href="http://localhost:3000/freelance-tech" class="btn">Open Task</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Reminder: Task Global Delivery Verification in Shop Website is due on 27/11/2026. View: http://localhost:3000/freelance-tech	SENT	0	3	\N	role-check-32cf9232-4238-4ca4-bc47-882f49f06435-1795626308156	2026-11-25 17:05:53.879	2026-11-25 17:05:08.373	2026-11-25 17:05:53.882
1a8f069f-9509-4466-b20d-27a234078bad	sari@gmail.com	Upcoming Deadline: Global Delivery Verification is due on 27/11/2026	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Task Deadline Approaching</h2>\n      <p>Hello <strong>Saritha K A</strong>,</p>\n       <p>This is a reminder that task <strong>Global Delivery Verification</strong> under <strong>Shop Website</strong> is due on <strong>27/11/2026</strong>.</p>\n      <div class="btn-container"><a href="http://localhost:3000/freelance-tech" class="btn">Open Task</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Reminder: Task Global Delivery Verification in Shop Website is due on 27/11/2026. View: http://localhost:3000/freelance-tech	SENT	0	3	\N	role-check-0210658e-062d-4ac9-9577-9ec3a6649855-1795626308391	2026-11-25 17:06:02.427	2026-11-25 17:05:08.41	2026-11-25 17:06:02.429
1ead9a54-2ce0-4ed9-9e44-9629016e08c4	dhar@gmail.com	Upcoming Deadline: Global Delivery Verification is due on 27/11/2026	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Task Deadline Approaching</h2>\n      <p>Hello <strong>Dharshini K A</strong>,</p>\n       <p>This is a reminder that task <strong>Global Delivery Verification</strong> under <strong>Shop Website</strong> is due on <strong>27/11/2026</strong>.</p>\n      <div class="btn-container"><a href="http://localhost:3000/freelance-tech" class="btn">Open Task</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Reminder: Task Global Delivery Verification in Shop Website is due on 27/11/2026. View: http://localhost:3000/freelance-tech	SENT	0	3	\N	role-check-4346d43c-e5dd-43d3-8b8d-1767eae1c33d-1795626308413	2026-11-25 17:06:10.487	2026-11-25 17:05:08.444	2026-11-25 17:06:10.489
66e9a7f4-598c-4c3e-9d4b-edb7176a1c99	nisaanthms67@gmail.com	Upcoming Deadline: Global Delivery Verification is due on 27/11/2026	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Task Deadline Approaching</h2>\n      <p>Hello <strong>Nisaanth MS</strong>,</p>\n       <p>This is a reminder that task <strong>Global Delivery Verification</strong> under <strong>Shop Website</strong> is due on <strong>27/11/2026</strong>.</p>\n      <div class="btn-container"><a href="http://localhost:3000/freelance-tech" class="btn">Open Task</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Reminder: Task Global Delivery Verification in Shop Website is due on 27/11/2026. View: http://localhost:3000/freelance-tech	SENT	0	3	\N	role-check-96be0076-20a1-4dd6-b506-6694df05eb3d-1795626307864	2026-11-25 17:05:16.556	2026-11-25 17:05:08.123	2026-11-25 17:05:16.558
5d4d21bb-30f9-4806-9b81-87fdee91886e	siva@gmail.com	Upcoming Deadline: Global Delivery Verification is due on 27/11/2026	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Task Deadline Approaching</h2>\n      <p>Hello <strong>Siva Rajam</strong>,</p>\n       <p>This is a reminder that task <strong>Global Delivery Verification</strong> under <strong>Shop Website</strong> is due on <strong>27/11/2026</strong>.</p>\n      <div class="btn-container"><a href="http://localhost:3000/freelance-tech" class="btn">Open Task</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Reminder: Task Global Delivery Verification in Shop Website is due on 27/11/2026. View: http://localhost:3000/freelance-tech	SENT	0	3	\N	role-check-4f756241-156b-4b41-adea-23ce7d815d03-1795626308470	2026-11-25 17:06:28.565	2026-11-25 17:05:08.488	2026-11-25 17:06:28.567
76d87843-e8fa-41a2-9d84-3e4439921b24	kingsrinivas66@gmail.com	Upcoming Deadline: Global Delivery Verification is due on 27/11/2026	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Task Deadline Approaching</h2>\n      <p>Hello <strong>Srini K A</strong>,</p>\n       <p>This is a reminder that task <strong>Global Delivery Verification</strong> under <strong>Shop Website</strong> is due on <strong>27/11/2026</strong>.</p>\n      <div class="btn-container"><a href="http://localhost:3000/freelance-tech" class="btn">Open Task</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Reminder: Task Global Delivery Verification in Shop Website is due on 27/11/2026. View: http://localhost:3000/freelance-tech	SENT	0	3	\N	role-check-1a4ef62d-a1a9-40c1-9793-aaaaeb301c45-1795626308496	2026-11-25 17:06:36.853	2026-11-25 17:05:08.532	2026-11-25 17:06:36.855
75423f6d-8779-40d2-83e1-151907bc18b0	ram@gmail.com	Upcoming Deadline: Global Delivery Verification is due on 27/11/2026	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Task Deadline Approaching</h2>\n      <p>Hello <strong>Ram Kumar</strong>,</p>\n       <p>This is a reminder that task <strong>Global Delivery Verification</strong> under <strong>Shop Website</strong> is due on <strong>27/11/2026</strong>.</p>\n      <div class="btn-container"><a href="http://localhost:3000/freelance-tech" class="btn">Open Task</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Reminder: Task Global Delivery Verification in Shop Website is due on 27/11/2026. View: http://localhost:3000/freelance-tech	SENT	0	3	\N	role-check-b48e4f26-3b49-4804-a018-05058fedc58f-1795626308451	2026-11-25 17:06:19.483	2026-11-25 17:05:08.466	2026-11-25 17:06:19.485
9b70e63e-cfe3-4cd8-9fef-2920eb634b00	kingsrinivas66@gmail.com	Expense Claim Approved: Client Travel Demonstration	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Expense Claim Approved</h2>\n      <p>Hello <strong>Srini K A</strong>,</p>\n       <p>Your expense claim <strong>Client Travel Demonstration</strong> for ₹150.00 has been approved by Saritha K A.</p>\n      <div class="btn-container"><a href="http://localhost:3000/freelance-tech/finance/expenses" class="btn">View Expense Status</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Your expense claim Client Travel Demonstration for ₹150.00 has been approved by Saritha K A.	SENT	0	3	\N	claim.approved-kingsrinivas66@gmail.com-2026-11-25	2026-11-25 17:15:41.958	2026-11-25 17:15:34.624	2026-11-25 17:15:41.96
c9f9a311-53ed-4bc2-825f-28a3d003da35	kingsrinivas66@gmail.com	Upcoming Deadline: Start this project is due on 27/11/2026	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Task Deadline Approaching</h2>\n      <p>Hello <strong>Srini K A</strong>,</p>\n       <p>This is a reminder that task <strong>Start this project</strong> under <strong>Shop Website</strong> is due on <strong>27/11/2026</strong>.</p>\n      <div class="btn-container"><a href="http://localhost:3000/freelance-tech/employee/tasks" class="btn">Open Task</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Reminder: Task Start this project in Shop Website is due on 27/11/2026. View: http://localhost:3000/freelance-tech/employee/tasks	SENT	0	3	\N	reminder-0f225220-1885-4007-82fb-1ed7b536c488-1d-2026-11-26	2026-11-26 05:29:08.105	2026-11-26 05:28:58.995	2026-11-26 05:29:08.11
51c80500-fa10-4588-8347-5e795c2f6b72	dhar@gmail.com	Expense Claim Approved: nsnjsnj	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Expense Claim Approved</h2>\n      <p>Hello <strong>Dharshini K A</strong>,</p>\n       <p>Your expense claim <strong>nsnjsnj</strong> for ₹10.00 has been approved by Dharshini K A.</p>\n      <div class="btn-container"><a href="http://localhost:3000/freelance-tech/finance/expenses" class="btn">View Expense Status</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Your expense claim nsnjsnj for ₹10.00 has been approved by Dharshini K A.	SENT	0	3	\N	claim.approved-dhar@gmail.com-2026-11-26	2026-11-26 09:32:55.638	2026-11-26 09:32:48.214	2026-11-26 09:32:55.64
ca46290b-aec6-466d-9ad3-96605779bc65	nisaanthms67@gmail.com	New Leave Request: Dharshini K A (Casual Leave (CL))	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>New Leave Request Submitted</h2>\n      <p>A new leave application requires your administrative review and approval.</p>\n       <div class="card">\n         <strong>Employee:</strong> Dharshini K A<br>\n         <strong>Leave Type:</strong> Casual Leave (CL)<br>\n         <strong>Duration:</strong> 26/11/2026 to 26/11/2026<br>\n         <strong>Reason:</strong> dnejndejnfenfe\n       </div>\n       <p>Please review and take action in the HR Management portal.</p>\n      <div class="btn-container"><a href="http://localhost:3000/freelance-tech/ceo/leave-management" class="btn">Review Leave Application</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	New Leave Request: Dharshini K A\nType: Casual Leave (CL)\nDates: 26/11/2026 to 26/11/2026\nReason: dnejndejnfenfe\nReview: http://localhost:3000/freelance-tech/ceo/leave-management	SENT	0	3	\N	leave.submitted-nisaanthms67@gmail.com-2026-11-26	2026-11-26 09:44:51.87	2026-11-26 09:44:44.639	2026-11-26 09:44:51.872
b36a1bfd-0b1c-4c9c-baaa-7aba76c829f3	srinivaska2103@gmail.com	New Leave Request: Dharshini K A (Casual Leave (CL))	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>New Leave Request Submitted</h2>\n      <p>A new leave application requires your administrative review and approval.</p>\n       <div class="card">\n         <strong>Employee:</strong> Dharshini K A<br>\n         <strong>Leave Type:</strong> Casual Leave (CL)<br>\n         <strong>Duration:</strong> 26/11/2026 to 26/11/2026<br>\n         <strong>Reason:</strong> dnejndejnfenfe\n       </div>\n       <p>Please review and take action in the HR Management portal.</p>\n      <div class="btn-container"><a href="http://localhost:3000/freelance-tech/ceo/leave-management" class="btn">Review Leave Application</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	New Leave Request: Dharshini K A\nType: Casual Leave (CL)\nDates: 26/11/2026 to 26/11/2026\nReason: dnejndejnfenfe\nReview: http://localhost:3000/freelance-tech/ceo/leave-management	PENDING	0	3	\N	leave.submitted-srinivaska2103@gmail.com-2026-11-26	\N	2026-11-26 09:44:44.783	2026-11-26 09:44:44.783
53f7597e-437b-47ed-8e5c-52f80b2ed425	sari@gmail.com	New Leave Request: Dharshini K A (Casual Leave (CL))	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>New Leave Request Submitted</h2>\n      <p>A new leave application requires your administrative review and approval.</p>\n       <div class="card">\n         <strong>Employee:</strong> Dharshini K A<br>\n         <strong>Leave Type:</strong> Casual Leave (CL)<br>\n         <strong>Duration:</strong> 26/11/2026 to 26/11/2026<br>\n         <strong>Reason:</strong> dnejndejnfenfe\n       </div>\n       <p>Please review and take action in the HR Management portal.</p>\n      <div class="btn-container"><a href="http://localhost:3000/freelance-tech/hr/leave-management" class="btn">Review Leave Application</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	New Leave Request: Dharshini K A\nType: Casual Leave (CL)\nDates: 26/11/2026 to 26/11/2026\nReason: dnejndejnfenfe\nReview: http://localhost:3000/freelance-tech/hr/leave-management	PENDING	0	3	\N	leave.submitted-sari@gmail.com-2026-11-26	\N	2026-11-26 09:44:44.861	2026-11-26 09:44:44.861
\.


--
-- Data for Name: EmailTemplate; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."EmailTemplate" (id, name, "eventKey", category, subject, "htmlBody", "plainText", "dynamicVariables", "isActive", version, description, "updatedBy", "createdAt", "updatedAt") FROM stdin;
ed551518-d9ac-4882-acce-c2a6cd27f08d	Employee Welcome Email	employee.welcome	HR	Welcome to Freelance Tech, {{employee_name}}!	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Welcome to Freelance Tech!</h2>\n      <p>Dear <strong>{{employee_name}}</strong>,</p>\n       <p>We are thrilled to welcome you to the <strong>Freelance Tech</strong> family! Your journey with us begins today, and we are excited about the innovation and expertise you bring to our team.</p>\n       <div class="card">\n         <strong>Employee Name:</strong> {{employee_name}}<br>\n         <strong>Department:</strong> {{department}}<br>\n         <strong>Designation:</strong> {{designation}}<br>\n         <strong>Official Email:</strong> {{employee_email}}\n       </div>\n       <p>Please log in to your employee dashboard to review your orientation checklist, profile, and team directory.</p>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">Access Employee Portal</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Welcome to Freelance Tech, {{employee_name}}!\n\nDepartment: {{department}}\nDesignation: {{designation}}\nOfficial Email: {{employee_email}}\n\nLog in to your portal: {{action_url}}	["employee_name", "employee_email", "department", "designation", "company_name", "action_url"]	t	1	Sent to newly onboarded employees with their welcome message and orientation details.	\N	2026-11-25 05:14:51.539	2026-11-25 05:14:51.539
44b29729-f240-4072-a261-052eed5eb05e	Employee Account Activation	employee.activation	HR	Activate Your Freelance Tech Account	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Account Activation Required</h2>\n      <p>Hello <strong>{{employee_name}}</strong>,</p>\n       <p>Your official Freelance Tech staff account has been set up. Click the link below to verify your email and set your secure password.</p>\n       <div class="card">\n         <strong>Account Email:</strong> {{employee_email}}<br>\n         <strong>Organization:</strong> Freelance Tech\n       </div>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">Activate Account</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Hello {{employee_name}},\n\nYour Freelance Tech account is ready for activation. Set your password here: {{action_url}}	["employee_name", "employee_email", "action_url", "company_name"]	t	1	Sent when an employee account is created and requires initial password setup.	\N	2026-11-25 05:14:51.555	2026-11-25 05:14:51.555
9b5315c6-d6d2-4ef3-8f38-60a9187ea9c6	Employee Profile Update	employee.updated	HR	Security Alert: Your Freelance Tech Profile Was Updated	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Profile Information Updated</h2>\n      <p>Hello <strong>{{employee_name}}</strong>,</p>\n       <p>This is to confirm that your employee profile at Freelance Tech was successfully updated on <strong>{{current_date}}</strong>.</p>\n       <div class="card">\n         <strong>Updates Made:</strong><br>\n         {{update_summary}}\n       </div>\n       <p>If you did not authorize or make this change, please contact your HR Department immediately.</p>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">Review Profile</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Hello {{employee_name}},\nYour profile was updated on {{current_date}}.\nSummary: {{update_summary}}	["employee_name", "update_summary", "current_date", "action_url"]	t	1	Notifies employee when core profile or banking credentials are modified.	\N	2026-11-25 05:14:51.56	2026-11-25 05:14:51.56
b720de31-9245-4f4d-bc48-803ba5fa2b17	Leave Request Submitted	leave.submitted	LEAVE	New Leave Request: {{employee_name}} ({{leave_type}})	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>New Leave Request Submitted</h2>\n      <p>A new leave application requires your administrative review and approval.</p>\n       <div class="card">\n         <strong>Employee:</strong> {{employee_name}}<br>\n         <strong>Leave Type:</strong> {{leave_type}}<br>\n         <strong>Duration:</strong> {{leave_start_date}} to {{leave_end_date}}<br>\n         <strong>Reason:</strong> {{reason}}\n       </div>\n       <p>Please review and take action in the HR Management portal.</p>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">Review Leave Application</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	New Leave Request: {{employee_name}}\nType: {{leave_type}}\nDates: {{leave_start_date}} to {{leave_end_date}}\nReason: {{reason}}\nReview: {{action_url}}	["employee_name", "leave_type", "leave_start_date", "leave_end_date", "reason", "action_url"]	t	1	Sent to HR Managers and CEO when an employee requests time off.	\N	2026-11-25 05:14:51.563	2026-11-25 05:14:51.563
64870c93-ef4d-41d9-8f76-dc483e006be6	Leave Approved	leave.approved	LEAVE	Leave Approved: {{leave_start_date}} to {{leave_end_date}}	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Leave Request Approved</h2>\n      <p>Hello <strong>{{employee_name}}</strong>,</p>\n       <p>Your leave request has been approved by <strong>{{approver_name}}</strong>.</p>\n       <div class="card">\n         <strong>Type:</strong> {{leave_type}}<br>\n         <strong>Approved Period:</strong> {{leave_start_date}} to {{leave_end_date}}<br>\n         <strong>Status:</strong> APPROVED\n       </div>\n       <p>Have a wonderful break!</p>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">View Leave Details</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Hello {{employee_name}},\nYour leave request for {{leave_start_date}} to {{leave_end_date}} has been approved by {{approver_name}}.	["employee_name", "leave_type", "leave_start_date", "leave_end_date", "approver_name", "action_url"]	t	1	Sent to the applicant once their leave request is authorized.	\N	2026-11-25 05:14:51.567	2026-11-25 05:14:51.567
6d69d7bd-e89a-409a-8d4e-37c594b0882c	Leave Rejected	leave.rejected	LEAVE	Leave Application Status: Declined	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Leave Request Declined</h2>\n      <p>Hello <strong>{{employee_name}}</strong>,</p>\n       <p>Your leave request for <strong>{{leave_start_date}} to {{leave_end_date}}</strong> could not be approved at this time.</p>\n       <div class="card">\n         <strong>Reason / Remarks:</strong> {{rejection_reason}}<br>\n         <strong>Reviewed by:</strong> {{approver_name}}\n       </div>\n       <p>Please speak with your manager or HR for further assistance.</p>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">Check Leave Balance</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Hello {{employee_name}},\nYour leave application was declined by {{approver_name}}.\nReason: {{rejection_reason}}	["employee_name", "leave_type", "leave_start_date", "leave_end_date", "approver_name", "rejection_reason", "action_url"]	t	1	Sent to employee when their leave request cannot be approved.	\N	2026-11-25 05:14:51.571	2026-11-25 05:14:51.571
d4424575-b0bf-4dfa-b70f-7cd9cfa1172e	Salary Credited	salary.credited	SALARY	Salary Credited for {{salary_month}} - Freelance Tech	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Salary Credited Successfully</h2>\n      <p>Dear <strong>{{employee_name}}</strong>,</p>\n       <p>We are pleased to inform you that your compensation for <strong>{{salary_month}}</strong> has been processed and disbursed.</p>\n       <div class="card">\n         <strong>Net Salary Disbursed:</strong> ₹{{salary_amount}}<br>\n         <strong>Disbursement Date:</strong> {{payment_date}}<br>\n         <strong>Payment Reference:</strong> {{payment_reference}}\n       </div>\n       <p>Your verified payslip is now accessible in your employee portal.</p>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">Download Payslip</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Salary Credited for {{salary_month}}: Net ₹{{salary_amount}} on {{payment_date}}. Ref: {{payment_reference}}. Check payslip: {{action_url}}	["employee_name", "salary_month", "salary_amount", "payment_date", "payment_reference", "action_url"]	t	1	Triggered only after successful salary disbursement by the Finance workflow.	\N	2026-11-25 05:14:51.59	2026-11-25 05:14:51.59
092fd153-da10-492b-b605-456a753a6ff1	Attendance Alert	attendance.alert	ATTENDANCE	Attendance Notification: {{irregularity_type}} on {{attendance_date}}	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Attendance Regularization Alert</h2>\n      <p>Hello <strong>{{employee_name}}</strong>,</p>\n       <p>An attendance irregularity has been noted on your record for <strong>{{attendance_date}}</strong>.</p>\n       <div class="card">\n         <strong>Issue:</strong> {{irregularity_type}}<br>\n         <strong>Details:</strong> {{details}}\n       </div>\n       <p>Please review and submit an attendance regularization request if applicable.</p>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">Regularize Attendance</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Attendance Alert for {{employee_name}} on {{attendance_date}}: {{irregularity_type}} - {{details}}	["employee_name", "attendance_date", "irregularity_type", "details", "action_url"]	t	1	Alert sent to employee and HR for missing punches, late check-in, or half-days.	\N	2026-11-25 05:14:51.574	2026-11-25 05:14:51.574
026b1808-f545-4c07-beec-c3b41f0db33e	Work Schedule Assigned	schedule.assigned	SCHEDULES	New Work Schedule Assigned: {{schedule_name}}	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Work Schedule Assigned</h2>\n      <p>Hello <strong>{{employee_name}}</strong>,</p>\n       <p>You have been assigned to a new work schedule at Freelance Tech.</p>\n       <div class="card">\n         <strong>Schedule Name:</strong> {{schedule_name}}<br>\n         <strong>Shift Timings:</strong> {{shift_hours}}<br>\n         <strong>Effective From:</strong> {{effective_from}}\n       </div>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">View Schedule</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	New Schedule Assigned: {{schedule_name}} ({{shift_hours}}). Effective from {{effective_from}}.	["employee_name", "schedule_name", "shift_hours", "effective_from", "action_url"]	t	1	Sent when an employee is assigned to a shift or schedule template.	\N	2026-11-25 05:14:51.579	2026-11-25 05:14:51.579
5f665821-bbe2-4d78-bbb8-e72d5f836171	Work Schedule Updated	schedule.updated	SCHEDULES	Update: Your Work Schedule Has Changed	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Work Schedule Update</h2>\n      <p>Hello <strong>{{employee_name}}</strong>,</p>\n       <p>Your work schedule <strong>{{schedule_name}}</strong> has been updated.</p>\n       <div class="card">\n         <strong>Updated Hours:</strong> {{shift_hours}}\n       </div>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">Check Schedule</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Work schedule {{schedule_name}} updated: {{shift_hours}}	["employee_name", "schedule_name", "shift_hours", "action_url"]	t	1	Sent when shift hours or assigned working days are updated.	\N	2026-11-25 05:14:51.583	2026-11-25 05:14:51.583
f85ff348-13ae-49b0-bc29-71c4e2b0ed48	Holiday Announcement	holiday.announced	HR	Company Holiday: {{holiday_name}} ({{holiday_date}})	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Holiday Announcement</h2>\n      <p>Dear Team,</p>\n       <p>Freelance Tech offices will observe an upcoming holiday:</p>\n       <div class="card">\n         <strong>Holiday:</strong> {{holiday_name}}<br>\n         <strong>Date:</strong> {{holiday_date}}<br>\n         <strong>Type:</strong> {{holiday_type}}\n       </div>\n       <p>We wish everyone a restful celebration!</p>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">View Holiday Calendar</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Holiday Announcement: {{holiday_name}} on {{holiday_date}} ({{holiday_type}}).	["holiday_name", "holiday_date", "holiday_type", "action_url"]	t	1	Sent when an upcoming company or statutory holiday is posted.	\N	2026-11-25 05:14:51.587	2026-11-25 05:14:51.587
4abb95fb-832f-42aa-a456-ce75b0104950	Salary Slip Generated	salary.slip_generated	SALARY	Monthly Payslip Available: {{salary_month}}	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Salary Slip Generated</h2>\n      <p>Hello <strong>{{employee_name}}</strong>,</p>\n       <p>Your payslip statement for <strong>{{salary_month}}</strong> is ready for secure download.</p>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">View Salary Slip</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Your payslip for {{salary_month}} is ready. View: {{action_url}}	["employee_name", "salary_month", "action_url"]	t	1	Sent when a digital payslip PDF is rendered and attached/linked.	\N	2026-11-25 05:14:51.594	2026-11-25 05:14:51.594
f3ad5630-78c1-403f-9952-8df4bfc2817b	Salary Payment Failed	salary.payment_failed	SALARY	ALERT: Salary Disbursement Failed for {{employee_name}}	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Disbursement Settlement Failed</h2>\n      <p>A salary transfer attempt for <strong>{{employee_name}}</strong> ({{salary_month}}) encountered a failure.</p>\n       <div class="card">\n         <strong>Reason:</strong> {{failure_reason}}\n       </div>\n       <p>Please reconcile with bank instructions and retry disbursement.</p>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">Open Payroll Module</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Salary disbursement failed for {{employee_name}} ({{salary_month}}): {{failure_reason}}	["employee_name", "salary_month", "failure_reason", "action_url"]	t	1	Urgent alert to Finance managers when a bank wire fails.	\N	2026-11-25 05:14:51.596	2026-11-25 05:14:51.596
943fc2f7-eaae-45e0-87d7-db6bd379d197	Expense Claim Submitted	claim.submitted	FINANCE	New Expense Claim: {{claim_number}} by {{employee_name}}	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>New Expense Claim Submitted</h2>\n      <p><strong>{{employee_name}}</strong> has submitted an expense reimbursement claim.</p>\n       <div class="card">\n         <strong>Voucher No:</strong> {{claim_number}}<br>\n         <strong>Category:</strong> {{category}}<br>\n         <strong>Amount:</strong> ₹{{amount}}\n       </div>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">Review Claim</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	New Expense Claim {{claim_number}} by {{employee_name}} for ₹{{amount}}. Review: {{action_url}}	["employee_name", "claim_number", "amount", "category", "action_url"]	t	1	Sent to Finance approvers when an expense voucher is filed.	\N	2026-11-25 05:14:51.599	2026-11-25 05:14:51.599
054b727f-ecee-4708-8ce3-7a6827ed9d33	Expense Claim Approved	claim.approved	FINANCE	Expense Claim Approved: {{claim_number}}	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Expense Claim Approved</h2>\n      <p>Hello <strong>{{employee_name}}</strong>,</p>\n       <p>Your expense claim <strong>{{claim_number}}</strong> for ₹{{amount}} has been approved by {{approver_name}}.</p>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">View Expense Status</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Your expense claim {{claim_number}} for ₹{{amount}} has been approved by {{approver_name}}.	["employee_name", "claim_number", "amount", "approver_name", "action_url"]	t	1	Notifies employee that their expense claim was passed for payment.	\N	2026-11-25 05:14:51.603	2026-11-25 05:14:51.603
a0ed3b7d-38b9-48e1-915a-4e481c4e682c	Expense Claim Rejected	claim.rejected	FINANCE	Expense Claim Update: {{claim_number}} Declined	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Expense Claim Declined</h2>\n      <p>Hello <strong>{{employee_name}}</strong>,</p>\n       <p>Your expense claim <strong>{{claim_number}}</strong> was not approved.</p>\n       <div class="card">\n         <strong>Reason:</strong> {{rejection_reason}}<br>\n         <strong>Reviewer:</strong> {{approver_name}}\n       </div>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">Review Claim</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Expense claim {{claim_number}} was declined by {{approver_name}}: {{rejection_reason}}	["employee_name", "claim_number", "rejection_reason", "approver_name", "action_url"]	t	1	Sent to employee with rejection reason for expense vouchers.	\N	2026-11-25 05:14:51.605	2026-11-25 05:14:51.605
e48e45aa-7ed3-48df-8254-902c8a1f0163	Reimbursement Processed	reimbursement.processed	FINANCE	Reimbursement Paid: ₹{{amount}} ({{claim_number}})	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Reimbursement Payment Processed</h2>\n      <p>Hello <strong>{{employee_name}}</strong>,</p>\n       <p>The reimbursement of ₹{{amount}} for claim <strong>{{claim_number}}</strong> has been transferred.</p>\n       <div class="card">\n         <strong>Reference:</strong> {{transaction_ref}}\n       </div>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">View Statement</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Reimbursement for claim {{claim_number}} (₹{{amount}}) has been paid. Ref: {{transaction_ref}}	["employee_name", "claim_number", "amount", "transaction_ref", "action_url"]	t	1	Sent when finance deposits funds for an expense voucher.	\N	2026-11-25 05:14:51.608	2026-11-25 05:14:51.608
74370e4b-7dcf-41ee-94ae-7427c1832a7c	New Project Assigned	project.assigned	PROJECTS	Project Assignment: {{project_name}}	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>You Have Been Assigned to a Project</h2>\n      <p>Hello <strong>{{employee_name}}</strong>,</p>\n       <p>You have been assigned as a team member on <strong>{{project_name}}</strong>.</p>\n       <div class="card">\n         <strong>Project Manager:</strong> {{project_manager}}<br>\n         <strong>Start Date:</strong> {{project_start_date}}<br>\n         <strong>Target Deadline:</strong> {{project_deadline}}\n       </div>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">Open Project Dashboard</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Assigned to project {{project_name}} by {{project_manager}}. Deadline: {{project_deadline}}. View: {{action_url}}	["employee_name", "project_name", "project_manager", "project_start_date", "project_deadline", "action_url"]	t	1	Notifies team members when assigned to a new project scope.	\N	2026-11-25 05:14:51.612	2026-11-25 05:14:51.612
f2279343-039e-4b7f-abf7-36ed1809d075	Project Team Member Added	project.member_added	PROJECTS	Team Update: Welcome to {{project_name}}	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Added to Project Team</h2>\n      <p>Hello <strong>{{employee_name}}</strong>,</p>\n       <p><strong>{{added_by}}</strong> added you to the project team for <strong>{{project_name}}</strong>.</p>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">View Project</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	You were added to {{project_name}} by {{added_by}}. View: {{action_url}}	["employee_name", "project_name", "added_by", "action_url"]	t	1	Sent when an individual is added into an active project group.	\N	2026-11-25 05:14:51.614	2026-11-25 05:14:51.614
f4ed40a9-37d6-4607-8c10-49fdf9427767	New Task Assigned	task.assigned	TASKS	Task Assigned: {{task_title}} ({{project_name}})	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>New Task Assigned to You</h2>\n      <p>Hello <strong>{{employee_name}}</strong>,</p>\n       <p>A new task has been assigned to you under <strong>{{project_name}}</strong>.</p>\n       <div class="card">\n         <strong>Task:</strong> {{task_title}}<br>\n         <strong>Priority:</strong> {{task_priority}}<br>\n         <strong>Due Date:</strong> {{task_due_date}}\n       </div>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">View Task in Portal</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	New task assigned: {{task_title}} in {{project_name}}. Priority: {{task_priority}}, Due: {{task_due_date}}. View: {{action_url}}	["employee_name", "task_title", "project_name", "task_priority", "task_due_date", "action_url"]	t	1	Sent to employee when a new action item is delegated.	\N	2026-11-25 05:14:51.618	2026-11-25 05:14:51.618
63f81d4b-93ec-4e5a-966a-4df393b1cb0e	Task Deadline Reminder	task.deadline_reminder	TASKS	Upcoming Deadline: {{task_title}} is due on {{task_due_date}}	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Task Deadline Approaching</h2>\n      <p>Hello <strong>{{employee_name}}</strong>,</p>\n       <p>This is a reminder that task <strong>{{task_title}}</strong> under <strong>{{project_name}}</strong> is due on <strong>{{task_due_date}}</strong>.</p>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">Open Task</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Reminder: Task {{task_title}} in {{project_name}} is due on {{task_due_date}}. View: {{action_url}}	["employee_name", "task_title", "project_name", "task_due_date", "action_url"]	t	1	Automated notification prior to task due dates.	\N	2026-11-25 05:14:51.621	2026-11-25 05:14:51.621
19b212c7-01d4-499d-a01b-6b91f8956a07	Task Overdue	task.overdue	TASKS	OVERDUE ALERT: {{task_title}} was due on {{task_due_date}}	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Task is Overdue</h2>\n      <p>Hello <strong>{{employee_name}}</strong>,</p>\n       <p>The deadline for task <strong>{{task_title}}</strong> ({{project_name}}) was <strong>{{task_due_date}}</strong> and is marked as overdue.</p>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">Update Task Progress</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Task {{task_title}} in {{project_name}} is overdue! Due date was {{task_due_date}}.	["employee_name", "task_title", "project_name", "task_due_date", "action_url"]	t	1	Escalation alert when a task misses its scheduled completion.	\N	2026-11-25 05:14:51.624	2026-11-25 05:14:51.624
4999be08-7130-4fcf-a326-05619df87575	Task Completed	task.completed	TASKS	Task Completed: {{task_title}} by {{employee_name}}	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Task Marked as Completed</h2>\n      <p>Task <strong>{{task_title}}</strong> under <strong>{{project_name}}</strong> was completed by <strong>{{employee_name}}</strong>.</p>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">Review Task</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Task {{task_title}} in {{project_name}} was completed by {{employee_name}}.	["employee_name", "task_title", "project_name", "action_url"]	t	1	Notifies task creator or PM when an assignee resolves an item.	\N	2026-11-25 05:14:51.627	2026-11-25 05:14:51.627
7c837eca-3f3a-4aba-bfe5-f58426aec84d	Project Deadline Reminder	project.deadline_reminder	PROJECTS	Project Milestone/Deadline Reminder: {{project_name}}	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Project Deadline Approaching</h2>\n      <p>This is a scheduled reminder for <strong>{{project_name}}</strong>.</p>\n       <div class="card">\n         <strong>Target Date:</strong> {{project_deadline}}<br>\n         <strong>Time Remaining:</strong> {{days_remaining}} day(s)\n       </div>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">View Project Progress</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Project {{project_name}} deadline is in {{days_remaining}} days ({{project_deadline}}).	["project_name", "project_deadline", "days_remaining", "action_url"]	t	1	Automated 7, 3, or 1 day countdown alerts to project teams.	\N	2026-11-25 05:14:51.63	2026-11-25 05:14:51.63
274b25aa-5484-4a14-bf60-f1c0ea132fc8	Project Deadline Changed	project.deadline_changed	PROJECTS	Schedule Revision: {{project_name}} deadline updated	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Project Deadline Rescheduled</h2>\n      <p>The timeline for project <strong>{{project_name}}</strong> has been updated.</p>\n       <div class="card">\n         <strong>Previous Deadline:</strong> {{old_deadline}}<br>\n         <strong>New Deadline:</strong> {{new_deadline}}\n       </div>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">Open Project</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Deadline for {{project_name}} updated from {{old_deadline}} to {{new_deadline}}.	["project_name", "old_deadline", "new_deadline", "reason", "action_url"]	t	1	Sent when PM modifies a project completion milestone.	\N	2026-11-25 05:14:51.633	2026-11-25 05:14:51.633
2fad41df-187a-4057-bf18-cf615f732a25	Project Status Updated	project.status_updated	PROJECTS	Status Changed: {{project_name}} is now {{status}}	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Project Status Updated</h2>\n      <p>The status of <strong>{{project_name}}</strong> was updated to <strong>{{status}}</strong> by {{updated_by}}.</p>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">Check Project</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Project {{project_name}} status changed to {{status}} by {{updated_by}}	["project_name", "status", "updated_by", "action_url"]	t	1	Notifies stakeholders when project progresses between lifecycle stages.	\N	2026-11-25 05:14:51.636	2026-11-25 05:14:51.636
4f6eacc7-984c-436f-8f48-09b8fbefd95d	Project Completed	project.completed	PROJECTS	Congratulations: Project {{project_name}} Completed!	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Project Successfully Delivered!</h2>\n      <p>Congratulations to the entire team! <strong>{{project_name}}</strong> has reached 100% completion and final delivery.</p>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">View Final Report</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Project {{project_name}} has completed successfully on {{completed_date}}!	["project_name", "completed_date", "action_url"]	t	1	Sent to team and executive leadership upon successful sign-off.	\N	2026-11-25 05:14:51.639	2026-11-25 05:14:51.639
a2e46b4c-3b21-4cb3-9306-329aa4994df9	Project Milestone Notification	project.milestone	PROJECTS	Milestone Achieved: {{milestone_name}} ({{project_name}})	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Project Milestone Reached</h2>\n      <p>Milestone <strong>{{milestone_name}}</strong> for <strong>{{project_name}}</strong> has been delivered.</p>\n       <div class="card">Overall Progress: {{completion_percentage}}%</div>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">View Milestones</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Milestone {{milestone_name}} reached on {{project_name}}. Progress: {{completion_percentage}}%	["project_name", "milestone_name", "completion_percentage", "action_url"]	t	1	Sent when a key stage gate or milestone is approved.	\N	2026-11-25 05:14:51.642	2026-11-25 05:14:51.642
228ee889-00e3-428c-92fe-a54f52135a66	Chat Mention Notification	chat.mentioned	CHAT	{{sender_name}} mentioned you in Freelance Tech Chat	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>You Were Mentioned in Chat</h2>\n      <p>Hello <strong>{{recipient_name}}</strong>,</p>\n       <p><strong>{{sender_name}}</strong> mentioned you in <strong>{{channel_name}}</strong>:</p>\n       <div class="card">\n         "{{message_snippet}}"\n       </div>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">Open Conversation</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	{{sender_name}} mentioned you in {{channel_name}}: "{{message_snippet}}". View: {{action_url}}	["recipient_name", "sender_name", "channel_name", "message_snippet", "action_url"]	t	1	Sent when an employee is @mentioned in team channels.	\N	2026-11-25 05:14:51.646	2026-11-25 05:14:51.646
a3d08d20-cb3a-4b6e-96f7-2286e81b0ee3	Group Invitation	chat.group_invite	CHAT	Added to Chat Group: {{group_name}}	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>New Chat Channel Access</h2>\n      <p>Hello <strong>{{employee_name}}</strong>,</p>\n       <p>You have been added to the chat group <strong>{{group_name}}</strong> by {{added_by}}.</p>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">Join Conversation</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	You were added to {{group_name}} by {{added_by}}. Join: {{action_url}}	["employee_name", "group_name", "added_by", "action_url"]	t	1	Sent when invited to a new team discussion space.	\N	2026-11-25 05:14:51.648	2026-11-25 05:14:51.648
9d546c2e-a050-424f-8994-54f2855dda84	Important Company Announcement	company.announcement	ANNOUNCEMENTS	[Freelance Tech] {{announcement_title}}	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>{{announcement_title}}</h2>\n      <div>{{announcement_body}}</div>\n       <div class="card">Issued by: {{published_by}}</div>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">Read Full Announcement</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Freelance Tech Announcement: {{announcement_title}}\n\n{{announcement_body}}\nIssued by: {{published_by}}	["announcement_title", "announcement_body", "published_by", "action_url"]	t	1	Executive broadcast messages from CEO/HR to all employees.	\N	2026-11-25 05:14:51.652	2026-11-25 05:14:51.652
6cef2140-eb11-47d5-961e-c07e78b591a8	Password Reset	auth.password_reset	SYSTEM	Freelance Tech Password Reset Code	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>Password Reset Request</h2>\n      <p>Hello <strong>{{employee_name}}</strong>,</p>\n       <p>We received a request to reset your password. Use the verification token below:</p>\n       <div class="card" style="text-align: center; font-size: 24px; font-weight: bold; letter-spacing: 4px; color: #4f46e5;">\n         {{reset_code}}\n       </div>\n       <p>This code will expire in {{expiry_minutes}} minutes. If you did not make this request, please contact IT immediately.</p>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">Reset Password</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Password Reset Code: {{reset_code}}. Valid for {{expiry_minutes}} minutes.	["employee_name", "reset_code", "expiry_minutes", "action_url"]	t	1	Sent when an employee requests a secure recovery pin/link.	\N	2026-11-25 05:14:51.656	2026-11-25 05:14:51.656
fb4ca524-6ff4-4f32-9b28-2701ff814e7a	Account Security Alert	auth.security_alert	SYSTEM	Security Alert: New Sign-In to Your Freelance Tech Account	\n<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }\n    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }\n    .header { background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); color: #ffffff; padding: 32px 24px; text-align: center; }\n    .brand-title { font-size: 24px; font-weight: 800; letter-spacing: 1px; margin: 0; color: #ffffff; }\n    .brand-sub { font-size: 12px; color: #cbd5e1; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px; }\n    .content { padding: 36px 28px; line-height: 1.6; font-size: 14px; }\n    .content h2 { margin: 0 0 16px; font-size: 20px; font-weight: 700; color: #0f172a; }\n    .card { background: #f8fafc; border-left: 4px solid #6366f1; border-radius: 8px; padding: 18px 20px; margin: 20px 0; font-size: 13px; line-height: 1.7; border: 1px solid #e2e8f0; border-left-width: 4px; }\n    .highlight { font-weight: 600; color: #0f172a; }\n    .btn-container { text-align: center; margin: 28px 0 10px; }\n    .btn { display: inline-block; background: #6366f1; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 13px; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25); }\n    .footer { background: #f1f5f9; color: #64748b; padding: 20px 24px; text-align: center; font-size: 11px; border-top: 1px solid #e2e8f0; }\n    .footer p { margin: 4px 0; }\n  </style>\n</head>\n<body>\n  <div class="container">\n    <div class="header">\n      <div class="brand-title">FREELANCE TECH</div>\n      <div class="brand-sub">Office Management System</div>\n    </div>\n    <div class="content">\n      <h2>New Account Sign-In Detected</h2>\n      <p>Hello <strong>{{employee_name}}</strong>,</p>\n       <p>A new login was recorded on your Freelance Tech account.</p>\n       <div class="card">\n         <strong>IP Address:</strong> {{ip_address}}<br>\n         <strong>Device / Agent:</strong> {{device_info}}<br>\n         <strong>Timestamp:</strong> {{login_time}}\n       </div>\n       <p>If this was not you, please lock your account immediately.</p>\n      <div class="btn-container"><a href="{{action_url}}" class="btn">Review Security Settings</a></div>\n    </div>\n    <div class="footer">\n      <p>&copy; 2026 Freelance Tech. All rights reserved.</p>\n      <p>This is an automated confidential communication from Freelance Tech Business Management Suite.</p>\n    </div>\n  </div>\n</body>\n</html>\n	Security Alert: Login detected at {{login_time}} from {{ip_address}} ({{device_info}}).	["employee_name", "ip_address", "device_info", "login_time", "action_url"]	t	1	Sent upon sign-in from unexpected browser or location.	\N	2026-11-25 05:14:51.659	2026-11-25 05:14:51.659
\.


--
-- Data for Name: Employee; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Employee" (id, "userId", "employeeCode", "departmentId", "designationId", "managerId", "employmentType", status, "dateOfJoining", "dateOfLeaving", phone, address, "emergencyContact", "createdAt", "updatedAt") FROM stdin;
d1c8cd6e-9808-4109-8f21-f55daf8aa6dd	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	EMP-0002	3f85dad0-6d18-46c0-b5a2-941f75376ae2	61705b76-9d07-4675-bab0-128f2b827d54	\N	FULL_TIME	ACTIVE	2026-11-10 00:00:00	\N	8946029205	C-42,Priyanaka avenue,Malligai Apartments	8838707280	2026-11-10 14:00:06.732	2026-11-10 14:00:06.732
5c95d655-9a81-47f4-a0f3-02c20ffc4dfa	32cf9232-4238-4ca4-bc47-882f49f06435	CEO-001	\N	\N	\N	FULL_TIME	ACTIVE	2026-11-23 18:20:35.828	\N	\N	\N	\N	2026-11-23 18:20:35.835	2026-11-23 18:20:35.835
378bf02a-548b-44a8-98f0-b77d77a05d8a	0210658e-062d-4ac9-9577-9ec3a6649855	EMP-0003	07fe73a4-4667-48ca-a4a8-4ee372939742	550cad57-e766-43eb-a047-d20c3bab127a	\N	FULL_TIME	ACTIVE	2026-11-22 00:00:00	\N	8838707280	C-42 Madurai	8946029207	2026-11-22 16:41:02.484	2026-11-24 08:57:53.304
b3767d0d-d1b7-46ce-9c96-3f36fb1252e7	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	EMP-0004	232b94ad-2757-495d-a798-ddc570c5df97	3e319c4a-bd94-4249-9085-6a0ba2e28741	\N	FULL_TIME	ACTIVE	2026-11-24 00:00:00	\N	8838707287	C-42	1234567890	2026-11-24 14:42:43.67	2026-11-24 15:27:55.722
b32a2cb8-768f-4891-95c5-d4d0f85e43f0	96be0076-20a1-4dd6-b506-6694df05eb3d	CEO-002	\N	\N	\N	FULL_TIME	ACTIVE	2026-11-25 05:03:17.688	\N	\N	\N	\N	2026-11-25 05:03:17.692	2026-11-25 05:03:17.692
f47acd36-440e-489f-9e50-1cf25ddf0a25	4f756241-156b-4b41-adea-23ce7d815d03	EMP-0006	e44dbe5f-ebdd-4949-867d-2bb6fbd7495d	86e8b6bb-ee8a-4f18-88f9-06ea23459f1c	\N	FULL_TIME	ACTIVE	2026-11-25 00:00:00	\N	894602807	Madurai	\N	2026-11-25 11:16:39.137	2026-11-25 11:16:39.137
f988fea3-06e2-45c6-911a-e9693c01f4ec	b48e4f26-3b49-4804-a018-05058fedc58f	EMP-0007	b6f37f35-4449-49f8-9b29-942345bcef05	9122b9b4-5cdc-41da-a31f-eae7b4bffc65	\N	FULL_TIME	ACTIVE	2026-11-25 00:00:00	\N	8946028704	Madurai	\N	2026-11-25 13:00:43.913	2026-11-25 13:00:43.913
\.


--
-- Data for Name: EmployeeDocument; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."EmployeeDocument" (id, "employeeId", title, "documentType", "fileUrl", "fileSize", "uploadedBy", "createdAt", "updatedAt", description, "expiryDate") FROM stdin;
\.


--
-- Data for Name: EmployeeRequest; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."EmployeeRequest" (id, "requestNo", "employeeId", type, description, status, "reviewerId", comments, "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: Expense; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Expense" (id, "expenseNo", title, category, amount, "projectId", status, "receiptUrl", "expenseDate", "createdById", "approvedById", "createdAt", "updatedAt", description, "gstAmount", "gstRate", "paymentMethod", "paymentRef", "rejectionReason", "totalAmount", "vendorGstin", "vendorName") FROM stdin;
4cb7fffc-7389-41df-a311-b193ad0a2d9d	EXP-2026-0001	Server	Software & Subscriptions	1000.00	\N	APPROVED	\N	2026-11-25 00:00:00	96be0076-20a1-4dd6-b506-6694df05eb3d	96be0076-20a1-4dd6-b506-6694df05eb3d	2026-11-25 07:57:48.591	2026-11-25 07:57:59.864	\N	180.00	18.00	BANK_TRANSFER	\N	\N	1180.00	\N	Srini
461b8108-8b37-433d-bccb-5bedb0773c97	EXP-0002	Client Travel Demonstration	TRAVEL	150.00	\N	APPROVED	\N	2026-11-25 16:26:14.479	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	0210658e-062d-4ac9-9577-9ec3a6649855	2026-11-25 16:26:14.591	2026-11-25 17:15:34.566	\N	0.00	0.00	BANK_TRANSFER	\N	\N	150.00	\N	\N
837e67ab-6026-4942-8ba5-b61f23a19be2	EXP-2026-0003	nothinh	Software & Subscriptions	10000.00	\N	APPROVED	\N	2026-11-26 00:00:00	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	2026-11-26 09:30:58.729	2026-11-26 09:31:07.994	\N	1800.00	18.00	BANK_TRANSFER	\N	\N	11800.00	\N	bcbcb
60f74640-7d7d-49f4-8dfd-3375e7fa4b5c	EXP-0004	nsnjsnj	TRAVEL	10.00	\N	APPROVED	\N	2026-11-26 00:00:00	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	2026-11-26 09:32:42.232	2026-11-26 09:32:48.132	\N	0.00	0.00	BANK_TRANSFER	\N	\N	10.00	\N	\N
4812b5d8-8953-4c22-a4d1-6912b376f449	EXP-2026-0005	ncjncn	Software & Subscriptions	1000.00	\N	APPROVED	\N	2026-11-26 00:00:00	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	2026-11-26 09:42:14.068	2026-11-26 09:42:20.556	\N	180.00	18.00	BANK_TRANSFER	\N	\N	1180.00	\N	kjwncjwnc
4d2c0484-1a4e-4601-b2ac-7142277e93a9	EXP-0006	m ewf	TRAVEL	1.00	\N	PENDING	\N	2026-11-26 00:00:00	b48e4f26-3b49-4804-a018-05058fedc58f	\N	2026-11-26 09:55:38.603	2026-11-26 09:55:38.603	\N	0.00	0.00	BANK_TRANSFER	\N	\N	1.00	\N	\N
\.


--
-- Data for Name: Holiday; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Holiday" (id, name, date, type, description, "createdAt", "updatedAt") FROM stdin;
20f30f0d-8c3d-493d-a97b-d8792b36d8ec	tmrw	2026-11-23	GAZETTED	\N	2026-11-23 15:55:44.01	2026-11-23 15:55:44.01
\.


--
-- Data for Name: Invoice; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Invoice" (id, "invoiceNo", "clientId", "projectId", status, "issueDate", "dueDate", subtotal, "discountRate", discount, "taxRate", "taxAmount", "totalAmount", "paidAmount", "pdfUrl", terms, notes, "createdAt", "updatedAt", "billingAddress", "cancelReason", "cancelledAt", "cgstAmount", "clientGstin", "creditNoteAmount", "igstAmount", "placeOfSupply", "sentAt", "sgstAmount") FROM stdin;
6c9fd1a3-abe5-4431-b1f0-cdd846669cef	INV-2026-0001	dfdad0fd-22ad-4380-b6d9-07edccd37005	f111f6d2-a6fe-41f2-9fe3-98853a8c20e9	SENT	2026-11-24 08:28:03.097	2026-12-09 00:00:00	10000.00	0.00	0.00	18.00	1800.00	11800.00	0.00	/uploads/invoices/tax-invoice-INV-2026-0001-1795508883131.pdf	Payment due within 15 calendar days from invoice date.	\N	2026-11-24 08:28:03.102	2026-11-24 08:28:03.307	Corporate Billing Address	\N	\N	900.00	\N	0.00	0.00	Within State (Telangana - 36)	2026-11-24 08:28:03.097	900.00
\.


--
-- Data for Name: InvoiceItem; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."InvoiceItem" (id, "invoiceId", description, quantity, "unitPrice", "totalPrice", "createdAt", "updatedAt", discount, "hsnSac", "taxRate", "taxableAmount", unit) FROM stdin;
d68f93a2-f8f1-40f6-84b9-49c729792115	6c9fd1a3-abe5-4431-b1f0-cdd846669cef	Enterprise Software Engineering Services	1	10000.00	11800.00	2026-11-24 08:28:03.102	2026-11-24 08:28:03.102	0.00	998314	18.00	10000.00	hrs
\.


--
-- Data for Name: Lead; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Lead" (id, title, "companyName", "contactName", email, phone, "alternatePhone", "alternateEmail", status, source, "estimatedValue", notes, "followUpDate", "assignedToId", "convertedClientId", "createdAt", "updatedAt") FROM stdin;
2876017d-69f3-4052-aadd-b49c5c2fd921	Srini	xyz	Srini	sri@gmail.com	1234567890	\N	\N	WON	Website	10000.00	nill	2026-11-24 00:00:00	d1c8cd6e-9808-4109-8f21-f55daf8aa6dd	dfdad0fd-22ad-4380-b6d9-07edccd37005	2026-11-22 12:18:39.111	2026-11-23 16:04:50.321
\.


--
-- Data for Name: LeaveRequest; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."LeaveRequest" (id, "employeeId", "leaveTypeId", "startDate", "endDate", "totalDays", reason, status, "approvedById", "createdAt", "updatedAt", "approvalRemarks", "approvedAt") FROM stdin;
a6705dd3-8481-4a5d-be96-8f0aacd98e55	d1c8cd6e-9808-4109-8f21-f55daf8aa6dd	e89576a6-4cfe-4447-9fae-69065602b094	2026-11-23	2026-11-25	3.0	testing	APPROVED	0210658e-062d-4ac9-9577-9ec3a6649855	2026-11-23 15:21:34.826	2026-11-23 15:21:45.084	\N	\N
0a1a7aeb-5fba-4ed0-8467-eef91ba4b8e7	378bf02a-548b-44a8-98f0-b77d77a05d8a	e89576a6-4cfe-4447-9fae-69065602b094	2026-11-23	2026-11-23	1.0	testing 01	APPROVED	32cf9232-4238-4ca4-bc47-882f49f06435	2026-11-23 15:21:58.906	2026-11-23 15:22:50.319	\N	\N
67fa802a-2be5-41ce-afd4-1755045d01d1	378bf02a-548b-44a8-98f0-b77d77a05d8a	e89576a6-4cfe-4447-9fae-69065602b094	2026-12-01	2026-12-02	2.0	HR Personal leave request test	APPROVED	32cf9232-4238-4ca4-bc47-882f49f06435	2026-11-23 15:50:27.091	2026-11-23 15:50:27.252	Approved by CEO directly.	2026-11-23 15:50:27.25
b6fe745f-6140-4946-9477-95fb67606ffa	d1c8cd6e-9808-4109-8f21-f55daf8aa6dd	e89576a6-4cfe-4447-9fae-69065602b094	2026-12-10	2026-12-11	2.0	Employee family event	APPROVED	0210658e-062d-4ac9-9577-9ec3a6649855	2026-11-23 15:50:27.272	2026-11-23 15:50:27.298	Approved by HR Manager.	2026-11-23 15:50:27.296
e98b9466-402d-4271-b25a-24af98ead7bc	378bf02a-548b-44a8-98f0-b77d77a05d8a	e89576a6-4cfe-4447-9fae-69065602b094	2026-11-23	2026-11-23	1.0	testing 02	APPROVED	32cf9232-4238-4ca4-bc47-882f49f06435	2026-11-23 15:54:18.412	2026-11-23 15:54:40.665	\N	2026-11-23 15:54:40.663
ded4d859-821b-457f-b67c-1731d2c249a1	b3767d0d-d1b7-46ce-9c96-3f36fb1252e7	e89576a6-4cfe-4447-9fae-69065602b094	2026-11-24	2026-11-24	1.0	testsing pls	APPROVED	0210658e-062d-4ac9-9577-9ec3a6649855	2026-11-24 15:41:54.935	2026-11-24 15:42:06.67	\N	2026-11-24 15:42:06.669
76fc6aba-c68e-4e96-8856-6af9c1b4afa7	b3767d0d-d1b7-46ce-9c96-3f36fb1252e7	e89576a6-4cfe-4447-9fae-69065602b094	2026-11-26	2026-11-26	1.0	dnejndejnfenfe	PENDING	\N	2026-11-26 09:44:44.461	2026-11-26 09:44:44.461	\N	\N
\.


--
-- Data for Name: LeaveType; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."LeaveType" (id, name, "daysAllowed", "isPaid", description, "createdAt", "updatedAt") FROM stdin;
e89576a6-4cfe-4447-9fae-69065602b094	Casual Leave (CL)	12	t	General personal/casual leaves	2026-11-23 11:29:25.342	2026-11-23 11:29:25.342
d73762df-d77b-46f8-857d-e41107b11d54	Sick Leave (SL)	10	t	Medical and health leaves	2026-11-23 11:29:25.359	2026-11-23 11:29:25.359
587ab52c-62ec-4308-a0d2-07867b7f8d78	Paid / Earned Leave (PL)	15	t	Annual earned privileged leave	2026-11-23 11:29:25.362	2026-11-23 11:29:25.362
7930cc5a-92b1-40f7-af77-fc7dff5c6243	Maternity / Paternity Leave	30	t	Parental leave quota	2026-11-23 11:29:25.365	2026-11-23 11:29:25.365
7617df0d-6a49-4321-9957-49e76b00da30	Compensatory Off (Comp-Off)	5	t	Compensatory off for weekend overtime	2026-11-23 11:29:25.368	2026-11-23 11:29:25.368
d00e296a-fe0e-4e7b-a6dc-f6f634a2b225	Loss of Pay (LOP) / Unpaid	30	f	Leave without pay	2026-11-23 11:29:25.371	2026-11-23 11:29:25.371
\.


--
-- Data for Name: MessageReaction; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."MessageReaction" (id, "messageId", "userId", emoji, "createdAt") FROM stdin;
\.


--
-- Data for Name: MessageReadReceipt; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."MessageReadReceipt" (id, "messageId", "userId", "readAt") FROM stdin;
\.


--
-- Data for Name: Notification; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Notification" (id, "userId", title, message, type, "isRead", "linkUrl", "createdAt", "updatedAt", category, metadata) FROM stdin;
f60f55b8-d078-4f14-a633-6b5982b765c8	0210658e-062d-4ac9-9577-9ec3a6649855	Announcement: testing tmrw is monday	tmrw is monday guys	INFO	t	/dashboard/announcements	2026-11-22 16:46:52.634	2026-11-23 06:40:21.548	SYSTEM	\N
06f83b2c-16cc-4434-90e1-a62c349af5b6	32cf9232-4238-4ca4-bc47-882f49f06435	Announcement: testing tmrw is monday	tmrw is monday guys	INFO	t	/dashboard/announcements	2026-11-22 16:46:52.604	2026-11-23 09:21:13.354	SYSTEM	\N
4a76fed5-73a1-427b-a2c1-65fa6d0a4a5d	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Announcement: testing tmrw is monday	tmrw is monday guys	INFO	t	/dashboard/announcements	2026-11-22 16:46:52.422	2026-11-23 09:26:39.223	SYSTEM	\N
4439217d-48cd-43e2-bea1-524095de1c8a	0210658e-062d-4ac9-9577-9ec3a6649855	Leave Request Approved	Your leave request for 2 day(s) from 1/12/2026 has been approved by Srinivas. Remarks: Approved by CEO directly.	SUCCESS	t	/hr/leave-management	2026-11-23 15:50:27.261	2026-11-23 16:49:35.298	SYSTEM	\N
e9e3d05d-280c-473b-be76-68681bfc4d9c	0210658e-062d-4ac9-9577-9ec3a6649855	New Leave Request Received	Srini K A (EMPLOYEE) submitted a leave request for 2 day(s).	INFO	t	/hr/leave-management	2026-11-23 15:50:27.28	2026-11-23 16:49:35.298	SYSTEM	\N
6c6100f0-23c3-4f6a-9b39-1518c2ded9b2	0210658e-062d-4ac9-9577-9ec3a6649855	Leave Request Approved	Your leave request for 1 day(s) from 23/11/2026 has been approved by Srinivas.	SUCCESS	t	/hr/leave-management	2026-11-23 15:54:40.704	2026-11-23 16:49:35.298	SYSTEM	\N
a0bf5368-5fe8-4732-8f41-b699be3335c4	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Leave Request Approved	Your leave request for 2 day(s) from 10/12/2026 has been approved by Saritha. Remarks: Approved by HR Manager.	SUCCESS	t	/employee/leave-history	2026-11-23 15:50:27.304	2026-11-23 17:58:51.238	SYSTEM	\N
1bacca3c-4c8a-4e46-9a4d-975adfc75466	32cf9232-4238-4ca4-bc47-882f49f06435	HR Leave Request Submitted	HR Manager Saritha K A submitted a leave request for 2 day(s) from 1/12/2026 to 2/12/2026.	INFO	t	/ceo/leave-management	2026-11-23 15:50:27.213	2026-11-24 06:45:08.68	SYSTEM	\N
fbf8f21f-992e-48ee-80a6-b8363db1f445	32cf9232-4238-4ca4-bc47-882f49f06435	HR Leave Request Submitted	HR Manager Saritha K A submitted a leave request for 1 day(s) from 23/11/2026 to 23/11/2026.	INFO	t	/ceo/leave-management	2026-11-23 15:54:18.542	2026-11-24 06:45:08.68	SYSTEM	\N
7c258ea7-a655-4bdb-8b3d-93d4e5a0c1c4	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	Leave Request Approved	Your leave request for 1 day(s) from 24/11/2026 has been approved by Saritha.	SUCCESS	t	/employee/leave-history	2026-11-24 15:42:06.8	2026-11-24 15:42:19.38	SYSTEM	\N
654af62d-94d2-4a8f-aada-8e197714df75	32cf9232-4238-4ca4-bc47-882f49f06435	New message from Saritha K A	hi boos	INFO	t	/chat	2026-11-24 16:48:12.312	2026-11-24 17:15:04.026	SYSTEM	\N
4415dead-5ad1-40cb-bd76-4c1bb3dc0cfe	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 05:37:54.967	2026-11-25 10:58:17.536	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
dd63e9ef-2bac-43bc-bce6-41618f84ac80	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 05:38:38.814	2026-11-25 10:58:17.536	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
52e5ace4-09b5-4e7c-9f5c-7e284dbbb927	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 06:30:00.347	2026-11-25 10:58:17.536	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
7aed69e0-5916-4177-b2ca-f3aa98f921ce	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 07:30:00.273	2026-11-25 10:58:17.536	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
adfbe356-cc3d-40cd-aabd-63d65f6cda69	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 07:54:15.474	2026-11-25 10:58:17.536	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
5b7ba7ac-758d-4c40-84b0-64f9ec42ffc5	0210658e-062d-4ac9-9577-9ec3a6649855	New Leave Request Received	Dharshini K A (FINANCE_MANAGER) submitted a leave request for 1 day(s).	INFO	t	/hr/leave-management	2026-11-24 15:41:54.952	2026-11-25 17:25:45.92	SYSTEM	\N
d75b9bb2-e063-40f7-9aa1-975e76d8b32c	0210658e-062d-4ac9-9577-9ec3a6649855	New message from Srinivas CEO	hi	INFO	t	/chat	2026-11-24 16:14:25.891	2026-11-25 17:25:45.92	SYSTEM	\N
ff6f987a-1544-4587-8c82-012a49a58752	0210658e-062d-4ac9-9577-9ec3a6649855	New message from Srinivas CEO	Sent an attachment	INFO	t	/chat	2026-11-24 16:14:47.458	2026-11-25 17:25:45.92	SYSTEM	\N
526043f3-6d4a-4b8c-9b95-7a0c6d3c8af6	0210658e-062d-4ac9-9577-9ec3a6649855	New message from Srinivas CEO	Sent an attachment	INFO	t	/chat	2026-11-24 16:33:52.566	2026-11-25 17:25:45.92	SYSTEM	\N
419c7ae4-5d2a-4837-a51e-4942ec6d653f	0210658e-062d-4ac9-9577-9ec3a6649855	New message from Srinivas CEO	Sent an attachment	INFO	t	/chat	2026-11-24 16:39:51.773	2026-11-25 17:25:45.92	SYSTEM	\N
1af8e765-529e-4c60-abca-95abeed6e39d	0210658e-062d-4ac9-9577-9ec3a6649855	New message from Srinivas CEO	Sent an attachment	INFO	t	/chat	2026-11-24 16:40:00.221	2026-11-25 17:25:45.92	SYSTEM	\N
01cf4798-2293-4e3b-a0c1-a163b3afb601	0210658e-062d-4ac9-9577-9ec3a6649855	New message from Srinivas CEO	hi hr	INFO	t	/chat	2026-11-24 16:48:27.91	2026-11-25 17:25:45.92	SYSTEM	\N
d819c8ac-012e-48fd-af0b-8cce7d4309b0	0210658e-062d-4ac9-9577-9ec3a6649855	New message from Srinivas CEO	Sent an attachment	INFO	t	/chat	2026-11-24 17:00:53.302	2026-11-25 17:25:45.92	SYSTEM	\N
ba9e825d-5e9c-41e8-87cf-122810adabba	0210658e-062d-4ac9-9577-9ec3a6649855	New message from Srinivas CEO	🥲	INFO	t	/chat	2026-11-24 17:02:48.473	2026-11-25 17:25:45.92	SYSTEM	\N
3e18f945-ae48-46f5-9db9-b1f3e470c2b2	0210658e-062d-4ac9-9577-9ec3a6649855	New message from Srinivas CEO	hi	INFO	t	/chat	2026-11-24 17:14:15.199	2026-11-25 17:25:45.92	SYSTEM	\N
34e68d82-9eb2-4ac8-b246-19610bd3350c	b48e4f26-3b49-4804-a018-05058fedc58f	Srinivas CEO in Freelance Tech Demo	hi	INFO	f	/chat	2026-11-26 08:51:28.896	2026-11-26 08:51:28.896	SYSTEM	\N
a0140b92-0ed1-4f08-923f-ec7e66719a3a	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	Srini K A in Freelance Tech	Hi	INFO	f	/chat	2026-11-25 10:58:09.801	2026-11-25 10:58:09.801	SYSTEM	\N
c04797e8-9c4b-49dc-9b86-a57af707bad5	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 08:10:31.287	2026-11-25 10:58:17.536	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
8ee64483-282b-440e-9718-3c3607abec0a	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 08:14:06.092	2026-11-25 10:58:17.536	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
a1d16059-8a6f-4e03-ad32-3e519781af27	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 08:19:20.06	2026-11-25 10:58:17.536	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
8562728f-cb7a-4bb2-a983-86da06187a99	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 10:31:05.61	2026-11-25 10:58:17.536	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
f6d9ddaa-e12b-4ff2-b7c6-a02ec6133416	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 10:33:04.554	2026-11-25 10:58:17.536	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
22bef52c-7870-4bb7-9282-c175dc392d2c	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 10:45:26.232	2026-11-25 10:58:17.536	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
aa1dd30a-11fc-4809-afe8-5154026ac596	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 10:48:53.984	2026-11-25 10:58:17.536	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
0765eac2-c9ca-45f2-aabe-9efc14550552	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 10:50:26.608	2026-11-25 10:58:17.536	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
d44fef4c-e202-4b74-89e0-19caf6a6cc03	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 10:55:44.731	2026-11-25 10:58:17.536	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
43b02a2f-dafb-4080-a6e8-d8e55031222e	32cf9232-4238-4ca4-bc47-882f49f06435	Srini K A in Freelance Tech	Hi	INFO	t	/chat	2026-11-25 10:58:09.798	2026-11-25 11:10:44.498	SYSTEM	\N
04c072e0-6cd1-462c-86b5-56a13cd5d2fd	0210658e-062d-4ac9-9577-9ec3a6649855	Srini K A in Freelance Tech	Hi	INFO	t	/chat	2026-11-25 10:58:09.799	2026-11-25 17:25:45.92	SYSTEM	\N
0366d79d-6b34-4ed8-820a-5789f4b3b92e	96be0076-20a1-4dd6-b506-6694df05eb3d	Srinivas CEO in Freelance Tech Demo	hi	INFO	f	/chat	2026-11-26 08:51:28.897	2026-11-26 08:51:28.897	SYSTEM	\N
148d9e10-7afb-448f-acb7-3aa2a5a0db35	32cf9232-4238-4ca4-bc47-882f49f06435	New message from Srini K A	Hi sir	INFO	t	/chat	2026-11-25 11:11:12.405	2026-11-25 11:18:34.039	SYSTEM	\N
78dd2a2f-f1aa-4e7e-aeac-c4c61879da2b	4f756241-156b-4b41-adea-23ce7d815d03	Welcome to Freelance Tech!	Welcome to the team! Your profile as Team Leader in Team leader has been created.	INFO	t	\N	2026-11-25 11:16:39.172	2026-11-25 11:48:36.521	HR	{"action_url": "http://localhost:3000/freelance-tech/employee/dashboard", "department": "Team leader", "designation": "Team Leader", "employee_name": "Siva Rajam", "employee_email": "siva@gmail.com"}
6f00e954-4791-4541-bc1e-18fdd2ea8487	4f756241-156b-4b41-adea-23ce7d815d03	New message from Srinivas CEO	HI	INFO	t	/chat	2026-11-25 11:18:20.08	2026-11-25 11:48:36.521	SYSTEM	\N
f76711eb-521a-42ef-9815-67d0d0d2744e	32cf9232-4238-4ca4-bc47-882f49f06435	Added to Project Team: Alpha Agile Delivery Squad	You were assigned as FRONTEND_DEVELOPER on project "Shop Website".	INFO	t	/freelance-tech/employee/projects	2026-11-25 12:00:38.826	2026-11-25 13:00:03.328	PROJECTS	{"project_name": "Shop Website", "employee_name": "Srinivas", "responsibility": "FRONTEND_DEVELOPER"}
53a86510-a60d-4521-b4ef-87c5354ecb33	32cf9232-4238-4ca4-bc47-882f49f06435	New Project Assignment: Shop Website	You have been assigned to project "Shop Website" as FRONTEND_DEVELOPER (Priority: HIGH).	INFO	t	/freelance-tech/employee/projects	2026-11-25 12:00:38.902	2026-11-25 13:00:03.328	PROJECTS	{"deadline": "Ongoing", "project_name": "Shop Website", "employee_name": "Srinivas", "responsibility": "FRONTEND_DEVELOPER"}
29a7c773-cacb-4d77-9d17-feecc37dfe34	b48e4f26-3b49-4804-a018-05058fedc58f	Welcome to Freelance Tech!	Welcome to the team! Your profile as New PM in Project manager has been created.	INFO	f	\N	2026-11-25 13:00:43.988	2026-11-25 13:00:43.988	HR	{"action_url": "http://localhost:3000/freelance-tech/employee/dashboard", "department": "Project manager", "designation": "New PM", "employee_name": "Ram Kumar", "employee_email": "ram@gmail.com"}
4aaa2856-2164-481f-9b9a-dc8da08bc147	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 11:08:17.656	2026-11-25 15:49:09.347	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
f9cd03bc-42a3-4c57-8adc-3294896c8e76	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 11:30:00.114	2026-11-25 15:49:09.347	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
cbe974b7-bbe6-4dc5-bc18-9af982309250	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 11:44:08.608	2026-11-25 15:49:09.347	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
5080dd3c-afc9-4232-a12e-1863e8c556da	4f756241-156b-4b41-adea-23ce7d815d03	Project Team Created: Alpha Agile Delivery Squad	You have successfully established team "Alpha Agile Delivery Squad" for Shop Website.	SUCCESS	t	/freelance-tech/team-leader/project-teams/63a1f22c-3b1f-4838-a98b-ac87f6989263	2026-11-25 12:00:38.808	2026-11-26 07:04:35.616	PROJECTS	{"team_name": "Alpha Agile Delivery Squad", "project_name": "Shop Website", "employee_name": "Siva"}
42bd8d6b-d5ef-4e8f-94d3-c7ae8554b9a9	4f756241-156b-4b41-adea-23ce7d815d03	Project Team Created: Team xyz	You have successfully established team "Team xyz" for Shop Website.	SUCCESS	t	/freelance-tech/team-leader/project-teams/6f8766ac-0414-4e42-a1ba-6dbbb3df79fc	2026-11-25 12:26:04.487	2026-11-26 07:04:35.616	PROJECTS	{"team_name": "Team xyz", "project_name": "Shop Website", "employee_name": "Siva"}
dd1c665c-e364-4311-89c8-c6a19ac308e8	96be0076-20a1-4dd6-b506-6694df05eb3d	Srinivas CEO in Freelance Tech Demo	hi	INFO	f	/chat	2026-11-25 15:24:03.503	2026-11-25 15:24:03.503	SYSTEM	\N
e70ad39a-33ae-435b-b267-561034549340	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	Srinivas CEO in Freelance Tech Demo	hi	INFO	f	/chat	2026-11-25 15:24:03.503	2026-11-25 15:24:03.503	SYSTEM	\N
57796139-1353-4c0d-a04c-54be55ebc72d	b48e4f26-3b49-4804-a018-05058fedc58f	Srinivas CEO in Freelance Tech Demo	hi	INFO	f	/chat	2026-11-25 15:24:03.503	2026-11-25 15:24:03.503	SYSTEM	\N
a2656c3f-939c-4809-8f65-20bb5e1ef238	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 12:02:34.586	2026-11-25 15:49:09.347	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
c2bd5d9c-2a05-42c6-a41f-34967d9fcd6a	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 12:11:14.843	2026-11-25 15:49:09.347	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
909c5967-8667-41d5-81d8-f1b45b63838e	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Added to Project Team: Team xyz	You were assigned as FRONTEND_DEVELOPER on project "Shop Website".	INFO	t	/freelance-tech/employee/projects	2026-11-25 12:26:04.542	2026-11-25 15:49:09.347	PROJECTS	{"project_name": "Shop Website", "employee_name": "Srini", "responsibility": "FRONTEND_DEVELOPER"}
d6d5abc4-5049-4a74-ad3f-5ad5aad118b3	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 12:35:12.791	2026-11-25 15:49:09.347	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
b72e4dc6-901c-405f-9041-0ade1a403413	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 13:07:43.403	2026-11-25 15:49:09.347	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
f4e5a296-8074-4aaf-b724-49ff564447fa	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 13:22:55.664	2026-11-25 15:49:09.347	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
9322957b-f105-4c5e-a1db-0d0bd802184b	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 13:30:00.187	2026-11-25 15:49:09.347	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
a5e22653-c451-40ac-bd1f-ef4413fba110	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 13:44:09.346	2026-11-25 15:49:09.347	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
bd46764c-2cdc-4930-a4da-9bde8bec0f8c	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 14:49:32.025	2026-11-25 15:49:09.347	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
6e24884e-b2e5-43c5-acf8-acb405b25e1d	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 15:19:15.154	2026-11-25 15:49:09.347	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
c0c9a0ce-961b-4a78-a267-418e448ab3f3	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Srinivas CEO in Freelance Tech Demo	hi	INFO	t	/chat	2026-11-25 15:24:03.503	2026-11-25 15:49:09.347	SYSTEM	\N
5c7466b0-ae60-49e9-af87-87cb3ac5c793	0210658e-062d-4ac9-9577-9ec3a6649855	Srinivas CEO in Freelance Tech Demo	hi	INFO	t	/chat	2026-11-25 15:24:03.502	2026-11-25 17:25:45.92	SYSTEM	\N
a1971406-0976-42b5-af42-79cf76ecf688	4f756241-156b-4b41-adea-23ce7d815d03	Srinivas CEO in Freelance Tech Demo	hi	INFO	t	/chat	2026-11-25 15:24:03.503	2026-11-26 07:04:35.616	SYSTEM	\N
ceb0d83a-90f0-4488-b01a-a17333d292ee	4f756241-156b-4b41-adea-23ce7d815d03	Srinivas CEO in Freelance Tech Demo	hi	INFO	t	/chat	2026-11-26 08:51:28.896	2026-11-26 09:58:04.167	SYSTEM	\N
3b9df328-2028-4173-a791-677ffc54d465	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 15:30:00.196	2026-11-25 15:49:09.347	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
2c1ab3eb-eda3-4785-8dd7-c2f3d97c507e	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 15:44:31.935	2026-11-25 15:49:09.347	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
99ea9a74-f218-49a1-938b-257df442eded	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 15:47:30.687	2026-11-25 15:49:09.347	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
0fbcf36a-5129-41cc-81ac-c9d1ff03d385	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 15:47:48.177	2026-11-25 15:49:09.347	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
f22be24d-0da0-4099-a3b3-c4e2d385cfc5	96be0076-20a1-4dd6-b506-6694df05eb3d	Notification Check for CEO	Testing email and in-app synchronization for role: CEO	INFO	f	\N	2026-11-25 17:05:08.099	2026-11-25 17:05:08.099	TASKS	{"task_title": "Global Delivery Verification", "project_name": "Shop Website", "employee_name": "Nisaanth MS", "task_due_date": "27/11/2026"}
8f43f8ff-4b5f-42bf-a873-cb9ebf95374b	32cf9232-4238-4ca4-bc47-882f49f06435	Notification Check for CEO	Testing email and in-app synchronization for role: CEO	INFO	f	\N	2026-11-25 17:05:08.318	2026-11-25 17:05:08.318	TASKS	{"task_title": "Global Delivery Verification", "project_name": "Shop Website", "employee_name": "Srinivas CEO", "task_due_date": "27/11/2026"}
55076b4f-d79e-41d8-a39a-d81826e4b2ac	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	Notification Check for FINANCE_MANAGER	Testing email and in-app synchronization for role: FINANCE_MANAGER	INFO	f	\N	2026-11-25 17:05:08.421	2026-11-25 17:05:08.421	TASKS	{"task_title": "Global Delivery Verification", "project_name": "Shop Website", "employee_name": "Dharshini K A", "task_due_date": "27/11/2026"}
f7d4db64-bfc4-4806-b335-d61b0452259d	b48e4f26-3b49-4804-a018-05058fedc58f	Notification Check for PROJECT_MANAGER	Testing email and in-app synchronization for role: PROJECT_MANAGER	INFO	f	\N	2026-11-25 17:05:08.458	2026-11-25 17:05:08.458	TASKS	{"task_title": "Global Delivery Verification", "project_name": "Shop Website", "employee_name": "Ram Kumar", "task_due_date": "27/11/2026"}
ceac54d3-4f29-403c-aaae-4da2f9890d0c	0210658e-062d-4ac9-9577-9ec3a6649855	Notification Check for HR_MANAGER	Testing email and in-app synchronization for role: HR_MANAGER	INFO	t	\N	2026-11-25 17:05:08.403	2026-11-25 17:25:45.92	TASKS	{"task_title": "Global Delivery Verification", "project_name": "Shop Website", "employee_name": "Saritha K A", "task_due_date": "27/11/2026"}
2510d5d8-ee4a-4913-ae0f-abe29c3658be	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 15:51:31.384	2026-11-26 06:08:58.055	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
3e8f3b11-b806-4a06-ae99-dac6415c69c5	4f756241-156b-4b41-adea-23ce7d815d03	Notification Check for TEAM_LEADER	Testing email and in-app synchronization for role: TEAM_LEADER	INFO	t	\N	2026-11-25 17:05:08.477	2026-11-26 07:04:35.616	TASKS	{"task_title": "Global Delivery Verification", "project_name": "Shop Website", "employee_name": "Siva Rajam", "task_due_date": "27/11/2026"}
9db8381d-631b-40f2-b975-d5c00d4d857b	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Srinivas CEO in Freelance Tech Demo	hi	INFO	f	/chat	2026-11-26 08:51:28.897	2026-11-26 08:51:28.897	SYSTEM	\N
a4e35e9a-a649-460b-9b1a-74e4d735a7ca	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 16:22:41.694	2026-11-26 06:08:58.055	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
86cbbb02-88bd-4693-b832-7937f5d319ec	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 16:25:55.299	2026-11-26 06:08:58.055	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
0f5d6a22-28d7-4ee8-95d0-8aaaccb70be6	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 16:30:00.043	2026-11-26 06:08:58.055	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
25652c39-9eb1-476b-b7ac-005dbb41d69d	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 16:36:22.568	2026-11-26 06:08:58.055	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
ffd4677f-61c9-4161-8214-7354f2d68243	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Notification Check for EMPLOYEE	Testing email and in-app synchronization for role: EMPLOYEE	INFO	t	\N	2026-11-25 17:05:08.52	2026-11-26 06:08:58.055	TASKS	{"task_title": "Global Delivery Verification", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
619cbefb-7489-4075-a970-3862e91a07fe	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 17:14:30.95	2026-11-26 06:08:58.055	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
0a00a337-e27f-48d0-9141-3fb91253dbef	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Expense Claim Approved: Client Travel Demonstration	Your expense claim "Client Travel Demonstration" for ₹150 has been approved by Saritha K A.	SUCCESS	t	\N	2026-11-25 17:15:34.609	2026-11-26 06:08:58.055	FINANCE	{"amount": "150.00", "action_url": "http://localhost:3000/freelance-tech/finance/expenses", "claim_number": "Client Travel Demonstration", "approver_name": "Saritha K A", "employee_name": "Srini K A"}
473dcad3-a649-469a-8396-1700dede2a34	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 17:30:00.477	2026-11-26 06:08:58.055	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
0c4acc6e-3553-4aaf-a6ea-f26308a1badf	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 2 day(s) (27/11/2026).	INFO	t	\N	2026-11-25 18:15:01.227	2026-11-26 06:08:58.055	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
c4f9c9f9-8a99-401b-8d2c-e80ba93e5f11	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 1 day(s) (27/11/2026).	INFO	t	\N	2026-11-26 05:28:58.955	2026-11-26 06:08:58.055	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
bee4d5f5-4c3e-43a7-b6a4-1a145ef050e4	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 1 day(s) (27/11/2026).	INFO	t	\N	2026-11-26 05:30:00.046	2026-11-26 06:08:58.055	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
c5265309-20a8-4047-bf5d-6bda1bfc58d2	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 1 day(s) (27/11/2026).	INFO	t	\N	2026-11-26 06:30:00.202	2026-11-26 06:55:25.882	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
b656b235-53a0-4ee8-a42f-b500c8fac99e	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 1 day(s) (27/11/2026).	INFO	t	\N	2026-11-26 07:30:00.061	2026-11-26 07:40:55.915	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
7e67e524-dd3b-4b4b-bdde-1cdf3c4f2f56	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 1 day(s) (27/11/2026).	INFO	t	\N	2026-11-26 07:40:32.022	2026-11-26 07:40:55.915	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
2d53d2a5-e01a-4f11-bf5c-c0c77da0cd8f	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 1 day(s) (27/11/2026).	INFO	f	\N	2026-11-26 08:14:14.196	2026-11-26 08:14:14.196	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
283a426c-23fd-4b8d-9df0-255b30d2566e	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 1 day(s) (27/11/2026).	INFO	f	\N	2026-11-26 08:30:00.229	2026-11-26 08:30:00.229	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
792d8787-86f8-4a8c-b8e7-84e9c016f20b	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 1 day(s) (27/11/2026).	INFO	f	\N	2026-11-26 08:49:22.308	2026-11-26 08:49:22.308	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
7f14c96f-3600-42c5-b91b-83f697bec257	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	Srinivas CEO in Freelance Tech Demo	hi	INFO	f	/chat	2026-11-26 08:51:28.897	2026-11-26 08:51:28.897	SYSTEM	\N
68329012-a875-417f-8f88-cc95d01cd0c8	0210658e-062d-4ac9-9577-9ec3a6649855	Srinivas CEO in Freelance Tech Demo	hi	INFO	t	/chat	2026-11-26 08:51:28.896	2026-11-26 09:10:46.809	SYSTEM	\N
d9e3accf-62e9-4db8-b123-9accd1be5554	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 1 day(s) (27/11/2026).	INFO	f	\N	2026-11-26 09:08:31.83	2026-11-26 09:08:31.83	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
a2643040-12f9-45ce-aaad-38b5b2ef0444	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 1 day(s) (27/11/2026).	INFO	f	\N	2026-11-26 09:09:27.284	2026-11-26 09:09:27.284	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
442cbbd1-6aee-4f33-81b0-43e2ad6e600d	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 1 day(s) (27/11/2026).	INFO	f	\N	2026-11-26 09:10:03.326	2026-11-26 09:10:03.326	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
03aba45a-c349-4df2-891c-1cee3b679fb5	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 1 day(s) (27/11/2026).	INFO	f	\N	2026-11-26 09:10:22.421	2026-11-26 09:10:22.421	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
5535c765-261e-4d3e-b181-3ec0793848b0	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 1 day(s) (27/11/2026).	INFO	f	\N	2026-11-26 09:10:40.653	2026-11-26 09:10:40.653	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
ab478d66-4b30-4157-a2a4-eec89b28630f	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 1 day(s) (27/11/2026).	INFO	f	\N	2026-11-26 09:20:50.869	2026-11-26 09:20:50.869	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
6e14370e-d879-4d7f-968e-5a942564d4f7	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 1 day(s) (27/11/2026).	INFO	f	\N	2026-11-26 09:30:00.054	2026-11-26 09:30:00.054	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
cedb74fa-1d02-4659-ac32-812e496c3d60	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	Expense Claim Approved: nsnjsnj	Your expense claim "nsnjsnj" for ₹10 has been approved by Dharshini K A.	SUCCESS	f	\N	2026-11-26 09:32:48.202	2026-11-26 09:32:48.202	FINANCE	{"amount": "10.00", "action_url": "http://localhost:3000/freelance-tech/finance/expenses", "claim_number": "nsnjsnj", "approver_name": "Dharshini K A", "employee_name": "Dharshini K A"}
b20cd2aa-3bf2-4bf9-a43a-5c0161107d82	96be0076-20a1-4dd6-b506-6694df05eb3d	New Leave Request Received	Dharshini K A submitted a Casual Leave (CL) request for 1 day(s) (26/11/2026 to 26/11/2026).	INFO	f	\N	2026-11-26 09:44:44.588	2026-11-26 09:44:44.588	LEAVE	{"reason": "dnejndejnfenfe", "action_url": "http://localhost:3000/freelance-tech/ceo/leave-management", "leave_type": "Casual Leave (CL)", "employee_name": "Dharshini K A", "leave_end_date": "26/11/2026", "leave_start_date": "26/11/2026"}
9cf7d43d-0ab4-4972-ba48-c98358522ad1	32cf9232-4238-4ca4-bc47-882f49f06435	New Leave Request Received	Dharshini K A submitted a Casual Leave (CL) request for 1 day(s) (26/11/2026 to 26/11/2026).	INFO	f	\N	2026-11-26 09:44:44.676	2026-11-26 09:44:44.676	LEAVE	{"reason": "dnejndejnfenfe", "action_url": "http://localhost:3000/freelance-tech/ceo/leave-management", "leave_type": "Casual Leave (CL)", "employee_name": "Dharshini K A", "leave_end_date": "26/11/2026", "leave_start_date": "26/11/2026"}
53b6aab0-6c96-4799-9685-db8343de6c25	0210658e-062d-4ac9-9577-9ec3a6649855	New Leave Request Received	Dharshini K A submitted a Casual Leave (CL) request for 1 day(s) (26/11/2026 to 26/11/2026).	INFO	f	\N	2026-11-26 09:44:44.83	2026-11-26 09:44:44.83	LEAVE	{"reason": "dnejndejnfenfe", "action_url": "http://localhost:3000/freelance-tech/hr/leave-management", "leave_type": "Casual Leave (CL)", "employee_name": "Dharshini K A", "leave_end_date": "26/11/2026", "leave_start_date": "26/11/2026"}
6187f169-58a3-4e82-9b7b-3fea40a0ef67	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	New Project Assignment: Shop Website	You have been assigned to project "Shop Website" as FULLSTACK_DEVELOPER (Priority: MEDIUM).	INFO	f	/freelance-tech/employee/projects	2026-11-26 09:57:32.677	2026-11-26 09:57:32.677	PROJECTS	{"deadline": "30/11/2026", "project_name": "Shop Website", "employee_name": "Srini", "responsibility": "FULLSTACK_DEVELOPER"}
6537b064-11a8-4400-8426-cc765733bab5	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	Upcoming Deadline: Start this project	Task "Start this project" is due in 1 day(s) (27/11/2026).	INFO	f	\N	2026-11-26 10:30:00.641	2026-11-26 10:30:00.641	TASKS	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}
\.


--
-- Data for Name: NotificationEventLog; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."NotificationEventLog" (id, "eventKey", "templateId", "recipientEmail", "recipientName", "userId", subject, "triggerSource", status, "retryCount", "errorMessage", metadata, "idempotencyKey", "sentAt", "createdAt", "updatedAt") FROM stdin;
1c52ad68-a288-4ce9-b94d-cbaf1f206032	task.deadline_reminder	\N	kingsrinivas66@gmail.com	Srini K A	\N	Upcoming Deadline: Start this project is due on 27/11/2026	Automated Deadline Scheduler	SENT	0	\N	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}	reminder-0f225220-1885-4007-82fb-1ed7b536c488-2d-2026-11-25	2026-11-25 05:38:03.382	2026-11-25 05:37:55.005	2026-11-25 05:38:03.383
ad7e4f61-5d3c-4ea9-b6b0-1eeee053cf42	employee.welcome	\N	siva@gmail.com	Siva Rajam	\N	Welcome to Freelance Tech, Siva Rajam!	Employee Onboarding	SENT	0	\N	{"action_url": "http://localhost:3000/freelance-tech/employee/dashboard", "department": "Team leader", "designation": "Team Leader", "employee_name": "Siva Rajam", "employee_email": "siva@gmail.com"}	employee.welcome-siva@gmail.com-2026-11-25	2026-11-25 11:16:49.512	2026-11-25 11:16:39.193	2026-11-25 11:16:49.513
d9e83d8e-9951-4f6a-a193-1a83d60ac596	employee.welcome	\N	ram@gmail.com	Ram Kumar	\N	Welcome to Freelance Tech, Ram Kumar!	Employee Onboarding	SENT	0	\N	{"action_url": "http://localhost:3000/freelance-tech/employee/dashboard", "department": "Project manager", "designation": "New PM", "employee_name": "Ram Kumar", "employee_email": "ram@gmail.com"}	employee.welcome-ram@gmail.com-2026-11-25	2026-11-25 13:00:53.654	2026-11-25 13:00:44.012	2026-11-25 13:00:53.655
dff9fc31-0348-4848-a2d7-27d61de61913	custom.notification	\N	srinivaska2103@gmail.com	\N	\N	Freelance Tech Live Email Notification Test	Freelance Tech Core	PROCESSING	0	\N	null	test-email-1795626048681	\N	2026-11-25 17:00:48.844	2026-11-25 17:00:48.898
1ae9afe6-aa65-484f-8f55-fdb397841154	custom.notification	\N	kingsrinivas66@gmail.com	\N	\N	Freelance Tech Live Email Notification Test (Employee)	Freelance Tech Core	SENT	0	\N	null	test-email-2-1795626048866	2026-11-25 17:02:02.575	2026-11-25 17:00:48.872	2026-11-25 17:02:02.577
b3d1b18c-b8af-4223-9527-d0af9b152bff	task.deadline_reminder	\N	nisaanthms67@gmail.com	Nisaanth MS	\N	Upcoming Deadline: Global Delivery Verification is due on 27/11/2026	TASKS	SENT	0	\N	{"task_title": "Global Delivery Verification", "project_name": "Shop Website", "employee_name": "Nisaanth MS", "task_due_date": "27/11/2026"}	role-check-96be0076-20a1-4dd6-b506-6694df05eb3d-1795626307864	2026-11-25 17:05:16.562	2026-11-25 17:05:08.116	2026-11-25 17:05:16.563
9e548228-9c2c-4eab-830b-891632669088	task.deadline_reminder	\N	srinivaska2103@gmail.com	Srinivas CEO	\N	Upcoming Deadline: Global Delivery Verification is due on 27/11/2026	TASKS	SENT	0	\N	{"task_title": "Global Delivery Verification", "project_name": "Shop Website", "employee_name": "Srinivas CEO", "task_due_date": "27/11/2026"}	role-check-32cf9232-4238-4ca4-bc47-882f49f06435-1795626308156	2026-11-25 17:05:53.885	2026-11-25 17:05:08.366	2026-11-25 17:05:53.887
f961dd33-7edf-4c32-9609-0d7956ff10ac	task.deadline_reminder	\N	sari@gmail.com	Saritha K A	\N	Upcoming Deadline: Global Delivery Verification is due on 27/11/2026	TASKS	SENT	0	\N	{"task_title": "Global Delivery Verification", "project_name": "Shop Website", "employee_name": "Saritha K A", "task_due_date": "27/11/2026"}	role-check-0210658e-062d-4ac9-9577-9ec3a6649855-1795626308391	2026-11-25 17:06:02.431	2026-11-25 17:05:08.407	2026-11-25 17:06:02.433
3861905f-4891-4a81-b308-13fdc04fcd9c	task.deadline_reminder	\N	dhar@gmail.com	Dharshini K A	\N	Upcoming Deadline: Global Delivery Verification is due on 27/11/2026	TASKS	SENT	0	\N	{"task_title": "Global Delivery Verification", "project_name": "Shop Website", "employee_name": "Dharshini K A", "task_due_date": "27/11/2026"}	role-check-4346d43c-e5dd-43d3-8b8d-1767eae1c33d-1795626308413	2026-11-25 17:06:10.491	2026-11-25 17:05:08.437	2026-11-25 17:06:10.492
370a3966-9440-4983-a2b2-c68f68c9a9da	task.deadline_reminder	\N	ram@gmail.com	Ram Kumar	\N	Upcoming Deadline: Global Delivery Verification is due on 27/11/2026	TASKS	SENT	0	\N	{"task_title": "Global Delivery Verification", "project_name": "Shop Website", "employee_name": "Ram Kumar", "task_due_date": "27/11/2026"}	role-check-b48e4f26-3b49-4804-a018-05058fedc58f-1795626308451	2026-11-25 17:06:19.519	2026-11-25 17:05:08.464	2026-11-25 17:06:19.521
f8c36cde-8b2d-486c-b9e0-c46f649e56a0	task.deadline_reminder	\N	siva@gmail.com	Siva Rajam	\N	Upcoming Deadline: Global Delivery Verification is due on 27/11/2026	TASKS	SENT	0	\N	{"task_title": "Global Delivery Verification", "project_name": "Shop Website", "employee_name": "Siva Rajam", "task_due_date": "27/11/2026"}	role-check-4f756241-156b-4b41-adea-23ce7d815d03-1795626308470	2026-11-25 17:06:28.597	2026-11-25 17:05:08.482	2026-11-25 17:06:28.599
7b7d9d41-00de-4331-a843-11f3ba04df76	task.deadline_reminder	\N	kingsrinivas66@gmail.com	Srini K A	\N	Upcoming Deadline: Global Delivery Verification is due on 27/11/2026	TASKS	SENT	0	\N	{"task_title": "Global Delivery Verification", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}	role-check-1a4ef62d-a1a9-40c1-9793-aaaaeb301c45-1795626308496	2026-11-25 17:06:36.9	2026-11-25 17:05:08.529	2026-11-25 17:06:36.904
9efc5c75-b64e-4312-8775-1d93acb30777	claim.approved	\N	kingsrinivas66@gmail.com	Srini K A	\N	Expense Claim Approved: Client Travel Demonstration	Expense Approval	SENT	0	\N	{"amount": "150.00", "action_url": "http://localhost:3000/freelance-tech/finance/expenses", "claim_number": "Client Travel Demonstration", "approver_name": "Saritha K A", "employee_name": "Srini K A"}	claim.approved-kingsrinivas66@gmail.com-2026-11-25	2026-11-25 17:15:41.987	2026-11-25 17:15:34.619	2026-11-25 17:15:41.99
81feae9e-bbf5-40c0-9df3-08c205c27b38	task.deadline_reminder	\N	kingsrinivas66@gmail.com	Srini K A	\N	Upcoming Deadline: Start this project is due on 27/11/2026	Automated Deadline Scheduler	SENT	0	\N	{"action_url": "http://localhost:3000/freelance-tech/employee/tasks", "task_title": "Start this project", "project_name": "Shop Website", "employee_name": "Srini K A", "task_due_date": "27/11/2026"}	reminder-0f225220-1885-4007-82fb-1ed7b536c488-1d-2026-11-26	2026-11-26 05:29:08.115	2026-11-26 05:28:58.986	2026-11-26 05:29:08.118
e8917ec1-5629-47e8-96a9-0b226f9649d1	claim.approved	\N	dhar@gmail.com	Dharshini K A	\N	Expense Claim Approved: nsnjsnj	Expense Approval	SENT	0	\N	{"amount": "10.00", "action_url": "http://localhost:3000/freelance-tech/finance/expenses", "claim_number": "nsnjsnj", "approver_name": "Dharshini K A", "employee_name": "Dharshini K A"}	claim.approved-dhar@gmail.com-2026-11-26	2026-11-26 09:32:55.645	2026-11-26 09:32:48.208	2026-11-26 09:32:55.646
f52521b8-fc8a-4a4e-8b52-a03bc3670281	leave.submitted	\N	nisaanthms67@gmail.com	Nisaanth MS	\N	New Leave Request: Dharshini K A (Casual Leave (CL))	Leave Management	SENT	0	\N	{"reason": "dnejndejnfenfe", "action_url": "http://localhost:3000/freelance-tech/ceo/leave-management", "leave_type": "Casual Leave (CL)", "employee_name": "Dharshini K A", "leave_end_date": "26/11/2026", "leave_start_date": "26/11/2026"}	leave.submitted-nisaanthms67@gmail.com-2026-11-26	2026-11-26 09:44:51.873	2026-11-26 09:44:44.618	2026-11-26 09:44:51.875
39f8899c-247e-457e-b138-5096c5037684	leave.submitted	\N	srinivaska2103@gmail.com	Srinivas CEO	\N	New Leave Request: Dharshini K A (Casual Leave (CL))	Leave Management	QUEUED	0	\N	{"reason": "dnejndejnfenfe", "action_url": "http://localhost:3000/freelance-tech/ceo/leave-management", "leave_type": "Casual Leave (CL)", "employee_name": "Dharshini K A", "leave_end_date": "26/11/2026", "leave_start_date": "26/11/2026"}	leave.submitted-srinivaska2103@gmail.com-2026-11-26	\N	2026-11-26 09:44:44.721	2026-11-26 09:44:44.721
1640ce8d-d736-4019-be11-d3c25291e204	leave.submitted	\N	sari@gmail.com	Saritha K A	\N	New Leave Request: Dharshini K A (Casual Leave (CL))	Leave Management	QUEUED	0	\N	{"reason": "dnejndejnfenfe", "action_url": "http://localhost:3000/freelance-tech/hr/leave-management", "leave_type": "Casual Leave (CL)", "employee_name": "Dharshini K A", "leave_end_date": "26/11/2026", "leave_start_date": "26/11/2026"}	leave.submitted-sari@gmail.com-2026-11-26	\N	2026-11-26 09:44:44.851	2026-11-26 09:44:44.851
\.


--
-- Data for Name: NotificationPreference; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."NotificationPreference" (id, "userId", "inAppEnabled", "emailEnabled", "chatEmailEnabled", "projectUpdatesEnabled", "taskRemindersEnabled", "leaveUpdatesEnabled", "salaryUpdatesEnabled", "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: OtpCode; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."OtpCode" (id, "userId", email, "otpHash", "expiresAt", "isUsed", attempts, "maxAttempts", "createdAt", "updatedAt") FROM stdin;
0f09f9c0-8ce1-4e3d-94d7-704db8cc4f8e	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$9X833ZhYVIdugLQw9W73wOMvQET/DWskORZYCJk0/2/3eFKmxCDSi	2026-11-10 09:07:03.032	t	0	5	2026-11-10 09:02:03.034	2026-11-10 09:10:25.354
749ec846-4f77-4192-bcc4-caacfc984a94	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$SVNL.HDf6gBUIqPh3Yl0mu9l4KSrq3U1i9msZA83.EJlNbdIWucsC	2026-11-10 09:15:25.548	t	0	5	2026-11-10 09:10:25.551	2026-11-10 09:11:41.096
08cdd077-a038-4317-9a77-fd8b538f1375	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$Kaht2Tuuz7pRUjfIYDf.n.pSqd5VFG7b1tUcXGktu8xgYBUa8fvHW	2026-11-10 09:22:42.603	t	0	5	2026-11-10 09:17:42.605	2026-11-10 10:03:09.35
fe54051d-9968-4414-a68a-a1f5b8d48f6d	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$4RWeIxverj1szDghtfJsi.HydWKJvA/teUQk1u8xELoiJNPCKOIEm	2026-11-10 10:08:09.42	t	0	5	2026-11-10 10:03:09.421	2026-11-10 10:04:00.779
46f50ce1-66a7-493c-a92a-ca5aa7b5456a	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$WVzDj9SP3yVKymm20iK51eDMnsmxBQsYcTaFuEA6AH5/cOcZbRmvG	2026-11-22 12:18:33.744	t	0	5	2026-11-22 12:13:33.746	2026-11-22 12:14:06.042
d44a6f17-76d2-462f-b2ed-ef69ffae2a82	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$MQld0CX.Zak7SDQU91/68e/8GdL5nVhrVxUs0o71HWkzw8w.Yjg7O	2026-11-22 13:49:30.394	t	0	5	2026-11-22 13:44:30.398	2026-11-22 13:44:58.684
4612e57a-4c82-467b-abb0-fbc57e3cf7f1	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$X6f5guV24mWUuQmL03T7Tulsx2cBMEsvJzUrapALxSqcu7yRLOezu	2026-11-22 12:44:47.291	t	0	5	2026-11-22 12:39:47.293	2026-11-22 12:40:27.849
df918195-102d-4fc2-9801-8a132f69ee15	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	kingsrinivas66@gmail.com	$2b$10$b1tg4405sVSH9QsgRu1tDepdLg30YqrZmGEO.pcrHH9MkHWz8TaUe	2026-11-22 12:43:30.787	t	0	5	2026-11-22 12:38:30.788	2026-11-22 12:41:06.886
3d802c32-02e7-4721-8246-cbb4066c62ea	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	kingsrinivas66@gmail.com	$2b$10$zGYnBTxyOocw1NboGNVq/O7PzLIK7IT6iVtxp36.a1z5K7qioK/Fe	2026-11-22 13:50:25.385	t	0	5	2026-11-22 13:45:25.387	2026-11-22 13:45:53.099
d040588c-dd23-4ab0-9864-c568a632f9b7	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	kingsrinivas66@gmail.com	$2b$10$oqukd/StxErV1dU.Sl776uZ0hhafzzSOQB3B6sTUEXWgk704SCNka	2026-11-22 12:46:07.013	t	3	5	2026-11-22 12:41:07.017	2026-11-22 12:42:07.505
8c9a5c0b-9f92-4c68-b799-8a8715856552	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$TzonKbpfejFjbXtaLyOxV.fjwKB23dOOtbtpUrcrPPrL7QfXy.pM.	2026-11-22 14:17:05.333	t	0	5	2026-11-22 14:12:05.335	2026-11-22 14:12:26.523
cf7d352c-22ae-49c0-8461-d4932ae5bc34	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$U7qz1kPhL8wvrlvBDyI9/ehXGmpfL/bBUYAfQPeTc24KnjGJvgEa6	2026-11-22 13:04:09.014	t	0	5	2026-11-22 12:59:09.016	2026-11-22 12:59:44.015
70aec3d1-c430-4651-8d32-4228a721f8e8	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	kingsrinivas66@gmail.com	$2b$10$xZmQXr25JCfIOxn6fKr98.i5miLWbODQLHLUju.uAjum1n/7qfuuG	2026-11-22 13:06:28.393	t	0	5	2026-11-22 13:01:28.396	2026-11-22 13:02:15.915
82f88e0b-c929-4faf-97dc-de75df4fa6ba	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$0a0WTp8cQc25TtFjwcEOd.rAyl9kgtmzPiKkcyDcrcq/sY1oo8RZG	2026-11-22 13:48:00.304	t	1	5	2026-11-22 13:43:00.306	2026-11-22 13:44:30.291
b9a57234-3236-4d58-bd9d-95910d4c5463	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	kingsrinivas66@gmail.com	$2b$10$EZzWrsdUhbTc7.loHCcdp.EZmDSjSvQdk9./KJMFVTPCVb2gmoUMO	2026-11-22 14:18:17.131	t	0	5	2026-11-22 14:13:17.133	2026-11-22 14:13:33.825
0d1873b5-7cb3-4c02-a3a3-f4c12dd11c49	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$P3OVKY4h2BBW2PfJ0k35aOGo5562ro5CKCFzhs79C.RZS561oDYGu	2026-11-22 15:55:36.638	t	0	5	2026-11-22 15:50:36.641	2026-11-22 15:50:52.993
a9fbb93f-1570-4b68-ac5b-e3e7b856dadb	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	kingsrinivas66@gmail.com	$2b$10$4KYtNJ2vJtJnuTROewtpOu2TolHXnyOjjYCpwfA.nWrvy6.jeT4ZK	2026-11-22 15:56:42.726	t	0	5	2026-11-22 15:51:42.728	2026-11-22 15:52:07.93
683c8345-800e-47d4-a787-7505b6d95e44	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$rqPAn1TUxfMAIYmx6LqFuu5V4y9awTdZ3xa4sWpOO4zledseMyJo2	2026-11-22 16:27:58.809	t	0	5	2026-11-22 16:22:58.812	2026-11-22 16:23:13.843
4f626e9e-f00a-42ae-be00-ef49abdee3ed	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	kingsrinivas66@gmail.com	$2b$10$skl5Y8WH9GV1F/Sb9A23d.s3unfxePdnHTbvh7vRV9nY57Dd71Dsq	2026-11-22 16:28:26.774	t	0	5	2026-11-22 16:23:26.776	2026-11-22 16:23:41.751
deccbb25-f93d-4998-bd07-495bf6abe6c7	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$wi0ftgTPOxa6Lj9XjUmyae/xMAJgk7M0Ga1SEjZlYb3p9JaFGo8sS	2026-11-23 05:08:52.867	t	0	5	2026-11-23 05:03:52.87	2026-11-23 05:04:08.693
d4078015-5a9c-44fb-8884-2cb8408e4615	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$fH4Dwu9ekPHg2ZZJYFR.mu744bc0SFM4BK9FV0kkzXyCSCaXePQZK	2026-11-22 16:44:12.743	t	1	5	2026-11-22 16:39:12.746	2026-11-22 16:39:32.976
90e49f00-575a-493c-b678-cac81c92ad60	0210658e-062d-4ac9-9577-9ec3a6649855	sari@gmail.com	$2b$10$etj4AREVPaJRWe19sMbcz.tjBBt42X8BcsLpoADAq3qoePFU.vyce	2026-11-22 16:46:14.819	t	0	5	2026-11-22 16:41:14.822	2026-11-22 16:41:32.439
49b99a87-91de-417b-bdc0-b4c08e763855	0210658e-062d-4ac9-9577-9ec3a6649855	sari@gmail.com	$2b$10$37KZcJ471WApjYPylRN4QeWms/f5QkWnXLWhxMRkJpCD1GuQfjVay	2026-11-22 16:56:22.556	t	0	5	2026-11-22 16:51:22.558	2026-11-22 16:51:33.339
0a744df8-f427-4014-96e8-740e71deb4e2	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$bP2hIUo9Gyz0WYEnDb06f.q0xDCaLotU5jabMOI5jPTy5yjpi2B4y	2026-11-23 05:28:30.622	t	0	5	2026-11-23 05:23:30.625	2026-11-23 05:23:42.079
86debd70-2f64-42bd-b858-05300cb39719	0210658e-062d-4ac9-9577-9ec3a6649855	sari@gmail.com	$2b$10$IaP9G0wOlXhE4hBEK8FEZ.M1.OIJZmrzNW9YFYAfSu7xf9kKQZP.e	2026-11-23 05:53:14.104	t	0	5	2026-11-23 05:48:14.106	2026-11-23 05:48:24.524
96710889-f099-48a7-a3e0-873bc3c4d2b7	0210658e-062d-4ac9-9577-9ec3a6649855	sari@gmail.com	$2b$10$02EJG/MDyeU0WB7TBxAX9eqeL3lxJC2T/nAoOohAmphp3zaQO2XI.	2026-11-23 06:16:37.869	t	0	5	2026-11-23 06:11:37.872	2026-11-23 06:11:47.98
e8c77153-371a-4e85-89e9-f9fae7855cbe	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$NjNYJ5QKMRKncPid6B6VjOMV4DtKpCea51lDw/Yv0GWJHs7XgR.w2	2026-11-23 06:17:54.739	t	0	5	2026-11-23 06:12:54.741	2026-11-23 06:13:07.414
c41c9a83-6b46-4d80-b9fa-c218ce4b7b9e	0210658e-062d-4ac9-9577-9ec3a6649855	sari@gmail.com	$2b$10$FtAPM8T3GzH7bwPIFMT6z.AorFPP/fs28VJrsk5a74GZ.cGxMRA3a	2026-11-23 06:44:17.61	t	0	5	2026-11-23 06:39:17.612	2026-11-23 06:39:34.397
20652106-5bfb-45e3-a02d-60484ff0dc42	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$GDkBU3YJdUJZ32w0KYlzhuYi6z0jstoHq0RXS0cMEnWAS3VaYtsWO	2026-11-23 09:25:38.173	t	0	5	2026-11-23 09:20:38.176	2026-11-23 09:20:52.659
c572e811-3e2d-483f-b354-1fc6c0aedb9d	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	kingsrinivas66@gmail.com	$2b$10$ovep0UQxqKdSd3HH8f/3XunCenf9i4ig6FHIPAsFPLnnsJ/muXj26	2026-11-23 09:27:58.354	t	0	5	2026-11-23 09:22:58.356	2026-11-23 09:23:20.895
9cb6c153-f958-4007-8311-aeb68ec132e4	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$1bNo.K4cqDed1ojRJz0bnuzd7dZgk9jB50ljUBZaA0Sx.HhUbqabu	2026-11-23 11:03:45.651	t	0	5	2026-11-23 10:58:45.654	2026-11-23 10:58:56.175
8078d526-db8e-47ca-b7f6-704a10e0e4a6	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$BDt55cXOpAQlntzaKqTHsOClbBO6Qsx5Gpv779g39FENkDfgFYBkK	2026-11-23 11:09:02.357	t	0	5	2026-11-23 11:04:02.359	2026-11-23 11:04:24.679
60cd1469-0b62-4eed-9040-5897a1b7b6f5	0210658e-062d-4ac9-9577-9ec3a6649855	sari@gmail.com	$2b$10$.r1/SBisFE70HYQpBeJJdOwObFvnIPXBKIUwki.Gz2Lk5KzXFSbpK	2026-11-23 11:13:45.555	t	0	5	2026-11-23 11:08:45.559	2026-11-23 11:09:45.853
6af041a6-e2b4-475b-8dc4-5d0310477966	0210658e-062d-4ac9-9577-9ec3a6649855	sari@gmail.com	$2b$10$oEZif/xgtjDCTTVcOuBaE.lFIHihJebZyby.yslNmlHXeX5lQDuge	2026-11-23 11:14:45.926	t	0	5	2026-11-23 11:09:45.927	2026-11-23 11:10:12.535
8692d602-054f-42a9-93ee-6b6460492b08	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	kingsrinivas66@gmail.com	$2b$10$HH5754.mCklv6JCB6i/L1.EDmW3LDexBTlfjaPgvlM1l2akEsvemG	2026-11-23 11:16:42.839	t	0	5	2026-11-23 11:11:42.842	2026-11-23 11:11:53.321
7832f5ee-b9f3-416f-9200-8950e1b3566c	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$U7jnqRgT1n6aJ4CM/m4B..h/UVl3aENs3SI0FVX2pEcn/WPBwJtli	2026-11-23 12:04:42.532	t	0	5	2026-11-23 11:59:42.534	2026-11-23 11:59:54.02
a3a2b9a6-6edd-43ba-837f-ff8e7b9b55fd	0210658e-062d-4ac9-9577-9ec3a6649855	sari@gmail.com	$2b$10$9XAiFQgPvZDj3ybOwoipWeJuT6swPX.9a8qNRtC/jlhINXLBBN0Ae	2026-11-23 12:05:20.085	t	0	5	2026-11-23 12:00:20.087	2026-11-23 12:00:36.466
ae29e808-bbee-45b1-b01b-14c162e495b4	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	kingsrinivas66@gmail.com	$2b$10$g3/wkNVfKl9hh9SzGqUgru8DFgn0nSmZNVqNMp78hUv8L.e1PZB4q	2026-11-23 12:06:48.188	t	0	5	2026-11-23 12:01:48.19	2026-11-23 12:02:00.384
f454f5c1-d949-4855-9f44-a7f33b09e2f2	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$TLf2ZPeJ8PKB3O2kXaOk0uBhouu9m8VvCKm6tuO2SMNJnmTTHjqEq	2026-11-23 12:47:17.514	t	0	5	2026-11-23 12:42:17.516	2026-11-23 12:42:51.379
03369f4a-3393-4dd8-95e7-02739fa5fc2c	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	kingsrinivas66@gmail.com	$2b$10$0lHvJ8ssq8IkNJnSJULhheTWyqtM/kkQNpVBm1je3bKQZKKwRm.g.	2026-11-23 13:15:01.933	t	0	5	2026-11-23 13:10:01.934	2026-11-23 13:10:41.746
1ea0dabf-25c7-4530-9f03-1d2a13fbc113	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$eVM0FA805.8K5zXiCZgJyed.Gzs6cO9Ey66zOpfnsJGTx/9OSF3/a	2026-11-23 14:47:19.343	t	0	5	2026-11-23 14:42:19.346	2026-11-23 14:43:05.985
e7a21d74-2666-403d-a16a-48b83e92bc41	0210658e-062d-4ac9-9577-9ec3a6649855	sari@gmail.com	$2b$10$N2Itrbnt9eLWdp9k.aVptO3vHDx6HyjcvkIPEfORdwkkueuS9mwHO	2026-11-23 15:24:41.664	t	0	5	2026-11-23 15:19:41.666	2026-11-23 15:19:53.091
26f2eb7d-9481-4475-813e-6e9daffa7c92	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$38PHYrTk9ckkpW2dSGGr4O8xuo7SJYRsCXCa7Qn9Y5TRjZMLrjN96	2026-11-23 16:45:25.629	t	0	5	2026-11-23 16:40:25.63	2026-11-23 16:40:45.53
bfd907da-7f3e-4787-ab84-ccd9306a81c7	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$u1XpaEmb.4Ih3EmI4b8u..Wh5DtkD9ABGAlhe9dLKZzHf9V9Ysd3y	2026-11-23 15:25:17.059	t	0	5	2026-11-23 15:20:17.061	2026-11-23 15:20:26.91
b6fc5afe-f828-4c14-be58-daaca079e446	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	kingsrinivas66@gmail.com	$2b$10$YgPXyPFZesnsc9KzUw1mm.lUCo9evUSqFTbBVxf9Li0My5FYXjhOO	2026-11-23 15:25:50.718	t	0	5	2026-11-23 15:20:50.72	2026-11-23 15:21:01.329
1af949df-6927-4184-9f73-3d3138faea33	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	kingsrinivas66@gmail.com	$2b$10$kg7IzcE3U0TPs0dXJ3.y0uSIFBB8hwUzSmykFu9wreFID2pMG5xai	2026-11-23 18:02:01.305	t	0	5	2026-11-23 17:57:01.308	2026-11-23 17:57:30.357
4b14fa93-8875-4e41-b9b7-8026ddcc10e7	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	kingsrinivas66@gmail.com	$2b$10$F6G4S90R40XdE9dmImZhAOr9kHjhgR0LGU.RXn4W7bxYlTny5L4gi	2026-11-23 15:28:21.236	t	0	5	2026-11-23 15:23:21.238	2026-11-23 15:23:37.012
9478da34-ae53-45e3-a23f-bc364b923ef3	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$z7TeJFUMnoGVdSTJ6cptf.D2vGqggY5Yo61RaZOBborPrJBA6380K	2026-11-23 15:42:12.093	t	0	5	2026-11-23 15:37:12.095	2026-11-23 15:37:25.059
59ee9c4e-2c38-41ee-93c7-4b46131b6566	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$HSZZFP/5boLhCqpfz4t9y.8sRCsy9rlrZXhbGzOwpFKLZ8tNpX6vq	2026-11-23 18:21:23.094	t	0	5	2026-11-23 18:16:23.095	2026-11-23 18:16:35.614
1af08879-b03a-429d-a49c-2a20025d4a2f	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$PUo/uk8jFbqroX.Af1Lnw.RAUg.4stnO2W8bKc.e5Fq.M/HYrr1Uu	2026-11-23 15:58:02.201	t	1	5	2026-11-23 15:53:02.203	2026-11-23 15:53:22.553
f72055e2-86bc-4227-9f92-f1eb3f22f381	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$v4CrBWhWLMi8pUrVD7c15u8ta4XC1Wt27JINz2j/V4G6Z2XymISK2	2026-11-23 18:22:39.325	t	0	5	2026-11-23 18:17:39.328	2026-11-23 18:17:51.439
179693d0-67cf-4f72-9fb8-1cde183d3686	0210658e-062d-4ac9-9577-9ec3a6649855	sari@gmail.com	$2b$10$GXfcN1NOxEEr7McAIjNCgexJ7fUn04V.DSVMBwXBe4dXnfu.qzjxu	2026-11-23 15:58:48.099	t	0	5	2026-11-23 15:53:48.1	2026-11-23 15:53:59.692
0cf015ef-1181-42d3-ade4-b104dc1599a7	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$SQv4TSg5GLGq5Zgn3zIzbuyDVa0bzrcgfOi9cNdlHXwPzJ8S2xjEW	2026-11-24 06:49:03.069	t	0	5	2026-11-24 06:44:03.102	2026-11-24 06:44:15.063
fadbbeaf-7b6d-4d3d-8a9d-f5c18c940a18	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	kingsrinivas66@gmail.com	$2b$10$Yt8BPEqncJS3N5W4/Uo3k.jfu5bcdk2G.sdnc75Wl9bfec1nNc4TO	2026-11-24 06:51:00.29	t	0	5	2026-11-24 06:46:00.293	2026-11-24 06:46:25.195
607c11ee-62b3-491c-9a41-1c173960b813	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$B9ZunTVpkfarH2Hoxd7s/uQmUA8yiv1Ylm9QqFLO4klisifdM9UBu	2026-11-24 07:07:49.756	t	0	5	2026-11-24 07:02:49.758	2026-11-24 07:03:50.008
b1d24a2f-6c11-46ce-a23a-4085c54ac3b8	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$Gk6zHx2LFok8IXUa7stV8OSzk2p70OmuBSXHotnxohB0FpiTK1KN2	2026-11-24 07:23:50.136	t	0	5	2026-11-24 07:18:50.14	2026-11-24 07:19:00.05
78b7fce3-77fd-497e-9f65-327e6d7baacd	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	dhar@gmail.com	$2b$10$2v9M0EKzLYvGEY2HlPfV.ur6.uXcSGjpN9otmC93YkSydX34SPwIO	2026-11-24 14:48:04.59	t	0	5	2026-11-24 14:43:04.592	2026-11-24 14:43:22.627
5624effc-1adc-44dd-9db9-a278ae9c6be2	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$OV1.O//NNvLVytYYUmtH6eQL/xkNujNBQw5jbcJ1SbkwgU.xPF0yK	2026-11-24 15:15:38.257	t	0	5	2026-11-24 15:10:38.26	2026-11-24 15:10:54.116
51e1020a-8563-4d84-9660-e12fa1a9719b	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	dhar@gmail.com	$2b$10$5AiElRcecaNMmNDfSH6uI.iDHIse9E2TtjMlxtmM668rplLhB/H3i	2026-11-24 15:16:37.327	t	0	5	2026-11-24 15:11:37.329	2026-11-24 15:24:22.127
d8c17654-ca66-4fe5-b0f9-d24b5d814f0f	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	dhar@gmail.com	$2b$10$A/0LJn7Xgwt.38lVZhJVY.sLMU2l2gakbwN.be6/XvVAK92bm6dj2	2026-11-24 15:29:22.269	t	0	5	2026-11-24 15:24:22.271	2026-11-24 15:25:24.837
917f0fb7-610e-4807-8cae-21fa3f5babf6	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	dhar@gmail.com	$2b$10$fIrrs82MKyfVvOVljKsnSOY2FKfH3NBFg5b7p2hu6xZCgSDT/IbF6	2026-11-24 15:30:24.966	t	0	5	2026-11-24 15:25:24.969	2026-11-24 15:26:53.1
f78034bc-608f-47e4-8c2d-b3bb12b87579	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	dhar@gmail.com	$2b$10$LGPxhtFe9Twggq7mbu65cO8.SZYYiq7oztdEYMW.A6ZFt1NyI0MHq	2026-11-24 15:31:53.226	t	0	5	2026-11-24 15:26:53.23	2026-11-24 15:28:19.844
ede22e2c-c207-4eb5-939a-85dd7ae7becb	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	dhar@gmail.com	$2b$10$wPiYZxU6/9Xs8GA7hnu5XuEsJ.vuKUU0Fcv0Ai4ow394tMDA8PbWK	2026-11-24 15:33:19.978	t	0	5	2026-11-24 15:28:19.98	2026-11-24 15:28:37.76
6b6bd8fb-08ea-48dd-ae61-5c700a6ba65e	0210658e-062d-4ac9-9577-9ec3a6649855	sari@gmail.com	$2b$10$ZqeRAbbXkU82GEjYHgpalOfeCvnXEVMnHUu4NkbyuR1uOFicVuKku	2026-11-24 15:46:01.029	t	0	5	2026-11-24 15:41:01.032	2026-11-24 15:41:23.83
cdb42264-c7ee-4db1-a9b7-f4cb208a441d	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$kDutJfe/sslbZvQBK9p3vuVT2x0ZcfsWKItT8YGP7h6sj3KzH.bjy	2026-11-24 15:54:36.946	t	0	5	2026-11-24 15:49:36.952	2026-11-24 15:50:01.895
8781137a-a69a-4354-bc57-9c0090ee629e	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	dhar@gmail.com	$2b$10$MWLZEYs445WJycEqFCgSFeBV4R62e5c8D2P7DAKx5YfaYHKpE3bHq	2026-11-24 15:55:45.765	t	0	5	2026-11-24 15:50:45.769	2026-11-24 15:50:57.844
8083f485-991f-4689-bfa2-bbc7fcc21c4c	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	kingsrinivas66@gmail.com	$2b$10$QhSg7xaPpzbEUXW5usE50.fouFjq9cq0dbCDQlcAjrFILTvrP9nVy	2026-11-24 15:58:26.203	t	0	5	2026-11-24 15:53:26.205	2026-11-24 15:53:43.345
7ea3834a-c1f4-470b-a038-0ee217d265b8	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$LJjvuIpPeBfKUyTl8RN7gOR6Hi9QUST/QxpCtYIq5wg5ZoGjox5Ki	2026-11-24 16:18:25.897	t	0	5	2026-11-24 16:13:25.902	2026-11-24 16:13:55.009
f026e950-b15b-4668-b276-fcb6fb443b38	0210658e-062d-4ac9-9577-9ec3a6649855	sari@gmail.com	$2b$10$l.dq.QvIGbDbrLgSeLsIyu6oKlmfIJKNdAiY0sPeAiGEDcd84nFaS	2026-11-24 16:51:07.489	t	0	5	2026-11-24 16:46:07.494	2026-11-24 16:47:32.285
d422548c-a417-4f4f-a28c-a87a88c0138c	0210658e-062d-4ac9-9577-9ec3a6649855	sari@gmail.com	$2b$10$LsH/r9DiEFc1tPRS735.F.Jzq.Zo7tM2Eb9nIn.oJ6i1okEU0cK1q	2026-11-24 16:52:32.398	t	0	5	2026-11-24 16:47:32.403	2026-11-24 16:47:44.369
468bcf74-f772-40d7-8355-0d975ccddab5	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$Ql7c.0EZB/vqDnaAwGraX.Uzm/nUp8wyO0TOEyhK7Lh1EJCyXztYu	2026-11-24 17:04:41.831	t	0	5	2026-11-24 16:59:41.834	2026-11-24 17:00:06.288
41887f23-289d-40d7-90c7-318cb3dc06cd	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$TeqteWBY/J2dFd/KwH903OYRzBQ7dVCHFb1bMGz8Wq/QLGaMzotwm	2026-11-24 17:43:37.17	t	0	5	2026-11-24 17:38:37.172	2026-11-24 17:38:59.192
9d0fa499-3f35-463f-9536-1f6a90eaeb19	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$e6Uptuir65oC3a4IftHJUujUHDWx3gev1GPqFImz/d1ktmTXjNHca	2026-11-25 05:04:04.146	t	0	5	2026-11-25 04:59:04.151	2026-11-25 04:59:30.228
118665b1-d2f9-478b-948a-0c539616a5b7	96be0076-20a1-4dd6-b506-6694df05eb3d	nisaanthms67@gmail.com	$2b$10$e/9jaWhESSTYdGDPCJOWP.2d/iQIsKnrCxv/39ds4lJQRJZOqM48G	2026-11-25 07:59:54.015	t	0	5	2026-11-25 07:54:54.019	2026-11-25 07:55:08.077
9e9206a3-aad2-42dc-aff6-3779d8c8819c	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$C5nW4BYxgs1hl37AskGvfeZ/pZ8/2.cIhF4J0FGky74vnUg68Bd5y	2026-11-25 08:19:53.585	t	0	5	2026-11-25 08:14:53.59	2026-11-25 08:15:21.649
4da65e3b-7162-4f8a-be59-5f2406aea97a	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	kingsrinivas66@gmail.com	$2b$10$MUC6K4GOeARBkVZq8z4/b.rRbsO7ujPioEb/RT0mVWFr0sMMSWKOa	2026-11-25 10:55:33.026	t	0	5	2026-11-25 10:50:33.028	2026-11-25 10:50:45.335
daaef828-1a63-41c5-896f-0781b16b5a55	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$AwE0u2JB.vB0dxBcnUxy4.4SgPnmejPBNtFGesmqOcx.EP9e3QFCa	2026-11-25 10:38:14.164	t	1	5	2026-11-25 10:33:14.169	2026-11-25 10:33:40.667
501a3284-99de-4098-bd9e-bfba7b0d6424	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	kingsrinivas66@gmail.com	$2b$10$2Bd5NB0cncJBLkJkPGm.8eijhwxZ6h8SgosfKtXcDdGndVU/zy6h6	2026-11-25 11:01:02.509	t	1	5	2026-11-25 10:56:02.512	2026-11-25 10:56:29.477
80af1155-ac73-45f6-a1bc-15ee4ce7595d	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	kingsrinivas66@gmail.com	$2b$10$CvrbUsyOSe187CyfYew/.OPiPsrtCUim/1DagIWv0EHgIrMf5.S4C	2026-11-25 11:14:13.245	t	0	5	2026-11-25 11:09:13.247	2026-11-25 11:09:26.646
a523257a-7d4e-4fb7-9cd4-90cb08b72e4f	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$xIvuVFM1llkXifrv8uno.uCMWGYy6a547MorZvyU0PUJqIeVwUr0a	2026-11-25 11:15:15.866	t	0	5	2026-11-25 11:10:15.869	2026-11-25 11:10:29.707
a4e6d87a-3ecf-4bb2-aa2c-6471839c5424	4f756241-156b-4b41-adea-23ce7d815d03	siva@gmail.com	$2b$10$nEV/.qPwvFOF2QDeSy39yONTg4zRjSg7po.jU3aCRfkkYel.p1gkq	2026-11-25 11:22:08.206	t	0	5	2026-11-25 11:17:08.208	2026-11-25 11:17:22.816
517edd51-9ebe-47b7-af5b-85e40b81ff56	4f756241-156b-4b41-adea-23ce7d815d03	siva@gmail.com	$2b$10$pA7iYGJtufkkcCTG6cOycuHOrcFMb9rog6Do3ymTlSTfDvi4iDiDa	2026-11-25 11:49:16.319	t	1	5	2026-11-25 11:44:16.322	2026-11-25 11:44:38.04
a7b6729a-0eec-43d7-befc-435e440dc64e	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$7JO/E4tfrRZr8NN1sajnku3OaNRKyjZfNMLjabwhS1SSWt60C8lXm	2026-11-25 13:02:58.654	t	0	5	2026-11-25 12:57:58.656	2026-11-25 12:58:36.174
cb8e7678-ca3c-4fc9-9a65-f6f3d021460d	b48e4f26-3b49-4804-a018-05058fedc58f	ram@gmail.com	$2b$10$MN6c2Ef0S3tfrSnKQfTG2umJuEaNVwL1gkioOw0QqbGM4B1BmEGw.	2026-11-25 13:13:17.78	t	0	5	2026-11-25 13:08:17.783	2026-11-25 13:08:31.512
fc124a78-7895-424a-b36f-b1b395c8b85f	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$PoI9O2gUSzvuo/Wdal5xNurIiZ1YL7.YcOTtG10FOfjIiNRqE5TP2	2026-11-25 15:23:05.15	t	0	5	2026-11-25 15:18:05.167	2026-11-25 15:19:15.901
f3a4e19f-df66-4d2d-b118-1e1e8e845ead	0210658e-062d-4ac9-9577-9ec3a6649855	sari@gmail.com	$2b$10$P49whuBqykBWZdURkkCTruohn0GjA1POT.UW/UCeOmrVkESMmKTvO	2026-11-25 15:24:36.757	t	0	5	2026-11-25 15:19:36.76	2026-11-25 15:20:02.425
63ee3b50-e3f4-4ae4-87ac-c0f275e4bb09	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	dhar@gmail.com	$2b$10$OkhuRlfDH8/Fgu3PIDEn8ekIUwdroWsk0/Hd/o2sHk5AguG2sr3l.	2026-11-25 15:25:31.839	t	0	5	2026-11-25 15:20:31.842	2026-11-25 15:21:04.101
015e0406-bf71-4789-89b0-d6d46179a5ec	b48e4f26-3b49-4804-a018-05058fedc58f	ram@gmail.com	$2b$10$wc8lFljcLMsjJ8PIbpmor.4UMEPzVqp0ssmjMA5zM7Xk2kkjN1Anm	2026-11-25 15:26:39.969	t	1	5	2026-11-25 15:21:39.974	2026-11-25 15:21:57.035
c89ab513-cccf-4d55-bbe4-17e4945dbc7a	0210658e-062d-4ac9-9577-9ec3a6649855	sari@gmail.com	$2b$10$A6f42QF916r/9yHKH8/Mo.q8Rj25txyPJwB5r75yL56ue4JKmlWYm	2026-11-26 08:56:53.758	t	0	5	2026-11-26 08:51:53.762	2026-11-26 08:52:11.303
dade555c-adae-44cd-a466-afa002427fac	4f756241-156b-4b41-adea-23ce7d815d03	siva@gmail.com	$2b$10$TlUky1KhB/5sCkMg9sJBheyWNbrSirwVGeJby2lOFPTXsWJIYJFda	2026-11-25 15:27:12.202	t	1	5	2026-11-25 15:22:12.204	2026-11-25 15:22:33.592
5dc4ea4a-6340-4aa2-9bb0-655468875af3	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	kingsrinivas66@gmail.com	$2b$10$dRUqeWKkJ2cNWguEKIZFcekR6XuLpH0l2RWdNJfpvYzjNlOVKtv.y	2026-11-25 15:27:49.171	t	0	5	2026-11-25 15:22:49.174	2026-11-25 15:23:04.8
827b9d4d-0e01-45db-9cb0-a1255d1c3b35	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	kingsrinivas66@gmail.com	$2b$10$bmoNhrZkanuRvsR1QEY26.8T302Qf9vOMVozIySviEzSYuthWRfzG	2026-11-25 15:53:18.055	t	0	5	2026-11-25 15:48:18.059	2026-11-25 15:48:42.281
0dd4de8c-e80b-4ac0-bc41-b4f9b31dd1b4	0210658e-062d-4ac9-9577-9ec3a6649855	sari@gmail.com	$2b$10$ctyi2cyIHT.7tSiNaILtau31OjGPYT8JfxFZ0zxACg230P3cskPbi	2026-11-25 17:20:03.761	t	0	5	2026-11-25 17:15:03.767	2026-11-25 17:15:16.032
54fba360-5350-471c-b722-f5973ee9b925	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	kingsrinivas66@gmail.com	$2b$10$RVVlriOfddrE7CizgK1tMeHl97yAxNtPzEiaUC3CXthyD90dVYmZu	2026-11-25 17:21:01.458	t	0	5	2026-11-25 17:16:01.463	2026-11-25 17:16:32.201
629b5ac9-b7e0-496a-862d-7abf55dd9d2a	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	kingsrinivas66@gmail.com	$2b$10$x0.wNBslykxJpB0WBOoNHOBpzLb85BbMEgWQ6Cg.9avEcgBwoNrgO	2026-11-26 06:13:04.788	t	0	5	2026-11-26 06:08:04.791	2026-11-26 06:08:38.587
698bc258-0537-4cc6-8a10-0e8a4f3c58b2	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	dhar@gmail.com	$2b$10$jBig1leJ.858pP29RCp2Ru7p.soDWBCNf2o8tkwE0t3GjhEZoUdES	2026-11-25 17:19:34.455	t	0	5	2026-11-25 17:14:34.46	2026-11-26 09:29:27.341
292ec413-1a72-4c52-9900-056da085976f	4f756241-156b-4b41-adea-23ce7d815d03	siva@gmail.com	$2b$10$jrTwT.fT58x3YiYcH5MP0OILnwTNdY6ld9ZRx0N.oRBj52Gs642ri	2026-11-26 07:07:34.759	t	1	5	2026-11-26 07:02:34.764	2026-11-26 07:02:54.954
b5b42789-5ec4-45a2-9242-39aacc6f74c3	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	kingsrinivas66@gmail.com	$2b$10$BpYNUHrV2heYrUrXXvIghuVb41D2qx/YnS2BoD8XwHYpSkk/Dkqwy	2026-11-26 07:31:48.252	t	0	5	2026-11-26 07:26:48.255	2026-11-26 07:27:34.02
59a422c1-2b65-4a7b-bc0e-dd3bde01dea8	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	kingsrinivas66@gmail.com	$2b$10$izH2WpRTXgyO.2GbUWtNDeT7ACxHq6wpOAp0zB56HUFzoHkNBxWCW	2026-11-26 07:33:12.007	t	0	5	2026-11-26 07:28:12.01	2026-11-26 07:28:27.796
aab44d50-32fa-485b-8ee5-5707580115c0	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$OatQaffQWGa6.9H00jRO3.07XL4tqcybfoN75pvL544AkusBkofSm	2026-11-26 07:47:43.841	t	0	5	2026-11-26 07:42:43.847	2026-11-26 07:43:20.851
ee187cf1-c290-49e4-9686-b003d45a0637	4f756241-156b-4b41-adea-23ce7d815d03	siva@gmail.com	$2b$10$Pw3qYRu58azVgETpbGO0queYPGV5gOkmArtdOkkWAkQVhx74SJoRK	2026-11-26 08:13:33.378	t	0	5	2026-11-26 08:08:33.389	2026-11-26 08:14:35.099
ab76074f-adf7-4b76-9b7e-4b83b7db7688	4f756241-156b-4b41-adea-23ce7d815d03	siva@gmail.com	$2b$10$T10C2c4tnz1Ucw7zG59S3.ipxJxNhGB1wwlwVhgEL3Nsr5T/LfKcK	2026-11-26 08:19:35.165	t	0	5	2026-11-26 08:14:35.169	2026-11-26 08:14:50.121
4527cffa-5765-4c2f-9766-5336b9becea2	32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$10$vvAnWhxgYeinzlspbfKbWex4B0t1.GQQPVOvDQVnhLdo7GEV6Cf/K	2026-11-26 08:55:35.424	t	0	5	2026-11-26 08:50:35.428	2026-11-26 08:51:00.205
2a0b22ac-cf06-410c-ac5d-38a1c9216796	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	dhar@gmail.com	$2b$10$0542V/MAcgLUS22Vxe9pheVzJ5fq6qZWgQ9nFTcMZVcmYLH8IRz7e	2026-11-26 09:34:27.443	t	1	5	2026-11-26 09:29:27.447	2026-11-26 09:29:51.63
81c9dcf2-3508-4cd0-a970-33530256c120	b48e4f26-3b49-4804-a018-05058fedc58f	ram@gmail.com	$2b$10$5KUAnpVZ3CY7x4mpET67reAZQfhyej7oTw/c7WXGAF4Z3M623N7na	2026-11-26 07:07:04.04	t	1	5	2026-11-26 07:02:04.043	2026-11-26 09:46:28.597
d69ae45b-9a13-4dfa-bde9-c7c4aced2db4	b48e4f26-3b49-4804-a018-05058fedc58f	ram@gmail.com	$2b$10$0vaySB5zSpN/g6u60vRXwODGleORlUKs/RW8Mu4.7smWUUZYS1KJG	2026-11-26 09:51:28.706	t	0	5	2026-11-26 09:46:28.712	2026-11-26 09:46:45.552
e5976c53-4c4f-4ed5-9923-8b279643d764	4f756241-156b-4b41-adea-23ce7d815d03	siva@gmail.com	$2b$10$hjBKA.Y/j..MlpmYk58wc.3Lz2EbxZGAP4MbTwVMJGoE2oeXKeHB2	2026-11-26 10:01:40.328	t	0	5	2026-11-26 09:56:40.332	2026-11-26 09:56:54.408
\.


--
-- Data for Name: Payment; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Payment" (id, "paymentNumber", "clientId", type, amount, "allocatedAmount", "refundedAmount", "refundableBalance", "paymentMethod", "referenceNumber", status, "paymentDate", notes, "createdAt", "updatedAt") FROM stdin;
98f6da8a-ee5e-408f-94c6-3278bb66819a	PAY-0001	dfdad0fd-22ad-4380-b6d9-07edccd37005	ADVANCE	5000.00	0.00	0.00	5000.00	BANK_TRANSFER	\N	COMPLETED	2026-11-25 00:00:00	\N	2026-11-25 05:44:12.514	2026-11-25 05:44:12.514
bc897eca-37f1-423f-8670-a65ec761642d	PAY-0002	dfdad0fd-22ad-4380-b6d9-07edccd37005	ADVANCE	11.00	0.00	0.00	11.00	BANK_TRANSFER	\N	COMPLETED	2026-11-26 00:00:00	\N	2026-11-26 09:44:21.485	2026-11-26 09:44:21.485
\.


--
-- Data for Name: PaymentAllocation; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."PaymentAllocation" (id, "paymentId", "invoiceId", "projectId", "milestoneId", amount, notes, "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: PaymentReceipt; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."PaymentReceipt" (id, "receiptNumber", "paymentId", "receiptUrl", "issuedAt", "createdAt", "updatedAt") FROM stdin;
75c27b3e-579f-47c9-91b8-3298b22d7123	REC-0001	98f6da8a-ee5e-408f-94c6-3278bb66819a	/uploads/receipts/receipt-REC-0001-1795585452582.pdf	2026-11-25 05:44:12.54	2026-11-25 05:44:12.54	2026-11-25 05:44:12.684
6598efe0-1b57-4197-9b54-97b3e5134f71	REC-0002	bc897eca-37f1-423f-8670-a65ec761642d	/uploads/receipts/receipt-REC-0002-1795686261543.pdf	2026-11-26 09:44:21.504	2026-11-26 09:44:21.504	2026-11-26 09:44:21.601
\.


--
-- Data for Name: Payroll; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Payroll" (id, "payrollNo", "employeeId", month, year, "basicSalary", allowances, deductions, bonus, "netSalary", status, "payslipUrl", "paymentDate", "paymentMethod", remarks, "createdAt", "updatedAt") FROM stdin;
caab6bb6-d67a-458a-b71e-fc851f9f6ebc	PAYROLL-2026-11-0001	b3767d0d-d1b7-46ce-9c96-3f36fb1252e7	11	2026	15000.00	5000.00	2000.00	0.00	18000.00	DRAFT	/uploads/payslips/payslip-PAYROLL-2026-11-0001-1795544376604.pdf	\N	BANK_TRANSFER	\N	2026-11-24 18:19:36.584	2026-11-24 18:19:36.662
84f1dec9-829d-4a08-8ee2-391c2c941d5e	PAYROLL-2026-11-0002	f988fea3-06e2-45c6-911a-e9693c01f4ec	11	2026	1000.00	0.00	0.00	0.00	1000.00	DRAFT	/uploads/payslips/payslip-PAYROLL-2026-11-0002-1795686239059.pdf	\N	BANK_TRANSFER	\N	2026-11-26 09:43:59.022	2026-11-26 09:43:59.146
\.


--
-- Data for Name: PinnedMessage; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."PinnedMessage" (id, "conversationId", "messageId", "pinnedById", "createdAt") FROM stdin;
\.


--
-- Data for Name: Project; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Project" (id, "projectCode", name, description, type, "clientId", "quotationId", "projectManagerId", status, priority, "startDate", "endDate", "totalValue", budget, "createdById", "createdAt", "updatedAt") FROM stdin;
f111f6d2-a6fe-41f2-9fe3-98853a8c20e9	PRJ-0001	Shop Website	Test Website Project 	FIXED	dfdad0fd-22ad-4380-b6d9-07edccd37005	\N	f988fea3-06e2-45c6-911a-e9693c01f4ec	NEW	MEDIUM	2026-11-24 00:00:00	2026-11-27 00:00:00	10000.00	10000.00	32cf9232-4238-4ca4-bc47-882f49f06435	2026-11-23 17:55:20.883	2026-11-25 13:35:31.21
5dc2833a-abe7-4ac2-b77a-38390552c17f	PRJ-0002	efwefewf	\N	FIXED	dfdad0fd-22ad-4380-b6d9-07edccd37005	\N	f47acd36-440e-489f-9e50-1cf25ddf0a25	NEW	MEDIUM	2026-11-27 00:00:00	2026-11-28 00:00:00	12222.00	122222.00	4f756241-156b-4b41-adea-23ce7d815d03	2026-11-26 10:34:25.494	2026-11-26 10:34:25.494
\.


--
-- Data for Name: ProjectAssignment; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."ProjectAssignment" (id, "projectId", "employeeId", "projectTeamId", "assignedById", responsibility, description, priority, status, "assignedAt", "expectedCompletionDate", "createdAt", "updatedAt") FROM stdin;
59ef10c8-40a5-4e63-ab66-b0329fc31375	f111f6d2-a6fe-41f2-9fe3-98853a8c20e9	5c95d655-9a81-47f4-a0f3-02c20ffc4dfa	63a1f22c-3b1f-4838-a98b-ac87f6989263	4f756241-156b-4b41-adea-23ce7d815d03	FRONTEND_DEVELOPER	Lead Next.js UI integration for dashboard	HIGH	ASSIGNED	2026-11-25 12:00:38.878	\N	2026-11-25 12:00:38.879	2026-11-25 12:00:38.879
024b2bf8-3c57-4a8c-a8c9-b43a89df2ef1	f111f6d2-a6fe-41f2-9fe3-98853a8c20e9	d1c8cd6e-9808-4109-8f21-f55daf8aa6dd	6f8766ac-0414-4e42-a1ba-6dbbb3df79fc	4f756241-156b-4b41-adea-23ce7d815d03	FULLSTACK_DEVELOPER	dnjdnjed	MEDIUM	ASSIGNED	2026-11-26 09:57:32.611	2026-11-30 00:00:00	2026-11-26 09:57:32.614	2026-11-26 09:57:32.614
\.


--
-- Data for Name: ProjectDocument; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."ProjectDocument" (id, "projectId", title, "fileUrl", "fileType", "fileSize", "uploadedBy", "createdAt", "updatedAt") FROM stdin;
7dc7d33a-cb65-46dd-a005-f58de3a2cacc	f111f6d2-a6fe-41f2-9fe3-98853a8c20e9	iji	/uploads/1795687180676-2325d121-51c1-4e83-ab4a-32a64464e8ec.pdf	application/pdf	61870	4f756241-156b-4b41-adea-23ce7d815d03	2026-11-26 09:59:40.694	2026-11-26 09:59:40.694
316e8681-ef6d-46d4-942f-4e550041b27d	f111f6d2-a6fe-41f2-9fe3-98853a8c20e9	Test Document	/uploads/1795687701041-b20f9757-7c31-407c-9fea-3fb3653ce654.pdf	application/pdf	21	4f756241-156b-4b41-adea-23ce7d815d03	2026-11-26 10:08:21.068	2026-11-26 10:08:21.068
\.


--
-- Data for Name: ProjectMember; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."ProjectMember" (id, "projectId", "employeeId", role, "assignedAt", "createdAt", "updatedAt") FROM stdin;
7fa8ac3a-9170-4a33-8652-a131fc4b28b6	f111f6d2-a6fe-41f2-9fe3-98853a8c20e9	d1c8cd6e-9808-4109-8f21-f55daf8aa6dd	PROJECT_MANAGER	2026-11-23 17:55:20.919	2026-11-23 17:55:20.919	2026-11-23 17:55:20.919
7710c439-9685-4868-8b83-ccdedf3e5427	f111f6d2-a6fe-41f2-9fe3-98853a8c20e9	f47acd36-440e-489f-9e50-1cf25ddf0a25	TECH_LEAD	2026-11-25 12:00:38.529	2026-11-25 12:00:38.529	2026-11-25 12:00:38.529
62904f0f-fdf0-4d50-817f-8e5319f054d1	f111f6d2-a6fe-41f2-9fe3-98853a8c20e9	5c95d655-9a81-47f4-a0f3-02c20ffc4dfa	MEMBER	2026-11-25 12:00:38.672	2026-11-25 12:00:38.672	2026-11-25 12:00:38.672
789c473c-e027-4887-a3b5-088c5a416934	f111f6d2-a6fe-41f2-9fe3-98853a8c20e9	f988fea3-06e2-45c6-911a-e9693c01f4ec	PROJECT_MANAGER	2026-11-25 13:35:31.267	2026-11-25 13:35:31.267	2026-11-25 13:36:21.732
1d120a95-b6c5-401d-b0e0-cef07b4a434a	5dc2833a-abe7-4ac2-b77a-38390552c17f	f47acd36-440e-489f-9e50-1cf25ddf0a25	PROJECT_MANAGER	2026-11-26 10:34:25.509	2026-11-26 10:34:25.509	2026-11-26 10:34:25.509
\.


--
-- Data for Name: ProjectMilestone; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."ProjectMilestone" (id, "projectId", title, description, "dueDate", status, amount, "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: ProjectTeam; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."ProjectTeam" (id, "projectId", "teamName", description, "teamLeaderId", "startDate", "endDate", status, "createdAt", "updatedAt") FROM stdin;
63a1f22c-3b1f-4838-a98b-ac87f6989263	f111f6d2-a6fe-41f2-9fe3-98853a8c20e9	Alpha Agile Delivery Squad	Dedicated sprint squad for core system deliverables.	f47acd36-440e-489f-9e50-1cf25ddf0a25	2026-11-25 12:00:38.58	\N	ACTIVE	2026-11-25 12:00:38.643	2026-11-25 12:00:38.643
6f8766ac-0414-4e42-a1ba-6dbbb3df79fc	f111f6d2-a6fe-41f2-9fe3-98853a8c20e9	Team xyz	\N	f47acd36-440e-489f-9e50-1cf25ddf0a25	2026-11-24 00:00:00	2026-11-26 00:00:00	ACTIVE	2026-11-25 12:26:04.365	2026-11-25 12:26:04.365
\.


--
-- Data for Name: ProjectTeamMember; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."ProjectTeamMember" (id, "projectTeamId", "employeeId", responsibility, "joinedAt", status, "createdAt", "updatedAt") FROM stdin;
3e716bf0-12b9-4094-9890-2fa872f4ed39	63a1f22c-3b1f-4838-a98b-ac87f6989263	5c95d655-9a81-47f4-a0f3-02c20ffc4dfa	FRONTEND_DEVELOPER	2026-11-25 12:00:38.653	ACTIVE	2026-11-25 12:00:38.653	2026-11-25 12:00:38.653
3e2ec9f1-4184-43a3-98ae-6de9237cfe96	6f8766ac-0414-4e42-a1ba-6dbbb3df79fc	d1c8cd6e-9808-4109-8f21-f55daf8aa6dd	FRONTEND_DEVELOPER	2026-11-25 12:26:04.402	ACTIVE	2026-11-25 12:26:04.402	2026-11-25 12:26:04.402
\.


--
-- Data for Name: Quotation; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Quotation" (id, "quotationNo", "clientId", "leadId", status, "issueDate", "expiryDate", subtotal, "discountRate", discount, "taxRate", "taxAmount", "totalAmount", terms, notes, "pdfUrl", "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: QuotationItem; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."QuotationItem" (id, "quotationId", description, quantity, "unitPrice", "totalPrice", "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: RefreshToken; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."RefreshToken" (id, token, "userId", "isRevoked", "expiresAt", "createdAt", "updatedAt") FROM stdin;
24901bc2-838e-4164-8e9b-c5c06e634c5f	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1NDE5MzksImV4cCI6MTc5NjE0NjczOX0.kadMmyl4pA4ej5pGFs6i7-vSOS-XK4BaOyZowNvYdWE	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 17:38:59.201	2026-11-24 17:38:59.202	2026-11-24 18:10:25.138
1884a6cd-d1ee-420f-8b5a-bbb59fb84687	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTYyMTcyMiwiZXhwIjoxNzk2MjI2NTIyfQ.Q7Vvfhosce_fbVttk28OOyf9gULK7mKMyufitXWYl7A	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-12-02 15:48:42.339	2026-11-25 15:48:42.344	2026-11-25 16:22:47.587
c219b2a7-f695-4620-8a10-bacd9accc33a	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0Zjc1NjI0MS0xNTZiLTRiNDEtYWRlYS0yM2NlN2Q4MTVkMDMiLCJlbWFpbCI6InNpdmFAZ21haWwuY29tIiwicm9sZSI6IlRFQU1fTEVBREVSIiwiaWF0IjoxNzk1NjEwMTkzLCJleHAiOjE3OTYyMTQ5OTN9.IwVdfM8LRyRcC8U5v5vryfjDDquxy2QfFXmOgfdCLE8	4f756241-156b-4b41-adea-23ce7d815d03	t	2026-12-02 12:36:33.236	2026-11-25 12:36:33.238	2026-11-25 12:56:01.22
b98f4660-0d6e-46a6-a9d6-ee7b1d100718	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0Zjc1NjI0MS0xNTZiLTRiNDEtYWRlYS0yM2NlN2Q4MTVkMDMiLCJlbWFpbCI6InNpdmFAZ21haWwuY29tIiwicm9sZSI6IlRFQU1fTEVBREVSIiwiaWF0IjoxNzk1Njc2NTc0LCJleHAiOjE3OTYyODEzNzR9.UgPwOcgEmrM2RK7XmumPrSeYCqFokpHIW5CXRz8Wc8c	4f756241-156b-4b41-adea-23ce7d815d03	t	2026-12-03 07:02:54.976	2026-11-26 07:02:54.979	2026-11-26 07:19:20.277
24accdba-30ef-464f-af8a-80b5894382a3	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0Zjc1NjI0MS0xNTZiLTRiNDEtYWRlYS0yM2NlN2Q4MTVkMDMiLCJlbWFpbCI6InNpdmFAZ21haWwuY29tIiwicm9sZSI6IlRFQU1fTEVBREVSIiwiaWF0IjoxNzk1NjgzMDA4LCJleHAiOjE3OTYyODc4MDh9.sTj5PXBxDkqCnTF5Rpw6VXin31Db23mH7ayPkBYhRWU	4f756241-156b-4b41-adea-23ce7d815d03	f	2026-12-03 08:50:08.042	2026-11-26 08:50:08.043	2026-11-26 08:50:08.043
66b58190-32aa-495b-9e9c-01e96b3a30c0	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTU0MDk0NDMsImV4cCI6MTc5NjAxNDI0M30.4ub98kQwAIsrTjdBWlp1uRZ_NlooakyOcRozh1iP91Y	0210658e-062d-4ac9-9577-9ec3a6649855	t	2026-11-30 04:50:43.709	2026-11-23 04:50:43.712	2026-11-23 06:09:39.728
31760b25-705e-4ccb-ab2c-0f49135d3714	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTYyMTM0MCwiZXhwIjoxNzk2MjI2MTQwfQ.vFJjFvQ8w7wR1PbQAUMmkFDi3EZscsEt8H0UE5ihP4c	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-12-02 15:42:20.687	2026-11-25 15:42:20.688	2026-11-25 15:46:41.097
511f35b7-5428-438f-b4d8-e5db4528d6ce	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTU0MTM3OTksImV4cCI6MTc5NjAxODU5OX0.TT5JB5bxkifx79t_7Prtn6MBfLIipUVhLntypfnOhpM	0210658e-062d-4ac9-9577-9ec3a6649855	t	2026-11-30 06:03:19.019	2026-11-23 06:03:19.021	2026-11-23 06:09:39.728
7d272f49-b5e3-4f4a-9bfd-a2e179aab1c0	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTYyMTM4NCwiZXhwIjoxNzk2MjI2MTg0fQ.nZpbvYYg7wBP5pbkjs7D_BUu4hTsE0lqkY9aE7sRCd4	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-12-02 15:43:04.416	2026-11-25 15:43:04.417	2026-11-25 15:46:41.097
2664106c-37a0-46f7-b02b-538cad7fd86c	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTQzNDM3OCwiZXhwIjoxNzk2MDM5MTc4fQ.JDFifRK_aZE3JMT1gj8du05OLYOsUiam1dBiVhZZrtY	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-30 11:46:18.474	2026-11-23 11:46:18.476	2026-11-25 15:46:41.097
55b06a8a-ee27-47ab-ba79-a9b2e97de2f9	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU2ODMwNjAsImV4cCI6MTc5NjI4Nzg2MH0.JoAbJrlls2X7v87uwjaJBmQ4wxPB2KNr_SdjSnvSXhM	32cf9232-4238-4ca4-bc47-882f49f06435	f	2026-12-03 08:51:00.222	2026-11-26 08:51:00.226	2026-11-26 08:51:00.226
0b77b7e5-7a80-43d5-8f18-752e8bd89090	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0Zjc1NjI0MS0xNTZiLTRiNDEtYWRlYS0yM2NlN2Q4MTVkMDMiLCJlbWFpbCI6InNpdmFAZ21haWwuY29tIiwicm9sZSI6IlRFQU1fTEVBREVSIiwiaWF0IjoxNzk1Njg3MzE5LCJleHAiOjE3OTYyOTIxMTl9.JO6mj3m4Iw9_Iu4kZREQvYvFVEFTocmDKp-0_fD9QrA	4f756241-156b-4b41-adea-23ce7d815d03	t	2026-12-03 10:01:59.445	2026-11-26 10:01:59.451	2026-11-26 10:32:05.283
21ba6eff-e7e8-4f55-805a-087362250e73	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTUzNjU1NzIsImV4cCI6MTc5NTk3MDM3Mn0.92CW8pu46ry_XTX8Igsv6wXB2SS17g99w7fhb_-3mpU	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-29 16:39:32.992	2026-11-22 16:39:32.994	2026-11-24 17:36:24.539
79c01e1a-fee0-4ce5-a8e8-b475e1fa5852	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1NDM4MjUsImV4cCI6MTc5NjE0ODYyNX0.JfTiZYGns-pY4vGlNO7I3ImpK9CJuaDlVNvIworl-EI	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 18:10:25.149	2026-11-24 18:10:25.151	2026-11-24 18:19:10.248
8d853026-e9dd-47b9-aeab-0da089b5cf9f	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTYyMzc2NywiZXhwIjoxNzk2MjI4NTY3fQ.OPxNHfzJbJw94HY0EDi_r0y_jL6AAI0ClCWvRSUbfvU	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-12-02 16:22:47.61	2026-11-25 16:22:47.613	2026-11-25 16:27:04.413
aeabb849-d3ed-426f-bb05-e5f3148db456	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1ODI3NzAsImV4cCI6MTc5NjE4NzU3MH0.kZS43Sntkyds06BZExC0qN8EE6y6Avz1VQF0ciGKn5Q	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-02 04:59:30.267	2026-11-25 04:59:30.272	2026-11-25 05:43:48.875
9bcb9279-d941-4c38-9dab-2d1adfe25774	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1ODU0MjgsImV4cCI6MTc5NjE5MDIyOH0.4eI62ur-x-tRGavsuXE_TTsQLxbQnFsqA3bEI75pPKQ	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-02 05:43:48.899	2026-11-25 05:43:48.901	2026-11-25 06:57:27.096
ce0656fe-f694-4623-ba6e-e65e63cc5e12	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU0MzE4NjQsImV4cCI6MTc5NjAzNjY2NH0.ZueYB0-sX1LarFL1vKRBbaylqscStf879dG4WC-HKpQ	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-30 11:04:24.682	2026-11-23 11:04:24.683	2026-11-24 17:36:24.539
f1f9491e-80fe-4ace-9bad-1a7e076e8c3e	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0Zjc1NjI0MS0xNTZiLTRiNDEtYWRlYS0yM2NlN2Q4MTVkMDMiLCJlbWFpbCI6InNpdmFAZ21haWwuY29tIiwicm9sZSI6IlRFQU1fTEVBREVSIiwiaWF0IjoxNzk1Njc3NTYwLCJleHAiOjE3OTYyODIzNjB9.BoDELjfP1v78QbODWBgT9eJhjvPJ6z_b2cIvXCt2xrE	4f756241-156b-4b41-adea-23ce7d815d03	t	2026-12-03 07:19:20.287	2026-11-26 07:19:20.289	2026-11-26 07:19:52.81
877bac1a-42c5-44f8-82d3-f69c1c5e2c71	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU2MDI4MjAsImV4cCI6MTc5NjIwNzYyMH0.C-pQ00kZmAcoWiSvxK6KQbaACAO6Ibo9qdo0bztLEbo	32cf9232-4238-4ca4-bc47-882f49f06435	f	2026-12-02 10:33:40.691	2026-11-25 10:33:40.694	2026-11-25 10:33:40.694
23ef0b63-0318-4a06-ba87-2375b3df8400	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTUzNjU2OTIsImV4cCI6MTc5NTk3MDQ5Mn0.kPRcj_hqcRB-DeL8TIByV5GXVjDeCwqq5oby9z9KenA	0210658e-062d-4ac9-9577-9ec3a6649855	t	2026-11-29 16:41:32.444	2026-11-22 16:41:32.445	2026-11-23 06:09:39.728
3b87214e-c26c-46b2-bfea-319499853e29	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTQzMjM2NjcsImV4cCI6MTc5NDkyODQ2N30.C4f7HS_GaedMRLRbynObftp7pG8zJAul4E2EY45Xp0k	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-17 15:14:27.359	2026-11-10 15:14:27.361	2026-11-24 17:36:24.539
740cf786-643c-4c14-a218-3cb4d1e7b62f	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTU0MTAxOTksImV4cCI6MTc5NjAxNDk5OX0.QYt0AlNDREmHciBVeaEGDmTRL9n2r2JdR_A7QY3eLyA	0210658e-062d-4ac9-9577-9ec3a6649855	t	2026-11-30 05:03:19.986	2026-11-23 05:03:19.989	2026-11-23 06:09:39.728
82bbe6e1-7db8-490f-924f-8260748934b1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTUzNDk2NDYsImV4cCI6MTc5NTk1NDQ0Nn0.grQ9bg9b5iKOyAHu4ZpQqQ3eOboQHxd6PLYDGY-FxO4	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-29 12:14:06.06	2026-11-22 12:14:06.064	2026-11-24 17:36:24.539
0344b1e2-d0d7-4a32-ae2e-398bb3d56c3b	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1MzgwMjEsImV4cCI6MTc5NjE0MjgyMX0.BhCcvM5M7dGAi_NHevqhL-3zgrcWK_MXqh9vMheBxMk	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 16:33:41.417	2026-11-24 16:33:41.421	2026-11-24 17:36:24.539
51a6737c-49c7-43ed-b754-70352b6945e3	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU0MTAyNDgsImV4cCI6MTc5NjAxNTA0OH0.98gXGHohZeHDl2VnSZd1n1Z9-kXOHG9SM8iKdx_Fcxo	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-30 05:04:08.697	2026-11-23 05:04:08.698	2026-11-24 17:36:24.539
5d5084fe-e428-47d4-9ef5-23002086d234	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0Zjc1NjI0MS0xNTZiLTRiNDEtYWRlYS0yM2NlN2Q4MTVkMDMiLCJlbWFpbCI6InNpdmFAZ21haWwuY29tIiwicm9sZSI6IlRFQU1fTEVBREVSIiwiaWF0IjoxNzk1NjExMzYxLCJleHAiOjE3OTYyMTYxNjF9.sZ9Ho_wLJWiRT4kd6lxpryJXL0QRmrZ7eYiGpG8U2-w	4f756241-156b-4b41-adea-23ce7d815d03	f	2026-12-02 12:56:01.251	2026-11-25 12:56:01.255	2026-11-25 12:56:01.255
9dd53119-2438-41c5-9f03-a74f0e9bae70	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTQzNDM5MiwiZXhwIjoxNzk2MDM5MTkyfQ.9ui0VZWErhnTz1pObWipciNHNiifIPJjgTIfh-qTyQg	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-30 11:46:32.09	2026-11-23 11:46:32.092	2026-11-25 15:46:41.097
6227b61a-290d-49d8-9b66-2576e84cf95c	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTU0MTQxNzAsImV4cCI6MTc5NjAxODk3MH0.Pfls4J4IduIpHEr_sKC1unNjhhRBJyZzED378aqHzt0	0210658e-062d-4ac9-9577-9ec3a6649855	t	2026-11-30 06:09:30.745	2026-11-23 06:09:30.748	2026-11-23 06:09:39.728
36d705e3-be65-4e3e-b234-dad6c4f96786	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTQzNjE0MCwiZXhwIjoxNzk2MDQwOTQwfQ.2BekEJw_H8_yxwBWVu4t4V3KOWwp0gOIIY-bFu2HBPE	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-30 12:15:40.038	2026-11-23 12:15:40.039	2026-11-25 15:46:41.097
090c666b-5fdd-4b4f-8e79-34012a696500	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTU2ODMxMzEsImV4cCI6MTc5NjI4NzkzMX0.B-aM0JYfqd4W09ncWL8tKqxQQdVC3ITKSrrvlFbiEIY	0210658e-062d-4ac9-9577-9ec3a6649855	t	2026-12-03 08:52:11.318	2026-11-26 08:52:11.32	2026-11-26 09:10:43.878
803cdb26-bd5f-4e8f-ba1a-948a7af3970f	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0Zjc1NjI0MS0xNTZiLTRiNDEtYWRlYS0yM2NlN2Q4MTVkMDMiLCJlbWFpbCI6InNpdmFAZ21haWwuY29tIiwicm9sZSI6IlRFQU1fTEVBREVSIiwiaWF0IjoxNzk1Njg5MTI1LCJleHAiOjE3OTYyOTM5MjV9.IlwhdzJiNmsVxrF-k4i1E9sUjuapfTNITFRWRvHz_-8	4f756241-156b-4b41-adea-23ce7d815d03	t	2026-12-03 10:32:05.37	2026-11-26 10:32:05.376	2026-11-26 10:35:33.5
908c6f50-e199-4d16-87ee-75ead4be9df5	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTQzNTMyMCwiZXhwIjoxNzk2MDQwMTIwfQ.YIGgQUn7SrIom4YCmTqzHwYbBZLBtpXiYm_ScWEFm1Y	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-30 12:02:00.386	2026-11-23 12:02:00.388	2026-11-25 15:46:41.097
02bf4871-a21a-46bc-a085-a1cc1ccc3981	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTM2MjcyNywiZXhwIjoxNzk1OTY3NTI3fQ.ODqi-OxZSOdRQkLrDTs03BtmG-ydhDGvM96QtlR5bYU	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-29 15:52:07.947	2026-11-22 15:52:07.951	2026-11-25 15:46:41.097
7adf2751-696d-43c3-bacf-c5ebdbaa19c5	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTQyNzA3NSwiZXhwIjoxNzk2MDMxODc1fQ.GRzlfS3qNbQAgxpmb46qiZiy1DwjfOwZjVJFrEGP77M	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-30 09:44:35.797	2026-11-23 09:44:35.801	2026-11-25 15:46:41.097
3ab62e13-b293-421e-99ec-cccfb5b72337	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTU0MzIyMTIsImV4cCI6MTc5NjAzNzAxMn0.oGEhKysG3-Ge1i1RpIrIGkY1RGb9LbEMPPhAjiYtPXw	0210658e-062d-4ac9-9577-9ec3a6649855	f	2026-11-30 11:10:12.549	2026-11-23 11:10:12.55	2026-11-23 11:10:12.55
cd36f155-8bcb-459d-98b0-d71519418c6c	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1NDQzNTAsImV4cCI6MTc5NjE0OTE1MH0.k_Sfj5naexCXGBVLV5e2Z9vQL0pMiKA80R8mxmGg4h0	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 18:19:10.259	2026-11-24 18:19:10.261	2026-11-24 18:19:37.635
e61feebe-4c85-495e-bfd0-1707b78ddd55	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1ODk4NDcsImV4cCI6MTc5NjE5NDY0N30.-zfBOnKJi0Wj3G0iRwWpPE-ihvlASGWhIQJ8NTdlJ-o	32cf9232-4238-4ca4-bc47-882f49f06435	f	2026-12-02 06:57:27.208	2026-11-25 06:57:27.218	2026-11-25 06:57:27.218
e73d3be9-10db-4b7c-93e8-cfa9601b048f	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTYyNDAyNCwiZXhwIjoxNzk2MjI4ODI0fQ.CF4VUiFnSqy1hW49TX0hiYYoqkLufJMlNKnFEtaE_yo	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-12-02 16:27:04.449	2026-11-25 16:27:04.453	2026-11-25 16:37:14.372
3a0f48c9-b9e4-4fc2-81b3-1230dfa162b0	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU2MTE1MTYsImV4cCI6MTc5NjIxNjMxNn0.-14btiPoXara42JHVXzQYfvDWhf2X60mobV3KAr0Zp4	32cf9232-4238-4ca4-bc47-882f49f06435	f	2026-12-02 12:58:36.187	2026-11-25 12:58:36.19	2026-11-25 12:58:36.19
500cdd21-9c94-4a5b-861d-70c76da0b486	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTUzNjYyOTMsImV4cCI6MTc5NTk3MTA5M30.gRPDihmoNi8gbQGp4lT6I4KJjdGCO5ValDrTyCgSa-c	0210658e-062d-4ac9-9577-9ec3a6649855	t	2026-11-29 16:51:33.374	2026-11-22 16:51:33.376	2026-11-23 06:09:39.728
d768a486-deb0-4036-9c33-3d49a846ba97	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTU0MTQzMDcsImV4cCI6MTc5NjAxOTEwN30.4HH6HwiYiWLwhYL7tRYyPmN9YGW0-SzgxQDKL6BcTZE	0210658e-062d-4ac9-9577-9ec3a6649855	f	2026-11-30 06:11:47.988	2026-11-23 06:11:47.989	2026-11-23 06:11:47.989
ccefd60d-8a19-41aa-b15f-f762c51f1c00	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTUzNTUwOTgsImV4cCI6MTc5NTk1OTg5OH0.Ijo0GqmLtQjGBB4GOrCGb4Z5aZlx8VpJG2J1eoDD_t0	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-29 13:44:58.69	2026-11-22 13:44:58.692	2026-11-24 17:36:24.539
39d48ed4-5edd-4ab3-8ce5-bac9cf4312bd	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTU0MTU5NzQsImV4cCI6MTc5NjAyMDc3NH0.dSjGBdRIUaTYGo__HT9NvRXpa-Q8QmaXvE03Cq9I-_M	0210658e-062d-4ac9-9577-9ec3a6649855	t	2026-11-30 06:39:34.399	2026-11-23 06:39:34.401	2026-11-23 07:09:22.664
b3772521-f460-4f0b-a619-f177086b77c4	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTUzNTYxMDgsImV4cCI6MTc5NTk2MDkwOH0.NynVI0OUFaOK0PzjFeq5MRNoYnMhnZgHHgXg5I_xD88	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-29 14:01:48.605	2026-11-22 14:01:48.61	2026-11-24 17:36:24.539
f27e65d1-5195-4d21-9993-44b4ddcbe7c0	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0Zjc1NjI0MS0xNTZiLTRiNDEtYWRlYS0yM2NlN2Q4MTVkMDMiLCJlbWFpbCI6InNpdmFAZ21haWwuY29tIiwicm9sZSI6IlRFQU1fTEVBREVSIiwiaWF0IjoxNzk1Njc3NTkyLCJleHAiOjE3OTYyODIzOTJ9.E9NUi1x6x50jEQ_3pmpyVwj0qlkZsE3jdgW3UTVRsPU	4f756241-156b-4b41-adea-23ce7d815d03	t	2026-12-03 07:19:52.824	2026-11-26 07:19:52.826	2026-11-26 07:20:00.852
6435aa24-2c59-41ad-b23c-966191ebed80	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTUzNTYxNDYsImV4cCI6MTc5NTk2MDk0Nn0.9fBtOG2okf67PYWjBdUHqk91YnF_vGe5tlf5PFysUA0	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-29 14:02:26.966	2026-11-22 14:02:26.968	2026-11-24 17:36:24.539
e5979657-8576-4e67-8857-ac90d354e21a	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTYwMzg0NSwiZXhwIjoxNzk2MjA4NjQ1fQ.48bgEbkT6wPhgN97tR6EcUYheBqU0akSy5mLzAnP_zc	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-12-02 10:50:45.364	2026-11-25 10:50:45.367	2026-11-25 15:46:41.097
c0a55745-d8c5-4a0d-b620-34ebdeb4babd	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0Zjc1NjI0MS0xNTZiLTRiNDEtYWRlYS0yM2NlN2Q4MTVkMDMiLCJlbWFpbCI6InNpdmFAZ21haWwuY29tIiwicm9sZSI6IlRFQU1fTEVBREVSIiwiaWF0IjoxNzk1Njc3NjAwLCJleHAiOjE3OTYyODI0MDB9._VR8ANnTUP5OmPB5yw2Nu3RCvncvpTNSO92ZgS6EkY0	4f756241-156b-4b41-adea-23ce7d815d03	t	2026-12-03 07:20:00.867	2026-11-26 07:20:00.87	2026-11-26 07:20:26.025
8b2967ca-df9a-459a-a210-43f373c5629e	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1MzgzODYsImV4cCI6MTc5NjE0MzE4Nn0.8TEO4OFp1YDxDvBaeMoFrVx9oooko0usA3viJPVaMOs	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 16:39:46.099	2026-11-24 16:39:46.101	2026-11-24 17:36:24.539
cf4d2d87-a14f-467b-957c-9e30470ed063	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1NDE2NjAsImV4cCI6MTc5NjE0NjQ2MH0.C03RNzVvJjbYumgfEgeh4hCC8tF8_-yuc1DxZLkIt7I	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 17:34:20.873	2026-11-24 17:34:20.874	2026-11-24 17:36:24.539
039f0fe0-c4c0-4af5-bae7-9451fc4cce2a	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU0MTE0MjIsImV4cCI6MTc5NjAxNjIyMn0.GvQggMpnVa3D0E8nLKErKFAFbXm4etltOkJDOOg1ak8	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-30 05:23:42.091	2026-11-23 05:23:42.093	2026-11-24 17:36:24.539
14bea6c8-e713-4f86-8eac-c5b4e0d61578	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTQzNDQ0MCwiZXhwIjoxNzk2MDM5MjQwfQ.OfPqto-XGcrioDCR1izgnNhF239uTSir4Ur46iwCKf4	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-30 11:47:20.333	2026-11-23 11:47:20.335	2026-11-25 15:46:41.097
4b5df720-a2f8-40b7-be33-5a404dae1233	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTQzNzMxMiwiZXhwIjoxNzk2MDQyMTEyfQ.Ph_ZysNA6xxE1xKPj2k2E-ywPu8XDCqmJKu2yKBC67U	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-30 12:35:12.81	2026-11-23 12:35:12.813	2026-11-25 15:46:41.097
2d9a582c-c70e-4c9f-9ba6-5644ada0ff6d	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTQzMDI5MCwiZXhwIjoxNzk2MDM1MDkwfQ.Ilrc68rJx_XH_mw-5GFoRg54kPusrxWc4ebA6m-jxH0	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-30 10:38:10.141	2026-11-23 10:38:10.143	2026-11-25 15:46:41.097
fa04d2f9-35a9-4377-8d6b-ef3e93618ac3	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0Zjc1NjI0MS0xNTZiLTRiNDEtYWRlYS0yM2NlN2Q4MTVkMDMiLCJlbWFpbCI6InNpdmFAZ21haWwuY29tIiwicm9sZSI6IlRFQU1fTEVBREVSIiwiaWF0IjoxNzk1Njc3NjI2LCJleHAiOjE3OTYyODI0MjZ9.xuvocgYAI26GgOukZdSqcA76SIMxtuCVVCxoro_zp0M	4f756241-156b-4b41-adea-23ce7d815d03	t	2026-12-03 07:20:26.06	2026-11-26 07:20:26.061	2026-11-26 07:26:04.24
7a22229b-89e9-40e4-9bef-7371308185ff	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTU2ODQyNDMsImV4cCI6MTc5NjI4OTA0M30.by2vYiODMU4TEMFLGFcSBfgOjuZLPAfRR4ltP6xNv5Q	0210658e-062d-4ac9-9577-9ec3a6649855	t	2026-12-03 09:10:43.885	2026-11-26 09:10:43.886	2026-11-26 09:21:00.409
a20efe11-687e-4bd6-b8d1-1474162cb01f	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1NDQzNzcsImV4cCI6MTc5NjE0OTE3N30.vTRssRKjyHODe8p8BralGzwIEbw7TUY0lviEMlntm7A	32cf9232-4238-4ca4-bc47-882f49f06435	f	2026-12-01 18:19:37.649	2026-11-24 18:19:37.651	2026-11-24 18:19:37.651
ee3873af-b286-4d1d-8d6a-84f5d8d914b2	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTYyNDYzNCwiZXhwIjoxNzk2MjI5NDM0fQ.IrNfog87FK5U6yU81zc8Mwdk3UWuAAxVeLE3YYUo0q8	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	f	2026-12-02 16:37:14.387	2026-11-25 16:37:14.389	2026-11-25 16:37:14.389
2440db3f-45b3-499b-adb4-71e33ee5e3e2	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI5NmJlMDA3Ni0yMGExLTRkZDYtYjUwNi02Njk0ZGYwNWViM2QiLCJlbWFpbCI6Im5pc2FhbnRobXM2N0BnbWFpbC5jb20iLCJyb2xlIjoiQ0VPIiwiaWF0IjoxNzk1NTkzMzA4LCJleHAiOjE3OTYxOTgxMDh9.2rAZW4iNAUzqXH2Ta6xdIPv3_WqvKxCfHlqW6oexJ7U	96be0076-20a1-4dd6-b506-6694df05eb3d	t	2026-12-02 07:55:08.105	2026-11-25 07:55:08.108	2026-11-25 08:14:26.188
641f7a82-f922-49da-810e-c07f091caf48	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1Mzg4MTksImV4cCI6MTc5NjE0MzYxOX0.HgvoFm_VOWhDkZay601ZU6t-mZvROgw-D4zVyEEX2Q0	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 16:46:59.236	2026-11-24 16:46:59.237	2026-11-24 17:36:24.539
9cea0a93-8000-4ec0-91a7-2236da67849f	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1Mzg4MzEsImV4cCI6MTc5NjE0MzYzMX0.21F1JrCvvPpLk4HNTLiaAI8J-WBE5xX41a1N6z8RPJo	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 16:47:11.5	2026-11-24 16:47:11.502	2026-11-24 17:36:24.539
a52d0ede-9779-4366-98f3-fe00d9cd63c4	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0Zjc1NjI0MS0xNTZiLTRiNDEtYWRlYS0yM2NlN2Q4MTVkMDMiLCJlbWFpbCI6InNpdmFAZ21haWwuY29tIiwicm9sZSI6IlRFQU1fTEVBREVSIiwiaWF0IjoxNzk1Njc3OTY0LCJleHAiOjE3OTYyODI3NjR9.AN-_qIjvPWricX9U5auVjqYS0fhUKOyU1eVxhCC2GHs	4f756241-156b-4b41-adea-23ce7d815d03	t	2026-12-03 07:26:04.251	2026-11-26 07:26:04.252	2026-11-26 07:26:26.4
afb33aed-e0da-4600-a585-68a5e80ec27d	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTUzNjY0NzYsImV4cCI6MTc5NTk3MTI3Nn0.ZDUQLs5uQTg1HmHAggTVOY0csorkOuWt_IzyzGp9-VA	0210658e-062d-4ac9-9577-9ec3a6649855	t	2026-11-29 16:54:36.025	2026-11-22 16:54:36.027	2026-11-23 06:09:39.728
debf9065-dfa5-4298-8565-2db7914208d8	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1NDE2OTksImV4cCI6MTc5NjE0NjQ5OX0.DZW6W42P-KwO1dEer6_VC5CyJxe6xL7_xHkr_RZ8Vc0	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 17:34:59.308	2026-11-24 17:34:59.31	2026-11-24 17:36:24.539
d0de1255-9e31-4894-b872-df5fa34caeb3	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJiNDhlNGYyNi0zYjQ5LTQ4MDQtYTAxOC0wNTA1OGZlZGM1OGYiLCJlbWFpbCI6InJhbUBnbWFpbC5jb20iLCJyb2xlIjoiUFJPSkVDVF9NQU5BR0VSIiwiaWF0IjoxNzk1NjEyMTExLCJleHAiOjE3OTYyMTY5MTF9.7Ij6en_DjjPJuPSJMfd9gfX_J18BCiwGWw1pZkeGy0A	b48e4f26-3b49-4804-a018-05058fedc58f	t	2026-12-02 13:08:31.561	2026-11-25 13:08:31.565	2026-11-25 13:26:23.589
0159a13e-3b1e-4bbe-9d9d-cd6b8f499076	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTU2ODQ4NjAsImV4cCI6MTc5NjI4OTY2MH0.q_yEYcOAENlIpqL8h8cjZDg5mQSNI8pzLGHEDGxSpmc	0210658e-062d-4ac9-9577-9ec3a6649855	t	2026-12-03 09:21:00.433	2026-11-26 09:21:00.439	2026-11-26 09:27:57.523
09061cd3-d066-4eb3-8a05-95f7348d250c	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU0MTI4ODQsImV4cCI6MTc5NjAxNzY4NH0.5sT057DBNPq4MBZEA-ayGukOk_RpKgk8WcXlh50GF54	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-30 05:48:04.051	2026-11-23 05:48:04.052	2026-11-24 17:36:24.539
94b7e791-024f-40c0-9cd6-a3bf3e0a7681	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTUzNjQ1OTMsImV4cCI6MTc5NTk2OTM5M30.RdMOIbJ6_kf1SbqHfmF9kkgHk7I0Zv-cVkODohWfAtY	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-29 16:23:13.867	2026-11-22 16:23:13.869	2026-11-24 17:36:24.539
76a749c1-f0ca-4f48-9e3a-b2c09472d0f3	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU0MTQzODcsImV4cCI6MTc5NjAxOTE4N30.nOC6-gtrRTFVyUfWzkbrecPS2DcTnK_CP7N6_VEo94I	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-30 06:13:07.418	2026-11-23 06:13:07.42	2026-11-24 17:36:24.539
86604630-a8e4-4ab7-8d02-f3d355336766	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU0MzUxOTQsImV4cCI6MTc5NjAzOTk5NH0.ETN7NyJtwj1mqj8R23BirkWG8A4e__asTK8ZHyjfFhA	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-30 11:59:54.026	2026-11-23 11:59:54.027	2026-11-24 17:36:24.539
372c376c-a46c-4c7c-bbe5-b2bd028725d8	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTU0MTc3NjIsImV4cCI6MTc5NjAyMjU2Mn0.Of9Q7tLsrTQMybB5npESYXj8echmX1psYQ6bXEKgCtk	0210658e-062d-4ac9-9577-9ec3a6649855	t	2026-11-30 07:09:22.698	2026-11-23 07:09:22.701	2026-11-23 07:09:23.3
5777bcfc-8f1d-4eae-9704-43f090375cb1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTU0MTc3NjMsImV4cCI6MTc5NjAyMjU2M30.pkrf2RXX44XBsQmmJrZzajJZGXzc5RJd8pCHF6LLLCU	0210658e-062d-4ac9-9577-9ec3a6649855	t	2026-11-30 07:09:23.365	2026-11-23 07:09:23.373	2026-11-23 09:20:19.672
6744c197-5da9-4b78-930e-15232a96c59e	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTYwNDE4OSwiZXhwIjoxNzk2MjA4OTg5fQ.2a17qOsmXOBUzY7V0Blu9D2ysAIFffQewiBF4wRIoRw	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-12-02 10:56:29.521	2026-11-25 10:56:29.524	2026-11-25 15:46:41.097
39360b38-ec67-4682-8ff5-5e3ace52c37f	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTQyODA3OSwiZXhwIjoxNzk2MDMyODc5fQ.M0SeVyPtbv3GrgGhJQm3TFF-6OC8VsYDFjU5CQsm6HE	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-30 10:01:19.014	2026-11-23 10:01:19.016	2026-11-25 15:46:41.097
a4bdaf9d-aff5-4273-a6de-2cb1961c874f	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTM1MjUzNSwiZXhwIjoxNzk1OTU3MzM1fQ.r2lZlBf9nNtTlbVVGgU3YaADvuYlEHNUnKTAwo2FBZM	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-29 13:02:15.922	2026-11-22 13:02:15.924	2026-11-25 15:46:41.097
b09d0258-b7af-40ac-a8af-f27b1541e9dd	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0Zjc1NjI0MS0xNTZiLTRiNDEtYWRlYS0yM2NlN2Q4MTVkMDMiLCJlbWFpbCI6InNpdmFAZ21haWwuY29tIiwicm9sZSI6IlRFQU1fTEVBREVSIiwiaWF0IjoxNzk1Njg5MzMzLCJleHAiOjE3OTYyOTQxMzN9.ZCK46w3CtW9NlXj6gKMr5SLHFMc1JVTuZAGuRbFtn5c	4f756241-156b-4b41-adea-23ce7d815d03	t	2026-12-03 10:35:33.516	2026-11-26 10:35:33.519	2026-11-26 10:35:51.048
d0a54173-9fc5-49ff-9b71-a71770982755	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTM1Mzk4NiwiZXhwIjoxNzk1OTU4Nzg2fQ.N8ih-TwjXMdADpQZpFWg3kJQl3zH_Jk61_5bvmD9o3A	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-29 13:26:26.88	2026-11-22 13:26:26.883	2026-11-25 15:46:41.097
135cacb2-97e5-4545-b53d-15950723d72a	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0Zjc1NjI0MS0xNTZiLTRiNDEtYWRlYS0yM2NlN2Q4MTVkMDMiLCJlbWFpbCI6InNpdmFAZ21haWwuY29tIiwicm9sZSI6IlRFQU1fTEVBREVSIiwiaWF0IjoxNzk1Njg5MzUxLCJleHAiOjE3OTYyOTQxNTF9._Kc2gjx-ELHRB9wqxO8rT1UM2GG1GYnWTwoydN3c2cI	4f756241-156b-4b41-adea-23ce7d815d03	f	2026-12-03 10:35:51.055	2026-11-26 10:35:51.056	2026-11-26 10:35:51.056
c159db6f-ac48-4b1b-b463-f65aeb59edf9	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI5NmJlMDA3Ni0yMGExLTRkZDYtYjUwNi02Njk0ZGYwNWViM2QiLCJlbWFpbCI6Im5pc2FhbnRobXM2N0BnbWFpbC5jb20iLCJyb2xlIjoiQ0VPIiwiaWF0IjoxNzk1NTk0NDY2LCJleHAiOjE3OTYxOTkyNjZ9.kjvSvIThulsTZumcLnifmhFeNBKnskOWqxJd8cIFsHc	96be0076-20a1-4dd6-b506-6694df05eb3d	f	2026-12-02 08:14:26.203	2026-11-25 08:14:26.205	2026-11-25 08:14:26.205
68e41907-33cc-4d44-84d7-f9590e9dc1cc	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTU1Mzg4NjQsImV4cCI6MTc5NjE0MzY2NH0.T7sOA63r4MBIRFsDAKzTcWS5xm0mMz-808r4k2nF_Ts	0210658e-062d-4ac9-9577-9ec3a6649855	t	2026-12-01 16:47:44.384	2026-11-24 16:47:44.387	2026-11-24 16:58:29.352
d2f52bd8-3016-4f9d-8195-887ab4fd5869	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTQzMDE5MDEsImV4cCI6MTc5NDkwNjcwMX0.R1i3SuO0ClscxRADj1k42ZS0yp9d-Hch0vuxM66Uzgs	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-17 09:11:41.125	2026-11-10 09:11:41.129	2026-11-24 17:36:24.539
62bb850e-1668-43e7-9878-28dfca6627f3	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTQzMDMwNjUsImV4cCI6MTc5NDkwNzg2NX0.puMRj6kCIWPtmAvgkj01iXLYPfBxNm_a7WCj5iE080M	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-17 09:31:05.613	2026-11-10 09:31:05.619	2026-11-24 17:36:24.539
13c40093-719e-4245-8427-38c1e84a7da8	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU0MzE1MzYsImV4cCI6MTc5NjAzNjMzNn0.SYsloG88MoQvLRrUgfdW-QhT_W4S8b1AoNP1BKUUlpA	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-30 10:58:56.18	2026-11-23 10:58:56.182	2026-11-24 17:36:24.539
255ae157-c969-43dd-b3b4-8b858561d98a	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTQzMDUwNDAsImV4cCI6MTc5NDkwOTg0MH0.ouqOKbU4ZtAuXgW3rXvernxg7s4ive2GEckT2DmgEvU	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-17 10:04:00.79	2026-11-10 10:04:00.792	2026-11-24 17:36:24.539
f50ce5d8-866f-4902-aae9-b6e6214ea77f	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTQzMDYwNDcsImV4cCI6MTc5NDkxMDg0N30.Cq9Tdxn1pEVuTChS-Fh8KsTqWQX97NHNffQbkAyN37g	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-17 10:20:47.126	2026-11-10 10:20:47.129	2026-11-24 17:36:24.539
bed4c94f-b586-4bbc-84b7-ce0e5c8aadbe	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTQzMDkxNTcsImV4cCI6MTc5NDkxMzk1N30.ypjQs9vj9cmYK89_MIcWHJk4FyBg0167IVxED5gUQFA	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-17 11:12:37.611	2026-11-10 11:12:37.614	2026-11-24 17:36:24.539
df6c9d54-7405-40c8-aeea-8ab4f9cc7537	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTUzNjcyMTQsImV4cCI6MTc5NTk3MjAxNH0.X_uLlPPu3nEspDx3QgMBtmIFiKJMURM0XCxGoU-lFKQ	0210658e-062d-4ac9-9577-9ec3a6649855	t	2026-11-29 17:06:54.873	2026-11-22 17:06:54.874	2026-11-23 06:09:39.728
5cba7dd8-10d4-4798-b9a6-561b738fe9d1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTU0MTI5MDQsImV4cCI6MTc5NjAxNzcwNH0.ohf7JFwxiYaezf0hi9xirDLQ9NBm3hj5hmu6-oRoSPI	0210658e-062d-4ac9-9577-9ec3a6649855	t	2026-11-30 05:48:24.527	2026-11-23 05:48:24.528	2026-11-23 06:09:39.728
899e1f2b-b9aa-42f9-b393-434827d16a92	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTU0MzUyMzYsImV4cCI6MTc5NjA0MDAzNn0.6whvoLOj7Vgz849MsL9ixcM5kGYTSXp-iC4kv9ksBEQ	0210658e-062d-4ac9-9577-9ec3a6649855	f	2026-11-30 12:00:36.483	2026-11-23 12:00:36.484	2026-11-23 12:00:36.484
68c3b5fe-eab8-4b4c-bbcf-a89f211fff9c	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTU0MjU2MTksImV4cCI6MTc5NjAzMDQxOX0.YMHmY1cNMmdi_RTJlp3JJ07gjp1exGKGk-Xk21MW0r0	0210658e-062d-4ac9-9577-9ec3a6649855	f	2026-11-30 09:20:19.71	2026-11-23 09:20:19.713	2026-11-23 09:20:19.713
6f90bfa0-940c-4ef5-9676-107c440fc03e	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTQzMTEwMDEsImV4cCI6MTc5NDkxNTgwMX0.7aJ3wwLvZi3b-8hpwbNibk3lRe94y9nAmH94glIneFs	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-17 11:43:21.732	2026-11-10 11:43:21.735	2026-11-24 17:36:24.539
52186d6a-5b44-4d4d-a79f-fe823003cb58	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTQzMTIyOTIsImV4cCI6MTc5NDkxNzA5Mn0.1LSG5vZS4N-jRbg5U6PQGGIKoZPtmIJtM5FPlYRJoUw	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-17 12:04:52.991	2026-11-10 12:04:52.995	2026-11-24 17:36:24.539
e914e9a2-be3c-4e43-b7c2-513210bc83a7	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTQzMTM0NjQsImV4cCI6MTc5NDkxODI2NH0.xfT1MdbGADz5H5e11dv7XF-z8IIa6YB4dJl7cZ8GU5U	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-17 12:24:24.203	2026-11-10 12:24:24.206	2026-11-24 17:36:24.539
5085b0b1-80e8-47b0-9b17-64513bcd2c41	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTQzMTQ1OTQsImV4cCI6MTc5NDkxOTM5NH0.dtRKAOpeYBAZ3xF3bds0wvcC9nSLoacRLnEfO64nfsY	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-17 12:43:14.649	2026-11-10 12:43:14.653	2026-11-24 17:36:24.539
7395ba8a-61e8-4803-91fe-25a990291737	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU0MTU3OTMsImV4cCI6MTc5NjAyMDU5M30.tEId2nHD0kmhsUVcclVJYvX_MvXicarTi_Ha2yDNZG8	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-30 06:36:33.823	2026-11-23 06:36:33.826	2026-11-24 17:36:24.539
7855a414-cfd3-49fb-a566-f139354d1b94	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTQzMTYwNjIsImV4cCI6MTc5NDkyMDg2Mn0.TTx4DsJgspCqfX6nxDyb6ieo-bMnpSq0oQyUyjRVhNI	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-17 13:07:42.393	2026-11-10 13:07:42.398	2026-11-24 17:36:24.539
f8f0b021-e10b-48f7-b12e-12915f9c3755	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1MzY4MzUsImV4cCI6MTc5NjE0MTYzNX0.opoIRWFHzx_MAVdt6BWKzytuprb181wCK-6JoPLB4oQ	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 16:13:55.05	2026-11-24 16:13:55.052	2026-11-24 17:36:24.539
c6571a1f-b79b-49d5-8cb2-b337f77343e3	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTQzMTY5NjcsImV4cCI6MTc5NDkyMTc2N30.8NxsonCoeTIiGUwBDhqgKib1_PyXto9QXScepmqQMio	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-17 13:22:47.747	2026-11-10 13:22:47.751	2026-11-24 17:36:24.539
45f45030-8331-4a9d-9ed8-09facf120bd1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU0MjU2NTIsImV4cCI6MTc5NjAzMDQ1Mn0.KBgISbVz9QyITYo4CBE_gEaznsBk8U0hhSKceM5x31c	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-30 09:20:52.665	2026-11-23 09:20:52.667	2026-11-24 17:36:24.539
5c736cae-df19-49af-a8b2-328e9c813925	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTQzMTc4OTksImV4cCI6MTc5NDkyMjY5OX0.HOsxfHRwo2xaDVQTsZoMhKelTgphn2sjvx4OgQHUTto	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-17 13:38:19.75	2026-11-10 13:38:19.752	2026-11-24 17:36:24.539
3e2d87ad-da68-45df-8dd2-939fc62cfe8d	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU0MTU1NDIsImV4cCI6MTc5NjAyMDM0Mn0.PwQnDHSpuLjftEdWVI0DUECPNT0YknEhaLQrGIOzHvA	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-30 06:32:22.843	2026-11-23 06:32:22.845	2026-11-24 17:36:24.539
01bc2a65-1438-4e3e-bb44-caf657c6c452	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTU1Mzk1MDksImV4cCI6MTc5NjE0NDMwOX0.eh8vO_RjgRbkWXideYtJWkKCn5Y8D8oWXRFVZc_EqUs	0210658e-062d-4ac9-9577-9ec3a6649855	f	2026-12-01 16:58:29.374	2026-11-24 16:58:29.376	2026-11-24 16:58:29.376
870e40f3-7e50-44c2-8989-3936e4b1c133	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTQzMTg5OTAsImV4cCI6MTc5NDkyMzc5MH0.Ut82k5qGe4rkDDPOwyahyotk-zS9KYCKiucCt3Gwp-s	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-17 13:56:30.45	2026-11-10 13:56:30.452	2026-11-24 17:36:24.539
19b6f177-7a76-4a54-b157-aa5ef577e1f0	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTQzMTk5NzcsImV4cCI6MTc5NDkyNDc3N30.HrPyBxj834q1-n3pINDVNw09WFEckg5vctESvSX0d3o	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-17 14:12:57.348	2026-11-10 14:12:55.838	2026-11-24 17:36:24.539
252a0263-ba4b-4b5b-b347-075748867103	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTUzNTEyMjcsImV4cCI6MTc5NTk1NjAyN30.5rmAb4T8V8RWkaOz6D1qy-wdqH16N0aFxpXWFvHqWjk	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-29 12:40:27.86	2026-11-22 12:40:27.862	2026-11-24 17:36:24.539
3405a47f-bf07-4a83-a101-a9f69cc4ed44	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1NDE1MDIsImV4cCI6MTc5NjE0NjMwMn0.DTUIHgE0iNANZKskBVo1zXWZqwB92iiJstXyZOvTmqs	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 17:31:42.607	2026-11-24 17:31:42.608	2026-11-24 17:36:24.539
864ff838-ce3f-4ad1-a51a-83d8aabc6b0d	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTUzNTIzODQsImV4cCI6MTc5NTk1NzE4NH0.w5A3Jh4B_EGR4viwoaRWyEcQe3v-dv7jt6wgvzqxqE4	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-29 12:59:44.051	2026-11-22 12:59:44.053	2026-11-24 17:36:24.539
a5afa733-85c5-48fe-af17-345e5d7f3e7b	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTUzNTQ4NzYsImV4cCI6MTc5NTk1OTY3Nn0.PSY-CS47Jm7_luZJLU0bHZiCyVqVAY5cFr4KTpF47IA	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-29 13:41:16.941	2026-11-22 13:41:16.974	2026-11-24 17:36:24.539
62907905-6ae6-41a8-a6ea-ffbcab7359a7	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTUzNTQ5ODcsImV4cCI6MTc5NTk1OTc4N30.KR5aDrSe0up38GuW4D5z4MB0LBT2y7SS9DbF2VCih3g	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-29 13:43:07.118	2026-11-22 13:43:07.119	2026-11-24 17:36:24.539
0957c4fe-6f27-4c78-b4cb-1658b1f90ecf	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU0MTU4NTUsImV4cCI6MTc5NjAyMDY1NX0.mTxqs-2_sTM9ERiWR5fv6qUy93m0eCmoSia0nzFsbyQ	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-30 06:37:35.823	2026-11-23 06:37:35.825	2026-11-24 17:36:24.539
4acd477f-fe33-4c8f-8110-6b62b01279dc	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1OTQ1MjEsImV4cCI6MTc5NjE5OTMyMX0.i1fk4NrM-qL6uLJfReX63M4GiED5gPj8c04pSw_oqmg	32cf9232-4238-4ca4-bc47-882f49f06435	f	2026-12-02 08:15:21.655	2026-11-25 08:15:21.657	2026-11-25 08:15:21.657
af62a16f-4a10-4248-a79c-0f8033395981	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU0MjU2ODcsImV4cCI6MTc5NjAzMDQ4N30.KgejyJhSgl8FjV3kohl6deoiZdlBkibU_6gDaG4B7p0	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-30 09:21:27.015	2026-11-23 09:21:27.016	2026-11-24 17:36:24.539
5e1a3de0-a9ae-4be1-bc05-32327db2fae5	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTUzNTY3NDYsImV4cCI6MTc5NTk2MTU0Nn0.1elcOesCBiscGkLKdn42x3WJJ5c9kaqTWuqrH7qr4GE	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-29 14:12:26.559	2026-11-22 14:12:26.56	2026-11-24 17:36:24.539
b4e8254c-8fe4-4a36-85f3-5a83904bf1c0	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTUzNjI2NTMsImV4cCI6MTc5NTk2NzQ1M30.26TmLVZ_PFUSXqs0azTzXsk3UB7L8VRgAjYJgMGJXbE	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-29 15:50:53.011	2026-11-22 15:50:53.014	2026-11-24 17:36:24.539
20244525-de7e-4079-8186-931db9b5780f	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU0Mzc3NzEsImV4cCI6MTc5NjA0MjU3MX0.8Q7SVsplptDx261EMd65nFFH4wS6JOKLVuueieft8Gc	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-30 12:42:51.387	2026-11-23 12:42:51.388	2026-11-24 17:36:24.539
b1bb83f0-be20-4836-b1b0-ac06a6acc55c	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU0MzkzNzYsImV4cCI6MTc5NjA0NDE3Nn0.otr1vU4gU3lawNk63elFPGvX50QHMNBzhF-KaupC2w8	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-30 13:09:36.271	2026-11-23 13:09:36.272	2026-11-24 17:36:24.539
692e6ad2-bacf-4982-b451-91debf926912	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU0NDQ5ODUsImV4cCI6MTc5NjA0OTc4NX0.OmQJrfO7h57HGUMKJzDxozlF3mExfCDxIL50pvQqwMM	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-30 14:43:05.989	2026-11-23 14:43:05.991	2026-11-24 17:36:24.539
a09bcc17-0d3a-4bae-8a3e-0adbd9abf034	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU0NDY3MjAsImV4cCI6MTc5NjA1MTUyMH0.dvwHGasRKgHt0pABt1mBMOp64yvhEMQ32nWwhxGQsqc	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-30 15:12:00.962	2026-11-23 15:12:00.963	2026-11-24 17:36:24.539
486d2eaa-75ab-4b16-8ae0-19c26098c521	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTU0NDcxOTMsImV4cCI6MTc5NjA1MTk5M30.Tf9Sqm9a-Ko7M-8pq760-fA9Rij8JpJUlRsRqPzw2iw	0210658e-062d-4ac9-9577-9ec3a6649855	f	2026-11-30 15:19:53.139	2026-11-23 15:19:53.145	2026-11-23 15:19:53.145
36c2c463-55bd-4cd9-b963-5f3e4fedf668	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTU2MjY5MTYsImV4cCI6MTc5NjIzMTcxNn0._Kr9DxP9B1aksWMQeas33qYLRE2Y-u2UqQEJGLK5RJ0	0210658e-062d-4ac9-9577-9ec3a6649855	t	2026-12-02 17:15:16.069	2026-11-25 17:15:16.073	2026-11-25 17:15:41.781
37bc5ce3-112d-4438-acc1-67a898e95a8c	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJiNDhlNGYyNi0zYjQ5LTQ4MDQtYTAxOC0wNTA1OGZlZGM1OGYiLCJlbWFpbCI6InJhbUBnbWFpbC5jb20iLCJyb2xlIjoiUFJPSkVDVF9NQU5BR0VSIiwiaWF0IjoxNzk1NjEzMTgzLCJleHAiOjE3OTYyMTc5ODN9.cqD-hCLEj5-4oq7EU7575uqDpS378I2GdKu1BH4voTM	b48e4f26-3b49-4804-a018-05058fedc58f	t	2026-12-02 13:26:23.617	2026-11-25 13:26:23.62	2026-11-25 13:29:14.77
0ebf4d78-16dc-49dd-9e32-19d494806483	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTYwNDk2NiwiZXhwIjoxNzk2MjA5NzY2fQ.JLSxNaiMoIMrAufyM805q6FYyjTTLeBjCgEFN2hZm00	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-12-02 11:09:26.687	2026-11-25 11:09:26.689	2026-11-25 15:46:41.097
ac9bf4ae-9731-480b-818f-7d0dd5a444c0	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTM2Mzg3NSwiZXhwIjoxNzk1OTY4Njc1fQ.5bqbmOKdyufrntImo6dlItE6n8XQ0_SDYEQiiRLWVvQ	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-29 16:11:15.433	2026-11-22 16:11:15.436	2026-11-25 15:46:41.097
343a328b-3aa1-4b8c-8517-239af0886a58	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU2MDUwMjksImV4cCI6MTc5NjIwOTgyOX0.PMTGKss_7xE-vxOSomDTrkfJ_9IGSkZ5TRJgAXR_96M	32cf9232-4238-4ca4-bc47-882f49f06435	f	2026-12-02 11:10:29.751	2026-11-25 11:10:29.754	2026-11-25 11:10:29.754
20c820c3-90a4-41c1-818f-92a6753f4726	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0Zjc1NjI0MS0xNTZiLTRiNDEtYWRlYS0yM2NlN2Q4MTVkMDMiLCJlbWFpbCI6InNpdmFAZ21haWwuY29tIiwicm9sZSI6IlRFQU1fTEVBREVSIiwiaWF0IjoxNzk1NjA3MDc4LCJleHAiOjE3OTYyMTE4Nzh9.ZIq52BLm0j9cdl2qClWMUC5UuccRy0xapSZMtEcNRuk	4f756241-156b-4b41-adea-23ce7d815d03	t	2026-12-02 11:44:38.067	2026-11-25 11:44:38.07	2026-11-25 11:48:16.024
38e8d39c-e2e9-48d2-94d2-275694ea3905	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU0NDY3MzEsImV4cCI6MTc5NjA1MTUzMX0.ST33_RnJj0yoxY8tk5-dQb0KFaUjCNlUyOoQjOO5yLw	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-30 15:12:11.937	2026-11-23 15:12:11.938	2026-11-24 17:36:24.539
ef25b826-6ea9-4673-8130-27b725419b07	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTU0NDkyMzksImV4cCI6MTc5NjA1NDAzOX0.HrKmdD0Jk5721gNVf-ttpJuR2-gnvwo08L5TDizdPNc	0210658e-062d-4ac9-9577-9ec3a6649855	t	2026-11-30 15:53:59.697	2026-11-23 15:53:59.698	2026-11-23 16:38:59.95
daf96a96-8bae-4f59-9543-e92f3325d31f	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTU0NTE5MzksImV4cCI6MTc5NjA1NjczOX0.6y1WP3bq-ZZjZvUansEc-k551z8GWsNzs2eJ7Iv23Ww	0210658e-062d-4ac9-9577-9ec3a6649855	f	2026-11-30 16:38:59.964	2026-11-23 16:38:59.967	2026-11-23 16:38:59.967
d0fb047d-572a-4ab4-be11-c88f81727606	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU0NDcyMjYsImV4cCI6MTc5NjA1MjAyNn0.PS1s-yupp100jJbdoMp6rq3vEq4rRsAM62ePxUI5ue8	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-30 15:20:26.914	2026-11-23 15:20:26.915	2026-11-24 17:36:24.539
8b009283-385c-497a-a786-1cf179b6e52c	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTU2MjY5NDEsImV4cCI6MTc5NjIzMTc0MX0.QWFdfcT49K8OYqZxB4M_X85AIqvNYuX09weh6FIZaXk	0210658e-062d-4ac9-9577-9ec3a6649855	t	2026-12-02 17:15:41.792	2026-11-25 17:15:41.794	2026-11-25 17:15:51.503
600dcdfe-a86e-48fa-a654-35be6cac1bcd	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1Mzk2MDYsImV4cCI6MTc5NjE0NDQwNn0.M49JB1s5JmkNtbX4Kaeps-EY5Gb3SU_krk4Ow8N1lHI	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 17:00:06.296	2026-11-24 17:00:06.297	2026-11-24 17:36:24.539
c1647613-3bd6-4fdc-95d3-f04f49404bb9	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJiNDhlNGYyNi0zYjQ5LTQ4MDQtYTAxOC0wNTA1OGZlZGM1OGYiLCJlbWFpbCI6InJhbUBnbWFpbC5jb20iLCJyb2xlIjoiUFJPSkVDVF9NQU5BR0VSIiwiaWF0IjoxNzk1NjEzMzU0LCJleHAiOjE3OTYyMTgxNTR9.vO_Nb1Fy3SXCFrKJTzwKuV894kvZ6sA-5WH-c4Kq9v4	b48e4f26-3b49-4804-a018-05058fedc58f	t	2026-12-02 13:29:14.854	2026-11-25 13:29:14.863	2026-11-25 13:35:50.791
e0639fa7-e38e-4ab9-a1b1-cb91c56b74af	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU0NDgyNDUsImV4cCI6MTc5NjA1MzA0NX0.TmpKCmfa8xevdLffdwvu_7YzGwcZ4Zshp5PGM_gtJfw	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-30 15:37:25.076	2026-11-23 15:37:25.078	2026-11-24 17:36:24.539
1deff4b3-8e04-4993-8aea-06ff0a5709eb	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU2MTk5NTUsImV4cCI6MTc5NjIyNDc1NX0.LJodcpPPyqes2JkXZvtK4tZxvXx_9kG_0KYP-p1ULZ4	32cf9232-4238-4ca4-bc47-882f49f06435	f	2026-12-02 15:19:15.928	2026-11-25 15:19:15.934	2026-11-25 15:19:15.934
37ed96dd-6b9a-456b-b8c3-249ea8b37290	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU0NDkyMDIsImV4cCI6MTc5NjA1NDAwMn0.U_us_gKBQ63OzCqMoAHRFGneKod0Hz1qkah_6yXvhog	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-30 15:53:22.57	2026-11-23 15:53:22.572	2026-11-24 17:36:24.539
885fc652-86c2-4435-a86c-285307049c02	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0Zjc1NjI0MS0xNTZiLTRiNDEtYWRlYS0yM2NlN2Q4MTVkMDMiLCJlbWFpbCI6InNpdmFAZ21haWwuY29tIiwicm9sZSI6IlRFQU1fTEVBREVSIiwiaWF0IjoxNzk1Njc3OTg2LCJleHAiOjE3OTYyODI3ODZ9.eZYsYu5c4ZPI5wR-MOyuF2P9rBTDIBsEP7ZO_IORjvc	4f756241-156b-4b41-adea-23ce7d815d03	t	2026-12-03 07:26:26.413	2026-11-26 07:26:26.414	2026-11-26 07:26:37.043
bdfac11f-74c6-4009-aa22-23cd398081e1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTU2ODUyNzcsImV4cCI6MTc5NjI5MDA3N30.k0sA6_Q-NGWfvTeDkiqn2IAScqbU0rAkrKiZGmWhKDE	0210658e-062d-4ac9-9577-9ec3a6649855	t	2026-12-03 09:27:57.598	2026-11-26 09:27:57.609	2026-11-26 09:28:22.104
4f85dc1b-cea5-41d6-a917-cb2b4467946d	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTM2Mzk1MSwiZXhwIjoxNzk1OTY4NzUxfQ.8Ju0s5Q9QR6M6A8E8M05JubPgB6knpsxUIfGIkDxHpc	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-29 16:12:31.684	2026-11-22 16:12:31.687	2026-11-25 15:46:41.097
1b5e474b-ff0d-47fe-af36-3f6e71ea1e45	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTM2Mzk1OCwiZXhwIjoxNzk1OTY4NzU4fQ.lJUItO-SbdYLbABFrcUWqtWBfOykLh0CmWILzBocn_0	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-29 16:12:38.782	2026-11-22 16:12:38.784	2026-11-25 15:46:41.097
fb358885-f1f5-49be-82a7-07dce65f22f9	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0Zjc1NjI0MS0xNTZiLTRiNDEtYWRlYS0yM2NlN2Q4MTVkMDMiLCJlbWFpbCI6InNpdmFAZ21haWwuY29tIiwicm9sZSI6IlRFQU1fTEVBREVSIiwiaWF0IjoxNzk1NjA1NDQyLCJleHAiOjE3OTYyMTAyNDJ9.DEdV8Qiih5Lv8-4HPiybCPClES3sUg3BKixM9MRtKIU	4f756241-156b-4b41-adea-23ce7d815d03	f	2026-12-02 11:17:22.827	2026-11-25 11:17:22.829	2026-11-25 11:17:22.829
65d43adf-a25c-4b2a-b689-5f4e1938dbff	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0Zjc1NjI0MS0xNTZiLTRiNDEtYWRlYS0yM2NlN2Q4MTVkMDMiLCJlbWFpbCI6InNpdmFAZ21haWwuY29tIiwicm9sZSI6IlRFQU1fTEVBREVSIiwiaWF0IjoxNzk1NjA3Mjk2LCJleHAiOjE3OTYyMTIwOTZ9.dY4NKkRXsVmo766axdsmka8Z8TMWG8LxV2m46uwVl2s	4f756241-156b-4b41-adea-23ce7d815d03	t	2026-12-02 11:48:16.034	2026-11-25 11:48:16.035	2026-11-25 11:48:25.403
5434977f-5487-45f4-8bec-d7c2fa9dd293	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU0NTIwNDUsImV4cCI6MTc5NjA1Njg0NX0.FqzmokLft5k2wqdyW_B61Wj___ej0GPnLBvBTGRyN-s	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-30 16:40:45.545	2026-11-23 16:40:45.547	2026-11-24 17:36:24.539
c90d791e-4463-4d87-a8b0-95485353a402	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1MDM4MzAsImV4cCI6MTc5NjEwODYzMH0.0e_7KgAtkoMOOdqxMIZCX-h_J5OLVMSZXP6fcDq9yns	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 07:03:50.022	2026-11-24 07:03:50.025	2026-11-24 17:36:24.539
33be83e6-8adc-49ad-8933-2e167672f684	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJiNDhlNGYyNi0zYjQ5LTQ4MDQtYTAxOC0wNTA1OGZlZGM1OGYiLCJlbWFpbCI6InJhbUBnbWFpbC5jb20iLCJyb2xlIjoiUFJPSkVDVF9NQU5BR0VSIiwiaWF0IjoxNzk1NjEzNzUwLCJleHAiOjE3OTYyMTg1NTB9.4KVxSZZJgRThXXVUO4hkBMMDbARg-Woc-DLv6SKa48k	b48e4f26-3b49-4804-a018-05058fedc58f	f	2026-12-02 13:35:50.813	2026-11-25 13:35:50.815	2026-11-25 13:35:50.815
3804e29c-32e9-4cff-a83c-1b6b95aae26d	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTU2MjAwMDIsImV4cCI6MTc5NjIyNDgwMn0.dTncVXt77kpuT2mHvNco0tJDMBrxkyz7pjxsjbsmAt4	0210658e-062d-4ac9-9577-9ec3a6649855	f	2026-12-02 15:20:02.446	2026-11-25 15:20:02.448	2026-11-25 15:20:02.448
d8619486-cfc4-454d-bcc7-f335c194218b	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0MzQ2ZDQzYy1lNWRkLTQzZDMtOGI4ZC0xNzY3ZWFlMWMzM2QiLCJlbWFpbCI6ImRoYXJAZ21haWwuY29tIiwicm9sZSI6IkZJTkFOQ0VfTUFOQUdFUiIsImlhdCI6MTc5NTYyMDA2NCwiZXhwIjoxNzk2MjI0ODY0fQ.RjKcUjgshw6ssQTcvUl8D7L0VtlPxxYKSgpmkaUp2wI	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	f	2026-12-02 15:21:04.111	2026-11-25 15:21:04.114	2026-11-25 15:21:04.114
7705be39-1faf-4137-98dc-7604af83cad4	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJiNDhlNGYyNi0zYjQ5LTQ4MDQtYTAxOC0wNTA1OGZlZGM1OGYiLCJlbWFpbCI6InJhbUBnbWFpbC5jb20iLCJyb2xlIjoiUFJPSkVDVF9NQU5BR0VSIiwiaWF0IjoxNzk1NjIwMTE3LCJleHAiOjE3OTYyMjQ5MTd9.aXe9ceXdlMB3eHRF-c-m8a6MBu7QPOxMumTbQGSsAnI	b48e4f26-3b49-4804-a018-05058fedc58f	f	2026-12-02 15:21:57.043	2026-11-25 15:21:57.044	2026-11-25 15:21:57.044
b2f774ab-83d1-4ee0-8a45-cef1ca7882b4	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTYyNjk5MiwiZXhwIjoxNzk2MjMxNzkyfQ.LpPIoXpDLB3nCTiEsCK3u51KiUahZfG8zmvjNPu23W0	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-12-02 17:16:32.21	2026-11-25 17:16:32.211	2026-11-25 17:36:39.128
4f953f45-1ef8-4bc8-b2a4-85ce04f4cbc3	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTYyMDE4NCwiZXhwIjoxNzk2MjI0OTg0fQ.-GdNNpdH7iLDqCWLhf_JUyt4cP8NhoXtrKt0wm7CZMg	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-12-02 15:23:04.805	2026-11-25 15:23:04.808	2026-11-25 15:46:41.097
9dad51d8-3a7d-42e9-86d4-2dca700d9e15	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTY3ODA1NCwiZXhwIjoxNzk2MjgyODU0fQ.WURNLiUkVkwD4fnqmaBJijVk7CCOQYU-w-8Ck_TCzUo	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-12-03 07:27:34.026	2026-11-26 07:27:34.029	2026-11-26 07:27:47.08
69948225-ce34-4ce8-8e82-33a50a5e15dc	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTY3ODEwNywiZXhwIjoxNzk2MjgyOTA3fQ.th5GP0EyEOf9rHI0PgwS4DhYhix4xO8-puV-qFhnHFg	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-12-03 07:28:27.811	2026-11-26 07:28:27.814	2026-11-26 07:30:13.985
8302f7fd-3d90-4b56-b61c-0a424d7ad5ac	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTU2ODUzMDIsImV4cCI6MTc5NjI5MDEwMn0.6TRZQAk7_tOdc9msYzkhDcSTv1m2gi99i7LofjliAg8	0210658e-062d-4ac9-9577-9ec3a6649855	f	2026-12-03 09:28:22.122	2026-11-26 09:28:22.124	2026-11-26 09:28:22.124
b4fd3ea7-7df8-4859-8f89-e7b6025158a8	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTQ1NjY1MCwiZXhwIjoxNzk2MDYxNDUwfQ.d8NVrKKbN_8HsRbqskiHG2hy_j5netsZitiOAMfOrvo	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-30 17:57:30.362	2026-11-23 17:57:30.363	2026-11-25 15:46:41.097
0c32e91d-9104-44c8-83a9-06c132fb05dd	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTQ1NzYwNCwiZXhwIjoxNzk2MDYyNDA0fQ.PR_SAEr-pluciXg1H0856d0CqKuATHNQC1Xrq73IicU	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-30 18:13:24.6	2026-11-23 18:13:24.606	2026-11-25 15:46:41.097
61036d98-d452-4332-9a60-8152ea093a72	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0MzQ2ZDQzYy1lNWRkLTQzZDMtOGI4ZC0xNzY3ZWFlMWMzM2QiLCJlbWFpbCI6ImRoYXJAZ21haWwuY29tIiwicm9sZSI6IkVNUExPWUVFIiwiaWF0IjoxNzk1NTMxNDAyLCJleHAiOjE3OTYxMzYyMDJ9.0S4OD9C2pTZiXd_vnopyalPLOdCeHtTsSEjd5pIZQTU	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	t	2026-12-01 14:43:22.633	2026-11-24 14:43:22.635	2026-11-24 14:56:16.597
28a6ce9a-d613-4662-8210-6e70a1df0a06	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0MzQ2ZDQzYy1lNWRkLTQzZDMtOGI4ZC0xNzY3ZWFlMWMzM2QiLCJlbWFpbCI6ImRoYXJAZ21haWwuY29tIiwicm9sZSI6IkVNUExPWUVFIiwiaWF0IjoxNzk1NTMyMTc2LCJleHAiOjE3OTYxMzY5NzZ9.xlgwtrJaIGq_EnpQ9HZ8RHX2QiM2QcUNQMuV2ajHsjw	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	f	2026-12-01 14:56:16.617	2026-11-24 14:56:16.619	2026-11-24 14:56:16.619
d1fe61fa-f83c-4120-a01f-b6cbcca57d02	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0MzQ2ZDQzYy1lNWRkLTQzZDMtOGI4ZC0xNzY3ZWFlMWMzM2QiLCJlbWFpbCI6ImRoYXJAZ21haWwuY29tIiwicm9sZSI6IkZJTkFOQ0VfTUFOQUdFUiIsImlhdCI6MTc5NTUzNDExNywiZXhwIjoxNzk2MTM4OTE3fQ.GkbRXR8v-sNOgSLgs5fBSwD3EPJ5XEoeyjlrFkPvCA8	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	f	2026-12-01 15:28:37.797	2026-11-24 15:28:37.798	2026-11-24 15:28:37.798
880c6b81-b4da-47a5-8181-132c235e735c	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTU1MzQ4ODMsImV4cCI6MTc5NjEzOTY4M30.0zX4ibN5zo-BixLXyY0zoRJDXK2CO1k3VQXI9IZaTms	0210658e-062d-4ac9-9577-9ec3a6649855	t	2026-12-01 15:41:23.848	2026-11-24 15:41:23.851	2026-11-24 15:45:09.116
87bd2f5d-88c0-400c-a5ec-db430e559c0d	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMjEwNjU4ZS0wNjJkLTRhYzktOTU3Ny05ZWMzYTY2NDk4NTUiLCJlbWFpbCI6InNhcmlAZ21haWwuY29tIiwicm9sZSI6IkhSX01BTkFHRVIiLCJpYXQiOjE3OTU1MzUxMDksImV4cCI6MTc5NjEzOTkwOX0.rxRdX9eyHzlrghVwp2-JT0lIfwGrIWreS_NsbAOK1TQ	0210658e-062d-4ac9-9577-9ec3a6649855	t	2026-12-01 15:45:09.136	2026-11-24 15:45:09.139	2026-11-24 15:45:09.465
6c3976e9-8d2e-4c60-a688-aafd992936f0	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0Zjc1NjI0MS0xNTZiLTRiNDEtYWRlYS0yM2NlN2Q4MTVkMDMiLCJlbWFpbCI6InNpdmFAZ21haWwuY29tIiwicm9sZSI6IlRFQU1fTEVBREVSIiwiaWF0IjoxNzk1NjA3MzA1LCJleHAiOjE3OTYyMTIxMDV9.4vS0VYz_wofV6U--LsOsqRt6HIw3rA_JW7dqzn1FgqQ	4f756241-156b-4b41-adea-23ce7d815d03	t	2026-12-02 11:48:25.413	2026-11-25 11:48:25.415	2026-11-25 12:03:17.301
de041761-b7ee-48b5-8d50-0902d1561dc0	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0MzQ2ZDQzYy1lNWRkLTQzZDMtOGI4ZC0xNzY3ZWFlMWMzM2QiLCJlbWFpbCI6ImRoYXJAZ21haWwuY29tIiwicm9sZSI6IkZJTkFOQ0VfTUFOQUdFUiIsImlhdCI6MTc5NTUzNTQ1NywiZXhwIjoxNzk2MTQwMjU3fQ.NqpzyqgDPJszi0GdmBftcnB_8hqql_gLm-OoijUHrVI	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	f	2026-12-01 15:50:57.885	2026-11-24 15:50:57.887	2026-11-24 15:50:57.887
e03a1c9e-1e0f-412a-9d04-3d4314a7b139	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0Zjc1NjI0MS0xNTZiLTRiNDEtYWRlYS0yM2NlN2Q4MTVkMDMiLCJlbWFpbCI6InNpdmFAZ21haWwuY29tIiwicm9sZSI6IlRFQU1fTEVBREVSIiwiaWF0IjoxNzk1NjIwMTUzLCJleHAiOjE3OTYyMjQ5NTN9.R_f21c3jbeOEcym7MweTbv5TKx6QHBZMUrIF3wW7PVQ	4f756241-156b-4b41-adea-23ce7d815d03	f	2026-12-02 15:22:33.602	2026-11-25 15:22:33.603	2026-11-25 15:22:33.603
33851d47-dc83-4008-b723-51d0ac9fd008	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTQzNjI1MSwiZXhwIjoxNzk2MDQxMDUxfQ.-lb5KzRUzEsyMefhFAUdtYhANsx6RjQzWBBb2HMnukc	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-30 12:17:31.932	2026-11-23 12:17:31.935	2026-11-25 15:46:41.097
27c74fe5-9425-488d-a617-94068a80a6b2	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU0NTM4OTAsImV4cCI6MTc5NjA1ODY5MH0.0p3NWB6K5z32f2i-rFTZc1eT6yxW9MQYia85OLn-_A0	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-30 17:11:30.469	2026-11-23 17:11:30.476	2026-11-24 17:36:24.539
580add6b-c3f5-4a69-b03d-8954ba8b0255	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU0NTQ3ODQsImV4cCI6MTc5NjA1OTU4NH0.PV4Kwr3DSoP5Vns1IWolGY2wALPFxP3DzrfXDIYMLl0	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-30 17:26:24.091	2026-11-23 17:26:24.096	2026-11-24 17:36:24.539
e25be96b-1667-4a02-90d6-00afb991f2eb	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU0NTQ3OTYsImV4cCI6MTc5NjA1OTU5Nn0._sJ-eaPE7eCOtoTN87WBekVF9OeWLlTpUOCAipeqCP0	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-30 17:26:36.331	2026-11-23 17:26:36.336	2026-11-24 17:36:24.539
d88b61ef-172b-4bb7-b876-3a99f434d178	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU0NTYwMTEsImV4cCI6MTc5NjA2MDgxMX0.nHoapXNpQkpzPHXYg7-CGt50AxgIFD7cx55ASCcC4fY	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-30 17:46:51.835	2026-11-23 17:46:51.838	2026-11-24 17:36:24.539
8a165821-ed6d-4f69-9ff7-cc3b5ba35435	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU0NTYzNjMsImV4cCI6MTc5NjA2MTE2M30.6rSh9WtQKcPN6JjYTp4VveBOoYtfTwC_MZFVwbF1P3U	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-30 17:52:43.572	2026-11-23 17:52:43.581	2026-11-24 17:36:24.539
b118a188-2825-4fbb-b25b-a5153ad1fba2	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU0NTc3OTUsImV4cCI6MTc5NjA2MjU5NX0.gLUb1uFm3GubLdeKPmJFp0jKslvufQ0eCDWPYVfu6jc	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-30 18:16:35.626	2026-11-23 18:16:35.628	2026-11-24 17:36:24.539
5ede9933-ef6a-4e2b-a1c3-b6b2f55b9387	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU0NTc4NzEsImV4cCI6MTc5NjA2MjY3MX0.Od5FCKLv6FbUS1oQtmXsbtrzcfTtU7a53vfSNdN-hSI	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-11-30 18:17:51.443	2026-11-23 18:17:51.444	2026-11-24 17:36:24.539
7af0bc27-0e0d-4bee-8831-44a9ccde77db	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU0OTk3ODksImV4cCI6MTc5NjEwNDU4OX0._z1blL3p-RaGzcFNjEpPbzF8pv2eu_dncrCFZDOeg78	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 05:56:29.38	2026-11-24 05:56:29.382	2026-11-24 17:36:24.539
581ac8e3-666c-4b4e-b8f8-2b478fa8edd9	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1MDA3MzAsImV4cCI6MTc5NjEwNTUzMH0.lmH36t__g7oZ6YHjU9MFl8fnttd7_KhyNkbypUyg73Q	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 06:12:10.242	2026-11-24 06:12:10.245	2026-11-24 17:36:24.539
82add2af-4d44-4d63-8a58-c5232aad4e3a	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1MDI1NzMsImV4cCI6MTc5NjEwNzM3M30.8w_rzDOwU3LzOow03LwwgP6WkbOc-MDHAyhHFiKJP8U	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 06:42:53.33	2026-11-24 06:42:53.335	2026-11-24 17:36:24.539
4efa44e7-cd25-4f64-a8f5-1641715ed69e	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1MDI2NTUsImV4cCI6MTc5NjEwNzQ1NX0.lBDgQRwZYY6NroA0hwayLyx01TU22Ufdgq1EhrKRI-o	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 06:44:15.079	2026-11-24 06:44:15.081	2026-11-24 17:36:24.539
85144dca-c19c-493d-9061-ac9f730afa2e	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1Mzk3NjgsImV4cCI6MTc5NjE0NDU2OH0.UDIEX_gQMTnFSCVRJg_7PDaHdJPBRfdUcN7d2guO1eg	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 17:02:48.783	2026-11-24 17:02:48.784	2026-11-24 17:36:24.539
30b87cac-e779-4460-878d-bee0c01f4257	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1MDQ3NDAsImV4cCI6MTc5NjEwOTU0MH0.TpDo4XczgH6sIoNaAii-C0VbEXwgcPIWxeIPh56HPxw	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 07:19:00.06	2026-11-24 07:19:00.063	2026-11-24 17:36:24.539
f7873ed2-4885-4ab3-a36f-d72b3d8db320	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1MDU2NTAsImV4cCI6MTc5NjExMDQ1MH0.xNF2yXe5thDcfc7ciS0fhNa9DiQo-kigY7B-l_ZsmIU	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 07:34:10.67	2026-11-24 07:34:10.672	2026-11-24 17:36:24.539
b75c59d1-9731-412c-bf08-c1605965bfff	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTYyODE5OSwiZXhwIjoxNzk2MjMyOTk5fQ.jLn8DEVX49R-pEO4Lp8npB72049vgaSQNFM6sqshLCE	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-12-02 17:36:39.137	2026-11-25 17:36:39.139	2026-11-25 17:39:31.665
e1b7583d-42e8-4ec5-a136-1df5b91fe99d	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1NDA0NjQsImV4cCI6MTc5NjE0NTI2NH0.JIvqqKYNjZIrDZCoNOikCSHkIDkWFPuu9viSNWSLvWc	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 17:14:24.393	2026-11-24 17:14:24.395	2026-11-24 17:36:24.539
a530a27b-0313-43da-b638-6aa77592608c	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1MzU0MDEsImV4cCI6MTc5NjE0MDIwMX0.weZPcO5OBhij5tLJxgIoYPJFmun_G1eCl23wglkpLiM	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 15:50:01.92	2026-11-24 15:50:01.922	2026-11-24 17:36:24.539
959ae38e-e5f6-4aa4-8c32-8f23520fec0d	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1MDg3MjEsImV4cCI6MTc5NjExMzUyMX0.5rSYvbCCmVaPDTZJkJMSV_I3SvIaLaYu6p-6sSRuCEk	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 08:25:21.368	2026-11-24 08:25:21.374	2026-11-24 17:36:24.539
2270e546-0602-4967-aff6-5aa6329d7464	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1MDkyNjcsImV4cCI6MTc5NjExNDA2N30.hmh7q3-32zwHGTVeghhvb6xPo3a3F5KLHSX6C0s93E0	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 08:34:27.131	2026-11-24 08:34:27.134	2026-11-24 17:36:24.539
c2e1a53e-9cdb-43d1-8c3e-a06f2059882c	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1MTA0NjMsImV4cCI6MTc5NjExNTI2M30.O_OYtEYIDMdaj6P-FM2KlPvSnHCN8zeJsEBTqbx2vgc	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 08:54:23.33	2026-11-24 08:54:23.334	2026-11-24 17:36:24.539
5be50451-7a8a-43b6-93e2-8a16f0f34c53	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1MTA0NjYsImV4cCI6MTc5NjExNTI2Nn0.aIGUMdrIHWbyIwOb0odtAKtbSdJ-vmCBWl6kEant8D8	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 08:54:26.454	2026-11-24 08:54:26.455	2026-11-24 17:36:24.539
ef3cfc70-29b1-4ff8-b65c-e26a4191f22b	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1MTA1MDIsImV4cCI6MTc5NjExNTMwMn0.Yy8T6e6dhHzSuOwj7W1wxeUN41rdcQrKhJId5zmS2sU	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 08:55:02.676	2026-11-24 08:55:02.677	2026-11-24 17:36:24.539
56535a17-fb81-4575-a23f-b78e49e1facf	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1MTEwNDAsImV4cCI6MTc5NjExNTg0MH0.eEvPOzygnZmPW7OQkXREaywbvSKIF-OWdAPh0l6Brx8	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 09:04:00.91	2026-11-24 09:04:00.914	2026-11-24 17:36:24.539
60b5956a-1009-45f6-a29d-8c497d4a9dbf	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1MTExMTAsImV4cCI6MTc5NjExNTkxMH0.8HYqE_sqF0VF4UposlXL1aoHodsDKk1yLiN8O0JwgeY	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 09:05:10.24	2026-11-24 09:05:10.242	2026-11-24 17:36:24.539
69694298-6242-40de-8471-4f8e939c7fb7	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1MTMyNTcsImV4cCI6MTc5NjExODA1N30.1T9s_Xm4EWcyQdYUNcx_a5qJBi3tfveJlaHXMPGfe6k	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 09:40:57.504	2026-11-24 09:40:57.507	2026-11-24 17:36:24.539
4d71b0d6-28e8-4dd8-a431-f389599079d1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1MTMzMTksImV4cCI6MTc5NjExODExOX0.icIYWDABHKbzVwRYkaNq-CGyxh-iyNoaFhL_Ha8Ez5o	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 09:41:59.177	2026-11-24 09:41:59.179	2026-11-24 17:36:24.539
8c5ec61e-fb9f-44d4-8ffd-107800f32586	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1MzA1NzQsImV4cCI6MTc5NjEzNTM3NH0.fG0XklwDRex42myBEYSix0dNMvyh9JINzarm2B9GFJI	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 14:29:34.605	2026-11-24 14:29:34.608	2026-11-24 17:36:24.539
fea46aac-8c7a-4ed8-bd0d-e40a14a81ec0	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1MzEyMzIsImV4cCI6MTc5NjEzNjAzMn0.dMWoOv5yJV6xjHnDV7NtTbvn1v8CSLy1lSukxuWWs6w	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 14:40:32.618	2026-11-24 14:40:32.619	2026-11-24 17:36:24.539
81726dd5-77c5-4e0c-afd7-7ae5f3d605f2	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1MzMwNTQsImV4cCI6MTc5NjEzNzg1NH0.CjpvKTgxUr-Emc2vW3g1xAj_5qkgKM04Xdrm2vseLew	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 15:10:54.129	2026-11-24 15:10:54.131	2026-11-24 17:36:24.539
9b122251-57a7-4610-bcd8-e3eec27a2617	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1MzM5NTQsImV4cCI6MTc5NjEzODc1NH0.Sucq0z4ovtIg3hP-bZWw4XaNGSYCmHggTdPDZggGhrA	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 15:25:54.724	2026-11-24 15:25:54.725	2026-11-24 17:36:24.539
e4a60e5f-d037-4e1f-a67b-eeb69b649037	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1NDA0OTMsImV4cCI6MTc5NjE0NTI5M30.k8yOAaZxS7jVF4MI0gsWJ7fhvtnS0T9opbOQe6XGHcE	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 17:14:53.48	2026-11-24 17:14:53.483	2026-11-24 17:36:24.539
df5fec7a-8c34-4ac0-bc00-c8084bb93551	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1NDA1MTUsImV4cCI6MTc5NjE0NTMxNX0.ux__C5ZLbO4CP1dTIpQfY0r6HdsR4jwY60K41TQlI3Q	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 17:15:15.016	2026-11-24 17:15:15.02	2026-11-24 17:36:24.539
7536f614-bced-45ff-992f-8fbf37c5d016	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0Zjc1NjI0MS0xNTZiLTRiNDEtYWRlYS0yM2NlN2Q4MTVkMDMiLCJlbWFpbCI6InNpdmFAZ21haWwuY29tIiwicm9sZSI6IlRFQU1fTEVBREVSIiwiaWF0IjoxNzk1NjA4MTk3LCJleHAiOjE3OTYyMTI5OTd9.1iNyP7i9GidKJQY73_9FLLg5-XBKx2bNtNw8RbAsKjA	4f756241-156b-4b41-adea-23ce7d815d03	t	2026-12-02 12:03:17.316	2026-11-25 12:03:17.318	2026-11-25 12:11:40.378
141571d6-d7ec-4e7b-8e28-3be9a0562d14	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTYyODM3MSwiZXhwIjoxNzk2MjMzMTcxfQ.Li7E0XSBjyHd9yqi-Nt9pjixmgYT3VVbDQxCB5qI_SY	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-12-02 17:39:31.692	2026-11-25 17:39:31.695	2026-11-25 17:51:24.118
6f6d12a0-e7c9-478b-8103-a6a0f6d1206e	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTM2MTY2MSwiZXhwIjoxNzk1OTY2NDYxfQ.NWVVG0ojSKBYI38t5Z8UssyLoLpcjeA19JnC7HD2tbg	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-29 15:34:21.363	2026-11-22 15:34:21.365	2026-11-25 15:46:41.097
951e88e6-85a1-4667-9e18-335cf3d9cd8f	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTYzMDUxMywiZXhwIjoxNzk2MjM1MzEzfQ.2zfukvx9pLsieMblc-0SNC97uSG9D4LMxXKdQ_sflho	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-12-02 18:15:13.122	2026-11-25 18:15:13.124	2026-11-25 18:15:32.057
81e9f80c-0416-4f19-bebe-056510123691	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTY3ODIxNCwiZXhwIjoxNzk2MjgzMDE0fQ.0MH0gl-KRRHQCprrnOIgbuEaSJAphIjH7FQQP9G7jOs	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	f	2026-12-03 07:30:14.006	2026-11-26 07:30:14.008	2026-11-26 07:30:14.008
216f527b-a1ee-4afa-96d6-cfa06a556885	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTM2MTg3NiwiZXhwIjoxNzk1OTY2Njc2fQ.yTAwMV4x41oFAFk_dla03QMJJaGmgijZPA5sEGFeLgE	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-29 15:37:56.521	2026-11-22 15:37:56.524	2026-11-25 15:46:41.097
565f9943-9ed5-423f-8352-745b315b33c9	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTYyMTA1OCwiZXhwIjoxNzk2MjI1ODU4fQ.s0w6OY65-Lccijqbd3KZ9wmfv6WbOZ9eti3VsOSBOJE	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-12-02 15:37:38.159	2026-11-25 15:37:38.161	2026-11-25 15:46:41.097
db54335c-735f-4b2b-842f-33edd2362636	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU1NDEzNzcsImV4cCI6MTc5NjE0NjE3N30.NhYmvwdM8eUt5SznotkP2mBNaWPTU9otdFU9Od_LV44	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-01 17:29:37.774	2026-11-24 17:29:37.775	2026-11-24 17:36:24.539
49afd96a-cf0d-4b26-8008-2cec63828111	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0Zjc1NjI0MS0xNTZiLTRiNDEtYWRlYS0yM2NlN2Q4MTVkMDMiLCJlbWFpbCI6InNpdmFAZ21haWwuY29tIiwicm9sZSI6IlRFQU1fTEVBREVSIiwiaWF0IjoxNzk1NjA4NzAwLCJleHAiOjE3OTYyMTM1MDB9.c2S5GkLtwUfD7OlErLYisIubUSlVrO6AK9vk6wyztjs	4f756241-156b-4b41-adea-23ce7d815d03	t	2026-12-02 12:11:40.397	2026-11-25 12:11:40.401	2026-11-25 12:36:33.216
33f8e418-0fbb-43f9-aadd-c65cc79b8788	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTYyOTA4NCwiZXhwIjoxNzk2MjMzODg0fQ.DBDHx2Vl7oDjhzvrf8W8kaBh76CBhXTJhLFVt9GOgg4	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-12-02 17:51:24.127	2026-11-25 17:51:24.129	2026-11-25 17:51:35.266
1880dab4-f1ff-4c7b-83d2-3ba1796264a8	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTYzMDUzMiwiZXhwIjoxNzk2MjM1MzMyfQ.mk0Y0hN3Rp4qak-dQk7IIW2TMyn5xu5LZpqqhJR6zbU	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	f	2026-12-02 18:15:32.077	2026-11-25 18:15:32.08	2026-11-25 18:15:32.08
bfc525f9-0025-4ef1-85c9-faf3ebc52267	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU2NzkwMDAsImV4cCI6MTc5NjI4MzgwMH0.G4Qg9ezaZAGVOGjzxdlgiUQt5pgXtRj9LyJgW7CWTV8	32cf9232-4238-4ca4-bc47-882f49f06435	t	2026-12-03 07:43:20.873	2026-11-26 07:43:20.876	2026-11-26 08:06:31.666
fbca3885-7112-4587-aa60-28b24fd4e27d	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0MzQ2ZDQzYy1lNWRkLTQzZDMtOGI4ZC0xNzY3ZWFlMWMzM2QiLCJlbWFpbCI6ImRoYXJAZ21haWwuY29tIiwicm9sZSI6IkZJTkFOQ0VfTUFOQUdFUiIsImlhdCI6MTc5NTY4NTM5MSwiZXhwIjoxNzk2MjkwMTkxfQ.GO7wToHMnqv4eTsh9azZDNEayv91ppOTa78C8fDaXOU	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	t	2026-12-03 09:29:51.64	2026-11-26 09:29:51.641	2026-11-26 09:42:28.098
4a12da68-7305-401d-b159-4a49a34ff13d	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTYyMTMzOCwiZXhwIjoxNzk2MjI2MTM4fQ.tc2Dfah_mL-CpxwpYR4I380cF9zIX6Uav5zBB0kcrNU	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-12-02 15:42:18.8	2026-11-25 15:42:18.802	2026-11-25 15:46:41.097
b84677a3-ce55-4117-9a3d-9b126bbf981f	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTM1NTE1MywiZXhwIjoxNzk1OTU5OTUzfQ.6kYl1a1iyJ8MEMvwKERq-R7hH0SZLOQgcsej5aw0dCQ	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-29 13:45:53.104	2026-11-22 13:45:53.105	2026-11-25 15:46:41.097
fd7b17b2-4c23-41ae-ae4c-9d56c1bd2876	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTM1NjY5OCwiZXhwIjoxNzk1OTYxNDk4fQ.PcBUvwFM_FWZNh92xQdbo280mlXQ9m_Bb0TOgYdcj2Q	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-29 14:11:38.329	2026-11-22 14:11:38.331	2026-11-25 15:46:41.097
21af1d5f-fe57-442e-9062-ede4ae25065d	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTQzMjMxMywiZXhwIjoxNzk2MDM3MTEzfQ.CVzUFhTZUbYcHzDdL2A3ftDUU449gJvO_3DEmp9I7U4	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-30 11:11:53.325	2026-11-23 11:11:53.326	2026-11-25 15:46:41.097
7f782db1-01f6-4f67-9140-54e4fea876f9	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTQyNzA4OSwiZXhwIjoxNzk2MDMxODg5fQ.CQEhouv2rqBqL5x-JTQ1uGAICc0e70GPLki8iL2c5qU	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-30 09:44:49.528	2026-11-23 09:44:49.529	2026-11-25 15:46:41.097
ceadeedf-8c71-4e84-9c27-93be18f0e840	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTM1NjcwOSwiZXhwIjoxNzk1OTYxNTA5fQ.LYdVmHc45XijLHOrEbKvq0DLlTCuPdJ51QgRcZKGAK4	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-29 14:11:49.029	2026-11-22 14:11:49.03	2026-11-25 15:46:41.097
13a72445-e234-40c2-93c2-5d9bf41e506b	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTYyOTA5NSwiZXhwIjoxNzk2MjMzODk1fQ.nhYpe7avg73m2Hhhh9EbYjZr5NrAcH1dpGaUC1i6dQc	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-12-02 17:51:35.282	2026-11-25 17:51:35.284	2026-11-25 17:53:02.512
7f574788-5c40-4fc6-9c78-fdb8207bd9df	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTY3MzMxOCwiZXhwIjoxNzk2Mjc4MTE4fQ.9kxXpxrpfnMCe4m3j4pDqkmi-sPH-E5E83LSWU9hPI0	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-12-03 06:08:38.631	2026-11-26 06:08:38.633	2026-11-26 06:32:45.357
77fb79a1-a203-4ecf-9be7-1febc8a18fea	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMmNmOTIzMi00MjM4LTRjYTQtYmM0Ny04ODJmNDlmMDY0MzUiLCJlbWFpbCI6InNyaW5pdmFza2EyMTAzQGdtYWlsLmNvbSIsInJvbGUiOiJDRU8iLCJpYXQiOjE3OTU2ODAzOTEsImV4cCI6MTc5NjI4NTE5MX0.GKxL_NPxSyWEtKt_2bPEYSzHRFRPP6nt4hYWltmnCZ4	32cf9232-4238-4ca4-bc47-882f49f06435	f	2026-12-03 08:06:31.677	2026-11-26 08:06:31.679	2026-11-26 08:06:31.679
09ebec4d-efed-4554-9e02-ad05eacd1fdf	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0MzQ2ZDQzYy1lNWRkLTQzZDMtOGI4ZC0xNzY3ZWFlMWMzM2QiLCJlbWFpbCI6ImRoYXJAZ21haWwuY29tIiwicm9sZSI6IkZJTkFOQ0VfTUFOQUdFUiIsImlhdCI6MTc5NTY4NjE0OCwiZXhwIjoxNzk2MjkwOTQ4fQ.YR0w0ZYn0uXtuXSC44QDsCAJaKHtdNv_flq9_-BcA7c	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	t	2026-12-03 09:42:28.114	2026-11-26 09:42:28.117	2026-11-26 09:44:54.585
5353208a-eb0a-4ff5-9bb6-0c13c5fbfd2e	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTYyOTE4MiwiZXhwIjoxNzk2MjMzOTgyfQ.v2UiXJaiVASvDMV2eeyacmIU5HChTncSUtNdRVsAUCU	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-12-02 17:53:02.527	2026-11-25 17:53:02.529	2026-11-25 18:15:13.106
e961a5bd-8fe4-4381-8c2b-9120f40e3e20	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTY3NDc2NSwiZXhwIjoxNzk2Mjc5NTY1fQ.1zpzINCZ0wnoVo-AQJ61rWDsh1jTg2X5cjM4CmdwrSI	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-12-03 06:32:45.374	2026-11-26 06:32:45.377	2026-11-26 06:55:24.534
8683e876-dcb2-4f52-990f-ab043a164bad	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0Zjc1NjI0MS0xNTZiLTRiNDEtYWRlYS0yM2NlN2Q4MTVkMDMiLCJlbWFpbCI6InNpdmFAZ21haWwuY29tIiwicm9sZSI6IlRFQU1fTEVBREVSIiwiaWF0IjoxNzk1NjgwODkwLCJleHAiOjE3OTYyODU2OTB9.WFTmM0l0jcaQJM8FqAm5z2wJYIEba10HTN3z-k3oADc	4f756241-156b-4b41-adea-23ce7d815d03	t	2026-12-03 08:14:50.139	2026-11-26 08:14:50.142	2026-11-26 08:25:37.175
1702152a-9259-46ab-a0a7-de337909bb27	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0MzQ2ZDQzYy1lNWRkLTQzZDMtOGI4ZC0xNzY3ZWFlMWMzM2QiLCJlbWFpbCI6ImRoYXJAZ21haWwuY29tIiwicm9sZSI6IkZJTkFOQ0VfTUFOQUdFUiIsImlhdCI6MTc5NTY4NjI5NCwiZXhwIjoxNzk2MjkxMDk0fQ.qL63KCoH3WqnzEwim9gl9yVm4V0f6GX1u4Jm63LyJBA	4346d43c-e5dd-43d3-8b8d-1767eae1c33d	f	2026-12-03 09:44:54.599	2026-11-26 09:44:54.601	2026-11-26 09:44:54.601
22faf35c-21fe-4226-a5a1-d8926fab7bce	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTUzNjUyNCwiZXhwIjoxNzk2MTQxMzI0fQ.3Lo9S5vRXRxDIbCgR3-WKw6J-YHcnh8YDC2RsWbBVrg	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-12-01 16:08:44.265	2026-11-24 16:08:44.267	2026-11-25 15:46:41.097
3cedee6e-86ce-4d0c-a875-a2ea0aa367ef	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTM1NjgxMywiZXhwIjoxNzk1OTYxNjEzfQ.UsaJOSiTTSVkaK6GwreH5-Azb4_3fG7FrVXe7oU7WxM	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-29 14:13:33.832	2026-11-22 14:13:33.833	2026-11-25 15:46:41.097
d8d92579-1546-4b36-bfab-84595f11b083	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTQzMzQyNCwiZXhwIjoxNzk2MDM4MjI0fQ.rAOoyFbRmr3ataqYjfTYiwqGRCtGgO2qYil4R83RD1k	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-30 11:30:24.755	2026-11-23 11:30:24.758	2026-11-25 15:46:41.097
856cf852-6e8b-40cb-8d1f-d91e2a60d25a	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTM2NDEyOSwiZXhwIjoxNzk1OTY4OTI5fQ.PzZhkUPZu2ArU3DbIHYmf-4INv-RkgOzdhR3ObUgGlM	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-29 16:15:29.435	2026-11-22 16:15:29.437	2026-11-25 15:46:41.097
915e42f3-fc52-404a-9f8d-e7b55c92ffe8	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTM2NDQwNCwiZXhwIjoxNzk1OTY5MjA0fQ.wJzxbVSU9fT9s9kCSuNPmo8jxnF6RWKM_7AwBfDZhks	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-29 16:20:04.825	2026-11-22 16:20:04.827	2026-11-25 15:46:41.097
14687874-d1ba-411f-b9cf-7be3a36df71a	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTM2NDYyMSwiZXhwIjoxNzk1OTY5NDIxfQ.dtOUGBzIyL06lXgKzxCcNgmkkGDjc-AIi2L0qNtX6Ks	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-29 16:23:41.785	2026-11-22 16:23:41.787	2026-11-25 15:46:41.097
e5b53fdc-b166-4e08-b372-2a3fb43839f4	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTY3NjEyNCwiZXhwIjoxNzk2MjgwOTI0fQ.75uxL5PIb86W_mpSpd6JNvaECJl6S7PE-YI6yoegeig	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-12-03 06:55:24.551	2026-11-26 06:55:24.553	2026-11-26 07:00:36.582
cec8d012-4ec8-4fc1-b6c1-f75bd7b4315b	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0Zjc1NjI0MS0xNTZiLTRiNDEtYWRlYS0yM2NlN2Q4MTVkMDMiLCJlbWFpbCI6InNpdmFAZ21haWwuY29tIiwicm9sZSI6IlRFQU1fTEVBREVSIiwiaWF0IjoxNzk1NjgxNTM3LCJleHAiOjE3OTYyODYzMzd9.urTSOAkFiP34IH8PwZGXfUsFG8mQT6Cqn8M_i16XT3U	4f756241-156b-4b41-adea-23ce7d815d03	t	2026-12-03 08:25:37.182	2026-11-26 08:25:37.184	2026-11-26 08:25:46.726
a5e2b9bf-1807-41ba-8658-32a407b24da9	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0Zjc1NjI0MS0xNTZiLTRiNDEtYWRlYS0yM2NlN2Q4MTVkMDMiLCJlbWFpbCI6InNpdmFAZ21haWwuY29tIiwicm9sZSI6IlRFQU1fTEVBREVSIiwiaWF0IjoxNzk1NjgxNTQ2LCJleHAiOjE3OTYyODYzNDZ9.i2DpQhZAOKucMa7WfKikRwkw3oKCXf1cCMN8zWs_AH0	4f756241-156b-4b41-adea-23ce7d815d03	t	2026-12-03 08:25:46.733	2026-11-26 08:25:46.735	2026-11-26 08:50:06.575
9ed8d195-ad18-416b-90fc-e8bc556b47e8	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJiNDhlNGYyNi0zYjQ5LTQ4MDQtYTAxOC0wNTA1OGZlZGM1OGYiLCJlbWFpbCI6InJhbUBnbWFpbC5jb20iLCJyb2xlIjoiUFJPSkVDVF9NQU5BR0VSIiwiaWF0IjoxNzk1Njg2NDA1LCJleHAiOjE3OTYyOTEyMDV9.2yhLtuAHPjeXowqQMo4Kb8-1vT1YYVqMfyefxYLI0jg	b48e4f26-3b49-4804-a018-05058fedc58f	f	2026-12-03 09:46:45.563	2026-11-26 09:46:45.565	2026-11-26 09:46:45.565
2bf1b276-76a7-480a-90b4-ecc79d962023	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTQzOTQ0MSwiZXhwIjoxNzk2MDQ0MjQxfQ.Bne3tg-JV3QvJv1-weR7eJ0NBL2lp-dw03BAfDZtt7E	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-30 13:10:41.752	2026-11-23 13:10:41.753	2026-11-25 15:46:41.097
37890e41-b91f-4fe4-ac96-4da336bf4830	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTQ0NDg3MiwiZXhwIjoxNzk2MDQ5NjcyfQ.V9gT_DLLB4Ha1LS2nAyjtkN6hWfCTzy2FDViR_F3kHo	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-30 14:41:12.742	2026-11-23 14:41:12.749	2026-11-25 15:46:41.097
7b975459-a87a-490a-9d71-28e41811a9f3	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTQyNTgwMCwiZXhwIjoxNzk2MDMwNjAwfQ.oM-aB8qa02nqJ0wb3KpFfRYHcQP-F0uNuFmyZzagV8E	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-30 09:23:20.899	2026-11-23 09:23:20.901	2026-11-25 15:46:41.097
0ae8f36c-c9ba-49f6-8ea5-5af6f5cee8a1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTM1MTMyNywiZXhwIjoxNzk1OTU2MTI3fQ.xCLaLpYylsR1u3nsBuFM-Dve7RZQvyHcxMg5YVWBdCU	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-29 12:42:07.528	2026-11-22 12:42:07.53	2026-11-25 15:46:41.097
77656359-4dce-4d15-b8ec-ef0680bf32aa	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTM1NzkyMywiZXhwIjoxNzk1OTYyNzIzfQ.44bQXAl4dJ3ogmZ3stc3lkFcAL5WJUAnKjHaoWMlpuo	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-29 14:32:03.777	2026-11-22 14:32:03.778	2026-11-25 15:46:41.097
21ba65ef-1b1c-4319-840c-b78e4a7f9b88	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTM1ODIwNCwiZXhwIjoxNzk1OTYzMDA0fQ.7DHBlxFlD5ytpJG4iUACk-JG4Ju-7QQRwu_LsRsTScI	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-29 14:36:44.643	2026-11-22 14:36:44.645	2026-11-25 15:46:41.097
820c29fe-3beb-46b7-a711-00359e06a62e	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTQ0NDg3NSwiZXhwIjoxNzk2MDQ5Njc1fQ.z0BZ3psjJq3tDGlYkIs2b7HVZvRFoy1LfefDmu6hW1Q	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-30 14:41:15.138	2026-11-23 14:41:15.14	2026-11-25 15:46:41.097
1f045e35-ab73-44e8-b625-acc05f470938	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTQ0NzI2MSwiZXhwIjoxNzk2MDUyMDYxfQ.HkJqInWS3iE2jrcKBfWsDWw0XeSfa8517o_FddejdZE	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-30 15:21:01.337	2026-11-23 15:21:01.338	2026-11-25 15:46:41.097
4727084e-91f4-4255-9477-aa866634abfb	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTQ0NzQxNywiZXhwIjoxNzk2MDUyMjE3fQ.LrqreAJMVKkZ2X3LZLgN4WeAWKCyaYQm8KMpQ6joiXA	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-30 15:23:37.033	2026-11-23 15:23:37.035	2026-11-25 15:46:41.097
6b6509e0-b711-4605-a4d3-57c8e6f6c8c8	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTQ1NzYyOSwiZXhwIjoxNzk2MDYyNDI5fQ.Bk8HfITuH9NPB2rLEIIsgJd4dzaI9u8nwZT7EjC-3YY	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-30 18:13:49.079	2026-11-23 18:13:49.081	2026-11-25 15:46:41.097
feb231fc-77ea-4a9f-8790-c5cb5f8ab78f	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTQ1NzY4NCwiZXhwIjoxNzk2MDYyNDg0fQ.VxlttC-lFOwNeMzQiYbCupnU6juiBjjAgyWAGJJ9ZKI	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-11-30 18:14:44.619	2026-11-23 18:14:44.622	2026-11-25 15:46:41.097
a2e690f5-f4c2-41cd-b770-440cd83a9025	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTUwMjc4NSwiZXhwIjoxNzk2MTA3NTg1fQ.TS1UBQcIdb0j_NtZ9t1YpNYEm7n4zXANcy36EYcXPVI	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-12-01 06:46:25.221	2026-11-24 06:46:25.223	2026-11-25 15:46:41.097
5e4c485f-1d8a-4694-813c-b73e8254060b	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTUwNDY0MiwiZXhwIjoxNzk2MTA5NDQyfQ._TmmCHmc07OE3ujvNPtSjh8uxAbqX5dRVQ2tIXnx6hU	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-12-01 07:17:22.125	2026-11-24 07:17:22.127	2026-11-25 15:46:41.097
26e6bda6-ab48-43fa-bfdb-2e8a2f711e10	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTUzNTYyMywiZXhwIjoxNzk2MTQwNDIzfQ.Q2FmG76dTyd-qRdaE9ctEkfJW_6NXR1AtngekkbcCcM	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	t	2026-12-01 15:53:43.353	2026-11-24 15:53:43.355	2026-11-25 15:46:41.097
88621d18-2854-4cc4-a181-2b6bfa8ccb70	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxYTRlZjYyZC1hMWE5LTQwYzEtOTc5My1hYWFhZWIzMDFjNDUiLCJlbWFpbCI6ImtpbmdzcmluaXZhczY2QGdtYWlsLmNvbSIsInJvbGUiOiJFTVBMT1lFRSIsImlhdCI6MTc5NTY3NjQzNiwiZXhwIjoxNzk2MjgxMjM2fQ.DRzGFeLQpdFBIZcRt02IQ1FHy7x_ZVxJZucca49BbXI	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	f	2026-12-03 07:00:36.59	2026-11-26 07:00:36.591	2026-11-26 07:00:36.591
64dde5d8-a7ed-47eb-9e72-50b1b3f75fda	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0Zjc1NjI0MS0xNTZiLTRiNDEtYWRlYS0yM2NlN2Q4MTVkMDMiLCJlbWFpbCI6InNpdmFAZ21haWwuY29tIiwicm9sZSI6IlRFQU1fTEVBREVSIiwiaWF0IjoxNzk1NjgzMDA2LCJleHAiOjE3OTYyODc4MDZ9.mYoiaDIfz7-McfZjftWQk3J66F63mvAKWxCj027muJU	4f756241-156b-4b41-adea-23ce7d815d03	t	2026-12-03 08:50:06.591	2026-11-26 08:50:06.593	2026-11-26 08:50:08.029
5bfca674-dcc2-47e7-acd0-8d941827de19	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0Zjc1NjI0MS0xNTZiLTRiNDEtYWRlYS0yM2NlN2Q4MTVkMDMiLCJlbWFpbCI6InNpdmFAZ21haWwuY29tIiwicm9sZSI6IlRFQU1fTEVBREVSIiwiaWF0IjoxNzk1Njg3MDE0LCJleHAiOjE3OTYyOTE4MTR9.PC-iMvl9t8iiBjdnhY3fniL1k_eJfm5Px8vunJaJJ7k	4f756241-156b-4b41-adea-23ce7d815d03	t	2026-12-03 09:56:54.417	2026-11-26 09:56:54.418	2026-11-26 10:01:59.431
\.


--
-- Data for Name: Refund; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Refund" (id, "refundNumber", "paymentId", "clientId", "projectId", amount, reason, status, "requestedById", "approvedById", "processedById", "rejectionReason", "transactionRef", "processedAt", "createdAt", "updatedAt") FROM stdin;
e8414adb-2d03-4d73-9c1c-f5aa94c60630	REF-0001	98f6da8a-ee5e-408f-94c6-3278bb66819a	dfdad0fd-22ad-4380-b6d9-07edccd37005	\N	2000.00	Scope Reduction	REQUESTED	32cf9232-4238-4ca4-bc47-882f49f06435	\N	\N	\N	\N	\N	2026-11-25 05:45:03.495	2026-11-25 05:45:03.495
\.


--
-- Data for Name: SalaryStructure; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."SalaryStructure" (id, "employeeId", "basicSalary", hra, "specialAllowance", "otherAllowances", "epfDeduction", "profTaxDeduction", "tdsDeduction", "effectiveFrom", "createdAt", "updatedAt") FROM stdin;
12a3aeda-3e80-4ce6-9613-958d3419c211	d1c8cd6e-9808-4109-8f21-f55daf8aa6dd	10000.00	2500.00	1500.00	0.00	1200.00	200.00	0.00	2026-11-24 09:37:20.078	2026-11-24 09:37:20.078	2026-11-24 18:08:44.291
ca1a21b6-b073-492d-87a6-85fa6ddc1b8f	378bf02a-548b-44a8-98f0-b77d77a05d8a	12000.00	3000.00	1800.00	0.00	1440.00	200.00	0.00	2026-11-24 09:05:01.463	2026-11-24 09:05:01.463	2026-11-24 18:08:44.311
78cc9be2-ba35-4a85-845f-b58dc06faa66	b3767d0d-d1b7-46ce-9c96-3f36fb1252e7	15000.00	3000.00	2000.00	0.00	1800.00	200.00	0.00	2026-11-24 18:08:44.32	2026-11-24 18:08:44.32	2026-11-24 18:08:44.32
\.


--
-- Data for Name: ScheduledReport; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."ScheduledReport" (id, title, "reportType", frequency, "dateRange", "recipientEmail", "fileFormat", "isActive", "lastRunAt", "nextRunAt", "lastStatus", "lastError", "createdById", "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: Task; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Task" (id, "taskCode", "projectId", "milestoneId", title, description, status, priority, "dueDate", "estimatedHours", "actualHours", "assignedToId", "createdById", "createdAt", "updatedAt") FROM stdin;
0f225220-1885-4007-82fb-1ed7b536c488	TSK-0001	f111f6d2-a6fe-41f2-9fe3-98853a8c20e9	\N	Start this project	Testing make it fst fa	IN_PROGRESS	MEDIUM	2026-11-27 00:00:00	\N	\N	1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	32cf9232-4238-4ca4-bc47-882f49f06435	2026-11-23 17:56:14.333	2026-11-26 07:30:03.49
\.


--
-- Data for Name: TaskAttachment; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."TaskAttachment" (id, "taskId", "fileName", "fileUrl", "fileType", "fileSize", "uploadedBy", "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: TaskComment; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."TaskComment" (id, "taskId", "userId", comment, "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: User; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."User" (id, email, "passwordHash", "firstName", "lastName", role, status, "avatarUrl", "lastLoginAt", "passwordResetToken", "passwordResetExpiry", "createdAt", "updatedAt") FROM stdin;
4f756241-156b-4b41-adea-23ce7d815d03	siva@gmail.com	$2b$12$oY6g1F7XJ6ndxE/t3qVO2.5elqxoBUP6fcaxqJoW63jUJf.lvyfBG	Siva	Rajam	TEAM_LEADER	ACTIVE	\N	2026-11-26 09:56:54.43	\N	\N	2026-11-25 11:16:39.128	2026-11-26 09:56:54.433
96be0076-20a1-4dd6-b506-6694df05eb3d	nisaanthms67@gmail.com	$2b$12$dPPSfhAV.cbOxeJRLjFwNOJWOjH41sZ52xsGEXWm9HSpmSIJVvSDW	Nisaanth	MS	CEO	ACTIVE	\N	2026-11-25 07:55:08.122	\N	\N	2026-11-25 05:03:17.675	2026-11-25 07:55:08.124
1a4ef62d-a1a9-40c1-9793-aaaaeb301c45	kingsrinivas66@gmail.com	$2b$12$z8.2EF0CGoC3cJuJkO/9E.Iv.5LW7YOWo0qXQDrIgsR/Q7FWnP8Fa	Srini	K A	EMPLOYEE	ACTIVE	\N	2026-11-26 07:28:27.823	\N	\N	2026-11-10 14:00:06.724	2026-11-26 07:28:27.83
32cf9232-4238-4ca4-bc47-882f49f06435	srinivaska2103@gmail.com	$2b$12$8WpVJmlndvB3/z8clncMGe11xXL7gls2vV87veRcIZjTiaqigAFYa	Srinivas	CEO	CEO	ACTIVE	\N	2026-11-26 08:51:00.231	\N	\N	2026-11-10 08:57:35.946	2026-11-26 08:51:00.233
0210658e-062d-4ac9-9577-9ec3a6649855	sari@gmail.com	$2b$12$jNyQPF7Ou1wXG4bNxnd1meFpw6deuWk/yv/5f4DqFPmw7WmeYbK2W	Saritha	K A	HR_MANAGER	ACTIVE	\N	2026-11-26 08:52:11.341	\N	\N	2026-11-22 16:41:02.48	2026-11-26 08:52:11.345
4346d43c-e5dd-43d3-8b8d-1767eae1c33d	dhar@gmail.com	$2b$12$nY4AxUqNmjlhw/.cfkSaQus5YWqnhpLR2K6UitdC5E.LCsvA70Jm.	Dharshini	K A	FINANCE_MANAGER	ACTIVE	\N	2026-11-26 09:29:51.649	\N	\N	2026-11-24 14:42:43.664	2026-11-26 09:29:51.65
b48e4f26-3b49-4804-a018-05058fedc58f	ram@gmail.com	$2b$12$uvskPy4Jtgsc7E1rZCPTKOUk46o0/YU8989z/sLyZY.UHPZQIGfUu	Ram	Kumar	PROJECT_MANAGER	ACTIVE	\N	2026-11-26 09:46:45.575	\N	\N	2026-11-25 13:00:43.904	2026-11-26 09:46:45.577
\.


--
-- Data for Name: WorkSchedule; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."WorkSchedule" (id, name, "startTime", "endTime", "gracePeriod", "breakMinutes", "workingDays", "createdAt", "updatedAt") FROM stdin;
a9b11806-1e6d-4b17-9d8b-4c278dc4ba8e	General Day Shift	09:00	18:00	15	60	Monday,Tuesday,Wednesday,Thursday,Friday,Saturday	2026-11-23 18:33:51.125	2026-11-23 18:33:51.125
\.


--
-- Data for Name: _prisma_migrations; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) FROM stdin;
76255311-94db-498a-b32e-e5cd2feadddb	9a688be2b61d62e7112d7710412ea8b5b45f014d4f67837f80df3dc2b6027016	\N	0_init	A migration failed to apply. New migrations cannot be applied before the error is recovered from. Read more about how to resolve migration issues in a production database: https://pris.ly/d/migrate-resolve\n\nMigration name: 0_init\n\nDatabase error code: 42710\n\nDatabase error:\nERROR: type "UserRole" already exists\n\nDbError { severity: "ERROR", parsed_severity: Some(Error), code: SqlState(E42710), message: "type \\"UserRole\\" already exists", detail: None, hint: None, position: None, where_: None, schema: None, table: None, column: None, datatype: None, constraint: None, file: Some("typecmds.c"), line: Some(1213), routine: Some("DefineEnum") }\n\n   0: sql_schema_connector::apply_migration::apply_script\n           with migration_name="0_init"\n             at schema-engine\\connectors\\sql-schema-connector\\src\\apply_migration.rs:106\n   1: schema_core::commands::apply_migrations::Applying migration\n           with migration_name="0_init"\n             at schema-engine\\core\\src\\commands\\apply_migrations.rs:91\n   2: schema_core::state::ApplyMigrations\n             at schema-engine\\core\\src\\state.rs:226	2026-11-10 14:23:33.785282+05:30	2026-11-10 14:23:01.758729+05:30	0
8bc1ce1c-a371-4371-97ef-5b1f9f14a096	9a688be2b61d62e7112d7710412ea8b5b45f014d4f67837f80df3dc2b6027016	2026-11-10 14:23:36.518888+05:30	0_init	\N	\N	2026-11-10 14:23:35.944375+05:30	1
293b54da-8ded-4df3-a74e-739bc441dbaf	95e526eef172657fe33e6151065568c73819b1b27575590e3f700b72565cc11b	2026-11-10 14:26:48.005696+05:30	20261110085647_add_otp_codes	\N	\N	2026-11-10 14:26:47.988695+05:30	1
\.


--
-- Name: ActivityLog ActivityLog_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ActivityLog"
    ADD CONSTRAINT "ActivityLog_pkey" PRIMARY KEY (id);


--
-- Name: Announcement Announcement_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Announcement"
    ADD CONSTRAINT "Announcement_pkey" PRIMARY KEY (id);


--
-- Name: AttendanceBreak AttendanceBreak_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."AttendanceBreak"
    ADD CONSTRAINT "AttendanceBreak_pkey" PRIMARY KEY (id);


--
-- Name: Attendance Attendance_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Attendance"
    ADD CONSTRAINT "Attendance_pkey" PRIMARY KEY (id);


--
-- Name: ChatAttachment ChatAttachment_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ChatAttachment"
    ADD CONSTRAINT "ChatAttachment_pkey" PRIMARY KEY (id);


--
-- Name: ChatMessage ChatMessage_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ChatMessage"
    ADD CONSTRAINT "ChatMessage_pkey" PRIMARY KEY (id);


--
-- Name: ClientContact ClientContact_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ClientContact"
    ADD CONSTRAINT "ClientContact_pkey" PRIMARY KEY (id);


--
-- Name: ClientDocument ClientDocument_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ClientDocument"
    ADD CONSTRAINT "ClientDocument_pkey" PRIMARY KEY (id);


--
-- Name: ClientOnboarding ClientOnboarding_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ClientOnboarding"
    ADD CONSTRAINT "ClientOnboarding_pkey" PRIMARY KEY (id);


--
-- Name: Client Client_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Client"
    ADD CONSTRAINT "Client_pkey" PRIMARY KEY (id);


--
-- Name: ConversationMember ConversationMember_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ConversationMember"
    ADD CONSTRAINT "ConversationMember_pkey" PRIMARY KEY (id);


--
-- Name: Conversation Conversation_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Conversation"
    ADD CONSTRAINT "Conversation_pkey" PRIMARY KEY (id);


--
-- Name: CreditNote CreditNote_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."CreditNote"
    ADD CONSTRAINT "CreditNote_pkey" PRIMARY KEY (id);


--
-- Name: CustomReport CustomReport_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."CustomReport"
    ADD CONSTRAINT "CustomReport_pkey" PRIMARY KEY (id);


--
-- Name: Department Department_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Department"
    ADD CONSTRAINT "Department_pkey" PRIMARY KEY (id);


--
-- Name: Designation Designation_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Designation"
    ADD CONSTRAINT "Designation_pkey" PRIMARY KEY (id);


--
-- Name: EmailOutbox EmailOutbox_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."EmailOutbox"
    ADD CONSTRAINT "EmailOutbox_pkey" PRIMARY KEY (id);


--
-- Name: EmailTemplate EmailTemplate_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."EmailTemplate"
    ADD CONSTRAINT "EmailTemplate_pkey" PRIMARY KEY (id);


--
-- Name: EmployeeDocument EmployeeDocument_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."EmployeeDocument"
    ADD CONSTRAINT "EmployeeDocument_pkey" PRIMARY KEY (id);


--
-- Name: EmployeeRequest EmployeeRequest_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."EmployeeRequest"
    ADD CONSTRAINT "EmployeeRequest_pkey" PRIMARY KEY (id);


--
-- Name: Employee Employee_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Employee"
    ADD CONSTRAINT "Employee_pkey" PRIMARY KEY (id);


--
-- Name: Expense Expense_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Expense"
    ADD CONSTRAINT "Expense_pkey" PRIMARY KEY (id);


--
-- Name: Holiday Holiday_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Holiday"
    ADD CONSTRAINT "Holiday_pkey" PRIMARY KEY (id);


--
-- Name: InvoiceItem InvoiceItem_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."InvoiceItem"
    ADD CONSTRAINT "InvoiceItem_pkey" PRIMARY KEY (id);


--
-- Name: Invoice Invoice_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Invoice"
    ADD CONSTRAINT "Invoice_pkey" PRIMARY KEY (id);


--
-- Name: Lead Lead_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Lead"
    ADD CONSTRAINT "Lead_pkey" PRIMARY KEY (id);


--
-- Name: LeaveRequest LeaveRequest_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."LeaveRequest"
    ADD CONSTRAINT "LeaveRequest_pkey" PRIMARY KEY (id);


--
-- Name: LeaveType LeaveType_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."LeaveType"
    ADD CONSTRAINT "LeaveType_pkey" PRIMARY KEY (id);


--
-- Name: MessageReaction MessageReaction_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."MessageReaction"
    ADD CONSTRAINT "MessageReaction_pkey" PRIMARY KEY (id);


--
-- Name: MessageReadReceipt MessageReadReceipt_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."MessageReadReceipt"
    ADD CONSTRAINT "MessageReadReceipt_pkey" PRIMARY KEY (id);


--
-- Name: NotificationEventLog NotificationEventLog_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."NotificationEventLog"
    ADD CONSTRAINT "NotificationEventLog_pkey" PRIMARY KEY (id);


--
-- Name: NotificationPreference NotificationPreference_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."NotificationPreference"
    ADD CONSTRAINT "NotificationPreference_pkey" PRIMARY KEY (id);


--
-- Name: Notification Notification_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Notification"
    ADD CONSTRAINT "Notification_pkey" PRIMARY KEY (id);


--
-- Name: OtpCode OtpCode_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."OtpCode"
    ADD CONSTRAINT "OtpCode_pkey" PRIMARY KEY (id);


--
-- Name: PaymentAllocation PaymentAllocation_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."PaymentAllocation"
    ADD CONSTRAINT "PaymentAllocation_pkey" PRIMARY KEY (id);


--
-- Name: PaymentReceipt PaymentReceipt_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."PaymentReceipt"
    ADD CONSTRAINT "PaymentReceipt_pkey" PRIMARY KEY (id);


--
-- Name: Payment Payment_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Payment"
    ADD CONSTRAINT "Payment_pkey" PRIMARY KEY (id);


--
-- Name: Payroll Payroll_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Payroll"
    ADD CONSTRAINT "Payroll_pkey" PRIMARY KEY (id);


--
-- Name: PinnedMessage PinnedMessage_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."PinnedMessage"
    ADD CONSTRAINT "PinnedMessage_pkey" PRIMARY KEY (id);


--
-- Name: ProjectAssignment ProjectAssignment_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ProjectAssignment"
    ADD CONSTRAINT "ProjectAssignment_pkey" PRIMARY KEY (id);


--
-- Name: ProjectDocument ProjectDocument_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ProjectDocument"
    ADD CONSTRAINT "ProjectDocument_pkey" PRIMARY KEY (id);


--
-- Name: ProjectMember ProjectMember_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ProjectMember"
    ADD CONSTRAINT "ProjectMember_pkey" PRIMARY KEY (id);


--
-- Name: ProjectMilestone ProjectMilestone_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ProjectMilestone"
    ADD CONSTRAINT "ProjectMilestone_pkey" PRIMARY KEY (id);


--
-- Name: ProjectTeamMember ProjectTeamMember_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ProjectTeamMember"
    ADD CONSTRAINT "ProjectTeamMember_pkey" PRIMARY KEY (id);


--
-- Name: ProjectTeam ProjectTeam_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ProjectTeam"
    ADD CONSTRAINT "ProjectTeam_pkey" PRIMARY KEY (id);


--
-- Name: Project Project_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Project"
    ADD CONSTRAINT "Project_pkey" PRIMARY KEY (id);


--
-- Name: QuotationItem QuotationItem_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."QuotationItem"
    ADD CONSTRAINT "QuotationItem_pkey" PRIMARY KEY (id);


--
-- Name: Quotation Quotation_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Quotation"
    ADD CONSTRAINT "Quotation_pkey" PRIMARY KEY (id);


--
-- Name: RefreshToken RefreshToken_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."RefreshToken"
    ADD CONSTRAINT "RefreshToken_pkey" PRIMARY KEY (id);


--
-- Name: Refund Refund_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Refund"
    ADD CONSTRAINT "Refund_pkey" PRIMARY KEY (id);


--
-- Name: SalaryStructure SalaryStructure_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."SalaryStructure"
    ADD CONSTRAINT "SalaryStructure_pkey" PRIMARY KEY (id);


--
-- Name: ScheduledReport ScheduledReport_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ScheduledReport"
    ADD CONSTRAINT "ScheduledReport_pkey" PRIMARY KEY (id);


--
-- Name: TaskAttachment TaskAttachment_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."TaskAttachment"
    ADD CONSTRAINT "TaskAttachment_pkey" PRIMARY KEY (id);


--
-- Name: TaskComment TaskComment_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."TaskComment"
    ADD CONSTRAINT "TaskComment_pkey" PRIMARY KEY (id);


--
-- Name: Task Task_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Task"
    ADD CONSTRAINT "Task_pkey" PRIMARY KEY (id);


--
-- Name: User User_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."User"
    ADD CONSTRAINT "User_pkey" PRIMARY KEY (id);


--
-- Name: WorkSchedule WorkSchedule_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."WorkSchedule"
    ADD CONSTRAINT "WorkSchedule_pkey" PRIMARY KEY (id);


--
-- Name: _prisma_migrations _prisma_migrations_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public._prisma_migrations
    ADD CONSTRAINT _prisma_migrations_pkey PRIMARY KEY (id);


--
-- Name: ActivityLog_action_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ActivityLog_action_idx" ON public."ActivityLog" USING btree (action);


--
-- Name: ActivityLog_createdAt_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ActivityLog_createdAt_idx" ON public."ActivityLog" USING btree ("createdAt");


--
-- Name: ActivityLog_module_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ActivityLog_module_idx" ON public."ActivityLog" USING btree (module);


--
-- Name: ActivityLog_userId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ActivityLog_userId_idx" ON public."ActivityLog" USING btree ("userId");


--
-- Name: Announcement_isPublished_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Announcement_isPublished_idx" ON public."Announcement" USING btree ("isPublished");


--
-- Name: AttendanceBreak_attendanceId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "AttendanceBreak_attendanceId_idx" ON public."AttendanceBreak" USING btree ("attendanceId");


--
-- Name: AttendanceBreak_type_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "AttendanceBreak_type_idx" ON public."AttendanceBreak" USING btree (type);


--
-- Name: Attendance_date_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Attendance_date_idx" ON public."Attendance" USING btree (date);


--
-- Name: Attendance_employeeId_date_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "Attendance_employeeId_date_key" ON public."Attendance" USING btree ("employeeId", date);


--
-- Name: Attendance_employeeId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Attendance_employeeId_idx" ON public."Attendance" USING btree ("employeeId");


--
-- Name: Attendance_status_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Attendance_status_idx" ON public."Attendance" USING btree (status);


--
-- Name: ChatAttachment_messageId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ChatAttachment_messageId_idx" ON public."ChatAttachment" USING btree ("messageId");


--
-- Name: ChatMessage_conversationId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ChatMessage_conversationId_idx" ON public."ChatMessage" USING btree ("conversationId");


--
-- Name: ChatMessage_createdAt_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ChatMessage_createdAt_idx" ON public."ChatMessage" USING btree ("createdAt");


--
-- Name: ChatMessage_replyToId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ChatMessage_replyToId_idx" ON public."ChatMessage" USING btree ("replyToId");


--
-- Name: ChatMessage_senderId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ChatMessage_senderId_idx" ON public."ChatMessage" USING btree ("senderId");


--
-- Name: ClientContact_clientId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ClientContact_clientId_idx" ON public."ClientContact" USING btree ("clientId");


--
-- Name: ClientContact_email_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ClientContact_email_idx" ON public."ClientContact" USING btree (email);


--
-- Name: ClientDocument_clientId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ClientDocument_clientId_idx" ON public."ClientDocument" USING btree ("clientId");


--
-- Name: ClientOnboarding_clientId_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "ClientOnboarding_clientId_key" ON public."ClientOnboarding" USING btree ("clientId");


--
-- Name: ClientOnboarding_projectManagerId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ClientOnboarding_projectManagerId_idx" ON public."ClientOnboarding" USING btree ("projectManagerId");


--
-- Name: ClientOnboarding_quotationId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ClientOnboarding_quotationId_idx" ON public."ClientOnboarding" USING btree ("quotationId");


--
-- Name: ClientOnboarding_status_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ClientOnboarding_status_idx" ON public."ClientOnboarding" USING btree (status);


--
-- Name: Client_clientCode_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "Client_clientCode_key" ON public."Client" USING btree ("clientCode");


--
-- Name: Client_companyName_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Client_companyName_idx" ON public."Client" USING btree ("companyName");


--
-- Name: Client_email_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "Client_email_key" ON public."Client" USING btree (email);


--
-- Name: Client_status_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Client_status_idx" ON public."Client" USING btree (status);


--
-- Name: ConversationMember_conversationId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ConversationMember_conversationId_idx" ON public."ConversationMember" USING btree ("conversationId");


--
-- Name: ConversationMember_conversationId_userId_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "ConversationMember_conversationId_userId_key" ON public."ConversationMember" USING btree ("conversationId", "userId");


--
-- Name: ConversationMember_userId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ConversationMember_userId_idx" ON public."ConversationMember" USING btree ("userId");


--
-- Name: Conversation_createdAt_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Conversation_createdAt_idx" ON public."Conversation" USING btree ("createdAt");


--
-- Name: Conversation_createdById_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Conversation_createdById_idx" ON public."Conversation" USING btree ("createdById");


--
-- Name: Conversation_type_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Conversation_type_idx" ON public."Conversation" USING btree (type);


--
-- Name: CreditNote_creditNoteNo_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "CreditNote_creditNoteNo_key" ON public."CreditNote" USING btree ("creditNoteNo");


--
-- Name: CreditNote_invoiceId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "CreditNote_invoiceId_idx" ON public."CreditNote" USING btree ("invoiceId");


--
-- Name: CustomReport_category_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "CustomReport_category_idx" ON public."CustomReport" USING btree (category);


--
-- Name: CustomReport_createdById_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "CustomReport_createdById_idx" ON public."CustomReport" USING btree ("createdById");


--
-- Name: Department_code_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "Department_code_key" ON public."Department" USING btree (code);


--
-- Name: Department_name_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "Department_name_key" ON public."Department" USING btree (name);


--
-- Name: Designation_code_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "Designation_code_key" ON public."Designation" USING btree (code);


--
-- Name: Designation_departmentId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Designation_departmentId_idx" ON public."Designation" USING btree ("departmentId");


--
-- Name: Designation_departmentId_title_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "Designation_departmentId_title_key" ON public."Designation" USING btree ("departmentId", title);


--
-- Name: EmailOutbox_createdAt_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "EmailOutbox_createdAt_idx" ON public."EmailOutbox" USING btree ("createdAt");


--
-- Name: EmailOutbox_idempotencyKey_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "EmailOutbox_idempotencyKey_key" ON public."EmailOutbox" USING btree ("idempotencyKey");


--
-- Name: EmailOutbox_status_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "EmailOutbox_status_idx" ON public."EmailOutbox" USING btree (status);


--
-- Name: EmailTemplate_category_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "EmailTemplate_category_idx" ON public."EmailTemplate" USING btree (category);


--
-- Name: EmailTemplate_eventKey_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "EmailTemplate_eventKey_idx" ON public."EmailTemplate" USING btree ("eventKey");


--
-- Name: EmailTemplate_eventKey_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "EmailTemplate_eventKey_key" ON public."EmailTemplate" USING btree ("eventKey");


--
-- Name: EmailTemplate_isActive_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "EmailTemplate_isActive_idx" ON public."EmailTemplate" USING btree ("isActive");


--
-- Name: EmployeeDocument_employeeId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "EmployeeDocument_employeeId_idx" ON public."EmployeeDocument" USING btree ("employeeId");


--
-- Name: EmployeeRequest_employeeId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "EmployeeRequest_employeeId_idx" ON public."EmployeeRequest" USING btree ("employeeId");


--
-- Name: EmployeeRequest_requestNo_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "EmployeeRequest_requestNo_key" ON public."EmployeeRequest" USING btree ("requestNo");


--
-- Name: EmployeeRequest_status_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "EmployeeRequest_status_idx" ON public."EmployeeRequest" USING btree (status);


--
-- Name: Employee_departmentId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Employee_departmentId_idx" ON public."Employee" USING btree ("departmentId");


--
-- Name: Employee_designationId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Employee_designationId_idx" ON public."Employee" USING btree ("designationId");


--
-- Name: Employee_employeeCode_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "Employee_employeeCode_key" ON public."Employee" USING btree ("employeeCode");


--
-- Name: Employee_managerId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Employee_managerId_idx" ON public."Employee" USING btree ("managerId");


--
-- Name: Employee_status_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Employee_status_idx" ON public."Employee" USING btree (status);


--
-- Name: Employee_userId_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "Employee_userId_key" ON public."Employee" USING btree ("userId");


--
-- Name: Expense_category_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Expense_category_idx" ON public."Expense" USING btree (category);


--
-- Name: Expense_expenseNo_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "Expense_expenseNo_key" ON public."Expense" USING btree ("expenseNo");


--
-- Name: Expense_projectId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Expense_projectId_idx" ON public."Expense" USING btree ("projectId");


--
-- Name: Expense_status_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Expense_status_idx" ON public."Expense" USING btree (status);


--
-- Name: Holiday_date_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Holiday_date_idx" ON public."Holiday" USING btree (date);


--
-- Name: InvoiceItem_invoiceId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "InvoiceItem_invoiceId_idx" ON public."InvoiceItem" USING btree ("invoiceId");


--
-- Name: Invoice_clientId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Invoice_clientId_idx" ON public."Invoice" USING btree ("clientId");


--
-- Name: Invoice_invoiceNo_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "Invoice_invoiceNo_key" ON public."Invoice" USING btree ("invoiceNo");


--
-- Name: Invoice_projectId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Invoice_projectId_idx" ON public."Invoice" USING btree ("projectId");


--
-- Name: Invoice_status_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Invoice_status_idx" ON public."Invoice" USING btree (status);


--
-- Name: Lead_assignedToId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Lead_assignedToId_idx" ON public."Lead" USING btree ("assignedToId");


--
-- Name: Lead_convertedClientId_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "Lead_convertedClientId_key" ON public."Lead" USING btree ("convertedClientId");


--
-- Name: Lead_email_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Lead_email_idx" ON public."Lead" USING btree (email);


--
-- Name: Lead_status_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Lead_status_idx" ON public."Lead" USING btree (status);


--
-- Name: LeaveRequest_employeeId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "LeaveRequest_employeeId_idx" ON public."LeaveRequest" USING btree ("employeeId");


--
-- Name: LeaveRequest_leaveTypeId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "LeaveRequest_leaveTypeId_idx" ON public."LeaveRequest" USING btree ("leaveTypeId");


--
-- Name: LeaveRequest_status_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "LeaveRequest_status_idx" ON public."LeaveRequest" USING btree (status);


--
-- Name: LeaveType_name_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "LeaveType_name_key" ON public."LeaveType" USING btree (name);


--
-- Name: MessageReaction_messageId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "MessageReaction_messageId_idx" ON public."MessageReaction" USING btree ("messageId");


--
-- Name: MessageReaction_messageId_userId_emoji_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "MessageReaction_messageId_userId_emoji_key" ON public."MessageReaction" USING btree ("messageId", "userId", emoji);


--
-- Name: MessageReaction_userId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "MessageReaction_userId_idx" ON public."MessageReaction" USING btree ("userId");


--
-- Name: MessageReadReceipt_messageId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "MessageReadReceipt_messageId_idx" ON public."MessageReadReceipt" USING btree ("messageId");


--
-- Name: MessageReadReceipt_messageId_userId_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "MessageReadReceipt_messageId_userId_key" ON public."MessageReadReceipt" USING btree ("messageId", "userId");


--
-- Name: MessageReadReceipt_userId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "MessageReadReceipt_userId_idx" ON public."MessageReadReceipt" USING btree ("userId");


--
-- Name: NotificationEventLog_createdAt_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "NotificationEventLog_createdAt_idx" ON public."NotificationEventLog" USING btree ("createdAt");


--
-- Name: NotificationEventLog_eventKey_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "NotificationEventLog_eventKey_idx" ON public."NotificationEventLog" USING btree ("eventKey");


--
-- Name: NotificationEventLog_idempotencyKey_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "NotificationEventLog_idempotencyKey_key" ON public."NotificationEventLog" USING btree ("idempotencyKey");


--
-- Name: NotificationEventLog_recipientEmail_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "NotificationEventLog_recipientEmail_idx" ON public."NotificationEventLog" USING btree ("recipientEmail");


--
-- Name: NotificationEventLog_status_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "NotificationEventLog_status_idx" ON public."NotificationEventLog" USING btree (status);


--
-- Name: NotificationPreference_userId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "NotificationPreference_userId_idx" ON public."NotificationPreference" USING btree ("userId");


--
-- Name: NotificationPreference_userId_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "NotificationPreference_userId_key" ON public."NotificationPreference" USING btree ("userId");


--
-- Name: Notification_category_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Notification_category_idx" ON public."Notification" USING btree (category);


--
-- Name: Notification_isRead_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Notification_isRead_idx" ON public."Notification" USING btree ("isRead");


--
-- Name: Notification_userId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Notification_userId_idx" ON public."Notification" USING btree ("userId");


--
-- Name: OtpCode_email_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "OtpCode_email_idx" ON public."OtpCode" USING btree (email);


--
-- Name: OtpCode_expiresAt_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "OtpCode_expiresAt_idx" ON public."OtpCode" USING btree ("expiresAt");


--
-- Name: OtpCode_isUsed_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "OtpCode_isUsed_idx" ON public."OtpCode" USING btree ("isUsed");


--
-- Name: OtpCode_userId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "OtpCode_userId_idx" ON public."OtpCode" USING btree ("userId");


--
-- Name: PaymentAllocation_invoiceId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "PaymentAllocation_invoiceId_idx" ON public."PaymentAllocation" USING btree ("invoiceId");


--
-- Name: PaymentAllocation_milestoneId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "PaymentAllocation_milestoneId_idx" ON public."PaymentAllocation" USING btree ("milestoneId");


--
-- Name: PaymentAllocation_paymentId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "PaymentAllocation_paymentId_idx" ON public."PaymentAllocation" USING btree ("paymentId");


--
-- Name: PaymentAllocation_projectId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "PaymentAllocation_projectId_idx" ON public."PaymentAllocation" USING btree ("projectId");


--
-- Name: PaymentReceipt_paymentId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "PaymentReceipt_paymentId_idx" ON public."PaymentReceipt" USING btree ("paymentId");


--
-- Name: PaymentReceipt_receiptNumber_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "PaymentReceipt_receiptNumber_key" ON public."PaymentReceipt" USING btree ("receiptNumber");


--
-- Name: Payment_clientId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Payment_clientId_idx" ON public."Payment" USING btree ("clientId");


--
-- Name: Payment_paymentDate_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Payment_paymentDate_idx" ON public."Payment" USING btree ("paymentDate");


--
-- Name: Payment_paymentNumber_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "Payment_paymentNumber_key" ON public."Payment" USING btree ("paymentNumber");


--
-- Name: Payment_status_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Payment_status_idx" ON public."Payment" USING btree (status);


--
-- Name: Payment_type_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Payment_type_idx" ON public."Payment" USING btree (type);


--
-- Name: Payroll_employeeId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Payroll_employeeId_idx" ON public."Payroll" USING btree ("employeeId");


--
-- Name: Payroll_employeeId_month_year_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "Payroll_employeeId_month_year_key" ON public."Payroll" USING btree ("employeeId", month, year);


--
-- Name: Payroll_month_year_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Payroll_month_year_idx" ON public."Payroll" USING btree (month, year);


--
-- Name: Payroll_payrollNo_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "Payroll_payrollNo_key" ON public."Payroll" USING btree ("payrollNo");


--
-- Name: Payroll_status_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Payroll_status_idx" ON public."Payroll" USING btree (status);


--
-- Name: PinnedMessage_conversationId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "PinnedMessage_conversationId_idx" ON public."PinnedMessage" USING btree ("conversationId");


--
-- Name: PinnedMessage_conversationId_messageId_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "PinnedMessage_conversationId_messageId_key" ON public."PinnedMessage" USING btree ("conversationId", "messageId");


--
-- Name: PinnedMessage_messageId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "PinnedMessage_messageId_idx" ON public."PinnedMessage" USING btree ("messageId");


--
-- Name: ProjectAssignment_assignedById_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ProjectAssignment_assignedById_idx" ON public."ProjectAssignment" USING btree ("assignedById");


--
-- Name: ProjectAssignment_employeeId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ProjectAssignment_employeeId_idx" ON public."ProjectAssignment" USING btree ("employeeId");


--
-- Name: ProjectAssignment_projectId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ProjectAssignment_projectId_idx" ON public."ProjectAssignment" USING btree ("projectId");


--
-- Name: ProjectAssignment_projectTeamId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ProjectAssignment_projectTeamId_idx" ON public."ProjectAssignment" USING btree ("projectTeamId");


--
-- Name: ProjectAssignment_status_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ProjectAssignment_status_idx" ON public."ProjectAssignment" USING btree (status);


--
-- Name: ProjectDocument_projectId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ProjectDocument_projectId_idx" ON public."ProjectDocument" USING btree ("projectId");


--
-- Name: ProjectMember_employeeId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ProjectMember_employeeId_idx" ON public."ProjectMember" USING btree ("employeeId");


--
-- Name: ProjectMember_projectId_employeeId_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "ProjectMember_projectId_employeeId_key" ON public."ProjectMember" USING btree ("projectId", "employeeId");


--
-- Name: ProjectMember_projectId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ProjectMember_projectId_idx" ON public."ProjectMember" USING btree ("projectId");


--
-- Name: ProjectMilestone_projectId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ProjectMilestone_projectId_idx" ON public."ProjectMilestone" USING btree ("projectId");


--
-- Name: ProjectMilestone_status_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ProjectMilestone_status_idx" ON public."ProjectMilestone" USING btree (status);


--
-- Name: ProjectTeamMember_employeeId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ProjectTeamMember_employeeId_idx" ON public."ProjectTeamMember" USING btree ("employeeId");


--
-- Name: ProjectTeamMember_projectTeamId_employeeId_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "ProjectTeamMember_projectTeamId_employeeId_key" ON public."ProjectTeamMember" USING btree ("projectTeamId", "employeeId");


--
-- Name: ProjectTeamMember_projectTeamId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ProjectTeamMember_projectTeamId_idx" ON public."ProjectTeamMember" USING btree ("projectTeamId");


--
-- Name: ProjectTeam_projectId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ProjectTeam_projectId_idx" ON public."ProjectTeam" USING btree ("projectId");


--
-- Name: ProjectTeam_status_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ProjectTeam_status_idx" ON public."ProjectTeam" USING btree (status);


--
-- Name: ProjectTeam_teamLeaderId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ProjectTeam_teamLeaderId_idx" ON public."ProjectTeam" USING btree ("teamLeaderId");


--
-- Name: Project_clientId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Project_clientId_idx" ON public."Project" USING btree ("clientId");


--
-- Name: Project_priority_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Project_priority_idx" ON public."Project" USING btree (priority);


--
-- Name: Project_projectCode_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "Project_projectCode_key" ON public."Project" USING btree ("projectCode");


--
-- Name: Project_projectManagerId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Project_projectManagerId_idx" ON public."Project" USING btree ("projectManagerId");


--
-- Name: Project_quotationId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Project_quotationId_idx" ON public."Project" USING btree ("quotationId");


--
-- Name: Project_status_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Project_status_idx" ON public."Project" USING btree (status);


--
-- Name: QuotationItem_quotationId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "QuotationItem_quotationId_idx" ON public."QuotationItem" USING btree ("quotationId");


--
-- Name: Quotation_clientId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Quotation_clientId_idx" ON public."Quotation" USING btree ("clientId");


--
-- Name: Quotation_leadId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Quotation_leadId_idx" ON public."Quotation" USING btree ("leadId");


--
-- Name: Quotation_quotationNo_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "Quotation_quotationNo_key" ON public."Quotation" USING btree ("quotationNo");


--
-- Name: Quotation_status_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Quotation_status_idx" ON public."Quotation" USING btree (status);


--
-- Name: RefreshToken_isRevoked_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "RefreshToken_isRevoked_idx" ON public."RefreshToken" USING btree ("isRevoked");


--
-- Name: RefreshToken_token_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "RefreshToken_token_idx" ON public."RefreshToken" USING btree (token);


--
-- Name: RefreshToken_token_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "RefreshToken_token_key" ON public."RefreshToken" USING btree (token);


--
-- Name: RefreshToken_userId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "RefreshToken_userId_idx" ON public."RefreshToken" USING btree ("userId");


--
-- Name: Refund_clientId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Refund_clientId_idx" ON public."Refund" USING btree ("clientId");


--
-- Name: Refund_paymentId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Refund_paymentId_idx" ON public."Refund" USING btree ("paymentId");


--
-- Name: Refund_projectId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Refund_projectId_idx" ON public."Refund" USING btree ("projectId");


--
-- Name: Refund_refundNumber_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "Refund_refundNumber_key" ON public."Refund" USING btree ("refundNumber");


--
-- Name: Refund_status_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Refund_status_idx" ON public."Refund" USING btree (status);


--
-- Name: SalaryStructure_employeeId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "SalaryStructure_employeeId_idx" ON public."SalaryStructure" USING btree ("employeeId");


--
-- Name: SalaryStructure_employeeId_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "SalaryStructure_employeeId_key" ON public."SalaryStructure" USING btree ("employeeId");


--
-- Name: ScheduledReport_frequency_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ScheduledReport_frequency_idx" ON public."ScheduledReport" USING btree (frequency);


--
-- Name: ScheduledReport_isActive_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ScheduledReport_isActive_idx" ON public."ScheduledReport" USING btree ("isActive");


--
-- Name: ScheduledReport_recipientEmail_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "ScheduledReport_recipientEmail_idx" ON public."ScheduledReport" USING btree ("recipientEmail");


--
-- Name: TaskAttachment_taskId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "TaskAttachment_taskId_idx" ON public."TaskAttachment" USING btree ("taskId");


--
-- Name: TaskComment_taskId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "TaskComment_taskId_idx" ON public."TaskComment" USING btree ("taskId");


--
-- Name: TaskComment_userId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "TaskComment_userId_idx" ON public."TaskComment" USING btree ("userId");


--
-- Name: Task_assignedToId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Task_assignedToId_idx" ON public."Task" USING btree ("assignedToId");


--
-- Name: Task_milestoneId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Task_milestoneId_idx" ON public."Task" USING btree ("milestoneId");


--
-- Name: Task_projectId_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Task_projectId_idx" ON public."Task" USING btree ("projectId");


--
-- Name: Task_status_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "Task_status_idx" ON public."Task" USING btree (status);


--
-- Name: Task_taskCode_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "Task_taskCode_key" ON public."Task" USING btree ("taskCode");


--
-- Name: User_email_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "User_email_idx" ON public."User" USING btree (email);


--
-- Name: User_email_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "User_email_key" ON public."User" USING btree (email);


--
-- Name: User_passwordResetToken_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "User_passwordResetToken_idx" ON public."User" USING btree ("passwordResetToken");


--
-- Name: User_passwordResetToken_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "User_passwordResetToken_key" ON public."User" USING btree ("passwordResetToken");


--
-- Name: User_role_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "User_role_idx" ON public."User" USING btree (role);


--
-- Name: User_status_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "User_status_idx" ON public."User" USING btree (status);


--
-- Name: WorkSchedule_name_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "WorkSchedule_name_key" ON public."WorkSchedule" USING btree (name);


--
-- Name: ActivityLog ActivityLog_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ActivityLog"
    ADD CONSTRAINT "ActivityLog_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Announcement Announcement_createdById_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Announcement"
    ADD CONSTRAINT "Announcement_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: AttendanceBreak AttendanceBreak_attendanceId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."AttendanceBreak"
    ADD CONSTRAINT "AttendanceBreak_attendanceId_fkey" FOREIGN KEY ("attendanceId") REFERENCES public."Attendance"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Attendance Attendance_employeeId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Attendance"
    ADD CONSTRAINT "Attendance_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES public."Employee"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: ChatAttachment ChatAttachment_messageId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ChatAttachment"
    ADD CONSTRAINT "ChatAttachment_messageId_fkey" FOREIGN KEY ("messageId") REFERENCES public."ChatMessage"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: ChatMessage ChatMessage_conversationId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ChatMessage"
    ADD CONSTRAINT "ChatMessage_conversationId_fkey" FOREIGN KEY ("conversationId") REFERENCES public."Conversation"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: ChatMessage ChatMessage_replyToId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ChatMessage"
    ADD CONSTRAINT "ChatMessage_replyToId_fkey" FOREIGN KEY ("replyToId") REFERENCES public."ChatMessage"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: ChatMessage ChatMessage_senderId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ChatMessage"
    ADD CONSTRAINT "ChatMessage_senderId_fkey" FOREIGN KEY ("senderId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: ClientContact ClientContact_clientId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ClientContact"
    ADD CONSTRAINT "ClientContact_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES public."Client"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: ClientContact ClientContact_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ClientContact"
    ADD CONSTRAINT "ClientContact_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: ClientDocument ClientDocument_clientId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ClientDocument"
    ADD CONSTRAINT "ClientDocument_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES public."Client"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: ClientOnboarding ClientOnboarding_clientId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ClientOnboarding"
    ADD CONSTRAINT "ClientOnboarding_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES public."Client"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: ClientOnboarding ClientOnboarding_projectManagerId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ClientOnboarding"
    ADD CONSTRAINT "ClientOnboarding_projectManagerId_fkey" FOREIGN KEY ("projectManagerId") REFERENCES public."Employee"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: ClientOnboarding ClientOnboarding_quotationId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ClientOnboarding"
    ADD CONSTRAINT "ClientOnboarding_quotationId_fkey" FOREIGN KEY ("quotationId") REFERENCES public."Quotation"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: ConversationMember ConversationMember_conversationId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ConversationMember"
    ADD CONSTRAINT "ConversationMember_conversationId_fkey" FOREIGN KEY ("conversationId") REFERENCES public."Conversation"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: ConversationMember ConversationMember_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ConversationMember"
    ADD CONSTRAINT "ConversationMember_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Conversation Conversation_createdById_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Conversation"
    ADD CONSTRAINT "Conversation_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: CreditNote CreditNote_invoiceId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."CreditNote"
    ADD CONSTRAINT "CreditNote_invoiceId_fkey" FOREIGN KEY ("invoiceId") REFERENCES public."Invoice"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: CreditNote CreditNote_issuedById_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."CreditNote"
    ADD CONSTRAINT "CreditNote_issuedById_fkey" FOREIGN KEY ("issuedById") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: CustomReport CustomReport_createdById_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."CustomReport"
    ADD CONSTRAINT "CustomReport_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Designation Designation_departmentId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Designation"
    ADD CONSTRAINT "Designation_departmentId_fkey" FOREIGN KEY ("departmentId") REFERENCES public."Department"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: EmployeeDocument EmployeeDocument_employeeId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."EmployeeDocument"
    ADD CONSTRAINT "EmployeeDocument_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES public."Employee"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: EmployeeRequest EmployeeRequest_employeeId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."EmployeeRequest"
    ADD CONSTRAINT "EmployeeRequest_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES public."Employee"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: EmployeeRequest EmployeeRequest_reviewerId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."EmployeeRequest"
    ADD CONSTRAINT "EmployeeRequest_reviewerId_fkey" FOREIGN KEY ("reviewerId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Employee Employee_departmentId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Employee"
    ADD CONSTRAINT "Employee_departmentId_fkey" FOREIGN KEY ("departmentId") REFERENCES public."Department"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Employee Employee_designationId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Employee"
    ADD CONSTRAINT "Employee_designationId_fkey" FOREIGN KEY ("designationId") REFERENCES public."Designation"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Employee Employee_managerId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Employee"
    ADD CONSTRAINT "Employee_managerId_fkey" FOREIGN KEY ("managerId") REFERENCES public."Employee"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Employee Employee_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Employee"
    ADD CONSTRAINT "Employee_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Expense Expense_approvedById_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Expense"
    ADD CONSTRAINT "Expense_approvedById_fkey" FOREIGN KEY ("approvedById") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Expense Expense_createdById_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Expense"
    ADD CONSTRAINT "Expense_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Expense Expense_projectId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Expense"
    ADD CONSTRAINT "Expense_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES public."Project"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: InvoiceItem InvoiceItem_invoiceId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."InvoiceItem"
    ADD CONSTRAINT "InvoiceItem_invoiceId_fkey" FOREIGN KEY ("invoiceId") REFERENCES public."Invoice"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Invoice Invoice_clientId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Invoice"
    ADD CONSTRAINT "Invoice_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES public."Client"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Invoice Invoice_projectId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Invoice"
    ADD CONSTRAINT "Invoice_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES public."Project"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Lead Lead_assignedToId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Lead"
    ADD CONSTRAINT "Lead_assignedToId_fkey" FOREIGN KEY ("assignedToId") REFERENCES public."Employee"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Lead Lead_convertedClientId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Lead"
    ADD CONSTRAINT "Lead_convertedClientId_fkey" FOREIGN KEY ("convertedClientId") REFERENCES public."Client"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: LeaveRequest LeaveRequest_approvedById_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."LeaveRequest"
    ADD CONSTRAINT "LeaveRequest_approvedById_fkey" FOREIGN KEY ("approvedById") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: LeaveRequest LeaveRequest_employeeId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."LeaveRequest"
    ADD CONSTRAINT "LeaveRequest_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES public."Employee"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: LeaveRequest LeaveRequest_leaveTypeId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."LeaveRequest"
    ADD CONSTRAINT "LeaveRequest_leaveTypeId_fkey" FOREIGN KEY ("leaveTypeId") REFERENCES public."LeaveType"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: MessageReaction MessageReaction_messageId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."MessageReaction"
    ADD CONSTRAINT "MessageReaction_messageId_fkey" FOREIGN KEY ("messageId") REFERENCES public."ChatMessage"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: MessageReaction MessageReaction_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."MessageReaction"
    ADD CONSTRAINT "MessageReaction_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: MessageReadReceipt MessageReadReceipt_messageId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."MessageReadReceipt"
    ADD CONSTRAINT "MessageReadReceipt_messageId_fkey" FOREIGN KEY ("messageId") REFERENCES public."ChatMessage"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: MessageReadReceipt MessageReadReceipt_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."MessageReadReceipt"
    ADD CONSTRAINT "MessageReadReceipt_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: NotificationEventLog NotificationEventLog_templateId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."NotificationEventLog"
    ADD CONSTRAINT "NotificationEventLog_templateId_fkey" FOREIGN KEY ("templateId") REFERENCES public."EmailTemplate"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: NotificationPreference NotificationPreference_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."NotificationPreference"
    ADD CONSTRAINT "NotificationPreference_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Notification Notification_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Notification"
    ADD CONSTRAINT "Notification_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: OtpCode OtpCode_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."OtpCode"
    ADD CONSTRAINT "OtpCode_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: PaymentAllocation PaymentAllocation_invoiceId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."PaymentAllocation"
    ADD CONSTRAINT "PaymentAllocation_invoiceId_fkey" FOREIGN KEY ("invoiceId") REFERENCES public."Invoice"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: PaymentAllocation PaymentAllocation_milestoneId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."PaymentAllocation"
    ADD CONSTRAINT "PaymentAllocation_milestoneId_fkey" FOREIGN KEY ("milestoneId") REFERENCES public."ProjectMilestone"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: PaymentAllocation PaymentAllocation_paymentId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."PaymentAllocation"
    ADD CONSTRAINT "PaymentAllocation_paymentId_fkey" FOREIGN KEY ("paymentId") REFERENCES public."Payment"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: PaymentAllocation PaymentAllocation_projectId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."PaymentAllocation"
    ADD CONSTRAINT "PaymentAllocation_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES public."Project"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: PaymentReceipt PaymentReceipt_paymentId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."PaymentReceipt"
    ADD CONSTRAINT "PaymentReceipt_paymentId_fkey" FOREIGN KEY ("paymentId") REFERENCES public."Payment"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Payment Payment_clientId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Payment"
    ADD CONSTRAINT "Payment_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES public."Client"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Payroll Payroll_employeeId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Payroll"
    ADD CONSTRAINT "Payroll_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES public."Employee"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: PinnedMessage PinnedMessage_conversationId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."PinnedMessage"
    ADD CONSTRAINT "PinnedMessage_conversationId_fkey" FOREIGN KEY ("conversationId") REFERENCES public."Conversation"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: PinnedMessage PinnedMessage_messageId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."PinnedMessage"
    ADD CONSTRAINT "PinnedMessage_messageId_fkey" FOREIGN KEY ("messageId") REFERENCES public."ChatMessage"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: PinnedMessage PinnedMessage_pinnedById_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."PinnedMessage"
    ADD CONSTRAINT "PinnedMessage_pinnedById_fkey" FOREIGN KEY ("pinnedById") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: ProjectAssignment ProjectAssignment_assignedById_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ProjectAssignment"
    ADD CONSTRAINT "ProjectAssignment_assignedById_fkey" FOREIGN KEY ("assignedById") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: ProjectAssignment ProjectAssignment_employeeId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ProjectAssignment"
    ADD CONSTRAINT "ProjectAssignment_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES public."Employee"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: ProjectAssignment ProjectAssignment_projectId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ProjectAssignment"
    ADD CONSTRAINT "ProjectAssignment_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES public."Project"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: ProjectAssignment ProjectAssignment_projectTeamId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ProjectAssignment"
    ADD CONSTRAINT "ProjectAssignment_projectTeamId_fkey" FOREIGN KEY ("projectTeamId") REFERENCES public."ProjectTeam"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: ProjectDocument ProjectDocument_projectId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ProjectDocument"
    ADD CONSTRAINT "ProjectDocument_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES public."Project"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: ProjectMember ProjectMember_employeeId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ProjectMember"
    ADD CONSTRAINT "ProjectMember_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES public."Employee"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: ProjectMember ProjectMember_projectId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ProjectMember"
    ADD CONSTRAINT "ProjectMember_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES public."Project"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: ProjectMilestone ProjectMilestone_projectId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ProjectMilestone"
    ADD CONSTRAINT "ProjectMilestone_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES public."Project"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: ProjectTeamMember ProjectTeamMember_employeeId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ProjectTeamMember"
    ADD CONSTRAINT "ProjectTeamMember_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES public."Employee"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: ProjectTeamMember ProjectTeamMember_projectTeamId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ProjectTeamMember"
    ADD CONSTRAINT "ProjectTeamMember_projectTeamId_fkey" FOREIGN KEY ("projectTeamId") REFERENCES public."ProjectTeam"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: ProjectTeam ProjectTeam_projectId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ProjectTeam"
    ADD CONSTRAINT "ProjectTeam_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES public."Project"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: ProjectTeam ProjectTeam_teamLeaderId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ProjectTeam"
    ADD CONSTRAINT "ProjectTeam_teamLeaderId_fkey" FOREIGN KEY ("teamLeaderId") REFERENCES public."Employee"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Project Project_clientId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Project"
    ADD CONSTRAINT "Project_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES public."Client"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Project Project_createdById_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Project"
    ADD CONSTRAINT "Project_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Project Project_projectManagerId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Project"
    ADD CONSTRAINT "Project_projectManagerId_fkey" FOREIGN KEY ("projectManagerId") REFERENCES public."Employee"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Project Project_quotationId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Project"
    ADD CONSTRAINT "Project_quotationId_fkey" FOREIGN KEY ("quotationId") REFERENCES public."Quotation"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: QuotationItem QuotationItem_quotationId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."QuotationItem"
    ADD CONSTRAINT "QuotationItem_quotationId_fkey" FOREIGN KEY ("quotationId") REFERENCES public."Quotation"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Quotation Quotation_clientId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Quotation"
    ADD CONSTRAINT "Quotation_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES public."Client"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Quotation Quotation_leadId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Quotation"
    ADD CONSTRAINT "Quotation_leadId_fkey" FOREIGN KEY ("leadId") REFERENCES public."Lead"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: RefreshToken RefreshToken_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."RefreshToken"
    ADD CONSTRAINT "RefreshToken_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Refund Refund_approvedById_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Refund"
    ADD CONSTRAINT "Refund_approvedById_fkey" FOREIGN KEY ("approvedById") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Refund Refund_clientId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Refund"
    ADD CONSTRAINT "Refund_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES public."Client"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Refund Refund_paymentId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Refund"
    ADD CONSTRAINT "Refund_paymentId_fkey" FOREIGN KEY ("paymentId") REFERENCES public."Payment"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Refund Refund_processedById_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Refund"
    ADD CONSTRAINT "Refund_processedById_fkey" FOREIGN KEY ("processedById") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Refund Refund_projectId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Refund"
    ADD CONSTRAINT "Refund_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES public."Project"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Refund Refund_requestedById_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Refund"
    ADD CONSTRAINT "Refund_requestedById_fkey" FOREIGN KEY ("requestedById") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: ScheduledReport ScheduledReport_createdById_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ScheduledReport"
    ADD CONSTRAINT "ScheduledReport_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: TaskAttachment TaskAttachment_taskId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."TaskAttachment"
    ADD CONSTRAINT "TaskAttachment_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES public."Task"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: TaskComment TaskComment_taskId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."TaskComment"
    ADD CONSTRAINT "TaskComment_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES public."Task"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: TaskComment TaskComment_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."TaskComment"
    ADD CONSTRAINT "TaskComment_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Task Task_assignedToId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Task"
    ADD CONSTRAINT "Task_assignedToId_fkey" FOREIGN KEY ("assignedToId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Task Task_createdById_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Task"
    ADD CONSTRAINT "Task_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Task Task_milestoneId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Task"
    ADD CONSTRAINT "Task_milestoneId_fkey" FOREIGN KEY ("milestoneId") REFERENCES public."ProjectMilestone"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Task Task_projectId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Task"
    ADD CONSTRAINT "Task_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES public."Project"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- PostgreSQL database dump complete
--

\unrestrict eE9ppJCnzQz58thgj1YKEY2FbMzs5vcNvKC2gOE1win096yDkOI1CnhpAwb42fX

