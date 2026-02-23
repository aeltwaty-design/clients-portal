# AUTH-06: Contact Admin

| Field          | Value                                          |
| -------------- | ---------------------------------------------- |
| **Story ID**   | AUTH-06                                        |
| **Epic**       | Epic 1 — Authentication                       |
| **PRD Source** | PRD-01, UC-07 (Contact Admin)                 |
| **Status**     | Draft                                          |

---

## 1. Context / User Story / Use Case

A user who doesn't have an account or needs help can submit a support request form. The form is accessible from the login page via a "Contact Admin" link. The user fills in their personal details, selects a request type, and writes a message. After successful submission, a confirmation message is displayed.

### User Stories

| ID      | User Story |
|---------|------------|
| US-07.1 | As a potential user/portal user with issue, I want to submit a contact request with my details and message so admin can help me. |
| US-07.2 | As a potential user/portal user with issue, I want to see a confirmation message after submitting my contact request. |

---

## 2. Pre-conditions

- User is on the login page or any authentication page with a "Contact Admin" link.
- User is not required to be authenticated to access this page.

---

## 3. Acceptance Criteria

| ID      | Criteria |
|---------|----------|
| AC-07.1 | **Given** a user fills out all required fields, **When** they click "Send Request", **Then** a success message is displayed. |
| AC-07.2 | **Given** a user leaves any required field empty, **When** they click "Send Request", **Then** browser validation prevents submission. |

---

## 4. Business Rules

| ID    | Rule |
|-------|------|
| BR-01 | The form submissions are stored in the database. Response SLA and request tracking are out of scope for this module. |
| BR-02 | No authentication is required to submit the form. |

---

## 5. Field Validations

| Field         | Type     | Required | Validation |
|---------------|----------|----------|------------|
| First Name    | text     | Yes      | Non-empty, max length 20 characters |
| Last Name     | text     | Yes      | Non-empty, max length 20 characters |
| Email Address | email    | Yes      | Valid email format, max length 100 characters |
| Company Name  | text     | Yes      | Non-empty, max length 50 characters |
| Request Type  | select   | Yes      | One of: New Account, Access Issues, Account Recovery, General Inquiry |
| Message       | textarea | Yes      | Non-empty, min-height 120px, max length 500 characters |

---

## 6. Edge Cases / Error States

| State/Edge Case                  | Expected Behavior |
|----------------------------------|-------------------|
| Required field left empty        | Browser validation prevents submission |
| Email invalid format             | Browser validation shows email format error |
| Message exceeds 500 characters   | Character limit enforced, excess text prevented |
| Form submitted successfully      | Success confirmation message displayed |
| Network error on submission      | Error message displayed, form data preserved |

---

## 7. Flow

Not applicable — single-page form submission.

---

## 8. Technical Requirements

| Requirement          | Target |
|----------------------|--------|
| Page load time       | < 2 seconds |
| Form submission      | < 500ms API response |

---

## 9. Security Requirements

| Requirement                              | Details |
|------------------------------------------|---------|
| No authentication required               | Form is accessible to unauthenticated users |
| Data encryption                          | TLS 1.2+ in transit; AES-256 at rest |
| Input sanitization                       | All form inputs must be sanitized to prevent XSS and injection attacks |

---

## 10. Data Requirements

All events carry `product = client_portal`. Audit log schema follows PRD-00, Section 9.

| Event                          | Fields | Purpose |
|--------------------------------|--------|---------|
| `support.contact_submitted`    | request_type (new_account, access_issues, account_recovery, general_inquiry), channel (form), timestamp | Track Contact Admin submissions |

---

## 11. UI Requirements

### Pages

| Page           | File Path                  |
|----------------|----------------------------|
| Contact Admin  | `auth/contact-admin.html`  |

### Localization

- Page must support English and Arabic.
- Full RTL layout when Arabic is selected.

### Accessibility

| Requirement     | Details |
|-----------------|---------|
| Form fields     | All fields must have associated `<label>` elements |
| Error messages  | Associated with form fields via `aria-describedby` |
| Select dropdown | Keyboard navigable |
| Submit button   | Keyboard accessible, visible focus state |

### Design Reference

- Font: Poppins (Google Fonts)
- Primary color: Green (`#00CE8B`)
- Icon library: Lucide Icons
- WCAG 2.1 Level AA compliance
- Minimum 4.5:1 color contrast ratio for text
