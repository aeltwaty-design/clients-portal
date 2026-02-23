<!-- 
╔══════════════════════════════════════════════════════════════════════╗
║  TEMPLATE: Feature PRD (PRD-XX)                                    ║
║  Purpose: Detailed requirements for a single feature/module        ║
║                                                                     ║
║  INSTRUCTIONS FOR AI AGENT (Cursor):                               ║
║  - This template documents ONE feature/module of the system        ║
║  - Replace all {PLACEHOLDER} values with actual content            ║
║  - Remove all <!-- instruction comments --> before finalizing      ║
║  - Every table row marked (example) should be replaced             ║
║  - Reference PRD-00 for global rules; do NOT duplicate them here   ║
║  - Use IDs consistently: UC-XX for use cases, US-XX.X for user     ║
║    stories, AC-XX.X for acceptance criteria                        ║
║  - Acceptance criteria MUST use Given/When/Then format             ║
║  - Edge cases must cover: empty states, error states, boundary     ║
║    conditions, concurrent access, and data loss scenarios          ║
║  - If a section is not applicable, write "Not applicable" with a   ║
║    brief reason — do NOT delete the section                        ║
║  - The Screen/Page Inventory must list EVERY page/screen           ║
║  - Validation rules must be specific enough to implement without   ║
║    asking questions (type, required, min/max, format, regex)       ║
║  - Error messages must include the EXACT copy (not paraphrased)    ║
╚══════════════════════════════════════════════════════════════════════╝
-->

# PRD-{XX}: {Feature Name} — Product Requirements Document

| Field            | Value                                      |
|------------------|--------------------------------------------|
| **Document ID**  | PRD-{XX}                                   |
| **Version**      | {1.0}                                      |
| **Date**         | {Month DD, YYYY}                           |
| **Status**       | {Draft / In Review / Approved}             |
| **Author**       | {Team or person name}                      |
| **Audience**     | {e.g., Business Team, Developers, QC Team} |
| **Parent PRD**   | PRD-00 ({Project Name})                    |

---

## Revision History

<!-- 
INSTRUCTION: Log every version change. New entries go at the TOP of the table.
Include what specifically changed — not just "updates".
-->

| Version | Date              | Author          | Changes                          |
| ------- | ----------------- | --------------- | -------------------------------- |
| 1.0     | {Month DD, YYYY}  | {Author name}   | Initial draft                    |

<!-- EXAMPLE:
| 1.2     | February 15, 2026 | Product Team    | Added export section (UC-08), added bulk selection limit of 50 |
| 1.1     | February 10, 2026 | Product Team    | Added progressive lockout tiers, added email template specifications |
| 1.0     | February 1, 2026  | Product Team    | Initial draft |
-->

---

## 1. Feature Overview & Objectives

### Overview

<!-- 
INSTRUCTION: Write 1-2 paragraphs explaining:
- What this feature/module does
- Why it exists (business value)
- How it fits into the larger system
- Any critical business rules summarized upfront (e.g., mandatory 2FA)
-->

{Description of the feature module and its role in the system.}

### Objectives

<!-- 
INSTRUCTION: Bullet list of 3-6 measurable or clearly verifiable goals.
Each objective should be something you can later check: "Did we achieve this?"
-->

- {Objective 1}
- {Objective 2}
- {Objective 3}

<!-- EXAMPLE:
### Overview

The Authentication module handles all identity verification, account provisioning, and session management for the WalaPlus Client Portal. It is the gateway to all other features — no user can access any portal functionality without passing through authentication.

### Objectives

- Provide a secure, frictionless login experience with mandatory Two-Factor Authentication (2FA).
- Enable new users to set up their accounts through an invitation-based flow.
- Allow users to self-service recover their password and reset their 2FA method.
- Manage session lifecycle including timeout and forced re-authentication.
- Deliver transactional emails for OTP delivery, invitations, and account confirmations.
-->

---

## 2. Out of Scope / Deferred

<!-- 
INSTRUCTION: Explicitly list everything this PRD intentionally does NOT cover.
This section prevents scope creep and documents conscious decisions.

Include:
- Features deferred to a future phase (state which phase or PRD)
- Functionality that belongs to another module (reference the other PRD)
- Known requests that were evaluated and rejected for this release (state why)
- Integration points that are mocked or stubbed for now
- Edge cases intentionally not handled in this phase

This section is NON-NEGOTIABLE — every PRD must have it, even if the list is short.
-->

| Item                              | Reason / Deferred To                          |
| --------------------------------- | --------------------------------------------- |
| {Feature or capability}           | {Why it's excluded or when it will be done}   |

<!-- EXAMPLE:
| Admin role with granular permissions  | Deferred to ACL module (PRD-11, Phase 2)                           |
| Trusted device management UI          | Phase 2. Tokens are managed server-side only in Phase 1.           |
| Social login (Google, Apple)          | Not required per stakeholder decision (Jan 2026)                   |
| Biometric authentication              | Out of scope — mobile app only feature                             |
| Rate limiting dashboard               | Operational tooling, not a user-facing feature                     |
| Email template A/B testing            | Future enhancement. Single template per event for Phase 1.         |
-->

---

## 3. Actors & Roles

<!-- 
INSTRUCTION: List ONLY the actors relevant to THIS feature.
Reference PRD-00 Section 4 for global role definitions — do not redefine them here.
Include system actors (backend, cron jobs) if they play a role in this feature.
-->

| Actor                    | Description                                         |
| ------------------------ | --------------------------------------------------- |
| **{Actor Name}**         | {What this actor does in the context of this feature} |

<!-- EXAMPLE:
| **Unauthenticated User** | A person who has not yet logged in. Can access: Login, Forgot Password, Reset 2FA, Contact Admin, Setup Account (via invitation link). |
| **Invited User**         | A person who received an invitation email and is setting up their account for the first time. |
| **Authenticated User**   | A logged-in user with an active session. All authenticated users go through 2FA. |
| **System**               | The backend system responsible for sending OTPs, validating sessions, and managing invitation links. |
-->

---

## 4. Use Cases

<!-- 
INSTRUCTION: Write one use case per distinct user goal. Keep each to 2-3 sentences.
Use cases are the BACKBONE of the PRD — user stories, acceptance criteria, flows, 
and edge cases all trace back to these. Use sequential numbering: UC-01, UC-02, etc.

A good use case answers: "What is the user trying to accomplish, and what's the happy path?"
-->

### UC-01: {Use Case Title}

{1-3 sentence description of what the user does and why.}

### UC-02: {Use Case Title}

{1-3 sentence description.}

<!-- EXAMPLE:
### UC-01: Login

A returning user enters their email and password to access the portal. Upon successful credential validation, they are redirected to 2FA verification before gaining access.

### UC-02: Two-Factor Authentication (Login)

After successful login, the user must verify their identity using either an SMS code sent to their registered phone number or a code from their Authenticator App. The user can optionally trust the device for 30 days.

### UC-03: Forgot Password

A user who cannot remember their password initiates a self-service reset by entering their email. The system sends a 6-digit OTP to their email. After OTP verification, the user creates a new password.

### UC-04: Account Setup (Invitation-Based)

A new user receives an invitation email with a link to set up their account. The link leads to a 4-step wizard: Welcome, Personal Details, Password Creation, and 2FA Setup.
-->

---

## 5. User Stories

<!-- 
INSTRUCTION: Group user stories by use case or logical area.
Use consistent IDs: US-{UC number}.{Story number} (e.g., US-01.1, US-01.2, US-02.1)
Each story follows the format: "As a {role}, I want to {action} so that {benefit}."
Every story must be independently valuable and testable.
-->

### {Use Case Group Name}

| ID        | User Story                                                  |
|-----------|-------------------------------------------------------------|
| US-{XX.X} | As a {role}, I want to {action} so that {benefit}.          |

<!-- EXAMPLE:
### Login Flow

| ID      | User Story                                                                                              |
|---------|---------------------------------------------------------------------------------------------------------|
| US-01.1 | As a portal user, I want to sign in with my email and password so that I can access the portal.         |
| US-01.2 | As a portal user, I want to toggle password visibility so that I can verify what I'm typing.            |
| US-01.3 | As a portal user, I want a "Forgot Password?" link on the login page so I can reset my password if I forget it. |
| US-01.4 | As a portal user without an account, I want a "Contact Admin" link so I can request access.             |

### Two-Factor Authentication

| ID      | User Story                                                                                              |
|---------|---------------------------------------------------------------------------------------------------------|
| US-02.1 | As a portal user, I want to verify my identity via SMS code so that my account is secure.               |
| US-02.2 | As a portal user, I want to verify my identity via Authenticator App so that I have a more secure 2FA method. |
| US-02.3 | As a portal user, I want to trust my device for 30 days so that I don't have to enter a 2FA code every time. |
-->

---

## 6. Acceptance Criteria

<!-- 
INSTRUCTION: Group by use case. ALWAYS use Given/When/Then format.
IDs match the use case number: AC-{UC#}.{Criterion#} (e.g., AC-01.1, AC-01.2)
Each criterion must be independently testable — a QA engineer should be able to 
write a test case directly from each row without asking any questions.

Guidelines:
- "Given" = the precondition or starting state
- "When" = the user action or system event
- "Then" = the expected observable outcome
- Be specific about UI changes, redirects, error messages, and data changes
- Cover both happy path AND failure scenarios
-->

### AC-{XX}: {Use Case Name}

| ID        | Criteria                                                    |
|-----------|-------------------------------------------------------------|
| AC-{XX.X} | **Given** {precondition}, **When** {action}, **Then** {expected result}. |

<!-- EXAMPLE:
### AC-01: Login

| ID      | Criteria |
|---------|----------|
| AC-01.1 | **Given** a user enters a valid email and password, **When** they click "Sign In", **Then** they are redirected to the 2FA verification page. |
| AC-01.2 | **Given** a user enters an invalid email or password, **When** they click "Sign In", **Then** an error message is displayed and they remain on the login page. |
| AC-01.3 | **Given** a user clicks the password visibility toggle, **When** the password is hidden, **Then** it becomes visible (and vice versa). |
| AC-01.4 | **Given** a user is on the login page, **When** they click "Forgot Password?", **Then** they are navigated to the forgot password page. |
| AC-01.5 | **Given** a user is on the login page, **When** they click "Contact Admin", **Then** they are navigated to the contact admin page. |

### AC-02: Two-Factor Authentication

| ID       | Criteria |
|----------|----------|
| AC-02.1  | **Given** the user's 2FA method is SMS, **When** the 2FA page loads, **Then** a code is sent to their masked phone number (e.g., `+966 5X XXX XX89`). |
| AC-02.2  | **Given** the user's 2FA method is Authenticator App, **When** the 2FA page loads, **Then** they are prompted to enter the code from their app. |
| AC-02.3  | **Given** the user enters all 6 digits correctly, **When** they click "Verify & Sign In", **Then** they are redirected to the dashboard. |
| AC-02.4  | **Given** the user enters an incorrect OTP, **When** they click "Verify & Sign In", **Then** an error message is displayed and the inputs are cleared. |
-->

---

## 7. Flows & Diagrams

<!-- 
INSTRUCTION: Provide Mermaid flowcharts for each major flow.
Rules:
- One diagram per use case (or per logical flow if use cases are tightly coupled)
- Include decision points (diamond shapes) for every branch
- Show error/failure paths — not just the happy path
- Label all edges (Yes/No, Valid/Invalid, etc.)
- Include system actions (emails sent, tokens created, records updated)
- Use `flowchart TD` (top-down) for most flows
- Keep labels concise but descriptive
-->

### Flow {N}: {Flow Name}

```mermaid
flowchart TD
    A[{Start}] --> B[{Step 1}]
    B --> C{Decision?}
    C -- Yes --> D[{Success path}]
    C -- No --> E[{Error path}]
    E --> A
    D --> F[{End}]
```

<!-- EXAMPLE:
### Flow 1: Login Flow

```mermaid
flowchart TD
    A[Login Page] --> B[Enter email + password]
    B --> C[Click Sign In]
    C --> D{Credentials valid?}
    D -- No --> E[Show error message]
    E --> A
    D -- Yes --> F[Redirect to 2FA Page]
    F --> G{2FA Method?}
    G -- SMS --> H["SMS code sent to masked phone<br/>(valid for 5 minutes)"]
    H --> H1[Enter 6-digit SMS code]
    H1 --> H2{Need to resend?}
    H2 -- Yes --> H3["Resend code (30s cooldown)"]
    H3 --> H1
    H2 -- No --> J
    G -- Authenticator App --> I[Enter 6-digit app code]
    I --> J["(Optional) Check Trust this device for 30 days"]
    J --> K[Click Verify & Sign In]
    K --> L{OTP valid or expired?}
    L -- "No (invalid or expired)" --> M[Show error message, stay on 2FA]
    M --> H1
    L -- Yes --> N[Redirect to Dashboard]
```
-->

---

## 8. Screen/Page Inventory

<!-- 
INSTRUCTION: List EVERY page, modal, dialog, email template, and distinct screen state
for this feature. Include the file path (for static prototypes) or route (for SPAs).
This is the COMPLETE UI surface area — nothing should be built that isn't listed here.
-->

| #  | Page                  | File Path / Route         | Description                          |
|----|-----------------------|---------------------------|--------------------------------------|
| 1  | {Page Name}           | `{path/to/file.html}`     | {Brief description}                  |

<!-- EXAMPLE:
| 1  | Login                         | `auth/login.html`                         | Email + password login form                     |
| 2  | Two-Factor Authentication     | `auth/two-factor.html`                    | OTP verification (SMS or Authenticator App)      |
| 3  | Forgot Password               | `auth/forgot-password.html`               | 3-step password reset wizard                    |
| 4  | Account Setup                 | `auth/setup-account.html`                 | 4-step invitation-based account creation wizard |
| 5  | Reset 2FA                     | `auth/reset-2fa.html`                     | 3-step 2FA reset wizard                         |
| 6  | Session Expired               | `auth/session-expired.html`               | Session timeout notification page               |
| 7  | Contact Admin                 | `auth/contact-admin.html`                 | Support request form                            |
| 8  | Email: Invitation             | `auth/emails/invitation.html`             | Invitation email with "Set Up Your Account" CTA |
| 9  | Email: Account Setup Complete | `auth/emails/account-setup-complete.html` | Welcome email with account summary              |
| 10 | Email: Reset Password OTP     | `auth/emails/reset-password-otp.html`     | Password reset OTP email                        |
| 11 | Email: Reset 2FA OTP          | `auth/emails/reset-2fa-otp.html`          | 2FA reset OTP email                             |

> **Localization Note**: All email templates support both English and Arabic. The language is determined by the user's language preference.
-->

---

## 9. State Management & Edge Cases

<!-- 
INSTRUCTION: For EACH page or logical area, document every non-obvious scenario.
This is what separates good PRDs from great PRDs. Be exhaustive.

Categories to consider for each area:
- **Empty states**: No data, first-time use, zero results
- **Error states**: API failures, validation failures, network errors
- **Boundary conditions**: Max length, max items, timeouts, expiry, limits
- **Concurrent/multi-user**: Two admins editing the same record, race conditions
- **Multi-tab**: Session expires in one tab, what happens in others?
- **Browser behaviors**: Refresh mid-flow, back button, bookmarking intermediate pages
- **Progressive degradation**: What if a dependency (SMS gateway, email) is unavailable?
- **Data states**: Deleted records, disabled accounts, expired tokens
-->

### 9.{N} {Area/Page Name}

| State/Edge Case                   | Expected Behavior                          |
|-----------------------------------|--------------------------------------------|
| {Scenario description}            | {Exact expected system behavior}           |

<!-- EXAMPLE:
### 9.1 Login

| State/Edge Case                          | Expected Behavior |
|------------------------------------------|-------------------|
| Empty email field                        | Browser validation prevents submission |
| Empty password field                     | Browser validation prevents submission |
| Temporary lockout (1st: 5 failures)      | Show error: "Your account has been temporarily locked due to too many failed login attempts. Please try again in 15 minutes." Countdown timer shown. Counter resets after 15 minutes. |
| Temporary lockout (2nd: 5 more failures) | Show error: "Your account has been temporarily locked. Please try again in 60 minutes." Countdown timer shown. Counter resets after 60 minutes. |
| Permanent lockout (3rd: 5 more failures) | Show error: "Your account has been locked. Please contact your administrator to unlock your account." With "Contact Admin" link. |
| Account disabled by admin                | Show account disabled message with contact admin link |

### 9.2 Two-Factor Authentication

| State/Edge Case              | Expected Behavior |
|------------------------------|-------------------|
| SMS not received             | User clicks "Reset your 2FA" link or uses "Resend code" after 30s cooldown |
| OTP expired (5 min for SMS)  | Show same error as invalid OTP (no distinction for security). User can resend code. |
| Paste 6-digit code           | All fields populated, verify button enabled automatically |
| Enter non-numeric character  | Character rejected, field remains empty |
| Backspace on empty field     | Focus moves to previous field |
| User navigates back to login | 2FA session is invalidated, user must re-enter credentials |
-->

### 9.{N} Confirmation Dialogs

<!-- INSTRUCTION: If the feature has any confirmation dialogs, document the EXACT copy. -->

| Action         | Title              | Body                              | Buttons               |
|----------------|--------------------|-----------------------------------|------------------------|
| {Action name}  | {Dialog title}     | {Exact body text with **bold** for dynamic values} | {Button 1} / {Button 2} |

<!-- EXAMPLE:
| Delete Offer   | Delete Offer             | "Are you sure you want to delete **{Offer Name EN}**? This action cannot be undone." | Cancel / Delete     |
| Bulk Enable    | Enable Selected Offers   | "You are about to enable **{count}** offers. They will become visible to employees. Continue?" | Cancel / Enable All |
| Bulk Disable   | Disable Selected Offers  | "You are about to disable **{count}** offers. They will no longer be visible to employees. Continue?" | Cancel / Disable All |
-->

---

## 10. Validation Rules

<!-- 
INSTRUCTION: For EACH form in this feature, list every field with:
- Field name: as it appears in the UI label
- Type: text, email, password, select, file, date, tel, textarea, checkbox, toggle, radio
- Required: Yes / No / Conditional (if conditional, state the condition in Validation column)
- Validation: be implementation-specific — min/max length, regex, allowed values, file types, file size limits

A developer should be able to implement ALL validation logic SOLELY from these tables.
Do not leave anything ambiguous.
-->

### 10.1 {Form Name}

| Field              | Type     | Required     | Validation                               |
|--------------------|----------|--------------|------------------------------------------|
| {Field Name}       | {type}   | {Yes/No/Conditional} | {Exact validation rules}           |

<!-- EXAMPLE:
### 10.1 Login Form

| Field            | Type     | Required | Validation                        |
|------------------|----------|----------|-----------------------------------|
| Email Address    | email    | Yes      | Valid email format (contains `@`) |
| Password         | password | Yes      | Non-empty                         |

### 10.2 Password Creation (Forgot Password & Account Setup)

| Field            | Type     | Required | Validation |
|------------------|----------|----------|------------|
| New Password     | password | Yes      | Minimum 8 characters, at least one uppercase letter (A-Z), one lowercase letter (a-z), one number (0-9), one special character (@, #, $, !, %, &, *) |
| Confirm Password | password | Yes      | Must exactly match New Password |

### 10.3 OTP Inputs

| Field          | Type | Required | Validation |
|----------------|------|----------|------------|
| OTP (6 digits) | text | Yes      | Exactly 6 digits, numeric only (0-9). Auto-focus next field on digit entry. Backspace moves to previous field. Paste support for full 6-digit code. |

### 10.4 Contact Admin Form

| Field         | Type     | Required | Validation |
|---------------|----------|----------|------------|
| First Name    | text     | Yes      | Non-empty, max length 20 characters |
| Last Name     | text     | Yes      | Non-empty, max length 20 characters |
| Email Address | email    | Yes      | Valid email format, max length 100 characters |
| Company Name  | text     | Yes      | Non-empty, max length 50 characters |
| Request Type  | select   | Yes      | One of: New Account, Access Issues, Account Recovery, General Inquiry |
| Message       | textarea | Yes      | Non-empty, min-height 120px, max length 500 characters |
-->

---

## 11. Error Message Catalog

<!-- 
INSTRUCTION: Catalog EVERY user-facing error message for this feature.

Rules:
- Every message gets a unique ID: ERR_{FEATURE}_{CONTEXT}_{TYPE}
- Success messages use: SUC_{FEATURE}_{CONTEXT}
- Include the EXACT text — this is what developers implement and translators translate
- Specify display type: inline (below form field), toast (temporary notification), 
  dialog (modal), page (full-page message)
- Include translations for all supported languages (per PRD-00 localization requirements)
- Security-sensitive messages must not leak system information
  (e.g., "Invalid credentials" NOT "User not found" or "Wrong password")
- If a message includes dynamic values, use {curly braces} for variables
-->

| Message ID                     | Context / Page       | Display Type        | English Text                                         | {Other Language} |
|--------------------------------|----------------------|---------------------|------------------------------------------------------|------------------|
| {ERR_FEATURE_CONTEXT_TYPE}     | {Page or component}  | {inline/toast/dialog/page} | {Exact message text}                          | {Translation}    |

<!-- EXAMPLE:
| ERR_AUTH_LOGIN_INVALID         | Login page           | inline              | "Invalid email or password. Please try again."                   | "البريد الإلكتروني أو كلمة المرور غير صحيحة. يرجى المحاولة مرة أخرى." |
| ERR_AUTH_LOCKOUT_15MIN         | Login page           | inline              | "Your account has been temporarily locked due to too many failed login attempts. Please try again in 15 minutes." | "تم قفل حسابك مؤقتاً بسبب عدد كبير من محاولات تسجيل الدخول الفاشلة. يرجى المحاولة مرة أخرى بعد 15 دقيقة." |
| ERR_AUTH_LOCKOUT_60MIN         | Login page           | inline              | "Your account has been temporarily locked. Please try again in 60 minutes." | "تم قفل حسابك مؤقتاً. يرجى المحاولة مرة أخرى بعد 60 دقيقة." |
| ERR_AUTH_LOCKOUT_PERMANENT     | Login page           | inline              | "Your account has been locked. Please contact your administrator to unlock your account." | "تم قفل حسابك. يرجى التواصل مع المسؤول لفتح حسابك." |
| ERR_AUTH_OTP_INVALID           | 2FA page             | inline              | "Invalid verification code. Please try again."                   | "رمز التحقق غير صالح. يرجى المحاولة مرة أخرى." |
| ERR_AUTH_ACCOUNT_DISABLED      | Login page           | inline              | "Your account has been disabled. Please contact your administrator." | "تم تعطيل حسابك. يرجى التواصل مع المسؤول." |
| ERR_AUTH_PASSWORD_MISMATCH     | Password creation    | inline              | "Passwords do not match."                                        | "كلمات المرور غير متطابقة." |
| ERR_AUTH_SMS_LIMIT             | 2FA / SMS setup      | inline              | "Daily SMS limit reached. Please try again tomorrow or use an alternative method." | "تم الوصول للحد اليومي للرسائل. يرجى المحاولة غداً أو استخدام طريقة بديلة." |
| SUC_AUTH_PASSWORD_RESET        | Password reset       | page                | "Your password has been successfully reset."                     | "تم إعادة تعيين كلمة المرور بنجاح." |
| SUC_AUTH_ACCOUNT_SETUP         | Account setup        | page                | "Your account has been successfully set up!"                     | "تم إعداد حسابك بنجاح!" |
-->

---

## 12. Non-Functional Requirements

<!-- 
INSTRUCTION: Document requirements SPECIFIC to this feature only.
Reference PRD-00 for global NFRs — do not duplicate them here.
Only include rows that ADD to or OVERRIDE the global requirements.
If a sub-section has nothing feature-specific, write:
  "No feature-specific requirements. See PRD-00, Section 6.{N}."
-->

### 12.1 Performance

| Requirement                          | Target                            |
|--------------------------------------|-----------------------------------|
| {Feature-specific metric}            | {Measurable target}               |

<!-- EXAMPLE:
| Login page load time                 | < 2 seconds                       |
| OTP delivery (email)                 | < 15 seconds                      |
| OTP delivery (SMS)                   | < 30 seconds                      |
| 2FA verification response            | < 1 second                        |
| Password strength calculation        | Real-time (< 50ms per keystroke)  |
-->

### 12.2 Security

| Requirement                          | Details                           |
|--------------------------------------|-----------------------------------|
| {Feature-specific security rule}     | {Details}                         |

<!-- EXAMPLE:
| Password storage                     | Bcrypt or Argon2 hashing, never stored in plaintext |
| OTP expiration                       | 5 minutes for email and SMS OTP. Authenticator App codes follow TOTP standard (30-second rotation, server accepts ±1 step for clock drift). |
| Failed attempts lockout              | Progressive lockout after 5 consecutive failed attempts per step. Each step has independent counter. Escalation: 1st = 15 min, 2nd = 60 min, 3rd = admin intervention. |
| Session token                        | Secure, HttpOnly, SameSite cookies |
| Email OTP: do not reveal existence   | Same message whether email exists or not (forgot password flow) |
| OTP rate limiting                    | SMS: Maximum 20 OTPs per phone number per day. Email: No daily cap. |
-->

### 12.3 Accessibility

| Requirement              | Details                                      |
|--------------------------|----------------------------------------------|
| {Accessibility rule}     | {Details}                                    |

<!-- EXAMPLE:
| OTP input                | Auto-focus, paste support, keyboard navigation between fields |
| Password toggle          | Keyboard accessible, aria-label for screen readers |
| Stepper navigation       | Step indicators must have ARIA roles |
| Error messages           | Associated with form fields via aria-describedby |
-->

### 12.4 Localization

| Requirement                          | Details                           |
|--------------------------------------|-----------------------------------|
| {Feature-specific localization rule} | {Details}                         |

<!-- EXAMPLE:
| All auth pages                       | Must support English and Arabic |
| RTL layout                           | Full RTL support when Arabic is selected |
| Email templates                      | Language based on user preference (or system default for new users) |
| Phone prefix                         | Default `+966` for Saudi Arabia |
-->

---

## 13. Dependencies & Integrations

<!-- 
INSTRUCTION: List every external and internal dependency for this feature.
Type values: Internal (another module/PRD), Third-party (external service), Standard (protocol/spec).
Be specific about what this feature needs from each dependency.
-->

| Dependency                   | Type         | Description                                   |
|------------------------------|--------------|-----------------------------------------------|
| {Dependency name}            | {type}       | {How this feature depends on it}              |

<!-- EXAMPLE:
| Email Service (SMTP/API)     | Third-party  | For sending OTP emails, invitations, and confirmation emails |
| SMS Gateway                  | Third-party  | For sending SMS OTPs during 2FA (login, setup, reset) |
| Authenticator App (TOTP)     | Standard     | Google Authenticator, Authy, or any TOTP-compliant app |
| User Database                | Internal     | Stores user credentials, 2FA configuration, session data |
| Invitation System            | Internal     | Generates and manages invitation tokens and their lifecycle |
| Dashboard (homepage.html)    | Internal     | Redirect target after successful login |
| Contact Admin Backend        | Internal     | Receives and stores support request form submissions |
-->

### 13.1 Cross-Application Flows

<!-- 
INSTRUCTION: Document any flows that span multiple WalaPlus applications.
The three applications (Admin Portal, Client Portal, Mobile App) share the same 
backend and entities. Some features have flows that START in one app and COMPLETE in another.

If this feature has no cross-application flows, write:
  "No cross-application flows. This feature is self-contained within {application name}."

For each cross-app flow:
- Describe what this app does (the part documented in THIS PRD)
- Reference the OTHER app's PRD that handles the continuation
- List shared data contracts (entities, IDs, status values) that must stay aligned
- Note any timing or ordering dependencies
-->

| Flow | This App's Role | Other App | Other App's PRD | Shared Data |
|------|----------------|-----------|-----------------|-------------|
| {Flow name} | {What this app does} | {App name} | {PRD-XX or "future"} | {Entities/IDs that must align} |

<!-- EXAMPLE:
| Employee Invitation | Admin sends invitation via email/SMS | Mobile App | Mobile PRD-01 (Onboarding) | invitation_id, company_id, department_id, employee email/phone |
| Company Deactivation | Admin deactivates company | Mobile App | Mobile PRD-01 (Session) | company_id, company status — mobile must block access if inactive |

> **No cross-app flow**: "No cross-application flows. This feature is self-contained within the Admin Portal."
-->

---

## 14. Wireframe/UI References

<!-- 
INSTRUCTION: Reference the source of truth for visual design.
Can be file paths (for static prototypes), Figma links, or deployed preview URLs.
Include a note about feature flags or design review panels if they exist in prototypes.
-->

| Reference                    | Location                                |
|------------------------------|-----------------------------------------|
| {Page name}                  | {File path, URL, or Figma link}         |

<!-- EXAMPLE:
| Login Page                       | `auth/login.html`                       |
| 2FA Page (SMS + App variants)    | `auth/two-factor.html`                  |
| Forgot Password Wizard           | `auth/forgot-password.html`             |
| Account Setup Wizard + Errors    | `auth/setup-account.html`               |
| Reset 2FA Wizard                 | `auth/reset-2fa.html`                   |
| Session Expired                  | `auth/session-expired.html`             |
| Contact Admin Form               | `auth/contact-admin.html`               |

> **Note**: The feature flag panels visible in some HTML files are for design review purposes only. They represent conditional logic that will be implemented as part of the application flow, not as user-facing feature flags.
-->

---

## 15. Data Requirements

<!-- 
INSTRUCTION: List all audit/analytics events this feature must emit.
All events should follow the audit log schema defined in PRD-00 Section 10.
Group events by domain (e.g., authentication events, lifecycle events, export events).
Include: event name, fields, and business purpose.
-->

### 15.1 {Event Category} Events

| Event                     | Fields                                   | Purpose                       |
|---------------------------|------------------------------------------|-------------------------------|
| `{domain.event_name}`    | {field1, field2, ...}                    | {Why this event is tracked}   |

<!-- EXAMPLE:
### 15.1 Authentication Events

| Event | Fields | Purpose |
|-------|--------|---------|
| `auth.login_success` | actor_id, method (email_password), device_info, ip_address, timestamp | Track successful logins |
| `auth.login_failure` | method, failure_reason (invalid_credentials, account_locked, account_disabled), device_info, ip_address, timestamp | Track failed login attempts |
| `auth.otp_sent` | actor_id (if known), channel (email, sms), purpose (login_2fa, forgot_password, reset_2fa), timestamp | Track OTP delivery |
| `auth.otp_verified` | actor_id, channel, purpose, outcome (success, failure, expired), attempts_count, timestamp | Track OTP verification results |
| `auth.lockout` | actor_id (if known), trigger (otp_failures, login_failures), lockout_duration_minutes, timestamp | Track account lockouts |
| `auth.session_created` | actor_id, method, trusted_device (boolean), timestamp | Track new sessions |
| `auth.session_expired` | actor_id, session_duration_seconds, last_activity, timestamp | Track session timeouts |
| `auth.password_reset` | actor_id, timestamp | Track password resets |

### 15.2 Account Lifecycle Events

| Event | Fields | Purpose |
|-------|--------|---------|
| `user.account_setup_started` | invitation_id, email, timestamp | Track when a user begins account setup |
| `user.account_setup_completed` | actor_id, invitation_id, 2fa_method, timestamp | Track successful account creation |
| `user.account_setup_failed` | invitation_id, failure_reason (expired_link, used_link, invalid_link), timestamp | Track setup failures by reason |
-->

---

## 16. Security Requirements

<!-- 
INSTRUCTION: Document security requirements SPECIFIC to this feature that go beyond
the operational security rules in Section 12.2 (NFR Security).

Section 12.2 covers "what the rules are" (password policy, session timeout, OTP expiry).
This section covers "how the system must be built securely" — architectural security
controls, threat mitigations, and hardening requirements.

For each requirement:
- Reference the security finding ID if it originated from a security review
- Specify the category (e.g., Input Validation, Authorization, Token Security)
- Provide actionable implementation guidance — not just "be secure"
- State the severity (HIGH / MEDIUM / LOW) based on business impact
- If a requirement is deferred, add it to Section 2 (Out of Scope) with justification

Reference PRD-00 for platform-wide security requirements (API standards, HTTP headers,
IDOR prevention, etc.). Only include requirements here that are SPECIFIC to this feature
or that override/extend the global standards.

Categories to consider:
- **Input Validation & Sanitization**: XSS, injection, content field handling
- **Authorization & Access Control**: Object-level auth, permission enforcement
- **Token & Session Security**: Token generation, binding, storage, revocation
- **Data Protection**: PII handling, encryption, masking, minimization
- **Rate Limiting & Abuse Prevention**: Brute-force, enumeration, flooding
- **File Security**: Upload validation, export controls, CSV injection
- **Financial Integrity**: Atomicity, locking, idempotency for monetary operations
- **Audit & Monitoring**: Security-specific events, anomaly detection
-->

### 16.1 {Security Category}

| Requirement | Severity | Details | Ref |
|---|---|---|---|
| {Requirement title} | {HIGH/MEDIUM/LOW} | {Actionable implementation details} | {Finding ID or "—"} |

<!-- EXAMPLE:
### 16.1 Token Security

| Requirement | Severity | Details | Ref |
|---|---|---|---|
| Trust token device binding | HIGH | Trust tokens must be bound to a device fingerprint (SHA-256 hash of user-agent string). If the fingerprint does not match during validation, the token is rejected and 2FA is required. | WA-06 |
| Trust token cryptographic strength | HIGH | Trust tokens must be generated using CSPRNG with at least 256 bits of entropy. Tokens stored in the database as SHA-256 hashes, not raw values. | SF-10 |
| Invitation token single-use | MEDIUM | Invitation tokens must be invalidated in the database immediately upon successful account creation. Generate tokens using CSPRNG with at least 256 bits of entropy. Store SHA-256 hashes in the database. | BL-03 |

### 16.2 Session Security

| Requirement | Severity | Details | Ref |
|---|---|---|---|
| Concurrent session limit | MEDIUM | Maximum 3 concurrent sessions per user. When the limit is reached, the oldest session is terminated. | WA-07 |
| Server-side session revocation | MEDIUM | On logout, the application must send a request to invalidate the session token server-side, ensuring it cannot be replayed. | BL-10 |

### 16.3 User Enumeration Prevention

| Requirement | Severity | Details | Ref |
|---|---|---|---|
| Generic login error messages | MEDIUM | Use a single generic error message for all failed login attempts regardless of whether the user exists: "Invalid email or password." Do not display the user's name until after successful authentication. | WA-08 |

### 16.4 Deferred Security Items

| Item | Severity | Deferred To | Rationale |
|---|---|---|---|
| Trusted device management UI | HIGH | Phase 2 | Users cannot currently view/revoke trusted devices. Mitigated by 30-day auto-expiry and invalidation on password change/2FA reset. |
-->
