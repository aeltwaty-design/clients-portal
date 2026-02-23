<!-- 
╔══════════════════════════════════════════════════════════════════════╗
║  TEMPLATE: User Story ({STORY-ID})                                  ║
║  Purpose: Implementation-ready story derived from a feature PRD     ║
║                                                                     ║
║  INSTRUCTIONS FOR AI AGENT (Cursor):                               ║
║  - This story is a FOCUSED SLICE of a feature PRD                  ║
║  - It should cover ONE logical unit of work (1 page, 1 flow, or   ║
║    1 tightly-coupled set of interactions)                          ║
║  - INCLUDE ALL DETAILS from the PRD that apply to this story.      ║
║    Stories must be fully self-contained — a developer should be    ║
║    able to implement from the story alone WITHOUT reading the PRD. ║
║    • Write acceptance criteria inline (not "See PRD-01 §6")        ║
║    • Include full validation tables (not "See PRD-01 §10.N")       ║
║    • List all business rules, edge cases, and error messages       ║
║    • Include all audit events with full field lists                 ║
║  - The Definition of Done checklist is MANDATORY — it defines when ║
║    the story can be marked as complete                             ║
║  - Replace all {PLACEHOLDER} values with actual content            ║
║  - Remove all <!-- instruction comments --> before finalizing      ║
╚══════════════════════════════════════════════════════════════════════╝
-->

# {STORY-ID}: {Story Title}

| Field          | Value                                          |
| -------------- | ---------------------------------------------- |
| **Story ID**   | {STORY-ID}                                     |
| **Epic**       | {Epic # — Epic Name}                          |
| **PRD Source** | {PRD-XX, UC-XX (Use Case Name) & UC-XX (Use Case Name)} |
| **Status**     | {Draft / Ready / In Progress / Done}           |

<!-- EXAMPLE:
| **Story ID**   | AUTH-01                                        |
| **Epic**       | Epic 1 — Authentication                       |
| **PRD Source** | PRD-01, UC-01 (Login) & UC-02 (2FA)           |
| **Status**     | Draft                                          |
-->

---

## 1. Context / User Story / Use Case

<!-- 
INSTRUCTION: Write 1-2 paragraphs summarizing what this story covers.
This is the "elevator pitch" for the developer — they should understand 
the user's goal, the scope, and the key interactions after reading this.
Do not repeat the full PRD overview; focus on what THIS STORY delivers.
-->

{Paragraph describing what the user does, why, and the key interactions involved in this story's scope.}

### User Stories

<!-- INSTRUCTION: List ONLY the user stories from the PRD that are IN SCOPE for this story. Reference by ID. -->

| ID        | User Story                                              |
|-----------|---------------------------------------------------------|
| US-{XX.X} | As a {role}, I want to {action} so that {benefit}.      |

<!-- EXAMPLE:
A returning user enters their email and password on the login page to access the WalaPlus Client Portal. Upon successful credential validation, they are redirected to a Two-Factor Authentication (2FA) verification step. Depending on their configured 2FA method (SMS or Authenticator App), they must enter a 6-digit verification code to complete sign-in. Users may optionally trust their device for 30 days to skip 2FA on subsequent logins.

### User Stories

| ID      | User Story |
|---------|------------|
| US-01.1 | As a portal user, I want to sign in with my email and password so that I can access the portal. |
| US-01.2 | As a portal user, I want to toggle password visibility so that I can verify what I'm typing. |
| US-01.3 | As a portal user, I want a "Forgot Password?" link on the login page so I can reset my password if I forget it. |
| US-01.4 | As a portal user without an account, I want a "Contact Admin" link so I can request access. |
| US-02.1 | As a portal user, I want to verify my identity via SMS code so that my account is secure. |
| US-02.2 | As a portal user, I want to verify my identity via Authenticator App so that I have a more secure 2FA method. |
| US-02.3 | As a portal user, I want to trust my device for 30 days so that I don't have to enter a 2FA code every time. |
| US-02.4 | As a portal user, I want to go back to the login page from the 2FA screen if I need to change my credentials. |
| US-02.5 | As a portal user who lost my 2FA device, I want a "Reset your 2FA" link so I can regain access. |
| US-02.6 | As a portal user, I want to resend the SMS verification code if I didn't receive it so that I can complete login. |
-->

---

## 2. Pre-conditions

<!-- 
INSTRUCTION: List what must be TRUE before this story's functionality can be used.
Include:
- User state (authenticated? role? account status?)
- System state (what modules must be deployed?)
- Data prerequisites (what records must exist?)
- Dependent stories (which stories must be completed first?)
-->

- {Precondition 1}
- {Precondition 2}
- {Precondition 3}

<!-- EXAMPLE:
- User has an existing account in the system (created via the Account Setup / Invitation flow — AUTH-03).
- User has a configured 2FA method (SMS or Authenticator App).
- User is not currently authenticated (no active session).
- User's account is not permanently locked or disabled.
-->

---

## 3. Acceptance Criteria

<!-- 
INSTRUCTION: 
Include ALL acceptance criteria inline. Group them by functional area.
Each criterion must use Given/When/Then format.
Do NOT reference the PRD — write the full criteria here so the story is self-contained.
-->

### {Group Name}

| ID          | Criteria                                                 |
|-------------|----------------------------------------------------------|
| AC-{XX.X}   | **Given** {precondition}, **When** {action}, **Then** {result}. |

<!-- EXAMPLE:
### Login

| ID      | Criteria |
|---------|----------|
| AC-1.1  | **Given** the login page loads, **When** rendered, **Then** it shows email input, password input with toggle, "Remember Me" checkbox, "Forgot Password?" link, and Submit button. |
| AC-1.2  | **Given** the user enters valid credentials, **When** "Login" is clicked, **Then** the user is redirected to the 2FA verification step. |
-->

---

## 4. Business Rules

<!-- 
INSTRUCTION: List ALL business logic rules that apply to this story's scope.
Include rules from the PRD inline — do not reference the PRD.
Use sequential IDs: BR-01, BR-02, etc.
-->

| ID    | Rule                                                       |
|-------|------------------------------------------------------------|
| BR-01 | {Rule description}                                         |

<!-- EXAMPLE:
| BR-01 | 2FA is mandatory on every login attempt. No user can access the portal without completing 2FA. |
| BR-02 | If the user has previously checked "Trust this device for 30 days" and no password change has occurred, the 2FA step is automatically skipped. |
| BR-03 | First login on a new/untrusted device → 2FA required. |
| BR-04 | Same device within 30 days with active trust → 2FA skipped. |
| BR-05 | Password changed or 2FA reset → all trusted device tokens are invalidated, 2FA required again on all devices. |
| BR-06 | Account disabled by admin or admin unlock after permanent lockout → all trusted device tokens are invalidated. |
| BR-07 | Explicit logout does NOT invalidate the trusted device token. |
| BR-08 | Progressive lockout after 5 consecutive failed attempts per authentication step (login and 2FA are independent counters). Escalation: 1st lockout = 15 min, 2nd lockout = 60 min, 3rd lockout = account locked (requires admin intervention). |
| BR-09 | Counter and escalation tier fully reset on successful completion of the step. |
| BR-10 | After lockout duration expires, only the attempt counter resets (tier is preserved and continues escalating on subsequent failures). |
| BR-11 | On password change or 2FA reset, all active sessions except the current one are terminated immediately. |
-->

---

## 5. Field Validations

<!-- 
INSTRUCTION: 
Include the FULL validation table for every form/input in this story's scope.
Do not reference the PRD — write the complete rules here.
If no input fields exist, write: "No input fields in this story's scope."
-->

### {Form Name}

| Field         | Type     | Required | Validation                        |
|---------------|----------|----------|-----------------------------------|
| {Field Name}  | {type}   | {Y/N}    | {Rules}                           |

<!-- EXAMPLE:
### Login Form

| Field    | Type     | Required | Validation                        |
|----------|----------|----------|-----------------------------------|
| Email    | email    | Yes      | Valid email format                |
| Password | password | Yes      | Non-empty                         |
-->

---

## 6. Edge Cases / Error States

<!-- 
INSTRUCTION: List ALL edge cases that apply to this story's scope.
Include every scenario from the PRD inline, plus any implementation-specific edge cases.
-->

### {Area Name}

| State/Edge Case                   | Expected Behavior                          |
|-----------------------------------|--------------------------------------------|
| {Scenario}                        | {Exact behavior}                           |

### Confirmation Dialogs

<!-- INSTRUCTION: Include only if this story involves confirmation dialogs. Otherwise remove this sub-section. -->

| Action         | Title          | Body                      | Buttons               |
|----------------|----------------|---------------------------|------------------------|
| {Action}       | {Title}        | {Exact text}              | {Btn 1} / {Btn 2}     |

<!-- EXAMPLE:
### Login

| State/Edge Case                          | Expected Behavior |
|------------------------------------------|-------------------|
| Empty email field                        | Browser validation prevents submission |
| Empty password field                     | Browser validation prevents submission |
| Temporary lockout (1st: 5 failures)      | Show error: "Your account has been temporarily locked due to too many failed login attempts. Please try again in 15 minutes." Countdown timer shown. Counter resets after 15 minutes. |
| Temporary lockout (2nd: 5 more failures) | Show error: "Your account has been temporarily locked. Please try again in 60 minutes." Countdown timer shown. |
| Permanent lockout (3rd: 5 more failures) | Show error: "Your account has been locked. Please contact your administrator to unlock your account." With "Contact Admin" link. |
| Account disabled by admin                | Show account disabled message with contact admin link |

### Two-Factor Authentication

| State/Edge Case                        | Expected Behavior |
|----------------------------------------|-------------------|
| SMS not received                       | User clicks "Reset your 2FA" link or uses "Resend code" after 30s cooldown |
| OTP expired (5 min for SMS)            | Show same error as invalid OTP (no distinction for security). User can resend code. |
| Paste 6-digit code                     | All fields populated, verify button enabled automatically |
| Enter non-numeric character            | Character rejected, field remains empty |
| Backspace on empty field               | Focus moves to previous field |
| User navigates back to login           | 2FA session is invalidated, user must re-enter credentials |
| OTP failed attempts (5 failures)       | Progressive lockout. Error message shown inline on the 2FA page. |
-->

---

## 7. Error Messages

<!-- 
INSTRUCTION: List EVERY error/success/warning message the user can encounter 
within this story's scope. Include the exact Arabic text and display type.
Extract messages from acceptance criteria, edge cases, and validation rules.
-->

| Trigger                    | Display Type          | Arabic Text                           |
|----------------------------|-----------------------|---------------------------------------|
| {When this happens}        | {toast/inline/dialog} | {Exact Arabic text}                   |

<!-- EXAMPLE:
| Successful login           | toast (success)       | تم تسجيل الدخول بنجاح                 |
| Invalid credentials        | inline (error)        | البريد الإلكتروني أو كلمة المرور غير صحيحة |
| Account locked (15 min)    | inline (error)        | تم قفل حسابك مؤقتاً. حاول مرة أخرى بعد 15 دقيقة |
-->

---

## 8. Flow

<!-- 
INSTRUCTION: Include a text-based or Mermaid flow for this story.
Describe the complete user flow inline — do not reference the PRD.
-->

```
{Page/Feature} Load
  → {Step 1}
  → {Step 2}
  → {Step 3}

User Actions:
  → {Action} → {Result}
```

---

## 9. Technical Requirements

<!-- 
INSTRUCTION: List all performance and technical targets for this story.
Include both story-specific and applicable global targets from PRD-00.
-->

| Requirement                | Target                           |
|----------------------------|----------------------------------|
| {Metric}                   | {Target}                         |

<!-- EXAMPLE:
| Login page load time           | < 2 seconds                      |
| OTP delivery (SMS)             | < 30 seconds                     |
| 2FA verification response      | < 1 second                       |
| Concurrent users               | 500+ simultaneous users          |
| API response time              | < 500ms for standard operations  |
-->

---

## 10. Security Requirements

<!-- 
INSTRUCTION: List all security requirements for this story.
Include both story-specific and applicable platform-wide requirements.
-->

| Requirement                          | Details                          |
|--------------------------------------|----------------------------------|
| {Security requirement}               | {Details}                        |

<!-- EXAMPLE:
| Password storage                     | Bcrypt or Argon2 hashing, never stored in plaintext |
| OTP expiration                       | 5 minutes for SMS OTP. Authenticator App codes follow TOTP standard (30-second rotation, ±1 step drift). |
| Failed attempts lockout              | Progressive lockout: 5 failures → 15 min, 5 more → 60 min, 5 more → permanent. Login and 2FA have independent counters. |
| Session token                        | Secure, HttpOnly, SameSite cookies |
| Trusted device token                 | Expires after 30 days. Invalidated on: password change, 2FA reset, account disabled by admin. Explicit logout does not invalidate trust. |
| 2FA is mandatory                     | No user can access the portal without completing 2FA |
| OTP rate limiting                    | SMS: Max 20 OTPs per phone number per day. Email: No daily cap. |
| Data encryption                      | TLS 1.2+ in transit; AES-256 at rest |
-->

---

## 11. Data Requirements

<!-- 
INSTRUCTION: List ALL audit events this story must emit with complete field lists.
All events carry `product = admin_panel`. Include the full schema — do not reference the PRD.
-->

> All events carry `product = {product_name}`. Audit log schema follows PRD-00, Section 10.

| Event                     | Fields                                   | Purpose                       |
|---------------------------|------------------------------------------|-------------------------------|
| `{domain.event_name}`    | {fields}                                 | {Purpose}                     |

<!-- EXAMPLE:
> All events carry `product = client_portal`. Audit log schema follows PRD-00, Section 9.

| Event                    | Fields | Purpose |
|--------------------------|--------|---------|
| `auth.login_success`    | actor_id, method (email_password), device_info, ip_address, timestamp | Track successful logins |
| `auth.login_failure`    | method, failure_reason (invalid_credentials, account_locked, account_disabled), device_info, ip_address, timestamp | Track failed login attempts |
| `auth.otp_sent`         | actor_id (if known), channel (sms), purpose (login_2fa), timestamp | Track OTP delivery |
| `auth.otp_verified`     | actor_id, channel, purpose, outcome (success, failure, expired), attempts_count, timestamp | Track OTP verification results |
| `auth.lockout`          | actor_id (if known), trigger (otp_failures, login_failures), lockout_duration_minutes, timestamp | Track account lockouts |
| `auth.session_created`  | actor_id, method, trusted_device (boolean), timestamp | Track new sessions |
-->

---

## 12. UI Requirements

<!-- 
INSTRUCTION: List all UI elements, their layout, and visual specifications.
Include localization notes and accessibility requirements inline.
-->

| Element | Details |
|---------|---------|
| {Element name} | {Visual specification} |

<!-- EXAMPLE:
| Reference file | `auth/login.html` |
| Page header | Title + action buttons |
| Localization | Full AR (RTL) and EN (LTR) support |
| Accessibility | WCAG 2.1 Level AA; keyboard navigation; ARIA labels |
-->

---

## 13. Definition of Done

<!-- 
INSTRUCTION: This checklist defines when the story is COMPLETE.
The story CANNOT be moved to "Done" until ALL applicable items are verified.

Customization rules:
- Remove items that don't apply to this story (e.g., remove "Email templates" 
  if the story has no emails) — but add a comment noting why it was removed
- Add story-specific items if needed (e.g., "Migration script tested" for data stories)
- The team should review and agree on this checklist BEFORE development begins
- QA uses this checklist as the final verification gate

Platform selection:
- Check the application type in project-context.mdc to determine the platform
- WEB (Admin Portal, Client Portal): Use items marked [WEB]
- MOBILE (Mobile App): Use items marked [MOBILE]
- Items with no marker apply to ALL platforms
- Remove the [WEB]/[MOBILE] markers and the items that don't apply — keep only the 
  items for the current platform in the final story
-->

### Implementation

- [ ] **UI implemented** — All screens/pages match the design reference (Section 12)
- [ ] **Platform tested** — [WEB] Tested on desktop, tablet, and mobile viewports | [MOBILE] Tested on iOS 15+ and Android 10+ (API 29)
- [ ] **Validation rules** — Client-side and server-side validation implemented per Section 5
- [ ] **Edge cases handled** — All scenarios from Section 6 are covered
- [ ] **Error messages** — All messages from Section 7 display correctly with exact Arabic/English copy
- [ ] **Business rules** — All rules from Section 4 are enforced

### Quality

- [ ] **Acceptance criteria** — All ACs from Section 3 pass (manual or automated test)
- [ ] **Localization (EN)** — All UI text displays correctly in English (LTR)
- [ ] **Localization (AR + RTL)** — All UI text displays correctly in Arabic with full RTL layout
- [ ] **Accessibility** — Screen reader support, semantic labels, and focus management verified
- [ ] **Offline behavior** — App/portal behaves gracefully when connectivity is lost mid-action
- [ ] **Cross-browser** — [WEB] Tested on Chrome, Firefox, Safari, Edge (per PRD-00, Section 6.4)
- [ ] **Screen sizes** — [MOBILE] Tested on small (375pt, e.g., iPhone SE / Galaxy A14), standard (393pt, e.g., iPhone 15 / Galaxy S24), and large (430pt, e.g., iPhone 16 Pro Max / Galaxy S24 Ultra) screen widths
- [ ] **Smooth performance** — [WEB] Page load within targets from Section 9 | [MOBILE] Animations and transitions run at 60fps on target devices

### Infrastructure

- [ ] **Data events** — All analytics events and audit logs from Section 11 are emitting correctly with required fields
- [ ] **Security** — All requirements from Section 10 are implemented and verified
- [ ] **Performance** — Response times meet targets from Section 9

### Process

- [ ] **Code review** — PR reviewed and approved by at least one team member
- [ ] **QA sign-off** — QA team has verified the story against all above criteria
