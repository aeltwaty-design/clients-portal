# AUTH-05: Session Expired

| Field          | Value                                          |
| -------------- | ---------------------------------------------- |
| **Story ID**   | AUTH-05                                        |
| **Epic**       | Epic 1 — Authentication                       |
| **PRD Source** | PRD-01, UC-06 (Session Expired)               |
| **Status**     | Draft                                          |

---

## 1. Context / User Story / Use Case

When a user's session times out after 30 minutes of inactivity, they are redirected to a session-expired page. This page displays session details (last activity time, session duration, and masked IP address) and provides a clear link to sign in again.

### User Stories

| ID      | User Story |
|---------|------------|
| US-06.1 | As a portal user, I want to see session info (last activity, duration, masked IP) when my session expires. |
| US-06.2 | As a portal user, I want to easily sign in again from the session-expired page. |

---

## 2. Pre-conditions

- User was previously authenticated with an active session.
- Session has exceeded the 30-minute inactivity timeout.

---

## 3. Acceptance Criteria

| ID      | Criteria |
|---------|----------|
| AC-06.1 | **Given** a session times out, **When** the user tries to interact, **Then** they are redirected to the session-expired page. |
| AC-06.2 | **Given** the session-expired page, **When** it loads, **Then** it shows last activity time, session duration, and masked IP address. |
| AC-06.3 | **Given** the session-expired page, **When** the user clicks "Sign In Again", **Then** they are redirected to the login page. |

---

## 4. Business Rules

| ID    | Rule |
|-------|------|
| BR-01 | Session timeout is 30 minutes of inactivity. |
| BR-02 | IP address is displayed in masked format (e.g., `192.168.1.***`). |
| BR-03 | When multiple tabs are open, all tabs should reflect the expired state. |

---

## 5. Field Validations

No input fields in this story.

---

## 6. Edge Cases / Error States

| State/Edge Case                     | Expected Behavior |
|-------------------------------------|-------------------|
| Session times out                   | Redirect to session-expired page |
| User bookmarks session-expired page | Page is always accessible, "Sign In Again" goes to login |
| Multiple tabs open                  | All tabs should reflect expired state |

---

## 7. Flow

Not applicable — single-page redirect with no multi-step interaction.

---

## 8. Technical Requirements

| Requirement          | Target |
|----------------------|--------|
| Session timeout      | 30 minutes of inactivity |
| Page load time       | < 2 seconds |

---

## 9. Security Requirements

| Requirement              | Details |
|--------------------------|---------|
| Session token            | Secure, HttpOnly, SameSite cookies |
| Session timeout          | 30 minutes of inactivity |
| IP masking               | Partial IP display in session info (e.g., `192.168.1.***`) |

---

## 10. Data Requirements

All events carry `product = client_portal`. Audit log schema follows PRD-00, Section 9.

| Event                    | Fields | Purpose |
|--------------------------|--------|---------|
| `auth.session_expired`   | actor_id, session_duration_seconds, last_activity, timestamp | Track session timeouts |

---

## 11. UI Requirements

### Pages

| Page             | File Path                    |
|------------------|------------------------------|
| Session Expired  | `auth/session-expired.html`  |

### Session Info Displayed

| Field            | Format |
|------------------|--------|
| Last Activity    | Date + time format per locale |
| Session Duration | Human-readable (e.g., "2 hours 15 minutes") |
| IP Address       | Masked format (e.g., `192.168.1.***`) |

### Localization

- Page must support English and Arabic.
- Full RTL layout when Arabic is selected.
- Date format adapts to locale:
  - **Arabic**: `20 يوليو 2025، 08:30 م`
  - **English**: `25.07.2026, 08:30 AM`

### Accessibility

| Requirement     | Details |
|-----------------|---------|
| Page structure  | Semantic HTML, clear heading hierarchy |
| Sign In link    | Keyboard accessible, visible focus state |

### Design Reference

- Font: Poppins (Google Fonts)
- Primary color: Green (`#00CE8B`)
- Icon library: Lucide Icons
- WCAG 2.1 Level AA compliance
