# AUTH-01: Login & Two-Factor Authentication

| Field          | Value                                          |
| -------------- | ---------------------------------------------- |
| **Story ID**   | AUTH-01                                        |
| **Epic**       | Epic 1 — Authentication                       |
| **PRD Source** | PRD-01, UC-01 (Login) & UC-02 (2FA)           |
| **Status**     | Draft                                          |

---

## 1. Context / User Story / Use Case

A returning user enters their email and password on the login page to access the WalaPlus Client Portal. Upon successful credential validation, they are redirected to a Two-Factor Authentication (2FA) verification step. Depending on their configured 2FA method (SMS or Authenticator App), they must enter a 6-digit verification code to complete sign-in. Users may optionally trust their device for 30 days to skip 2FA on subsequent logins.

### User Stories

| ID      | User Story                                                                                                      |
|---------|-----------------------------------------------------------------------------------------------------------------|
| US-01.1 | As a portal user, I want to sign in with my email and password so that I can access the portal.                 |
| US-01.2 | As a portal user, I want to toggle password visibility so that I can verify what I'm typing.                    |
| US-01.3 | As a portal user, I want a "Forgot Password?" link on the login page so I can reset my password if I forget it. |
| US-01.4 | As a portal user without an account, I want a "Contact Admin" link so I can request access.                     |
| US-02.1 | As a portal user, I want to verify my identity via SMS code so that my account is secure.                       |
| US-02.2 | As a portal user, I want to verify my identity via Authenticator App so that I have a more secure 2FA method.   |
| US-02.3 | As a portal user, I want to trust my device for 30 days so that I don't have to enter a 2FA code every time.    |
| US-02.4 | As a portal user, I want to go back to the login page from the 2FA screen if I need to change my credentials.   |
| US-02.5 | As a portal user who lost my 2FA device, I want a "Reset your 2FA" link so I can regain access.                 |
| US-02.6 | As a portal user, I want to resend the SMS verification code if I didn't receive it so that I can complete login.|

---

## 2. Pre-conditions

- User has an existing account in the system (created via the Account Setup / Invitation flow — AUTH-03).
- User has a configured 2FA method (SMS or Authenticator App).
- User is not currently authenticated (no active session).
- User's account is not permanently locked or disabled.

---

## 3. Acceptance Criteria

### Login

| ID       | Criteria |
|----------|----------|
| AC-01.1  | **Given** a user enters a valid email and password, **When** they click "Sign In", **Then** they are redirected to the 2FA verification page. |
| AC-01.2  | **Given** a user enters an invalid email or password, **When** they click "Sign In", **Then** an error message is displayed and they remain on the login page. |
| AC-01.3  | **Given** a user clicks the password visibility toggle, **When** the password is hidden, **Then** it becomes visible (and vice versa). |
| AC-01.4  | **Given** a user is on the login page, **When** they click "Forgot Password?", **Then** they are navigated to the forgot password page. |
| AC-01.5  | **Given** a user is on the login page, **When** they click "Contact Admin", **Then** they are navigated to the contact admin page. |

### Two-Factor Authentication

| ID       | Criteria |
|----------|----------|
| AC-02.1  | **Given** the user's 2FA method is SMS, **When** the 2FA page loads, **Then** a code is sent to their masked phone number (e.g., `+966 5X XXX XX89`). |
| AC-02.2  | **Given** the user's 2FA method is Authenticator App, **When** the 2FA page loads, **Then** they are prompted to enter the code from their app. |
| AC-02.3  | **Given** the user enters all 6 digits correctly, **When** they click "Verify & Sign In", **Then** they are redirected to the dashboard. |
| AC-02.4  | **Given** the user enters an incorrect OTP, **When** they click "Verify & Sign In", **Then** an error message is displayed and the inputs are cleared. |
| AC-02.5  | **Given** the user checks "Trust this device for 30 days", **When** they successfully verify, **Then** they are not prompted for 2FA on this device for 30 days. |
| AC-02.6  | **Given** the OTP input receives a pasted 6-digit code, **When** the paste event fires, **Then** all 6 fields are populated and the verify button becomes enabled. |
| AC-02.7  | **Given** each digit field, **When** a non-numeric character is entered, **Then** it is rejected (only digits 0-9 allowed). |
| AC-02.8  | **Given** the user's 2FA method is SMS, **When** the resend cooldown (30s) expires, **Then** the "Resend code" link becomes active and the user can request a new SMS OTP. |
| AC-02.9  | **Given** the user enters an expired SMS OTP (after 5 minutes), **When** they click "Verify & Sign In", **Then** the same error message as an invalid OTP is displayed (no distinction between wrong and expired for security). |
| AC-02.10 | **Given** the user's 2FA method is Authenticator App, **When** they enter an expired or incorrect TOTP code, **Then** the same generic error message as an invalid SMS OTP is displayed (no distinction between wrong, expired, or out-of-sync for security). |
| AC-02.11 | **Given** the user's 2FA method is Authenticator App, **When** the 2FA page loads, **Then** no "Resend code" link is shown. |

---

## 4. Business Rules

| ID   | Rule |
|------|------|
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

---

## 5. Field Validations

### Login Form

| Field         | Type     | Required | Validation                        |
|---------------|----------|----------|-----------------------------------|
| Email Address | email    | Yes      | Valid email format (contains `@`) |
| Password      | password | Yes      | Non-empty                         |

### OTP Input (2FA)

| Field          | Type | Required | Validation                            |
|----------------|------|----------|---------------------------------------|
| OTP (6 digits) | text | Yes      | Exactly 6 digits, numeric only (0-9)  |
|                |      |          | Auto-focus next field on digit entry   |
|                |      |          | Backspace moves to previous field      |
|                |      |          | Paste support for full 6-digit code    |

---

## 6. Edge Cases / Error States

### Login

| State/Edge Case                          | Expected Behavior |
|------------------------------------------|-------------------|
| Empty email field                        | Browser validation prevents submission |
| Empty password field                     | Browser validation prevents submission |
| Temporary lockout (1st: 5 failures)      | Show error: "Your account has been temporarily locked due to too many failed login attempts. Please try again in 15 minutes." Countdown timer shown. Counter resets after 15 minutes. |
| Temporary lockout (2nd: 5 more failures) | Show error: "Your account has been temporarily locked. Please try again in 60 minutes." Countdown timer shown. Counter resets after 60 minutes. |
| Permanent lockout (3rd: 5 more failures) | Show error: "Your account has been locked. Please contact your administrator to unlock your account." With "Contact Admin" link. |
| Account disabled by admin                | Show account disabled message with contact admin link |

### Two-Factor Authentication

| State/Edge Case                              | Expected Behavior |
|----------------------------------------------|-------------------|
| SMS not received                             | User clicks "Reset your 2FA" link or uses "Resend code" after 30s cooldown |
| OTP expired (5 min for SMS)                  | Show same error as invalid OTP (no distinction for security). User can resend code. |
| SMS resend cooldown (30s)                    | "Resend code" link disabled with countdown timer. Becomes active after 30 seconds. |
| Paste 6-digit code                           | All fields populated, verify button enabled automatically |
| Enter non-numeric character                  | Character rejected, field remains empty |
| Backspace on empty field                     | Focus moves to previous field |
| User navigates back to login                 | 2FA session is invalidated, user must re-enter credentials |
| Authenticator App code expired/incorrect     | Show same generic error as invalid SMS OTP (no distinction for security) |
| Authenticator App code rotation              | Codes follow TOTP standard (30-second rotation). Server accepts current code ±1 step for clock drift. |
| Resend option for Authenticator App          | No "Resend code" link shown. User is prompted to check their authenticator app for the latest code. |
| OTP failed attempts (5 failures)             | Progressive lockout applied: 1st = 15 min, 2nd = 60 min, 3rd = admin unlock. Counter is independent from login step. Error message shown inline on the 2FA page. |

---

## 7. Flow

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

---

## 8. Technical Requirements

| Requirement                    | Target                           |
|--------------------------------|----------------------------------|
| Login page load time           | < 2 seconds                      |
| OTP delivery (SMS)             | < 30 seconds                     |
| 2FA verification response      | < 1 second                       |
| Concurrent users               | 500+ simultaneous users          |
| API response time              | < 500ms for standard operations  |

---

## 9. Security Requirements

| Requirement                              | Details |
|------------------------------------------|---------|
| Password storage                         | Bcrypt or Argon2 hashing, never stored in plaintext |
| OTP expiration                           | 5 minutes for SMS OTP. Authenticator App codes follow the TOTP standard (30-second rotation, server accepts ±1 step for clock drift). |
| Failed attempts lockout                  | Progressive lockout: 5 failures → 15 min, 5 more → 60 min, 5 more → permanent (admin intervention). Login and 2FA have independent counters. |
| Session token                            | Secure, HttpOnly, SameSite cookies |
| Trusted device token                     | Expires after 30 days. On expiry, user is silently re-prompted for 2FA on next login (can re-trust). Invalidated on: password change, 2FA reset, account disabled by admin, or admin unlock after permanent lockout. Explicit logout does not invalidate trust. No trusted device management UI in Phase 1. |
| Session invalidation on security events  | On password change or 2FA reset, all active sessions except the current one are terminated immediately. |
| 2FA is mandatory                         | No user can access the portal without completing 2FA |
| OTP rate limiting                        | SMS: Maximum 20 OTPs per phone number per day. After limit: "Daily SMS limit reached. Please try again tomorrow or use an alternative method." Email: No daily cap. |
| Data encryption                          | TLS 1.2+ in transit; AES-256 at rest |

---

## 10. Data Requirements

All events carry `product = client_portal`. Audit log schema follows PRD-00, Section 9.

| Event                    | Fields | Purpose |
|--------------------------|--------|---------|
| `auth.login_success`    | actor_id, method (email_password), device_info, ip_address, timestamp | Track successful logins |
| `auth.login_failure`    | method, failure_reason (invalid_credentials, account_locked, account_disabled), device_info, ip_address, timestamp | Track failed login attempts |
| `auth.otp_sent`         | actor_id (if known), channel (sms), purpose (login_2fa), timestamp | Track OTP delivery |
| `auth.otp_verified`     | actor_id, channel, purpose, outcome (success, failure, expired), attempts_count, timestamp | Track OTP verification results |
| `auth.lockout`          | actor_id (if known), trigger (otp_failures, login_failures), lockout_duration_minutes, timestamp | Track account lockouts |
| `auth.session_created`  | actor_id, method, trusted_device (boolean), timestamp | Track new sessions |

---

## 11. UI Requirements

### Pages

| Page                      | File Path              |
|---------------------------|------------------------|
| Login                     | `auth/login.html`      |
| Two-Factor Authentication | `auth/two-factor.html` |

### Localization

- Both pages must support English and Arabic.
- Full RTL layout when Arabic is selected.
- Phone number display: masked format (e.g., `+966 5X XXX XX89`).

### Accessibility

| Requirement         | Details |
|---------------------|---------|
| OTP input           | Auto-focus, paste support, keyboard navigation between fields |
| Password toggle     | Keyboard accessible, `aria-label` for screen readers |
| Error messages      | Associated with form fields via `aria-describedby` |

### Design Reference

- Font: Poppins (Google Fonts)
- Primary color: Green (`#00CE8B`)
- Icon library: Lucide Icons
- WCAG 2.1 Level AA compliance
- Minimum 4.5:1 color contrast ratio for text
