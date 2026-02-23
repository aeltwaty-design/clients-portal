# PRD-01: Authentication — Product Requirements Document

| Field            | Value                                      |
|------------------|--------------------------------------------|
| **Document ID**  | PRD-01                                     |
| **Version**      | 1.2                                        |
| **Date**         | February 19, 2026                          |
| **Status**       | Draft                                      |
| **Author**       | WalaPlus Product Team                      |
| **Audience**     | Business Team, Developers, QC Team         |
| **Parent PRD**   | PRD-00 (Generic WalaPlus Client Portal)    |

---

## 1. Feature Overview & Objectives

### Overview

The Authentication module handles all identity verification, account provisioning, and session management for the WalaPlus Client Portal. It is the gateway to all other features — no user can access any portal functionality without passing through authentication.

### Objectives

- Provide a secure, frictionless login experience with mandatory Two-Factor Authentication (2FA).
- Enable new users to set up their accounts through an invitation-based flow.
- Allow users to self-service recover their password and reset their 2FA method.
- Manage session lifecycle including timeout and forced re-authentication.
- Deliver transactional emails for OTP delivery, invitations, and account confirmations.

> **2FA Policy**: Two-Factor Authentication is required on every login attempt. If the user has previously checked "Trust this device for 30 days" (and no password change has occurred), the 2FA step is automatically skipped. Specifically:
> - First login on a new/untrusted device → 2FA required
> - Same device within 30 days with active trust → 2FA skipped
> - Password changed or 2FA reset → all trusted device tokens are invalidated, 2FA required again on all devices
> - Account disabled by admin or admin unlock after permanent lockout → all trusted device tokens are invalidated

---

## 2. Actors & Roles

| Actor                    | Description                                                                                                                            |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| **Unauthenticated User** | A person who has not yet logged in. Can access: Login, Forgot Password, Reset 2FA, Contact Admin, Setup Account (via invitation link). |
| **Invited User**         | A person who received an invitation email and is setting up their account for the first time.                                          |
| **Authenticated User**   | A logged-in user with an active session. All authenticated users go through 2FA.                                                       |
| **System**               | The backend system responsible for sending OTPs, validating sessions, and managing invitation links.                                   |

### Out of Scope (Phase 1)

- Biometric authentication (fingerprint, face ID)
- Social login (Google, Apple, etc.)
- Admin role / granular permissions (deferred to Phase 2 ACL module)
- Trusted device management UI (view/revoke trusted devices)
- Password expiry / forced rotation policy
- Multi-tenant SSO / SAML / LDAP integration

---

## 3. Use Cases

### UC-01: Login

A returning user enters their email and password to access the portal. Upon successful credential validation, they are redirected to 2FA verification before gaining access.

### UC-02: Two-Factor Authentication (Login)

After successful login, the user must verify their identity using either an SMS code sent to their registered phone number or a code from their Authenticator App. The user can optionally trust the device for 30 days.

### UC-03: Forgot Password

A user who cannot remember their password initiates a self-service reset by entering their email. The system sends a 6-digit OTP to their email. After OTP verification, the user creates a new password.

### UC-04: Account Setup (Invitation-Based)

A new user receives an invitation email with a link to set up their account. The link leads to a 4-step wizard: Welcome, Personal Details, Password Creation, and 2FA Setup.

### UC-05: Reset 2FA

A user who has lost access to their 2FA device initiates a reset. The system verifies their identity via email OTP, then allows them to configure a new 2FA method (Authenticator App or SMS).

### UC-06: Session Expired

When a user's session times out (30 minutes of inactivity), they are redirected to a session-expired page showing session details and a link to sign in again.

### UC-07: Contact Admin

A user who doesn't have an account or needs help can submit a support request form with their name, email, company, request type, and message.

---

## 4. User Stories

### Login Flow

| ID      | User Story                                                                                                      |
|---------|-----------------------------------------------------------------------------------------------------------------|
| US-01.1 | As a portal user, I want to sign in with my email and password so that I can access the portal.                 |
| US-01.2 | As a portal user, I want to toggle password visibility so that I can verify what I'm typing.                    |
| US-01.3 | As a portal user, I want a "Forgot Password?" link on the login page so I can reset my password if I forget it. |
| US-01.4 | As a portal user without an account, I want a "Contact Admin" link so I can request access.                     |

### Two-Factor Authentication

| ID      | User Story                                                                                                    |
| ------- | ------------------------------------------------------------------------------------------------------------- |
| US-02.1 | As a portal user, I want to verify my identity via SMS code so that my account is secure.                     |
| US-02.2 | As a portal user, I want to verify my identity via Authenticator App so that I have a more secure 2FA method. |
| US-02.3 | As a portal user, I want to trust my device for 30 days so that I don't have to enter a 2FA code every time.  |
| US-02.4 | As a portal user, I want to go back to the login page from the 2FA screen if I need to change my credentials. |
| US-02.5 | As a portal user who lost my 2FA device, I want a "Reset your 2FA" link so I can regain access.               |
| US-02.6 | As a portal user, I want to resend the SMS verification code if I didn't receive it so that I can complete login. |

### Forgot Password

| ID      | User Story                                                                                                       |
| ------- | ---------------------------------------------------------------------------------------------------------------- |
| US-03.1 | As a portal user, I want to request a password reset by entering my email so that I receive a verification code. |
| US-03.2 | As a portal user, I want to enter the 6-digit OTP sent to my email to verify my identity.                        |
| US-03.3 | As a portal user, I want to create a new password with a strength indicator so I can set a strong password.      |
| US-03.4 | As a portal user, I want to be redirected to login after a successful password reset.                            |
| US-03.5 | As a portal user, I want to resend the OTP if I didn't receive it.                                               |
| US-03.6 | As a portal user, I want to receive an email with my OTP code so that I can verify my identity and reset my password. |

### Account Setup

| ID      | User Story                                                                                                                     |
| ------- | ------------------------------------------------------------------------------------------------------------------------------ |
| US-04.1 | As an invited user, I want to see a welcome screen confirming my invited email so I know the invitation is for me.             |
| US-04.2 | As an invited user, I want to enter my first and last name to complete my profile.                                             |
| US-04.3 | As an invited user, I want to create a password with validation rules clearly displayed.                                       |
| US-04.4 | As an invited user, I want to choose a 2FA method (Authenticator App or SMS) and set it up.                                    |
| US-04.5 | As an invited user, I want to see a success screen and be redirected to the dashboard.                                         |
| US-04.6 | As an invited user with an expired link, I want to see an error page explaining the link has expired and how to get a new one. |
| US-04.7 | As an invited user with an already-used link, I want to see a message telling me the account is already set up.                |
| US-04.8 | As an invited user with an invalid link, I want to see a security notice and a way to contact admin.                           |
| US-04.9  | As an invited user, I want to receive an invitation email with a clear "Set Up Your Account" button so that I can start my account setup. |
| US-04.10 | As a new user who completed setup, I want to receive a confirmation email with my account details so that I have a record of my account activation. |

### Reset 2FA

| ID      | User Story                                                                              |
| ------- | --------------------------------------------------------------------------------------- |
| US-05.1 | As a portal user, I want to enter my email to start the 2FA reset process.              |
| US-05.2 | As a portal user, I want to verify my identity via email OTP before resetting my 2FA.   |
| US-05.3 | As a portal user, I want to choose a new 2FA method and configure it.                   |
| US-05.4 | As a portal user, I want to be redirected to login after successfully resetting my 2FA. |
| US-05.5 | As a portal user, I want to receive an email with my OTP code so that I can verify my identity and reset my 2FA method. |

### Session & Contact

| ID      | User Story                                                                                                                       |
| ------- | -------------------------------------------------------------------------------------------------------------------------------- |
| US-06.1 | As a portal user, I want to see session info (last activity, duration, masked IP) when my session expires.                       |
| US-06.2 | As a portal user, I want to easily sign in again from the session-expired page.                                                  |
| US-07.1 | As a potential user/portal user with issue, I want to submit a contact request with my details and message so admin can help me. |
| US-07.2 | As a potential user/portal user with issue, I want to see a confirmation message after submitting my contact request.            |

---

## 5. Acceptance Criteria

### AC-01: Login

| ID       | Criteria                                                                                                               |
|----------|------------------------------------------------------------------------------------------------------------------------|
| AC-01.1  | **Given** a user enters a valid email and password, **When** they click "Sign In", **Then** they are redirected to the 2FA verification page. |
| AC-01.2  | **Given** a user enters an invalid email or password, **When** they click "Sign In", **Then** an error message is displayed and they remain on the login page. |
| AC-01.3  | **Given** a user clicks the password visibility toggle, **When** the password is hidden, **Then** it becomes visible (and vice versa). |
| AC-01.4  | **Given** a user is on the login page, **When** they click "Forgot Password?", **Then** they are navigated to the forgot password page. |
| AC-01.5  | **Given** a user is on the login page, **When** they click "Contact Admin", **Then** they are navigated to the contact admin page. |

### AC-02: Two-Factor Authentication

| ID       | Criteria                                                                                                               |
|----------|------------------------------------------------------------------------------------------------------------------------|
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

### AC-03: Forgot Password

| ID      | Criteria                                                                                                                                                                                                 |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AC-03.1 | **Given** a user enters a valid email, **When** they click "Send Verification Code", **Then** they proceed to the OTP step and the email is displayed.                                                   |
| AC-03.2 | **Given** a user enters an invalid email (no `@`), **When** they click "Send Verification Code", **Then** an error message "Please enter a valid email address" is shown.                                |
| AC-03.3 | **Given** a user is on the OTP step, **When** the resend timer reaches 0, **Then** the "Resend code" link becomes clickable.                                                                             |
| AC-03.4 | **Given** a user enters a valid OTP, **When** they click "Verify", **Then** they proceed to the password creation step.                                                                                  |
| AC-03.5 | **Given** a user enters a new password, **When** the password does not meet all requirements (minimum 8 characters, at least one uppercase letter, one lowercase letter, one number, and one special character), **Then** unmet requirements are visually indicated and submission is blocked until all criteria are satisfied. |
| AC-03.6 | **Given** a user enters a new password and confirmation, **When** the passwords don't match, **Then** an error "Passwords do not match" is displayed.                                                    |
| AC-03.7 | **Given** a user successfully resets their password, **When** the success screen appears, **Then** they are auto-redirected to login after 5 seconds.                                                    |
| AC-03.8 | **Given** any step of the forgot password flow, **When** the user clicks "Back to Login", **Then** they return to the login page.                                                                        |
| AC-03.9 | **Given** a user submits a valid email, **When** the system processes the request, **Then** an OTP email is sent using the `reset-password-otp` template containing a 6-digit code valid for 5 minutes. |

### AC-04: Account Setup

| ID       | Criteria                                                                                                                                                                                                                                                                          |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AC-04.1  | **Given** a valid invitation link, **When** the page loads, **Then** the welcome step is shown with the invited email displayed.                                                                                                                                                  |
| AC-04.2  | **Given** step 2 (details), **When** first name or last name is empty and the user clicks "Continue", **Then** validation errors are shown on the empty fields.                                                                                                                   |
| AC-04.3  | **Given** step 3 (password), **When** the user types a password, **Then** the strength indicator updates in real-time (Weak/Medium/Strong).                                                                                                                                       |
| AC-04.4  | **Given** step 4 (2FA), **When** the user selects "Authenticator App", **Then** a QR code is shown and they must enter the 6-digit code to verify.                                                                                                                                |
| AC-04.5  | **Given** step 4 (2FA), **When** the user selects "SMS", **Then** they must enter their phone number and verify the SMS OTP.                                                                                                                                                      |
| AC-04.6  | **Given** the 2FA is verified, **When** the success screen appears, **Then** the user is auto-redirected to the dashboard after 5 seconds.                                                                                                                                        |
| AC-04.7  | **Given** an expired invitation link, **When** the page loads, **Then** the expired invitation error is shown with details (email, sent date, expired date) and a "Request New Invitation" button.                                                                                |
| AC-04.8  | **Given** an already-used invitation link, **When** the page loads, **Then** the "Already Used" error is shown with a "Go to Login" button.                                                                                                                                       |
| AC-04.9  | **Given** an invalid invitation link, **When** the page loads, **Then** the "Invalid Link" error is shown with a security notice and contact info.                                                                                                                                |
| AC-04.10 | **Given** the SMS OTP step, **When** the resend timer (30s) expires, **Then** the "Resend code" link becomes active.                                                                                                                                                              |
| AC-04.11 | **Given** an admin invites a new user, **When** the invitation is created, **Then** the system sends an invitation email using the `invitation` template with a "Set Up Your Account" CTA button linking to the setup flow.                                                       |
| AC-04.12 | **Given** a user completes all 4 setup steps and 2FA is verified, **When** the account is successfully created, **Then** the system sends a confirmation email using the `account-setup-complete` template containing the user's email, organization, 2FA method, and setup date. |
| AC-04.13 | **Given** step 3 (password) of account setup, **When** the user's password does not meet all requirements (minimum 8 characters, at least one uppercase letter, one lowercase letter, one number, and one special character), **Then** unmet requirements are visually indicated and submission is blocked until all criteria are satisfied. |

### AC-05: Reset 2FA

| ID       | Criteria                                                                                                               |
|----------|------------------------------------------------------------------------------------------------------------------------|
| AC-05.1  | **Given** a user enters their email, **When** they click "Send Verification Code", **Then** an OTP is sent and they proceed to step 2. |
| AC-05.2  | **Given** a valid email OTP, **When** they verify, **Then** they proceed to step 3 to choose a new 2FA method. |
| AC-05.3  | **Given** the user selects Authenticator App, **When** they scan the QR and enter the 6-digit code, **Then** 2FA is reset and success is shown. |
| AC-05.4  | **Given** the user selects SMS, **When** they enter their phone, receive the code, and verify, **Then** 2FA is reset and success is shown. |
| AC-05.5  | **Given** a successful 2FA reset, **When** the success screen appears, **Then** the user is auto-redirected to login after 5 seconds. |
| AC-05.6  | **Given** a user submits a valid email, **When** the system processes the request, **Then** an OTP email is sent using the `reset-2fa-otp` template containing a 6-digit code valid for 5 minutes and a security warning. |

### AC-06: Session Expired

| ID       | Criteria                                                                                                               |
|----------|------------------------------------------------------------------------------------------------------------------------|
| AC-06.1  | **Given** a session times out, **When** the user tries to interact, **Then** they are redirected to the session-expired page. |
| AC-06.2  | **Given** the session-expired page, **When** it loads, **Then** it shows last activity time, session duration, and masked IP address. |
| AC-06.3  | **Given** the session-expired page, **When** the user clicks "Sign In Again", **Then** they are redirected to the login page. |

### AC-07: Contact Admin

| ID       | Criteria                                                                                                               |
|----------|------------------------------------------------------------------------------------------------------------------------|
| AC-07.1  | **Given** a user fills out all required fields, **When** they click "Send Request", **Then** a success message is displayed. |
| AC-07.2  | **Given** a user leaves any required field empty, **When** they click "Send Request", **Then** browser validation prevents submission. |

---

## 6. Flows & Diagrams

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

### Flow 2: Forgot Password Flow (3 Steps)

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
    S3A --> S3B{Password >= 8 chars?}
    S3B -- No --> S3C[Alert, block submission]
    S3C --> S3
    S3B -- Yes --> S3D{Passwords match?}
    S3D -- No --> S3E["Show error: Passwords do not match"]
    S3E --> S3
    S3D -- Yes --> S3F[Show Success]
    S3F --> S3G[Auto-redirect to Login in 5s]
```

### Flow 3: Account Setup Flow (4 Steps + Error States)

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
    STEP3B --> STEP3C{Passwords match?}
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

### Flow 4: Reset 2FA Flow (3 Steps)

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

## 7. Screen/Page Inventory

| #  | Page                          | File Path                          | Description                                      |
|----|-------------------------------|------------------------------------|--------------------------------------------------|
| 1  | Login                         | `auth/login.html`                  | Email + password login form                      |
| 2  | Two-Factor Authentication     | `auth/two-factor.html`             | OTP verification (SMS or Authenticator App)       |
| 3  | Forgot Password               | `auth/forgot-password.html`        | 3-step password reset wizard                     |
| 4  | Account Setup                 | `auth/setup-account.html`          | 4-step invitation-based account creation wizard  |
| 5  | Reset 2FA                     | `auth/reset-2fa.html`              | 3-step 2FA reset wizard                          |
| 6  | Session Expired               | `auth/session-expired.html`        | Session timeout notification page                |
| 7  | Contact Admin                 | `auth/contact-admin.html`          | Support request form                             |
| 8  | Email: Invitation             | `auth/emails/invitation.html`      | Invitation email with "Set Up Your Account" CTA  |
| 9  | Email: Account Setup Complete | `auth/emails/account-setup-complete.html` | Welcome email with account summary          |
| 10 | Email: Reset Password OTP     | `auth/emails/reset-password-otp.html`    | Password reset OTP email                    |
| 11 | Email: Reset 2FA OTP          | `auth/emails/reset-2fa-otp.html`         | 2FA reset OTP email                         |

> **Localization Note**: All email templates support both English and Arabic. The language is determined by the user's language preference (or system default for new/invited users). A single HTML template handles both languages dynamically.

---

## 8. State Management & Edge Cases

### 8.1 Login

| State/Edge Case                           | Expected Behavior                                     |
| ----------------------------------------- | ----------------------------------------------------- |
| Empty email field                         | Browser validation prevents submission                |
| Empty password field                      | Browser validation prevents submission                |
| Temporary lockout (1st: 5 failures)       | Show error: "Your account has been temporarily locked due to too many failed login attempts. Please try again in 15 minutes." Countdown timer shown. Counter resets after 15 minutes. |
| Temporary lockout (2nd: 5 more failures)  | Show error: "Your account has been temporarily locked. Please try again in 60 minutes." Countdown timer shown. Counter resets after 60 minutes. |
| Permanent lockout (3rd: 5 more failures)  | Show error: "Your account has been locked. Please contact your administrator to unlock your account." With "Contact Admin" link. |
| Account disabled by admin                 | Show account disabled message with contact admin link |

### 8.2 Two-Factor Authentication

| State/Edge Case              | Expected Behavior                                          |
| ---------------------------- | ---------------------------------------------------------- |
| SMS not received             | User clicks "Reset your 2FA" link or uses "Resend code" after 30s cooldown |
| OTP expired (5 min for SMS)  | Show same error as invalid OTP (no distinction for security). User can resend code. |
| SMS resend cooldown (30s)    | "Resend code" link disabled with countdown timer. Becomes active after 30 seconds. |
| Paste 6-digit code           | All fields populated, verify button enabled automatically  |
| Enter non-numeric character  | Character rejected, field remains empty                    |
| Backspace on empty field     | Focus moves to previous field                              |
| User navigates back to login | 2FA session is invalidated, user must re-enter credentials |
| Authenticator App code expired/incorrect | Show same generic error as invalid SMS OTP (no distinction between wrong, expired, or out-of-sync for security) |
| Authenticator App code rotation          | Codes follow TOTP standard (30-second rotation). Server accepts current code ±1 step to account for clock drift. |
| Resend option for Authenticator App      | No "Resend code" link shown. Resend is only available for SMS method. User is prompted to check their authenticator app for the latest code. |
| OTP failed attempts (5 failures)          | Progressive lockout applied: 1st = 15 min, 2nd = 60 min, 3rd = admin unlock. Counter is independent from login step. Error message shown inline on the 2FA page. |

### 8.3 Forgot Password

| State/Edge Case                    | Expected Behavior                                                           |
| ---------------------------------- | --------------------------------------------------------------------------- |
| Email not found in system          | For security, show same "code sent" message (do not reveal if email exists) |
| OTP expired (5 min)                | Show error message, allow resend                                            |
| Resend cooldown active (30s)       | "Resend" link disabled with countdown timer                                 |
| Browser closed mid-flow            | User must restart from step 1                                               |
| Password strength: 0 criteria met   | Shows "Password strength" (neutral, no bar)                                 |
| Password strength: 1–2 criteria met | Shows "Weak password" (red bar, 33%)                                        |
| Password strength: 3–4 criteria met | Shows "Medium password" (yellow/orange bar, 66%)                            |
| Password strength: 5 criteria met   | Shows "Strong password" (green bar, 100%)                                   |
| OTP failed attempts (5 failures)          | Progressive lockout applied: 1st = 15 min, 2nd = 60 min, 3rd = admin unlock. Counter is independent from other steps. Error message shown inline on the OTP step. |

### 8.4 Account Setup

| State/Edge Case                          | Expected Behavior                                              |
|------------------------------------------|----------------------------------------------------------------|
| Valid invitation link                    | Show 4-step setup wizard                                       |
| Expired invitation link                  | Show "Invitation Link Expired" with details and "Request New Invitation" |
| Already-used invitation link             | Show "Invitation Already Used" with "Go to Login"              |
| Invalid/tampered invitation link         | Show "Invalid Invitation Link" with security notice            |
| Browser closed mid-setup                 | Invitation link remains valid (can be re-used if not completed)|
| SMS resend during 2FA setup              | 30-second cooldown, then resend becomes active                 |
| Phone number field empty                 | Alert: "Please enter your mobile number"                       |
| SMS OTP failed attempts (5 failures)      | Progressive lockout applied: 1st = 15 min, 2nd = 60 min, 3rd = admin unlock. Counter is independent from other steps. Error message shown inline on the 2FA setup step. |

### 8.5 Session Expired

| State/Edge Case                          | Expected Behavior                                              |
|------------------------------------------|----------------------------------------------------------------|
| Session times out                        | Redirect to session-expired page                               |
| User bookmarks session-expired page      | Page is always accessible, "Sign In Again" goes to login       |
| Multiple tabs open                       | All tabs should reflect expired state                          |

### 8.6 Email Templates

| State/Edge Case                          | Expected Behavior                                              |
|------------------------------------------|----------------------------------------------------------------|
| Invitation email                         | Contains CTA button "Set Up Your Account", expires in 30 days |
| Password reset OTP email                 | Contains 6-digit OTP, valid for 5 minutes                    |
| 2FA reset OTP email                      | Contains 6-digit OTP, valid for 5 minutes, security warning  |
| Account setup complete email             | Contains account summary (email, org, 2FA method, date)        |
| Email client doesn't support HTML        | Emails have plain-text fallback and preheader text             |

### 8.7 Reset 2FA

| State/Edge Case                          | Expected Behavior                                              |
|------------------------------------------|----------------------------------------------------------------|
| OTP failed attempts (5 failures)         | Progressive lockout applied: 1st = 15 min, 2nd = 60 min, 3rd = admin unlock. Counter is independent from other steps. Error message shown inline on the OTP step. |

---

## 9. Validation Rules

### 9.1 Login Form

| Field            | Type     | Required | Validation                                            |
|------------------|----------|----------|-------------------------------------------------------|
| Email Address    | email    | Yes      | Valid email format (contains `@`)                     |
| Password         | password | Yes      | Non-empty                                             |

### 9.2 Password Creation (Forgot Password & Account Setup)

| Field            | Type     | Required | Validation                                            |
|------------------|----------|----------|-------------------------------------------------------|
| New Password     | password | Yes      | Minimum 8 characters                                  |
|                  |          |          | At least one uppercase letter (A-Z)                   |
|                  |          |          | At least one lowercase letter (a-z)                   |
|                  |          |          | At least one number (0-9)                             |
|                  |          |          | At least one special character (@, #, $, !, %, &, *)  |
| Confirm Password | password | Yes      | Must exactly match New Password                       |

### 9.3 OTP Inputs

| Field        | Type  | Required | Validation                               |
|--------------|-------|----------|------------------------------------------|
| OTP (6 digits)| text | Yes      | Exactly 6 digits, numeric only (0-9)     |
|              |       |          | Auto-focus next field on digit entry      |
|              |       |          | Backspace moves to previous field         |
|              |       |          | Paste support for full 6-digit code       |

### 9.4 Account Setup — Personal Details

| Field      | Type | Required | Validation                          |
| ---------- | ---- | -------- | ----------------------------------- |
| First Name | text | Yes      | Non-empty, max length 20 characters |
| Last Name  | text | Yes      | Non-empty, max length 20 characters |

### 9.5 SMS Phone Number (2FA Setup & Reset)

| Field        | Type | Required | Validation                                    |
| ------------ | ---- | -------- | --------------------------------------------- |
| Phone Prefix | text | Yes      | Country code format (`+966`) can't be changed |
| Phone Number | text | Yes      | Non-empty, 9 characters                       |

### 9.6 Contact Admin Form

| Field         | Type     | Required | Validation                                                            |
| ------------- | -------- | -------- | --------------------------------------------------------------------- |
| First Name    | text     | Yes      | Non-empty, max length 20 characters                                   |
| Last Name     | text     | Yes      | Non-empty, max length 20 characters                                   |
| Email Address | email    | Yes      | Valid email format, max length 100 characters                         |
| Company Name  | text     | Yes      | Non-empty, max length 50 characters                                   |
| Request Type  | select   | Yes      | One of: New Account, Access Issues, Account Recovery, General Inquiry |
| Message       | textarea | Yes      | Non-empty, min-height 120px, max length 500 characters                |

---

## 10. Error Message Catalog

All user-facing error, success, and informational messages for the Authentication module. Messages are displayed in the user's selected language (English or Arabic).

### 10.1 Login Messages

| Code | Context | Display | English Message | Arabic Message |
|------|---------|---------|-----------------|----------------|
| ERR_AUTH_INVALID_CREDENTIALS | Login page | inline | "Invalid email or password. Please try again." | "البريد الإلكتروني أو كلمة المرور غير صحيحة. يرجى المحاولة مرة أخرى." |
| ERR_AUTH_LOCKOUT_15MIN | Login page | inline | "Your account has been temporarily locked due to too many failed login attempts. Please try again in 15 minutes." | "تم قفل حسابك مؤقتاً بسبب كثرة محاولات الدخول الفاشلة. يرجى المحاولة مرة أخرى بعد 15 دقيقة." |
| ERR_AUTH_LOCKOUT_60MIN | Login page | inline | "Your account has been temporarily locked. Please try again in 60 minutes." | "تم قفل حسابك مؤقتاً. يرجى المحاولة مرة أخرى بعد 60 دقيقة." |
| ERR_AUTH_LOCKOUT_PERMANENT | Login page | inline | "Your account has been locked. Please contact your administrator to unlock your account." | "تم قفل حسابك. يرجى التواصل مع المسؤول لفتح حسابك." |
| ERR_AUTH_ACCOUNT_DISABLED | Login page | inline | "Your account has been disabled. Please contact your administrator." | "تم تعطيل حسابك. يرجى التواصل مع المسؤول." |

### 10.2 Two-Factor Authentication Messages

| Code | Context | Display | English Message | Arabic Message |
|------|---------|---------|-----------------|----------------|
| ERR_2FA_INVALID_CODE | 2FA page | inline | "Invalid verification code. Please try again." | "رمز التحقق غير صحيح. يرجى المحاولة مرة أخرى." |
| ERR_2FA_LOCKOUT_15MIN | 2FA page | inline | "Too many failed attempts. Please try again in 15 minutes." | "محاولات فاشلة كثيرة. يرجى المحاولة مرة أخرى بعد 15 دقيقة." |
| ERR_2FA_LOCKOUT_60MIN | 2FA page | inline | "Too many failed attempts. Please try again in 60 minutes." | "محاولات فاشلة كثيرة. يرجى المحاولة مرة أخرى بعد 60 دقيقة." |
| ERR_2FA_LOCKOUT_PERMANENT | 2FA page | inline | "Your account has been locked. Please contact your administrator to unlock your account." | "تم قفل حسابك. يرجى التواصل مع المسؤول لفتح حسابك." |
| ERR_2FA_SMS_DAILY_LIMIT | 2FA page | inline | "Daily SMS limit reached. Please try again tomorrow or use an alternative method." | "تم الوصول للحد اليومي لرسائل SMS. يرجى المحاولة غداً أو استخدام طريقة بديلة." |
| INF_2FA_CODE_SENT | 2FA page | inline | "A verification code has been sent to {masked_phone}." | "تم إرسال رمز التحقق إلى {masked_phone}." |
| INF_2FA_RESEND_COOLDOWN | 2FA page | inline | "Resend code in {seconds}s" | "إعادة الإرسال خلال {seconds} ثانية" |

### 10.3 Forgot Password Messages

| Code | Context | Display | English Message | Arabic Message |
|------|---------|---------|-----------------|----------------|
| ERR_FP_EMAIL_INVALID | Forgot password (step 1) | inline | "Please enter a valid email address." | "يرجى إدخال بريد إلكتروني صالح." |
| ERR_FP_OTP_INVALID | Forgot password (step 2) | inline | "Invalid verification code. Please try again." | "رمز التحقق غير صحيح. يرجى المحاولة مرة أخرى." |
| ERR_FP_OTP_LOCKOUT_15MIN | Forgot password (step 2) | inline | "Too many failed attempts. Please try again in 15 minutes." | "محاولات فاشلة كثيرة. يرجى المحاولة مرة أخرى بعد 15 دقيقة." |
| ERR_FP_OTP_LOCKOUT_60MIN | Forgot password (step 2) | inline | "Too many failed attempts. Please try again in 60 minutes." | "محاولات فاشلة كثيرة. يرجى المحاولة مرة أخرى بعد 60 دقيقة." |
| ERR_FP_OTP_LOCKOUT_PERMANENT | Forgot password (step 2) | inline | "Your account has been locked. Please contact your administrator to unlock your account." | "تم قفل حسابك. يرجى التواصل مع المسؤول لفتح حسابك." |
| ERR_FP_PASSWORD_MISMATCH | Forgot password (step 3) | inline | "Passwords do not match." | "كلمتا المرور غير متطابقتين." |
| ERR_FP_PASSWORD_WEAK | Forgot password (step 3) | inline | "Password does not meet all requirements." | "كلمة المرور لا تستوفي جميع المتطلبات." |
| INF_FP_CODE_SENT | Forgot password (step 1) | inline | "A verification code has been sent to your email." | "تم إرسال رمز التحقق إلى بريدك الإلكتروني." |
| SUC_FP_RESET_COMPLETE | Forgot password (step 3) | page | "Password reset successful! Redirecting to login..." | "تم إعادة تعيين كلمة المرور بنجاح! جاري التحويل لصفحة الدخول..." |

### 10.4 Account Setup Messages

| Code | Context | Display | English Message | Arabic Message |
|------|---------|---------|-----------------|----------------|
| ERR_SETUP_LINK_EXPIRED | Account setup | page | "This invitation link has expired." | "انتهت صلاحية رابط الدعوة." |
| ERR_SETUP_LINK_USED | Account setup | page | "This invitation has already been used. Your account is already set up." | "تم استخدام هذه الدعوة مسبقاً. حسابك مُعد بالفعل." |
| ERR_SETUP_LINK_INVALID | Account setup | page | "This invitation link is invalid or has been tampered with." | "رابط الدعوة غير صالح أو تم التلاعب به." |
| ERR_SETUP_NAME_EMPTY | Account setup (step 2) | inline | "This field is required." | "هذا الحقل مطلوب." |
| ERR_SETUP_PASSWORD_MISMATCH | Account setup (step 3) | inline | "Passwords do not match." | "كلمتا المرور غير متطابقتين." |
| ERR_SETUP_PASSWORD_WEAK | Account setup (step 3) | inline | "Password does not meet all requirements." | "كلمة المرور لا تستوفي جميع المتطلبات." |
| ERR_SETUP_PHONE_EMPTY | Account setup (step 4) | inline | "Please enter your mobile number." | "يرجى إدخال رقم جوالك." |
| ERR_SETUP_OTP_INVALID | Account setup (step 4) | inline | "Invalid verification code. Please try again." | "رمز التحقق غير صحيح. يرجى المحاولة مرة أخرى." |
| ERR_SETUP_OTP_LOCKOUT_15MIN | Account setup (step 4) | inline | "Too many failed attempts. Please try again in 15 minutes." | "محاولات فاشلة كثيرة. يرجى المحاولة مرة أخرى بعد 15 دقيقة." |
| ERR_SETUP_OTP_LOCKOUT_60MIN | Account setup (step 4) | inline | "Too many failed attempts. Please try again in 60 minutes." | "محاولات فاشلة كثيرة. يرجى المحاولة مرة أخرى بعد 60 دقيقة." |
| ERR_SETUP_OTP_LOCKOUT_PERMANENT | Account setup (step 4) | inline | "Your account has been locked. Please contact your administrator to unlock your account." | "تم قفل حسابك. يرجى التواصل مع المسؤول لفتح حسابك." |
| SUC_SETUP_COMPLETE | Account setup (step 4) | page | "Account created successfully! Redirecting to dashboard..." | "تم إنشاء الحساب بنجاح! جاري التحويل للوحة التحكم..." |

### 10.5 Reset 2FA Messages

| Code | Context | Display | English Message | Arabic Message |
|------|---------|---------|-----------------|----------------|
| ERR_R2FA_EMAIL_INVALID | Reset 2FA (step 1) | inline | "Please enter a valid email address." | "يرجى إدخال بريد إلكتروني صالح." |
| ERR_R2FA_OTP_INVALID | Reset 2FA (step 2) | inline | "Invalid verification code. Please try again." | "رمز التحقق غير صحيح. يرجى المحاولة مرة أخرى." |
| ERR_R2FA_OTP_LOCKOUT_15MIN | Reset 2FA (step 2) | inline | "Too many failed attempts. Please try again in 15 minutes." | "محاولات فاشلة كثيرة. يرجى المحاولة مرة أخرى بعد 15 دقيقة." |
| ERR_R2FA_OTP_LOCKOUT_60MIN | Reset 2FA (step 2) | inline | "Too many failed attempts. Please try again in 60 minutes." | "محاولات فاشلة كثيرة. يرجى المحاولة مرة أخرى بعد 60 دقيقة." |
| ERR_R2FA_OTP_LOCKOUT_PERMANENT | Reset 2FA (step 2) | inline | "Your account has been locked. Please contact your administrator to unlock your account." | "تم قفل حسابك. يرجى التواصل مع المسؤول لفتح حسابك." |
| ERR_R2FA_PHONE_EMPTY | Reset 2FA (step 3) | inline | "Please enter your mobile number." | "يرجى إدخال رقم جوالك." |
| INF_R2FA_CODE_SENT | Reset 2FA (step 1) | inline | "A verification code has been sent to your email." | "تم إرسال رمز التحقق إلى بريدك الإلكتروني." |
| SUC_R2FA_COMPLETE | Reset 2FA (step 3) | page | "2FA has been reset successfully! Redirecting to login..." | "تم إعادة تعيين المصادقة الثنائية بنجاح! جاري التحويل لصفحة الدخول..." |

### 10.6 Session Messages

| Code | Context | Display | English Message | Arabic Message |
|------|---------|---------|-----------------|----------------|
| INF_SESSION_EXPIRED | Session expired page | page | "Your session has expired due to inactivity." | "انتهت جلستك بسبب عدم النشاط." |

### 10.7 Contact Admin Messages

| Code | Context | Display | English Message | Arabic Message |
|------|---------|---------|-----------------|----------------|
| SUC_CONTACT_SUBMITTED | Contact admin page | page | "Your request has been submitted successfully. We'll get back to you shortly." | "تم إرسال طلبك بنجاح. سنتواصل معك قريباً." |

### 10.8 Password Strength Indicators

| Code | Context | Display | English Message | Arabic Message |
|------|---------|---------|-----------------|----------------|
| INF_PWD_STRENGTH_NONE | Password creation | inline | "Password strength" | "قوة كلمة المرور" |
| INF_PWD_STRENGTH_WEAK | Password creation | inline | "Weak password" | "كلمة مرور ضعيفة" |
| INF_PWD_STRENGTH_MEDIUM | Password creation | inline | "Medium password" | "كلمة مرور متوسطة" |
| INF_PWD_STRENGTH_STRONG | Password creation | inline | "Strong password" | "كلمة مرور قوية" |

---

## 11. Non-Functional Requirements

### 11.1 Performance

| Requirement                              | Target                                    |
|------------------------------------------|-------------------------------------------|
| Login page load time                     | < 2 seconds                               |
| OTP delivery (email)                     | < 15 seconds                              |
| OTP delivery (SMS)                       | < 30 seconds                              |
| 2FA verification response                | < 1 second                                |
| Password strength calculation            | Real-time (< 50ms per keystroke)          |

### 11.2 Security

> Platform-wide security requirements (CSRF, HTTP headers, API standards, entity UUIDs, server-side search, etc.) are defined in **PRD-00 §6.2** and apply to this module. The items below are authentication-specific additions.

| Requirement                                | Details                                                         |
| ------------------------------------------ | --------------------------------------------------------------- |
| Password storage                           | Bcrypt or Argon2 hashing, never stored in plaintext             |
| OTP expiration                             | 5 minutes for email and SMS OTP. Authenticator App codes follow the TOTP standard (30-second rotation, server accepts ±1 step for clock drift). |
| Failed attempts lockout                    | Progressive lockout after 5 consecutive failed attempts per authentication step (login, 2FA, forgot password, reset 2FA, account setup). Each step has its own independent counter — failures do not accumulate across steps. Escalation: 1st lockout = 15 minutes, 2nd lockout = 60 minutes, 3rd lockout = account locked (requires admin intervention). Counter and escalation tier fully reset on successful completion of the step. After lockout duration expires, only the attempt counter resets (tier is preserved and continues escalating on subsequent failures). Lockout message is shown inline on the same page (no separate lockout page). |
| Invitation link                            | Strict single-use, expires after 30 days. Generated using CSPRNG with 256-bit entropy. Stored as SHA-256 hash in database; raw token only in the email link. Invalidated immediately upon account creation. (BL-03) |
| Session token                              | Secure, HttpOnly, SameSite cookies                              |
| Trusted device token                       | Expires after 30 days. On expiry, user is silently re-prompted for 2FA on next login (can re-trust). Invalidated on: password change, 2FA reset, account disabled by admin, or admin unlock after permanent lockout. Explicit logout does not invalidate trust. No trusted device management UI in Phase 1. **Token hardening (WA-06, SF-10):** bound to device fingerprint (SHA-256 hash of user-agent). Mismatched fingerprint → silent rejection, 2FA required. Generated using CSPRNG with 256-bit entropy. Stored as SHA-256 hash in DB; raw token only in HttpOnly/Secure/SameSite=Strict cookie. |
| Concurrent session limit                   | Max 2 active sessions per portal user. When the limit is reached, the oldest session is automatically terminated. (WA-07) |
| Server-side session revocation             | Explicit logout must send a request to the server to invalidate the session token. Client-side cookie/storage clearing alone is insufficient — the token must be revoked server-side to prevent replay. (BL-10) |
| Session invalidation on security events    | On password change or 2FA reset, all active sessions except the current one are terminated immediately. Affected sessions are redirected to the session-expired page. The current session (where the action was performed) remains active. |
| 2FA is mandatory                           | No user can access the portal without completing 2FA            |
| Email OTP: do not reveal account existence | Same message whether email exists or not (forgot password flow) |
| OTP rate limiting                          | SMS: Maximum 20 OTPs per phone number per day. After the limit is reached, SMS OTP requests are blocked and an error message is shown: "Daily SMS limit reached. Please try again tomorrow or use an alternative method." Email: No daily cap. |

### 11.3 Accessibility

| Requirement        | Details                                                       |
| ------------------ | ------------------------------------------------------------- |
| OTP input          | Auto-focus, paste support, keyboard navigation between fields |
| Password toggle    | Keyboard accessible, aria-label for screen readers            |
| Stepper navigation | Step indicators must have ARIA roles                          |
| Error messages     | Associated with form fields via aria-describedby              |

### 11.4 Localization

| Requirement                              | Details                                   |
|------------------------------------------|-------------------------------------------|
| All auth pages                           | Must support English and Arabic           |
| RTL layout                               | Full RTL support when Arabic is selected   |
| Email templates                          | Language based on user preference (or system default for new users) |
| Phone prefix                             | Default `+966` for Saudi Arabia            |

---

## 12. Dependencies & Integrations

| Dependency                       | Type         | Description                                                  |
|----------------------------------|--------------|--------------------------------------------------------------|
| Email Service (SMTP/API)         | Third-party  | For sending OTP emails, invitations, and confirmation emails |
| SMS Gateway                      | Third-party  | For sending SMS OTPs during 2FA (login, setup, reset)        |
| Authenticator App (TOTP)         | Standard     | Google Authenticator, Authy, or any TOTP-compliant app       |
| User Database                    | Internal     | Stores user credentials, 2FA configuration, session data     |
| Invitation System                | Internal     | Generates and manages invitation tokens and their lifecycle  |
| Dashboard (homepage.html)        | Internal     | Redirect target after successful login                        |
| Contact Admin Backend            | Internal     | Receives and stores support request form submissions in the database. Response SLA and request tracking are out of scope for this module. |

---

## 13. Wireframe/UI References

All UI designs are implemented as static HTML prototypes in the repository. Developers and QC should reference these files as the source of truth for visual design:

| Reference                        | File Path                                   |
|----------------------------------|---------------------------------------------|
| Login Page                       | `auth/login.html`                           |
| 2FA Page (SMS + App variants)    | `auth/two-factor.html`                      |
| Forgot Password Wizard           | `auth/forgot-password.html`                 |
| Account Setup Wizard + Errors    | `auth/setup-account.html`                   |
| Reset 2FA Wizard                 | `auth/reset-2fa.html`                       |
| Session Expired                  | `auth/session-expired.html`                 |
| Contact Admin Form               | `auth/contact-admin.html`                   |
| Invitation Email Template        | `auth/emails/invitation.html`               |
| Account Complete Email Template  | `auth/emails/account-setup-complete.html`   |
| Password Reset OTP Email         | `auth/emails/reset-password-otp.html`       |
| 2FA Reset OTP Email              | `auth/emails/reset-2fa-otp.html`            |

> **Note**: The feature flag panels visible in some HTML files (e.g., 2FA method toggle, invitation status toggle) are for design review purposes only. They represent conditional logic that will be implemented as part of the application flow, not as user-facing feature flags.

---

## 14. Data Requirements

The following events must be tracked for all authentication and account lifecycle actions in the Client Portal. All events carry `product = client_portal`. The audit log schema referenced here follows the shared schema defined in PRD-00, Section 9.

### 14.1 Shared Invitation ID

The invitation system must generate a unique `invitation_id` that is consistent across all products (Admin Panel, Client Portal, Mobile App). This ID must be included in all invitation-related events to enable end-to-end invitation-to-registration conversion tracking.

### 14.2 Authentication Events

| Event | Fields | Purpose |
|-------|--------|---------|
| `auth.login_success` | actor_id, method (email_password), device_info, ip_address, timestamp | Track successful logins |
| `auth.login_failure` | method, failure_reason (invalid_credentials, account_locked, account_disabled), device_info, ip_address, timestamp | Track failed login attempts |
| `auth.otp_sent` | actor_id (if known), channel (email, sms), purpose (login_2fa, forgot_password, reset_2fa), timestamp | Track OTP delivery |
| `auth.otp_verified` | actor_id, channel, purpose, outcome (success, failure, expired), attempts_count, timestamp | Track OTP verification results |
| `auth.lockout` | actor_id (if known), trigger (otp_failures, login_failures), lockout_duration_minutes, timestamp | Track account lockouts |
| `auth.session_created` | actor_id, method, trusted_device (boolean), timestamp | Track new sessions |
| `auth.session_expired` | actor_id, session_duration_seconds, last_activity, timestamp | Track session timeouts |
| `auth.logout` | actor_id, timestamp | Track manual logouts |
| `auth.password_reset` | actor_id, timestamp | Track password resets |
| `auth.2fa_reset` | actor_id, old_method, new_method, timestamp | Track 2FA method changes |

### 14.3 Account Lifecycle Events

| Event | Fields | Purpose |
|-------|--------|---------|
| `user.account_setup_started` | invitation_id, email, timestamp | Track when a user begins account setup |
| `user.account_setup_completed` | actor_id, invitation_id, 2fa_method, timestamp | Track successful account creation |
| `user.account_setup_failed` | invitation_id, failure_reason (expired_link, used_link, invalid_link), timestamp | Track setup failures by reason |

### 14.4 Support Events

| Event | Fields | Purpose |
|-------|--------|---------|
| `support.contact_submitted` | request_type (new_account, access_issues, account_recovery, general_inquiry), channel (form), timestamp | Track Contact Admin submissions |

---

## 15. Revision History

| Version | Date | Author | Summary |
|---------|------|--------|---------|
| 1.0 | February 2026 | WalaPlus Product Team | Initial release — login, 2FA, forgot password, reset 2FA, account setup, session management. |
| 1.2 | February 19, 2026 | WalaPlus Product Team | Security hardening: invitation token generation (CSPRNG, SHA-256 storage), trusted device token binding (device fingerprint, CSPRNG), concurrent session limit (max 2), server-side session revocation on logout. Added PRD-00 §6.2 cross-reference. |
