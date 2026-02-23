# AUTH-02: Forgot Password

| Field          | Value                                          |
| -------------- | ---------------------------------------------- |
| **Story ID**   | AUTH-02                                        |
| **Epic**       | Epic 1 — Authentication                       |
| **PRD Source** | PRD-01, UC-03 (Forgot Password)               |
| **Status**     | Draft                                          |

---

## 1. Context / User Story / Use Case

A user who cannot remember their password initiates a self-service reset by entering their email. The system sends a 6-digit OTP to their email. After OTP verification, the user creates a new password with real-time strength indication. Upon success, they are auto-redirected to the login page. This is a 3-step wizard flow.

### User Stories

| ID      | User Story |
|---------|------------|
| US-03.1 | As a portal user, I want to request a password reset by entering my email so that I receive a verification code. |
| US-03.2 | As a portal user, I want to enter the 6-digit OTP sent to my email to verify my identity. |
| US-03.3 | As a portal user, I want to create a new password with a strength indicator so I can set a strong password. |
| US-03.4 | As a portal user, I want to be redirected to login after a successful password reset. |
| US-03.5 | As a portal user, I want to resend the OTP if I didn't receive it. |
| US-03.6 | As a portal user, I want to receive an email with my OTP code so that I can verify my identity and reset my password. |

---

## 2. Pre-conditions

- User has an existing account in the system.
- User is not currently authenticated (accessing from the login page).
- User's account is not permanently locked or disabled.

---

## 3. Acceptance Criteria

| ID      | Criteria |
|---------|----------|
| AC-03.1 | **Given** a user enters a valid email, **When** they click "Send Verification Code", **Then** they proceed to the OTP step and the email is displayed. |
| AC-03.2 | **Given** a user enters an invalid email (no `@`), **When** they click "Send Verification Code", **Then** an error message "Please enter a valid email address" is shown. |
| AC-03.3 | **Given** a user is on the OTP step, **When** the resend timer reaches 0, **Then** the "Resend code" link becomes clickable. |
| AC-03.4 | **Given** a user enters a valid OTP, **When** they click "Verify", **Then** they proceed to the password creation step. |
| AC-03.5 | **Given** a user enters a new password, **When** the password does not meet all requirements (minimum 8 characters, at least one uppercase letter, one lowercase letter, one number, and one special character), **Then** unmet requirements are visually indicated and submission is blocked until all criteria are satisfied. |
| AC-03.6 | **Given** a user enters a new password and confirmation, **When** the passwords don't match, **Then** an error "Passwords do not match" is displayed. |
| AC-03.7 | **Given** a user successfully resets their password, **When** the success screen appears, **Then** they are auto-redirected to login after 5 seconds. |
| AC-03.8 | **Given** any step of the forgot password flow, **When** the user clicks "Back to Login", **Then** they return to the login page. |
| AC-03.9 | **Given** a user submits a valid email, **When** the system processes the request, **Then** an OTP email is sent using the `reset-password-otp` template containing a 6-digit code valid for 5 minutes. |

---

## 4. Business Rules

| ID    | Rule |
|-------|------|
| BR-01 | For security, when a user submits an email that does not exist in the system, show the same "code sent" message (do not reveal whether the email exists). |
| BR-02 | OTP is valid for 5 minutes from the time of sending. |
| BR-03 | Resend cooldown is 30 seconds between OTP requests. |
| BR-04 | On successful password reset, all trusted device tokens are invalidated (2FA required on all devices). |
| BR-05 | On successful password reset, all active sessions except the current one are terminated immediately. |
| BR-06 | Progressive lockout after 5 consecutive OTP failures. Escalation: 1st = 15 min, 2nd = 60 min, 3rd = account locked. Counter is independent from login/2FA steps. |
| BR-07 | Counter and escalation tier fully reset on successful OTP verification. |

---

## 5. Field Validations

### Step 1: Email

| Field         | Type  | Required | Validation                        |
|---------------|-------|----------|-----------------------------------|
| Email Address | email | Yes      | Valid email format (contains `@`) |

### Step 2: OTP

| Field          | Type | Required | Validation                            |
|----------------|------|----------|---------------------------------------|
| OTP (6 digits) | text | Yes      | Exactly 6 digits, numeric only (0-9)  |
|                |      |          | Auto-focus next field on digit entry   |
|                |      |          | Backspace moves to previous field      |
|                |      |          | Paste support for full 6-digit code    |

### Step 3: New Password

| Field            | Type     | Required | Validation |
|------------------|----------|----------|------------|
| New Password     | password | Yes      | Minimum 8 characters |
|                  |          |          | At least one uppercase letter (A-Z) |
|                  |          |          | At least one lowercase letter (a-z) |
|                  |          |          | At least one number (0-9) |
|                  |          |          | At least one special character (@, #, $, !, %, &, *) |
| Confirm Password | password | Yes      | Must exactly match New Password |

---

## 6. Edge Cases / Error States

| State/Edge Case                   | Expected Behavior |
|-----------------------------------|-------------------|
| Email not found in system         | For security, show same "code sent" message (do not reveal if email exists) |
| OTP expired (5 min)               | Show error message, allow resend |
| Resend cooldown active (30s)      | "Resend" link disabled with countdown timer |
| Browser closed mid-flow           | User must restart from step 1 |
| Password strength: 0 criteria met | Shows "Password strength" (neutral, no bar) |
| Password strength: 1–2 criteria   | Shows "Weak password" (red bar, 33%) |
| Password strength: 3–4 criteria   | Shows "Medium password" (yellow/orange bar, 66%) |
| Password strength: 5 criteria met | Shows "Strong password" (green bar, 100%) |
| OTP failed attempts (5 failures)  | Progressive lockout: 1st = 15 min, 2nd = 60 min, 3rd = admin unlock. Counter is independent from other steps. Error shown inline on the OTP step. |

---

## 7. Flow

```mermaid
flowchart TD
    S1[Step 1: Enter Email] --> S1A[Click Send Verification Code]
    S1A --> S1B{Email valid?}
    S1B -- No --> S1C[Show error message]
    S1C --> S1
    S1B -- Yes --> S1D["System sends OTP email<br/>(template: reset-password-otp)"]
    S1D --> S1E["User receives email with 6-digit OTP<br/>(valid for 5 minutes)"]
    S1E --> S2[Step 2: Verify OTP]
    S2 --> S2A[Enter 6-digit code from email]
    S2A --> S2B{Timer active?}
    S2B -- Yes --> S2C["Resend in Xs (disabled)"]
    S2B -- No --> S2D["Resend code (enabled)"]
    S2A --> S2E{OTP valid?}
    S2E -- No --> S2F[Show error]
    S2F --> S2
    S2E -- Yes --> S3[Step 3: Create New Password]
    S3 --> S3A[Enter new password + confirm password]
    S3A --> S3B{Password meets all 5 criteria?}
    S3B -- No --> S3C[Show unmet requirements, block submission]
    S3C --> S3
    S3B -- Yes --> S3D{Passwords match?}
    S3D -- No --> S3E["Show error: Passwords do not match"]
    S3E --> S3
    S3D -- Yes --> S3F[Show Success]
    S3F --> S3G[Auto-redirect to Login in 5s]
```

---

## 8. Technical Requirements

| Requirement                     | Target                            |
|---------------------------------|-----------------------------------|
| OTP delivery (email)            | < 15 seconds                      |
| Password strength calculation   | Real-time (< 50ms per keystroke)  |
| Page load time                  | < 2 seconds                       |
| API response time               | < 500ms for standard operations   |

---

## 9. Security Requirements

| Requirement                          | Details |
|--------------------------------------|---------|
| Do not reveal account existence      | Same message whether email exists or not |
| OTP expiration                       | 5 minutes |
| Password storage                     | Bcrypt or Argon2 hashing, never stored in plaintext |
| Progressive lockout on OTP           | 5 failures → 15 min, 5 more → 60 min, 5 more → permanent. Independent counter from other steps. |
| Session invalidation on password reset | All active sessions except current are terminated |
| Trusted device invalidation         | All trusted device tokens invalidated on password reset |
| Data encryption                      | TLS 1.2+ in transit; AES-256 at rest |

---

## 10. Data Requirements

All events carry `product = client_portal`. Audit log schema follows PRD-00, Section 9.

| Event                  | Fields | Purpose |
|------------------------|--------|---------|
| `auth.otp_sent`       | actor_id (if known), channel (email), purpose (forgot_password), timestamp | Track OTP delivery |
| `auth.otp_verified`   | actor_id, channel (email), purpose (forgot_password), outcome (success, failure, expired), attempts_count, timestamp | Track OTP verification |
| `auth.lockout`        | actor_id (if known), trigger (otp_failures), lockout_duration_minutes, timestamp | Track lockouts |
| `auth.password_reset` | actor_id, timestamp | Track password resets |

---

## 11. UI Requirements

### Pages

| Page             | File Path                    |
|------------------|------------------------------|
| Forgot Password  | `auth/forgot-password.html`  |

### Email Template

| Template              | File Path                            | Description |
|-----------------------|--------------------------------------|-------------|
| Password Reset OTP    | `auth/emails/reset-password-otp.html` | Contains 6-digit OTP, valid for 5 minutes |

### Localization

- Page and email template must support English and Arabic.
- Full RTL layout when Arabic is selected.
- Email language determined by user preference (or system default).

### Accessibility

| Requirement         | Details |
|---------------------|---------|
| OTP input           | Auto-focus, paste support, keyboard navigation between fields |
| Password toggle     | Keyboard accessible, `aria-label` for screen readers |
| Stepper navigation  | Step indicators must have ARIA roles |
| Error messages      | Associated with form fields via `aria-describedby` |

### Design Reference

- Font: Poppins (Google Fonts)
- Primary color: Green (`#00CE8B`)
- Icon library: Lucide Icons
- WCAG 2.1 Level AA compliance
- Minimum 4.5:1 color contrast ratio for text
