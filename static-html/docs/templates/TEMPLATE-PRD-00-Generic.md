<!-- 
╔══════════════════════════════════════════════════════════════════════╗
║  TEMPLATE: Generic / Parent PRD (PRD-00)                           ║
║  Purpose: System-level documentation that all feature PRDs inherit ║
║                                                                     ║
║  INSTRUCTIONS FOR AI AGENT (Cursor):                               ║
║  - Replace all {PLACEHOLDER} values with actual content            ║
║  - Remove all <!-- instruction comments --> before finalizing      ║
║  - Every table row marked (example) should be replaced with real   ║
║    data; examples are provided to illustrate format and tone       ║
║  - Do NOT skip sections. If a section is not applicable, write     ║
║    "Not applicable for this project" with a brief reason           ║
║  - Keep language concise, specific, and testable                   ║
║  - This document is the SINGLE SOURCE OF TRUTH for global rules;  ║
║    feature PRDs must reference this document, not duplicate it     ║
╚══════════════════════════════════════════════════════════════════════╝
-->

# PRD-00: {Project Name} — Generic Product Requirements Document

| Field           | Value                                |
| --------------- | ------------------------------------ |
| **Document ID** | PRD-00                               |
| **Version**     | {1.0}                                |
| **Date**        | {Month DD, YYYY}                     |
| **Status**      | {Draft / In Review / Approved}       |
| **Author**      | {Team or person name}                |
| **Audience**    | {e.g., Business Team, Developers, QC Team} |

---

## Revision History

<!-- 
INSTRUCTION: Log every version change. This is mandatory for traceability.
Every time the document is updated, add a new row at the TOP of the table.
-->

| Version | Date              | Author          | Changes                                      |
| ------- | ----------------- | --------------- | -------------------------------------------- |
| 1.0     | {Month DD, YYYY}  | {Author name}   | Initial draft                                |

<!-- EXAMPLE:
| 1.2     | February 15, 2026 | Product Team  | Added BravoPlus module to feature map, updated security requirements with OTP rate limiting |
| 1.1     | February 10, 2026 | Product Team  | Added audit log schema, updated localization date formats |
| 1.0     | February 1, 2026  | Product Team  | Initial draft |
-->

---

## 1. Project Vision & Purpose

<!-- 
INSTRUCTION: Write 1-2 paragraphs explaining:
- What the system is (web app, mobile app, API, platform, etc.)
- Who it serves and why it exists
- If this is a rebuild/migration, state that and explain the goal
- End with a bullet list of the core capabilities (5-8 items max)
-->

{Project Name} is a {type of system} that enables {target users} to {primary value proposition}. {Additional context about the project — rebuild, new product, etc.}

Core capabilities:

- {Capability 1}
- {Capability 2}
- {Capability 3}

<!-- EXAMPLE:
WalaPlus Client Portal is a web-based platform that enables corporate clients to manage employee rewards, loyalty points, and exclusive offers. The portal serves as the primary interface for company administrators to:

- Manage employees and their family accounts
- Grant and track loyalty points
- Create and manage exclusive company offers with retail partners
- Monitor engagement through reports and dashboards
- Configure company settings and security policies
- Integrate with external systems via APIs

This project is a **full rebuild** of the existing WalaPlus Client Portal, aiming to deliver a modern, accessible, and bilingual (English + Arabic) experience for corporate clients operating in the Saudi market.
-->

---

## 2. Target Audience

### Primary Users

<!-- INSTRUCTION: List the users who will directly interact with the system. Include their role name and a clear description of what they can do. -->

| User Type        | Description                          |
| ---------------- | ------------------------------------ |
| **{Role Name}**  | {What they do, what access they have} |

### Secondary Users

<!-- INSTRUCTION: List users who are affected by the system but don't directly use this specific interface. -->

| User Type           | Description                              |
| ------------------- | ---------------------------------------- |
| **{Role Name}**     | {How they relate to the system}          |

<!-- EXAMPLE:
Primary Users:
| **Super Admin** | Full access to all portal features. Manages employees, offers, points, settings, and reports.          |
| **Admin**       | Limited access based on assigned role. May manage specific sections (e.g., offers only, reports only). |

Secondary Users:
| **Employee**      | End-user who benefits from offers and points. Does not access this portal directly (uses the mobile app). |
| **Family Member** | Extended benefit recipient linked to an employee account. Does not access this portal directly.          |
-->

---

## 3. High-Level Feature Map

<!-- 
INSTRUCTION: List ALL features/modules of the system, even ones not yet documented.
- Assign each a PRD number
- Mark future PRDs clearly with "(future)"
- This becomes the master index for the entire product
- Keep descriptions to one concise line
-->

| #  | Module               | Description                                      | PRD Reference   |
|----|----------------------|--------------------------------------------------|-----------------|
| 1  | **{Module Name}**    | {One-line description}                           | PRD-01          |
| 2  | **{Module Name}**    | {One-line description}                           | PRD-02          |
| 3  | **{Module Name}**    | {One-line description}                           | PRD-03 (future) |

<!-- EXAMPLE:
| 1  | **Authentication**        | Login, 2FA, password management, account setup, session management | PRD-01             |
| 2  | **Company Special Offers**| Create, manage, and track exclusive offers for employees           | PRD-02             |
| 3  | **Dashboard (Homepage)**  | Overview of company KPIs, balance, operations, and quick actions   | PRD-03 (future)    |
| 4  | **Employee Management**   | Add, edit, import, and manage employee records                     | PRD-04 (future)    |
| 5  | **Reports**               | Users, engagement, transactions, points, departments, offers       | PRD-10 (future)    |
-->

---

## 4. Global Actors & Roles

### Role Definitions

<!-- INSTRUCTION: Define every role that exists across the entire system. These definitions are canonical — feature PRDs reference them. -->

| Role             | Description                                     |
| ---------------- | ----------------------------------------------- |
| **{Role Name}**  | {What this role can do across the entire system} |

### Role-Permission Matrix (High-Level)

<!-- 
INSTRUCTION: Map roles to features using access levels: Full / Read / None / Future.
If some roles are deferred to a later phase, state that clearly above the table.
-->

> {Optional phase note, e.g., "Phase 1 Scope: Only Super Admin is implemented. Admin role is future."}

| Feature              | {Role 1}   | {Role 2}   |
| -------------------- | :---------:| :---------:|
| {Feature Name}       | Full        | Read       |

<!-- EXAMPLE:
> **Phase 1 Scope**: Only the Super Admin role is implemented in Phase 1. The Admin role and granular permissions will be defined in a dedicated ACL/Roles module (future PRD).

| Feature              | Super Admin |
| -------------------- | :---------: |
| Dashboard            |    Full     |
| Employee Management  |    Full     |
| Company Offers       |    Full     |
| Points & Wallet      |    Full     |
| Reports              |    Full     |
| Settings             |    Full     |
-->

---

## 5. Localization

### Supported Languages

| Language   | Code | Direction |
|------------|------|-----------|
| {Language} | {xx} | {LTR/RTL} |

<!-- EXAMPLE:
| English  | en    | LTR       |
| Arabic   | ar    | RTL       |
-->

### Localization Requirements

<!-- 
INSTRUCTION: Cover ALL of the following areas:
- UI labels, messages, error texts — are they all translatable?
- Content fields — do they need separate inputs per language?
- RTL support — is full RTL layout required?
- Language persistence — stored per user? per session? per browser?
- Email/notification language — how is the language determined?
- Date format per locale — provide EXACT format strings for each language
- Number format — thousands separator, decimal separator
- Currency — symbol, code, placement (before/after amount)
-->

- {Requirement 1}
- {Requirement 2}
- {Requirement 3}

<!-- EXAMPLE:
- All UI labels, messages, error texts, and notifications must support both English and Arabic.
- Content fields (e.g., offer names, descriptions, store names) must have separate Arabic and English inputs.
- The portal must fully support RTL layout when Arabic is selected.
- Language preference is stored per user and persists across sessions.
- Email templates must support both languages (language determined by user preference).
- Date formats must adapt to locale:
  - **Arabic (date only)**: `20 يوليو 2025` — **Arabic (date + time)**: `20 يوليو 2025، 08:30 م`
  - **English (date only)**: `25.07.2026` — **English (date + time)**: `25.07.2026, 08:30 AM`
- Currency is Saudi Riyal (SAR) across all languages.
-->

---

## 6. Global Non-Functional Requirements

### 6.1 Performance

| Metric                          | Target                          |
|---------------------------------|---------------------------------|
| {Metric name}                   | {Measurable target}             |

<!-- EXAMPLE:
| Page load time                  | < 3 seconds on 4G connection    |
| API response time               | < 500ms for standard operations |
| OTP delivery (email/SMS)        | < 30 seconds                    |
| Concurrent users                | Support 500+ simultaneous users |
-->

### 6.2 Security

| Requirement              | Details                                          |
| ------------------------ | ------------------------------------------------ |
| {Security requirement}   | {Specific, implementable details}                |

<!-- EXAMPLE:
| Authentication           | Email + password with mandatory 2FA (SMS or Authenticator App) |
| Session timeout          | 30 minutes of inactivity                         |
| Password policy          | Minimum 8 characters, uppercase, lowercase, number, special character |
| Trusted device           | Optional "Trust this device for 30 days" during 2FA |
| OTP expiration           | 5 minutes (applies to both Email and SMS channels) |
| Data encryption          | TLS 1.2+ in transit; AES-256 at rest             |
| IP masking               | Partial IP display in session info (e.g., `192.168.1.***`) |
-->

### 6.3 Accessibility

| Requirement                        | Details                                       |
|------------------------------------|-----------------------------------------------|
| {Accessibility requirement}        | {Details}                                     |

<!-- EXAMPLE:
| WCAG compliance                    | WCAG 2.1 Level AA                             |
| Keyboard navigation                | All interactive elements must be keyboard-accessible |
| Screen reader support              | Semantic HTML with ARIA labels where needed    |
| Color contrast                     | Minimum 4.5:1 ratio for text                  |
-->

### 6.4 Browser & Device Support

| Browser         | Minimum Version |
|-----------------|-----------------|
| {Browser}       | {Version}       |

| Device Type     | Support Level   |
|-----------------|-----------------|
| {Device}        | {Level}         |

<!-- EXAMPLE:
| Chrome          | 90+             |
| Firefox         | 90+             |
| Safari          | 14+             |
| Edge            | 90+             |

| Desktop         | Full support    |
| Tablet          | Full support    |
| Mobile          | Responsive (read-optimized, not a primary use case) |
-->

### 6.5 Design System

| Element          | Specification                          |
|------------------|----------------------------------------|
| {Element}        | {Spec}                                 |

<!-- EXAMPLE:
| Font             | Poppins (Google Fonts)                 |
| Primary color    | Green (#00CE8B / CSS variable system)  |
| Secondary color  | Blue (CSS variable system)             |
| Icon library     | Lucide Icons                           |
| Border radius    | Design token system (--radius-*)       |
| Shadows          | Design token system (--shadow-*)       |
| Theme support    | Client company logo per tenant (not full white-labeling) |
-->

---

## 7. Client Branding

<!-- 
INSTRUCTION: Document multi-tenancy or client branding customization scope.
If not applicable, write: "Not applicable — single-tenant system with no client branding."
-->

| Branding Element  | Customization Level                  |
| ----------------- | ------------------------------------ |
| {Element}         | {How it's customized or not}         |

<!-- EXAMPLE:
| **Company Logo**  | Displayed in the portal header. Uploaded per client during onboarding. |
| **Color Theme**   | Not customizable. Standard WalaPlus theme applies to all clients.      |
| **Portal Domain** | Shared portal domain. Client identified by login credentials.          |

> **Note**: This is not a white-label solution. The WalaPlus branding is always visible. The client logo appears alongside the WalaPlus logo in the header area.
-->

---

## 8. Glossary

<!-- 
INSTRUCTION: Define every domain-specific term used across the PRDs. 
This is the canonical reference for terminology — if stakeholders disagree 
on a term's meaning, this table is the tiebreaker.
Add terms alphabetically for easy lookup.
-->

| Term                 | Definition                                               |
| -------------------- | -------------------------------------------------------- |
| **{Term}**           | {Clear, unambiguous definition}                          |

<!-- EXAMPLE:
| **Portal**           | The WalaPlus Client Portal web application                              |
| **Client / Company** | The corporate customer using WalaPlus to manage employee benefits       |
| **Employee**         | A staff member of the client company who receives points and offers     |
| **Family Member**    | A person linked to an employee account who can also benefit from offers |
| **Points**           | Virtual currency granted by the company, redeemable for offers          |
| **Offer**            | A special discount or cashback provided by a retail partner             |
| **2FA**              | Two-Factor Authentication (SMS code or Authenticator App)               |
| **OTP**              | One-Time Password — a 6-digit verification code sent via email or SMS   |
| **Invitation**       | An email-based invite sent to a new portal user to set up their account |
-->

---

## 9. Global Error Message Catalog

<!-- 
INSTRUCTION: This section catalogs error messages and user-facing copy that are 
SHARED across multiple features (e.g., session errors, generic validation messages,
network errors). Feature-specific error messages belong in their respective feature PRDs.

Rules:
- Every message must have a unique ID following the pattern: ERR_{DOMAIN}_{CONTEXT}
- English text is mandatory; other languages follow localization requirements
- Keep messages user-friendly — no technical jargon, no stack traces, no error codes shown to users
- Include the context/page where each message appears
- Security-sensitive messages must not leak system information
-->

| Message ID             | Context              | English Text                                          | {Other Language} |
|------------------------|----------------------|-------------------------------------------------------|------------------|
| {ERR_XXX_YYYY}         | {Where it appears}   | {Exact message text}                                  | {Translation}    |

<!-- EXAMPLE:
| ERR_SESSION_EXPIRED    | Session timeout      | "Your session has expired. Please sign in again."     | "انتهت جلستك. يرجى تسجيل الدخول مرة أخرى." |
| ERR_NETWORK            | Any API failure      | "Something went wrong. Please try again later."       | "حدث خطأ ما. يرجى المحاولة لاحقاً." |
| ERR_FORBIDDEN          | Unauthorized access  | "You don't have permission to access this page."      | "ليس لديك صلاحية للوصول إلى هذه الصفحة." |
| ERR_NOT_FOUND          | 404 page             | "The page you're looking for doesn't exist."          | "الصفحة التي تبحث عنها غير موجودة." |
| ERR_FILE_TOO_LARGE     | Any file upload      | "File size exceeds the maximum allowed limit."        | "حجم الملف يتجاوز الحد الأقصى المسموح." |
| ERR_UNSUPPORTED_FILE   | Any file upload      | "This file type is not supported."                    | "نوع الملف غير مدعوم." |
-->

---

## 10. Data Requirements

<!-- 
INSTRUCTION: Define any data schemas or audit requirements that are GLOBAL
(shared across all features). Feature-specific events go in their feature PRDs.
This section establishes the shared audit infrastructure that all features build on.
-->

### 10.1 Audit Log Schema

<!-- INSTRUCTION: Define the universal audit log schema. Every feature PRD's data events must conform to this structure. -->

| Field               | Type     | Description                                    |
|---------------------|----------|------------------------------------------------|
| {field_name}        | {type}   | {Description}                                  |

<!-- EXAMPLE:
| event_id            | string   | Unique identifier for the audit event          |
| timestamp           | datetime | When the action occurred                       |
| product             | string   | Source product: `admin_panel`, `client_portal`, or `mobile_app` |
| actor_id            | string   | ID of the user who performed the action        |
| actor_role          | string   | Role of the actor (e.g., `super_admin`)        |
| action              | string   | Action type: `create`, `update`, `delete`, `login`, `logout`, `export` |
| target_entity_type  | string   | Entity affected (e.g., `offer`, `user`, `invitation`) |
| target_entity_id    | string   | ID of the affected entity                      |
| metadata            | JSON     | Action-specific details (e.g., changed fields, old/new values) |
| ip_address          | string   | IP address of the actor (masked in UI per Section 6.2) |
| device_info         | string   | Browser, OS, and device information            |

> **Note**: The audit log UI and reporting are defined in a separate PRD. This section defines the data schema that must be captured from Phase 1 onward to ensure no audit data is lost.
-->

---

## 11. Security Requirements

<!-- 
INSTRUCTION: Document PLATFORM-WIDE security architecture and hardening requirements
that apply across ALL feature modules. These complement Section 6.2 (Security NFRs).

Section 6.2 covers operational security rules (password policy, session timeout, OTP expiry).
This section covers architectural security controls that developers must implement system-wide.

Feature-specific security requirements belong in each feature PRD's own Security
Requirements section. This section establishes the shared security baseline.

For each requirement:
- Reference the security finding ID if it originated from a security review
- Specify the category
- Provide actionable implementation guidance
- State the severity (HIGH / MEDIUM / LOW)

Subsections to cover:
- API Security Standards
- HTTP Security Headers
- Input Validation & Output Encoding (XSS/Injection Prevention)
- Entity ID Policy (IDOR Prevention)
- Authorization Model
- File Upload Security
- Data Export Security
- CSV Injection Prevention
- Compliance & Data Protection
- Sensitive Operations Controls
-->

### 11.1 API Security Standards

| Requirement | Severity | Details | Ref |
|---|---|---|---|
| {Requirement title} | {HIGH/MEDIUM/LOW} | {Actionable details} | {Finding ID or "—"} |

<!-- EXAMPLE:
| JWT-based authentication | HIGH | All API endpoints must use JWT tokens for authentication. Tokens must be validated on every request including signature, expiry, and issuer claims. | SF-09 |
| API gateway | HIGH | All external API traffic must route through an API gateway that enforces rate limiting, authentication, and request/response validation. | SF-09 |
| Rate limiting | HIGH | Global rate limiting must be enforced at the API gateway level. Per-endpoint limits defined in each feature PRD. | SF-09 |
| Input/output validation | HIGH | All API endpoints must validate request payloads against a schema. Responses must not leak internal errors, stack traces, or database details. | SF-09 |
| Internal service communication | MEDIUM | Internal microservice-to-microservice calls must use mTLS for mutual authentication. | SF-09 |
-->

### 11.2 HTTP Security Headers

| Header | Value | Ref |
|---|---|---|
| {Header name} | {Required value} | {Finding ID} |

<!-- EXAMPLE:
| `Strict-Transport-Security` | `max-age=31536000; includeSubDomains; preload` | SF-14 |
| `Content-Security-Policy` | Strict policy restricting script sources to self and trusted CDNs. No `unsafe-inline` or `unsafe-eval`. | SF-14 |
| `X-Frame-Options` | `DENY` | SF-14 |
| `X-Content-Type-Options` | `nosniff` | SF-14 |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | SF-14 |
-->

### 11.3 Input Validation & Output Encoding

| Requirement | Severity | Details | Ref |
|---|---|---|---|
| {Requirement title} | {HIGH/MEDIUM/LOW} | {Actionable details} | {Finding ID} |

<!-- EXAMPLE:
| Server-side input sanitization | HIGH | All user-provided content must be sanitized server-side using a strict validation library before storage. This includes bilingual content fields (Arabic and English names, descriptions). | WA-01 |
| Context-aware output encoding | HIGH | All dynamic content rendered in the UI must use context-aware output encoding (HTML entity encoding for HTML context, JavaScript encoding for JS context, URL encoding for URL context). | WA-01 |
| Content Security Policy | HIGH | A strict CSP must be deployed to restrict script execution sources, mitigating the impact of any XSS that bypasses input validation. | WA-01 |
-->

### 11.4 Entity ID Policy

| Requirement | Severity | Details | Ref |
|---|---|---|---|
| {Requirement title} | {HIGH/MEDIUM/LOW} | {Actionable details} | {Finding ID} |

<!-- EXAMPLE:
| Non-predictable IDs | HIGH | All entities exposed via APIs or URLs must use UUIDs (v4) instead of sequential integers to prevent enumeration attacks. | WA-03 |
| Object-level authorization | HIGH | Every API request must verify that the authenticated user has explicit permission to access the specific object (e.g., company_id, employee_id) being requested. Role-level authentication alone is insufficient. | WA-03 |
-->

### 11.5 File Upload Security

| Requirement | Severity | Details | Ref |
|---|---|---|---|
| {Requirement title} | {HIGH/MEDIUM/LOW} | {Actionable details} | {Finding ID} |

<!-- EXAMPLE:
| Direct uploads only | MEDIUM | File upload endpoints must only accept direct file uploads (multipart/form-data). URL-based file fetching must be disabled to prevent SSRF. | WA-05 |
| Magic byte validation | MEDIUM | Uploaded files must be validated using their magic bytes (file signature), not just the file extension, to prevent disguised malicious files. | WA-05 |
| Secure image processing | MEDIUM | Image processing must use a well-maintained, secure library and run in a sandboxed environment to prevent exploitation via malformed images. | WA-05 |
-->

### 11.6 Data Export Security

| Requirement | Severity | Details | Ref |
|---|---|---|---|
| {Requirement title} | {HIGH/MEDIUM/LOW} | {Actionable details} | {Finding ID} |

<!-- EXAMPLE:
| Export rate limiting | MEDIUM | Data export operations must be rate-limited (e.g., max 10 exports per admin per hour) to prevent bulk data exfiltration from compromised accounts. | WA-09 |
| Export audit watermarking | MEDIUM | All exported files must include a digital watermark or metadata indicating who exported the data and when. | WA-09 |
| CSV injection prevention | HIGH | All data exported to CSV/Excel must sanitize cell values. Any cell starting with `=`, `+`, `-`, or `@` must be prepended with a single quote (`'`) to prevent formula injection attacks. | WA-02 |
| Server-side pagination | MEDIUM | All search, filtering, and pagination must be performed server-side. The client must only receive the data subset needed for the current view to prevent data over-fetching. | WA-10 |
-->

### 11.7 Sensitive Operations Controls

| Requirement | Severity | Details | Ref |
|---|---|---|---|
| {Requirement title} | {HIGH/MEDIUM/LOW} | {Actionable details} | {Finding ID} |

<!-- EXAMPLE:
| Re-authentication for critical actions | MEDIUM | Re-authentication (password or 2FA code) must be required before: creating/editing admin users, changing roles/permissions, and executing high-impact bulk operations. | SF-20 |
| Bulk operation thresholds | HIGH | Bulk operations exceeding configurable thresholds (e.g., >100 records or >50,000 points) must require secondary approval from another admin (maker-checker pattern). | BL-04 |
-->

### 11.8 Compliance & Data Protection

| Requirement | Severity | Details | Ref |
|---|---|---|---|
| {Requirement title} | {HIGH/MEDIUM/LOW} | {Actionable details} | {Finding ID} |

<!-- EXAMPLE:
| KSA PDPL gap analysis | HIGH | A formal PDPL gap analysis must be conducted. Required controls include: consent management framework, data subject rights request process, data retention policy, and Data Protection Impact Assessment (DPIA). | SF-16 |
-->

### 11.9 Deferred Security Items

<!-- INSTRUCTION: List security requirements that are acknowledged but deferred to a future phase. Include severity and mitigation for the interim period. -->

| Item | Severity | Deferred To | Interim Mitigation |
|---|---|---|---|
| {Deferred item} | {Severity} | {Phase/Date} | {How risk is mitigated until implementation} |

<!-- EXAMPLE:
| KSA PDPL full compliance | HIGH | Dedicated compliance workstream (Q3 2026) | Basic consent collection and data retention practices in place. Formal DPIA pending. |
| Maker-checker for all bulk ops | HIGH | Phase 2 security hardening | Configurable thresholds, audit logging, and anomaly alerts as interim controls. |
-->
