# AUTH-03: Account Setup (Invitation-Based)

| Field          | Value                                          |
| -------------- | ---------------------------------------------- |
| **Story ID**   | AUTH-03                                        |
| **Epic**       | Epic 1 — Authentication                       |
| **PRD Source** | PRD-01, UC-04 (Account Setup)                 |
| **Status**     | Draft                                          |

---

## 1. Context / User Story / Use Case

A new user receives an invitation email from a company admin containing a "Set Up Your Account" button. Clicking the link leads to a 4-step setup wizard: (1) Welcome — confirming the invited email, (2) Personal Details — entering first and last name, (3) Password Creation — setting a secure password, and (4) 2FA Setup — choosing and configuring either Authenticator App or SMS. Upon completion, the user receives a confirmation email and is auto-redirected to the dashboard. The system must also handle invalid invitation states (expired, already used, invalid/tampered links).

### User Stories

| ID       | User Story |
|----------|------------|
| US-04.1  | As an invited user, I want to see a welcome screen confirming my invited email so I know the invitation is for me. |
| US-04.2  | As an invited user, I want to enter my first and last name to complete my profile. |
| US-04.3  | As an invited user, I want to create a password with validation rules clearly displayed. |
| US-04.4  | As an invited user, I want to choose a 2FA method (Authenticator App or SMS) and set it up. |
| US-04.5  | As an invited user, I want to see a success screen and be redirected to the dashboard. |
| US-04.6  | As an invited user with an expired link, I want to see an error page explaining the link has expired and how to get a new one. |
| US-04.7  | As an invited user with an already-used link, I want to see a message telling me the account is already set up. |
| US-04.8  | As an invited user with an invalid link, I want to see a security notice and a way to contact admin. |
| US-04.9  | As an invited user, I want to receive an invitation email with a clear "Set Up Your Account" button so that I can start my account setup. |
| US-04.10 | As a new user who completed setup, I want to receive a confirmation email with my account details so that I have a record of my account activation. |

---

## 2. Pre-conditions

- Admin has sent an invitation to the user's email address.
- Invitation link has not been used before.
- Invitation link has not expired (valid for 30 days).
- User does not have an existing account in the system.

---

## 3. Acceptance Criteria

| ID       | Criteria |
|----------|----------|
| AC-04.1  | **Given** a valid invitation link, **When** the page loads, **Then** the welcome step is shown with the invited email displayed. |
| AC-04.2  | **Given** step 2 (details), **When** first name or last name is empty and the user clicks "Continue", **Then** validation errors are shown on the empty fields. |
| AC-04.3  | **Given** step 3 (password), **When** the user types a password, **Then** the strength indicator updates in real-time (Weak/Medium/Strong). |
| AC-04.4  | **Given** step 4 (2FA), **When** the user selects "Authenticator App", **Then** a QR code is shown and they must enter the 6-digit code to verify. |
| AC-04.5  | **Given** step 4 (2FA), **When** the user selects "SMS", **Then** they must enter their phone number and verify the SMS OTP. |
| AC-04.6  | **Given** the 2FA is verified, **When** the success screen appears, **Then** the user is auto-redirected to the dashboard after 5 seconds. |
| AC-04.7  | **Given** an expired invitation link, **When** the page loads, **Then** the expired invitation error is shown with details (email, sent date, expired date) and a "Request New Invitation" button. |
| AC-04.8  | **Given** an already-used invitation link, **When** the page loads, **Then** the "Already Used" error is shown with a "Go to Login" button. |
| AC-04.9  | **Given** an invalid invitation link, **When** the page loads, **Then** the "Invalid Link" error is shown with a security notice and contact info. |
| AC-04.10 | **Given** the SMS OTP step, **When** the resend timer (30s) expires, **Then** the "Resend code" link becomes active. |
| AC-04.11 | **Given** an admin invites a new user, **When** the invitation is created, **Then** the system sends an invitation email using the `invitation` template with a "Set Up Your Account" CTA button linking to the setup flow. |
| AC-04.12 | **Given** a user completes all 4 setup steps and 2FA is verified, **When** the account is successfully created, **Then** the system sends a confirmation email using the `account-setup-complete` template containing the user's email, organization, 2FA method, and setup date. |
| AC-04.13 | **Given** step 3 (password) of account setup, **When** the user's password does not meet all requirements (minimum 8 characters, at least one uppercase letter, one lowercase letter, one number, and one special character), **Then** unmet requirements are visually indicated and submission is blocked until all criteria are satisfied. |

---

## 4. Business Rules

| ID    | Rule |
|-------|------|
| BR-01 | Invitation links are one-time use. Once an account is created, the link cannot be reused. |
| BR-02 | Invitation links expire after 30 days from the date sent. |
| BR-03 | If the browser is closed mid-setup, the invitation link remains valid and can be re-used to restart setup (if not yet completed). |
| BR-04 | The invitation system must generate a unique `invitation_id` that is consistent across all products (Admin Panel, Client Portal, Mobile App) for end-to-end conversion tracking. |
| BR-05 | Progressive lockout on SMS OTP failures during 2FA setup: 5 failures → 15 min, 5 more → 60 min, 5 more → admin unlock. Counter is independent from other steps. |
| BR-06 | SMS OTP resend cooldown is 30 seconds. |
| BR-07 | SMS OTP is valid for 5 minutes. |

---

## 5. Field Validations

### Step 2: Personal Details

| Field      | Type | Required | Validation                          |
|------------|------|----------|-------------------------------------|
| First Name | text | Yes      | Non-empty, max length 20 characters |
| Last Name  | text | Yes      | Non-empty, max length 20 characters |

### Step 3: Password

| Field            | Type     | Required | Validation |
|------------------|----------|----------|------------|
| New Password     | password | Yes      | Minimum 8 characters |
|                  |          |          | At least one uppercase letter (A-Z) |
|                  |          |          | At least one lowercase letter (a-z) |
|                  |          |          | At least one number (0-9) |
|                  |          |          | At least one special character (@, #, $, !, %, &, *) |
| Confirm Password | password | Yes      | Must exactly match New Password |

### Step 4: 2FA — SMS Phone Number

| Field        | Type | Required | Validation |
|--------------|------|----------|------------|
| Phone Prefix | text | Yes      | Country code format (`+966`), cannot be changed |
| Phone Number | text | Yes      | Non-empty, 9 characters |

### Step 4: 2FA — OTP

| Field          | Type | Required | Validation |
|----------------|------|----------|------------|
| OTP (6 digits) | text | Yes      | Exactly 6 digits, numeric only (0-9) |
|                |      |          | Auto-focus next field on digit entry |
|                |      |          | Backspace moves to previous field |
|                |      |          | Paste support for full 6-digit code |

---

## 6. Edge Cases / Error States

### Invitation Link States

| State/Edge Case                    | Expected Behavior |
|------------------------------------|-------------------|
| Valid invitation link              | Show 4-step setup wizard |
| Expired invitation link            | Show "Invitation Link Expired" with details (email, sent date, expired date) and "Request New Invitation" button |
| Already-used invitation link       | Show "Invitation Already Used" with email, account created date, and "Go to Login" button |
| Invalid/tampered invitation link   | Show "Invalid Invitation Link" with security notice and contact admin info |

### Setup Wizard

| State/Edge Case                    | Expected Behavior |
|------------------------------------|-------------------|
| Browser closed mid-setup           | Invitation link remains valid (can be re-used if not completed) |
| SMS resend during 2FA setup        | 30-second cooldown, then resend becomes active |
| Phone number field empty           | Alert: "Please enter your mobile number" |
| SMS OTP failed attempts (5)        | Progressive lockout: 1st = 15 min, 2nd = 60 min, 3rd = admin unlock. Error shown inline on 2FA setup step. |
| Password strength: 0 criteria met  | Shows "Password strength" (neutral, no bar) |
| Password strength: 1–2 criteria    | Shows "Weak password" (red bar, 33%) |
| Password strength: 3–4 criteria    | Shows "Medium password" (yellow/orange bar, 66%) |
| Password strength: 5 criteria met  | Shows "Strong password" (green bar, 100%) |

---

## 7. Flow

```mermaid
flowchart TD
    ADMIN["Admin sends invitation"] --> SYS_EMAIL["System sends invitation email<br/>(template: invitation)"]
    SYS_EMAIL --> USER_EMAIL["User receives email with<br/>Set Up Your Account CTA"]
    USER_EMAIL --> START["User clicks CTA →<br/>Redirected to Setup Account page"]
    START --> CHECK{Invitation status?}

    CHECK -- Valid --> STEP1[Step 1: Welcome]
    CHECK -- Expired --> ERR_EXP["Error: Invitation Link Expired<br/>Shows email, sent date, expired date"]
    CHECK -- Already Used --> ERR_USED["Error: Invitation Already Used<br/>Shows email, account created date"]
    CHECK -- Invalid --> ERR_INV["Error: Invalid Invitation Link<br/>Security notice + support email"]

    ERR_EXP --> ERR_EXP_A["Request New Invitation / Back to Login"]
    ERR_USED --> ERR_USED_A["Go to Login / Contact Admin"]
    ERR_INV --> ERR_INV_A["Contact Admin / Back to Login"]

    STEP1 --> STEP1A["Shows invited email"]
    STEP1A --> STEP1B["Click Get Started"]
    STEP1B --> STEP2[Step 2: Your Details]

    STEP2 --> STEP2A[Enter first name + last name]
    STEP2A --> STEP2B{Fields valid?}
    STEP2B -- No --> STEP2C[Show validation errors]
    STEP2C --> STEP2
    STEP2B -- Yes --> STEP3[Step 3: Create Password]

    STEP3 --> STEP3A["Enter password (strength indicator)"]
    STEP3A --> STEP3B[Enter confirm password]
    STEP3B --> STEP3C{Passwords match & all criteria met?}
    STEP3C -- No --> STEP3D[Show error]
    STEP3D --> STEP3
    STEP3C -- Yes --> STEP4[Step 4: Setup 2FA]

    STEP4 --> STEP4A{Choose method}
    STEP4A -- Authenticator App --> STEP4B[Scan QR code]
    STEP4B --> STEP4C[Enter 6-digit code]
    STEP4A -- SMS --> STEP4D["Enter phone number (+966)"]
    STEP4D --> STEP4E[Click Send Verification Code]
    STEP4E --> STEP4F[Enter 6-digit SMS code]

    STEP4C --> STEP4G{Verified?}
    STEP4F --> STEP4G
    STEP4G -- Yes --> SUCCESS[Success screen]
    SUCCESS --> SYS_CONFIRM["System sends confirmation email<br/>(template: account-setup-complete)<br/>Contains: email, org, 2FA method, date"]
    SYS_CONFIRM --> REDIRECT[Auto-redirect to Dashboard in 5s]
```

---

## 8. Technical Requirements

| Requirement                     | Target |
|---------------------------------|--------|
| Page load time                  | < 2 seconds |
| OTP delivery (SMS)              | < 30 seconds |
| OTP delivery (email)            | < 15 seconds |
| Password strength calculation   | Real-time (< 50ms per keystroke) |
| API response time               | < 500ms for standard operations |

---

## 9. Security Requirements

| Requirement                        | Details |
|------------------------------------|---------|
| Invitation link                    | One-time use, expires after 30 days |
| Password storage                   | Bcrypt or Argon2 hashing, never stored in plaintext |
| OTP expiration                     | 5 minutes for SMS OTP. Authenticator App follows TOTP standard (30-second rotation, ±1 step drift). |
| Progressive lockout on SMS OTP     | 5 failures → 15 min, 5 more → 60 min, 5 more → permanent. Independent counter. |
| OTP rate limiting                  | SMS: Maximum 20 OTPs per phone number per day. |
| Session token                      | Secure, HttpOnly, SameSite cookies |
| Data encryption                    | TLS 1.2+ in transit; AES-256 at rest |

---

## 10. Data Requirements

All events carry `product = client_portal`. Audit log schema follows PRD-00, Section 9.

| Event                              | Fields | Purpose |
|------------------------------------|--------|---------|
| `user.account_setup_started`       | invitation_id, email, timestamp | Track when a user begins account setup |
| `user.account_setup_completed`     | actor_id, invitation_id, 2fa_method, timestamp | Track successful account creation |
| `user.account_setup_failed`        | invitation_id, failure_reason (expired_link, used_link, invalid_link), timestamp | Track setup failures by reason |
| `auth.otp_sent`                    | actor_id (if known), channel (sms), purpose (account_setup), timestamp | Track OTP delivery during setup |
| `auth.otp_verified`               | actor_id, channel, purpose (account_setup), outcome (success, failure, expired), attempts_count, timestamp | Track OTP verification during setup |
| `auth.lockout`                     | actor_id (if known), trigger (otp_failures), lockout_duration_minutes, timestamp | Track lockouts during setup |

### Shared Invitation ID

The invitation system must generate a unique `invitation_id` consistent across all products (Admin Panel, Client Portal, Mobile App) to enable end-to-end invitation-to-registration conversion tracking.

---

## 11. UI Requirements

### Pages

| Page           | File Path                    |
|----------------|------------------------------|
| Account Setup  | `auth/setup-account.html`    |

### Email Templates

| Template                 | File Path                                    | Description |
|--------------------------|----------------------------------------------|-------------|
| Invitation               | `auth/emails/invitation.html`                | "Set Up Your Account" CTA, expires in 30 days |
| Account Setup Complete   | `auth/emails/account-setup-complete.html`    | Account summary: email, org, 2FA method, date |

### Localization

- Setup page and both email templates must support English and Arabic.
- Full RTL layout when Arabic is selected.
- Email language determined by user preference (or system default for new users).
- Phone prefix default: `+966` (Saudi Arabia).

### Accessibility

| Requirement         | Details |
|---------------------|---------|
| Stepper navigation  | Keyboard accessible, step indicators must have ARIA roles |
| OTP input           | Auto-focus, paste support, keyboard navigation between fields |
| Password toggle     | Keyboard accessible, `aria-label` for screen readers |
| Error messages      | Associated with form fields via `aria-describedby` |

### Design Reference

- Font: Poppins (Google Fonts)
- Primary color: Green (`#00CE8B`)
- Icon library: Lucide Icons
- WCAG 2.1 Level AA compliance
- Minimum 4.5:1 color contrast ratio for text

> **Note**: The feature flag panels visible in the HTML file (e.g., invitation status toggle) are for design review purposes only. They represent conditional logic that will be implemented as part of the application flow, not as user-facing feature flags.
