# AUTH-04: Reset 2FA

| Field          | Value                                          |
| -------------- | ---------------------------------------------- |
| **Story ID**   | AUTH-04                                        |
| **Epic**       | Epic 1 — Authentication                       |
| **PRD Source** | PRD-01, UC-05 (Reset 2FA)                     |
| **Status**     | Draft                                          |

---

## 1. Context / User Story / Use Case

A user who has lost access to their 2FA device (phone lost, authenticator app reset, etc.) initiates a self-service 2FA reset. The system verifies their identity via email OTP, then allows them to configure a new 2FA method (Authenticator App or SMS). This is a 3-step wizard flow accessible from the 2FA verification page during login.

### User Stories

| ID      | User Story |
|---------|------------|
| US-05.1 | As a portal user, I want to enter my email to start the 2FA reset process. |
| US-05.2 | As a portal user, I want to verify my identity via email OTP before resetting my 2FA. |
| US-05.3 | As a portal user, I want to choose a new 2FA method and configure it. |
| US-05.4 | As a portal user, I want to be redirected to login after successfully resetting my 2FA. |
| US-05.5 | As a portal user, I want to receive an email with my OTP code so that I can verify my identity and reset my 2FA method. |

---

## 2. Pre-conditions

- User has an existing account with a previously configured 2FA method.
- User has lost access to their current 2FA device.
- User is not currently authenticated.
- User's account is not permanently locked or disabled.

---

## 3. Acceptance Criteria

| ID      | Criteria |
|---------|----------|
| AC-05.1 | **Given** a user enters their email, **When** they click "Send Verification Code", **Then** an OTP is sent and they proceed to step 2. |
| AC-05.2 | **Given** a valid email OTP, **When** they verify, **Then** they proceed to step 3 to choose a new 2FA method. |
| AC-05.3 | **Given** the user selects Authenticator App, **When** they scan the QR and enter the 6-digit code, **Then** 2FA is reset and success is shown. |
| AC-05.4 | **Given** the user selects SMS, **When** they enter their phone, receive the code, and verify, **Then** 2FA is reset and success is shown. |
| AC-05.5 | **Given** a successful 2FA reset, **When** the success screen appears, **Then** the user is auto-redirected to login after 5 seconds. |
| AC-05.6 | **Given** a user submits a valid email, **When** the system processes the request, **Then** an OTP email is sent using the `reset-2fa-otp` template containing a 6-digit code valid for 5 minutes and a security warning. |

---

## 4. Business Rules

| ID    | Rule |
|-------|------|
| BR-01 | On successful 2FA reset, all trusted device tokens are invalidated (2FA required on all devices). |
| BR-02 | On successful 2FA reset, all active sessions except the current one are terminated immediately. |
| BR-03 | Email OTP is valid for 5 minutes. |
| BR-04 | Email OTP resend cooldown is 30 seconds. |
| BR-05 | SMS OTP (for new SMS 2FA setup) is valid for 5 minutes with 30-second resend cooldown. |
| BR-06 | Progressive lockout on OTP failures: 5 failures → 15 min, 5 more → 60 min, 5 more → admin unlock. Counter is independent from other steps. |

---

## 5. Field Validations

### Step 1: Email

| Field         | Type  | Required | Validation                        |
|---------------|-------|----------|-----------------------------------|
| Email Address | email | Yes      | Valid email format (contains `@`) |

### Step 2: Email OTP

| Field          | Type | Required | Validation |
|----------------|------|----------|------------|
| OTP (6 digits) | text | Yes      | Exactly 6 digits, numeric only (0-9) |
|                |      |          | Auto-focus next field on digit entry |
|                |      |          | Backspace moves to previous field |
|                |      |          | Paste support for full 6-digit code |

### Step 3: SMS Phone Number (if SMS method selected)

| Field        | Type | Required | Validation |
|--------------|------|----------|------------|
| Phone Prefix | text | Yes      | Country code format (`+966`), cannot be changed |
| Phone Number | text | Yes      | Non-empty, 9 characters |

### Step 3: SMS/Authenticator OTP

| Field          | Type | Required | Validation |
|----------------|------|----------|------------|
| OTP (6 digits) | text | Yes      | Exactly 6 digits, numeric only (0-9) |
|                |      |          | Auto-focus next field on digit entry |
|                |      |          | Backspace moves to previous field |
|                |      |          | Paste support for full 6-digit code |

---

## 6. Edge Cases / Error States

| State/Edge Case                     | Expected Behavior |
|-------------------------------------|-------------------|
| Email OTP expired (5 min)           | Show error message, allow resend |
| Email OTP resend cooldown (30s)     | "Resend" link disabled with countdown timer |
| SMS OTP expired (5 min)             | Show error message, allow resend |
| SMS OTP resend cooldown (30s)       | "Resend" link disabled with countdown timer |
| OTP failed attempts (5 failures)    | Progressive lockout: 1st = 15 min, 2nd = 60 min, 3rd = admin unlock. Error shown inline on the OTP step. |
| Browser closed mid-flow             | User must restart from step 1 |

---

## 7. Flow

```mermaid
flowchart TD
    R1[Step 1: Enter Email] --> R1A[Click Send Verification Code]
    R1A --> R1B{Email valid?}
    R1B -- No --> R1C[Show error]
    R1C --> R1
    R1B -- Yes --> R1D["System sends OTP email<br/>(template: reset-2fa-otp)<br/>Includes security warning"]
    R1D --> R1E["User receives email with 6-digit OTP<br/>(valid for 5 minutes)"]
    R1E --> R2[Step 2: Verify Email OTP]

    R2 --> R2A[Enter 6-digit code]
    R2A --> R2B{OTP valid?}
    R2B -- No --> R2C[Show error]
    R2C --> R2
    R2B -- Yes --> R3[Step 3: Choose & Setup New 2FA Method]

    R3 --> R3A{Select method}
    R3A -- Authenticator App --> R3B[Scan QR code]
    R3B --> R3C[Enter 6-digit code]
    R3A -- SMS --> R3D[Enter phone number]
    R3D --> R3E[Receive SMS OTP]
    R3E --> R3F[Enter 6-digit code]

    R3C --> R3G{Verified?}
    R3F --> R3G
    R3G -- Yes --> R3H[Success screen]
    R3H --> R3I[Auto-redirect to Login in 5s]
```

---

## 8. Technical Requirements

| Requirement              | Target |
|--------------------------|--------|
| OTP delivery (email)     | < 15 seconds |
| OTP delivery (SMS)       | < 30 seconds |
| Page load time           | < 2 seconds |
| API response time        | < 500ms for standard operations |

---

## 9. Security Requirements

| Requirement                             | Details |
|-----------------------------------------|---------|
| OTP expiration                          | 5 minutes for both email and SMS OTP |
| Progressive lockout on OTP              | 5 failures → 15 min, 5 more → 60 min, 5 more → permanent. Independent counter. |
| Trusted device invalidation             | All trusted device tokens invalidated on 2FA reset |
| Session invalidation on 2FA reset       | All active sessions except the current one are terminated |
| OTP rate limiting                       | SMS: Maximum 20 OTPs per phone number per day |
| Data encryption                         | TLS 1.2+ in transit; AES-256 at rest |
| 2FA reset OTP email includes security warning | Email must contain a security warning about the reset action |

---

## 10. Data Requirements

All events carry `product = client_portal`. Audit log schema follows PRD-00, Section 9.

| Event                | Fields | Purpose |
|----------------------|--------|---------|
| `auth.otp_sent`     | actor_id (if known), channel (email, sms), purpose (reset_2fa), timestamp | Track OTP delivery |
| `auth.otp_verified` | actor_id, channel, purpose (reset_2fa), outcome (success, failure, expired), attempts_count, timestamp | Track OTP verification |
| `auth.lockout`      | actor_id (if known), trigger (otp_failures), lockout_duration_minutes, timestamp | Track lockouts |
| `auth.2fa_reset`    | actor_id, old_method, new_method, timestamp | Track 2FA method changes |

---

## 11. UI Requirements

### Pages

| Page       | File Path              |
|------------|------------------------|
| Reset 2FA  | `auth/reset-2fa.html`  |

### Email Template

| Template         | File Path                            | Description |
|------------------|--------------------------------------|-------------|
| Reset 2FA OTP    | `auth/emails/reset-2fa-otp.html`     | 6-digit OTP, valid for 5 minutes, security warning |

### Localization

- Page and email template must support English and Arabic.
- Full RTL layout when Arabic is selected.
- Email language determined by user preference.
- Phone prefix default: `+966` (Saudi Arabia).

### Accessibility

| Requirement         | Details |
|---------------------|---------|
| Stepper navigation  | Keyboard accessible, step indicators must have ARIA roles |
| OTP input           | Auto-focus, paste support, keyboard navigation between fields |
| Error messages      | Associated with form fields via `aria-describedby` |

### Design Reference

- Font: Poppins (Google Fonts)
- Primary color: Green (`#00CE8B`)
- Icon library: Lucide Icons
- WCAG 2.1 Level AA compliance
- Minimum 4.5:1 color contrast ratio for text
