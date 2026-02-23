# PRD-00: WalaPlus Client Portal — Generic Product Requirements Document

| Field           | Value                              |
| --------------- | ---------------------------------- |
| **Document ID** | PRD-00                             |
| **Version**     | 1.2                                |
| **Date**        | February 19, 2026                  |
| **Status**      | Draft                              |
| **Author**      | WalaPlus Product Team              |
| **Audience**    | Business Team, Developers, QC Team |

---

## 1. Project Vision & Purpose

WalaPlus Client Portal is a web-based platform that enables corporate clients to manage employee rewards, loyalty points, and exclusive offers. The portal serves as the primary interface for company administrators to:

- Manage employees and their family accounts
- Grant and track loyalty points
- Create and manage exclusive company offers with retail partners
- Monitor engagement through reports and dashboards
- Configure company settings and security policies
- Integrate with external systems via APIs

This project is a **full rebuild** of the existing WalaPlus Client Portal, aiming to deliver a modern, accessible, and bilingual (English + Arabic) experience for corporate clients operating in the Saudi market.

---

## 2. Target Audience

### Primary Users

| User Type       | Description                                                                                            |
| --------------- | ------------------------------------------------------------------------------------------------------ |
| **Super Admin** | Full access to all portal features. Manages employees, offers, points, settings, and reports.          |
| **Admin**       | Limited access based on assigned role. May manage specific sections (e.g., offers only, reports only). |

### Secondary Users

| User Type             | Description                                                                 |
|-----------------------|-----------------------------------------------------------------------------|
| **Employee**          | End-user who benefits from offers and points. Does not access this portal directly (uses the mobile app). |
| **Family Member**     | Extended benefit recipient linked to an employee account. Does not access this portal directly. |

---

## 3. High-Level Feature Map

The following is a complete list of all features/modules in the WalaPlus Client Portal. Each feature will have its own dedicated PRD document with detailed requirements.

| #  | Module                    | Description                                                       | PRD Reference      |
|----|---------------------------|-------------------------------------------------------------------|---------------------|
| 1  | **Authentication**        | Login, 2FA, password management, account setup, session management | PRD-01             |
| 2  | **Company Special Offers**| Create, manage, and track exclusive offers for employees           | PRD-02             |
| 3  | **Dashboard (Homepage)**  | Overview of company KPIs, balance, operations, and quick actions   | PRD-03 (future)    |
| 4  | **User Management**       | Employee management, family accounts, and invitations (consolidated) | PRD-04           |
| 5  | ~~Family Accounts~~       | ~~Manage family members linked to employee accounts~~              | Consolidated into PRD-04 |
| 6  | **Departments**           | Create and manage organizational departments                       | PRD-06 (future)    |
| 7  | ~~Invitations~~           | ~~Send and manage portal user invitations~~                        | Consolidated into PRD-04 |
| 8  | **Points & Wallet**       | Grant points, charge points, wallet management, transaction history| PRD-08 (future)    |
| 9  | **Rewards & Requests**    | Create rewards catalog, manage reward requests                     | PRD-09 (future)    |
| 10 | **Reports**               | Users, engagement, transactions, points, departments, offers       | PRD-10 (future)    |
| 11 | **Settings**              | Company, points, rewards, roles, security, notifications, portal users | PRD-11 (future)|
| 12 | **API Integration**       | API documentation, logs, integration management                    | PRD-12 (future)    |
| 13 | **Notifications**         | In-app notification center and notification preferences            | PRD-13 (future)    |
| 14 | **Profile & Password**    | User profile management and password change                        | PRD-14 (future)    |
| 15 | **Activity Log**          | Audit trail of actions performed on the portal                     | PRD-15 (future)    |
| 16 | **BravoPlus**             | Sub-product: peer-to-peer recognition and rewards platform         | PRD-16 (future)    |

---

## 4. Global Actors & Roles

### Role Definitions

| Role            | Description                                                                                            |
| --------------- | ------------------------------------------------------------------------------------------------------ |
| **Super Admin** | Full access to all portal features and settings. Can manage other portal users and assign roles.       |
| **Admin**       | Limited access based on assigned role. May manage specific sections (e.g., offers only, reports only). |

### Role-Permission Matrix (High-Level)

> **Phase 1 Scope**: Only the Super Admin role is implemented in Phase 1. The Admin role and granular permissions will be defined in a dedicated ACL/Roles module (future PRD).

| Feature              | Super Admin |
| -------------------- | :---------: |
| Dashboard            |    Full     |
| Employee Management  |    Full     |
| Company Offers       |    Full     |
| Points & Wallet      |    Full     |
| Reports              |    Full     |
| Settings             |    Full     |
| Roles & Portal Users |    Full     |
| API Integration      |    Full     |

---

## 5. Localization

### Supported Languages

| Language | Code  | Direction |
|----------|-------|-----------|
| English  | en    | LTR       |
| Arabic   | ar    | RTL       |

### Localization Requirements

- All UI labels, messages, error texts, and notifications must support both English and Arabic.
- Content fields (e.g., offer names, descriptions, store names) must have separate Arabic and English inputs.
- The portal must fully support RTL layout when Arabic is selected.
- Language preference is stored per user and persists across sessions.
- Email templates must support both languages (language determined by user preference).
- Date formats must adapt to locale:
  - **Arabic (date only)**: `20 يوليو 2025` — **Arabic (date + time)**: `20 يوليو 2025، 08:30 م`
  - **English (date only)**: `25.07.2026` — **English (date + time)**: `25.07.2026, 08:30 AM`
  - Context determines whether to show date only or date + time.
- Currency is Saudi Riyal (SAR) across all languages.

---

## 6. Global Non-Functional Requirements

### 6.1 Performance

| Metric                          | Target                         |
|---------------------------------|--------------------------------|
| Page load time                  | < 3 seconds on 4G connection   |
| API response time               | < 500ms for standard operations|
| OTP delivery (email/SMS)        | < 30 seconds                   |
| Concurrent users                | Support 500+ simultaneous users|

### 6.2 Security

> **Note:** This section defines the platform-wide security baseline for the Client Portal. All feature PRDs (PRD-01 through PRD-16) inherit these requirements and may add module-specific security rules in their own security sections. Finding IDs (WA-XX, SF-XX, BL-XX) reference the formal security review document.

#### 6.2.1 Authentication & Session

| Requirement                | Details                                                               |
| -------------------------- | --------------------------------------------------------------------- |
| Authentication             | Email + password with mandatory 2FA (SMS or Authenticator App)        |
| Session timeout            | 30 minutes of inactivity                                              |
| Password policy            | Minimum 8 characters, uppercase, lowercase, number, special character |
| Trusted device             | Optional "Trust this device for 30 days" during 2FA. Token bound to device fingerprint (SHA-256 of user-agent). CSPRNG 256-bit entropy. Stored as SHA-256 hash in DB; raw token only in HttpOnly/Secure/SameSite=Strict cookie. (WA-06, SF-10) |
| OTP expiration             | 5 minutes (applies to both Email and SMS channels)                    |
| Invitation link expiration | 30 days for portal account setup invitations (PRD-01). Employee invitations (PRD-04) have admin-configurable expiry dates. |
| Data encryption            | TLS 1.2+ in transit; AES-256 at rest                                  |
| IP masking                 | Partial IP display in session info (e.g., `192.168.1.***`)            |
| Session revocation         | Explicit logout must invalidate session token server-side. Client-side clearing alone is insufficient. (BL-10) |
| Concurrent sessions        | Max 2 sessions per portal user. When limit is reached, oldest session is auto-terminated. (WA-07) |
| Re-authentication          | 2FA re-authentication (SMS OTP or Authenticator App) required before performing sensitive/destructive actions (e.g., bulk delete exceeding thresholds, role modifications). Password alone is NOT sufficient. (SF-20) |

#### 6.2.2 API & Transport Security

| Requirement                     | Details                                                               |
| ------------------------------- | --------------------------------------------------------------------- |
| API security standard           | OAuth 2.0 for authorization, JWT validation on every request, API gateway for external traffic, global rate limiting, input/output schema validation, mTLS for internal service communication. (SF-09) |
| CSRF protection                 | CSRF tokens (synchronizer token pattern) mandatory on all state-changing POST, PUT, and DELETE requests across all portal pages. (WA-04) |
| HTTP security headers           | All responses must include: `Strict-Transport-Security` (max-age=1yr, includeSubDomains, preload), `Content-Security-Policy` (strict, no unsafe-inline/eval), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`. (SF-14) |
| Entity identifiers              | UUIDs (v4) for all entities exposed via APIs or URLs. No sequential integers. Every API request must verify object-level authorization (user has permission to access the specific entity, not just the resource type). (WA-03) |

#### 6.2.3 Input/Output Security

| Requirement                     | Details                                                               |
| ------------------------------- | --------------------------------------------------------------------- |
| Input sanitization              | Server-side sanitization for all user-provided content (especially bilingual AR/EN fields with Unicode control characters). Context-aware output encoding for all dynamic content rendered in UI. (WA-01) |
| CSV injection prevention        | All CSV exports: prepend `'` to any cell value starting with `=`, `+`, `-`, or `@` to prevent formula execution in spreadsheet software. All CSV uploads: server-side parsing only, never execute embedded formulas. (WA-02) |
| File upload security            | Direct uploads only (`multipart/form-data`). URL-based fetching is disabled (SSRF prevention). Validate files using magic bytes, not just file extension. Process uploads in a sandboxed environment. (WA-05) |
| Server-side search & pagination | All search, filtering, and pagination must be performed server-side. The client must never receive the full dataset — only the subset needed for the current view. Target: < 500ms via API pagination. (WA-10) |

#### 6.2.4 Bulk Operations & Export Security

| Requirement                     | Details                                                               |
| ------------------------------- | --------------------------------------------------------------------- |
| Bulk operations rate limit      | Max 5 bulk operations per admin per hour. Counter resets at the top of each clock hour. Exceeding limit shows error. (BL-04) |
| Bulk operations thresholds      | Configurable per operation type (record count / point value). Exceeding a threshold triggers 2FA re-authentication + Slack alert to ops team. Threshold values TBD by ops team pre-production. (BL-04) |
| Bulk operations anomaly detection | Alert (Slack) on: 3x daily volume, >50% company employees affected, >50% wallet balance affected, first-time operation by actor, after-hours (outside 7AM–10PM AST), multi-company operations (3+ in 1 hour). (BL-04) |
| Maker-checker (deferred)        | Full dual-approval workflow deferred to Phase 2. Phase 1 mitigations: rate limits, thresholds, anomaly alerts, 2FA re-auth. (BL-04) |
| Export rate limit               | Max 10 exports per admin per hour. (WA-09) |
| Export watermarking             | All exported files include embedded metadata: admin name/email, timestamp, entity context. (WA-09) |
| Export audit                    | Every export logged with: actor_id, export_type, row_count, file_name, timestamp. (WA-09) |

#### 6.2.5 Data Protection & Compliance

| Requirement                     | Details                                                               |
| ------------------------------- | --------------------------------------------------------------------- |
| Token/invitation generation     | All tokens and invitation links generated using CSPRNG with at least 256 bits of entropy. Stored as SHA-256 hash in database; raw value only transmitted once (in email/SMS link). Strict single-use: invalidated immediately on acceptance or cancellation. (BL-03) |
| Financial operation atomicity   | All financial operations (point grants, withdrawals, redemptions) executed within atomic database transactions. Pessimistic or optimistic locking on wallet balances. Idempotency keys required on every wallet API request to prevent replays. (BL-02) |
| Draft data storage              | If draft/auto-save functionality is implemented, drafts must be stored server-side (associated with the user's session). The client stores only a draft reference ID, never the full draft data object. (BL-08) |
| KSA PDPL compliance             | Deferred to a dedicated compliance workstream (post-launch). Requires: formal gap analysis, consent management framework, data subject rights process, comprehensive data retention policy, and Data Protection Impact Assessment (DPIA). (SF-16) |

### 6.3 Accessibility

| Requirement                              | Details                                             |
|------------------------------------------|-----------------------------------------------------|
| WCAG compliance                          | WCAG 2.1 Level AA                                   |
| Keyboard navigation                      | All interactive elements must be keyboard-accessible |
| Screen reader support                    | Semantic HTML with ARIA labels where needed          |
| Color contrast                           | Minimum 4.5:1 ratio for text                        |

### 6.4 Browser & Device Support

| Browser         | Minimum Version |
|-----------------|-----------------|
| Chrome          | 90+             |
| Firefox         | 90+             |
| Safari          | 14+             |
| Edge            | 90+             |

| Device Type     | Support Level   |
|-----------------|-----------------|
| Desktop         | Full support    |
| Tablet          | Full support    |
| Mobile          | Responsive (read-optimized, not a primary use case) |

### 6.5 Design System

| Element          | Specification                              |
|------------------|--------------------------------------------|
| Font             | Poppins (Google Fonts)                     |
| Primary color    | Green (`#00CE8B` / CSS variable system)    |
| Secondary color  | Blue (CSS variable system)                 |
| Icon library     | Lucide Icons                               |
| Border radius    | Design token system (`--radius-*`)         |
| Shadows          | Design token system (`--shadow-*`)         |
| Theme support    | Client company logo per tenant (not full white-labeling) |

---

## 7. Client Branding

Each client company using the portal has their own branding configuration:

| Branding Element  | Customization Level                                                    |
| ----------------- | ---------------------------------------------------------------------- |
| **Company Logo**  | Displayed in the portal header. Uploaded per client during onboarding. |
| **Color Theme**   | Not customizable. Standard WalaPlus theme applies to all clients.      |
| **Portal Domain** | Shared portal domain. Client identified by login credentials.          |

> **Note**: This is not a white-label solution. The WalaPlus branding is always visible. The client logo appears alongside the WalaPlus logo in the header area.

---

## 8. Glossary

| Term                 | Definition                                                              |
| -------------------- | ----------------------------------------------------------------------- |
| **Portal**           | The WalaPlus Client Portal web application                              |
| **Client / Company** | The corporate customer using WalaPlus to manage employee benefits       |
| **Employee**         | A staff member of the client company who receives points and offers     |
| **Family Member**    | A person linked to an employee account who can also benefit from offers |
| **Points**           | Virtual currency granted by the company, redeemable for offers          |
| **Offer**            | A special discount or cashback provided by a retail partner             |
| **Retailer / Store** | A third-party merchant providing offers through the WalaPlus platform   |
| **2FA**              | Two-Factor Authentication (SMS code or Authenticator App)               |
| **OTP**              | One-Time Password — a 6-digit verification code sent via email or SMS   |
| **Invitation**       | An email-based invite sent to a new portal user to set up their account |
| **BravoPlus**        | A sub-product within WalaPlus for peer-to-peer employee recognition     |

---

## 9. Data Requirements

### 9.1 Audit Log Schema

All create, update, delete, login, logout, and export actions across the portal must be logged using the following shared audit log schema. This schema is consistent across all WalaPlus products (Admin Panel, Client Portal, Mobile App).

| Field | Type | Description |
|-------|------|-------------|
| event_id | string | Unique identifier for the audit event |
| timestamp | datetime | When the action occurred |
| product | string | Source product: `admin_panel`, `client_portal`, or `mobile_app` |
| actor_id | string | ID of the user who performed the action |
| actor_role | string | Role of the actor (e.g., `super_admin`) |
| action | string | Action type: `create`, `update`, `delete`, `login`, `logout`, `export` |
| target_entity_type | string | Entity affected (e.g., `offer`, `user`, `invitation`) |
| target_entity_id | string | ID of the affected entity |
| metadata | JSON | Action-specific details (e.g., changed fields, old/new values) |
| ip_address | string | IP address of the actor (masked in UI per Section 6.2) |
| device_info | string | Browser, OS, and device information |

> **Note**: The audit log UI and reporting are defined in PRD-15 (Activity Log, future). This section defines the data schema that must be captured from Phase 1 onward to ensure no audit data is lost.

---

## 10. Revision History

| Version | Date | Author | Summary |
|---------|------|--------|---------|
| 1.0 | February 2026 | WalaPlus Product Team | Initial release — platform-wide requirements, design system, localization, audit schema. |
| 1.2 | February 19, 2026 | WalaPlus Product Team | Security baseline expansion: §6.2 restructured into 5 sub-sections (Authentication & Session, API & Transport, Input/Output, Bulk Ops & Export, Data Protection). Added 16 platform-wide security requirements (CSRF, HTTP headers, UUIDs, SSRF, CSV injection, export controls, session revocation, re-auth, PDPL compliance, etc.). |
