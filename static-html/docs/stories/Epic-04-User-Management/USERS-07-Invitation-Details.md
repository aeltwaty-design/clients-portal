# USERS-07: Invitation Details

| Field          | Value                                          |
| -------------- | ---------------------------------------------- |
| **Story ID**   | USERS-07                                       |
| **Epic**       | Epic 4 — User Management                      |
| **PRD Source** | PRD-04, UC-10 (View Invitation Details) & UC-13 (Resend Invitation — from Details) & UC-14 (Cancel Invitation — from Details) |
| **Status**     | Draft                                          |

---

## 1. Context / User Story / Use Case

An admin clicks on an invitation from the invitations list to view its complete details. The details page shows a header with a status-specific icon and color (warning for Pending, success for Accepted, danger for Expired, neutral for Cancelled), the invitee's email/phone, method (Email/SMS), department, welcome points (if any), and expiry date (if set). A visual timeline tracks the invitation lifecycle: Sent → Reminder (if configured) → Awaiting Response / Accepted / Expired. The admin can resend (for pending/expired/cancelled) or cancel (for pending only) from this page.

### User Stories

| ID      | User Story |
|---------|------------|
| US-10.1 | As an admin, I want to see the full details of an invitation including method, status, timeline, and invitee information. |
| US-10.2 | As an admin, I want to resend a pending, expired, or cancelled invitation from the details page. |
| US-10.3 | As an admin, I want to cancel a pending invitation from the details page. |
| US-10.4 | As an admin, I want to see the reminder status (Sent, Failed, or Scheduled) in the invitation timeline. |

---

## 2. Pre-conditions

- User is authenticated and has an active session.
- User has Super Admin role (Phase 1 — only role with access).
- Invitation record exists in the system.
- USERS-06 (Invitations List) is complete (navigation entry point).

---

## 3. Acceptance Criteria

### Invitation Header & Status

| ID        | Criteria |
|-----------|----------|
| AC-11.1   | **Given** the invitation details page loads, **When** the invitation is Pending, **Then** the header shows a warning icon/color, the timeline shows "Awaiting Response" as the current step. |
| AC-11.2   | **Given** the invitation details page, **When** the invitation is Accepted, **Then** the header shows a success icon/color and all timeline steps are completed. |
| AC-11.3   | **Given** the invitation details page, **When** the invitation is Expired, **Then** the header shows a danger icon/color. |

### Resend Invitation (from Details)

| ID        | Criteria |
|-----------|----------|
| AC-11.4   | **Given** the user clicks "Resend Invitation", **When** the action completes, **Then** the invitation record is updated (same ID), the expiry is reset, and a success alert is shown: "Invitation resent successfully!" |

### Cancel Invitation (from Details)

| ID        | Criteria |
|-----------|----------|
| AC-11.5   | **Given** the user clicks "Cancel Invitation", **When** confirmed, **Then** the invitation is cancelled and the user is redirected to the invitations list. |

### Reminder Timeline

| ID        | Criteria |
|-----------|----------|
| AC-11.6   | **Given** the invitation has a reminder configured, **When** the timeline is displayed, **Then** a "Reminder" step is shown with one of three statuses: "Sent" (delivered successfully), "Failed" (all 3 retry attempts exhausted), or "Scheduled" (not yet triggered). If "Failed", the admin can manually resend the invitation. |

---

## 4. Business Rules

| ID    | Rule |
|-------|------|
| BR-01 | Invitation statuses: Pending, Accepted, Expired, Cancelled. Each has a distinct icon and color scheme. |
| BR-02 | Status-specific colors: Pending = warning (yellow/amber), Accepted = success (green), Expired = danger (red), Cancelled = neutral (gray). |
| BR-03 | Action buttons vary by status: |
|       | - **Pending**: Resend Invitation + Cancel Invitation buttons available |
|       | - **Accepted**: No action buttons |
|       | - **Expired**: Resend Invitation button only |
|       | - **Cancelled**: Resend Invitation button only |
| BR-04 | Resend updates the existing invitation record (same ID), resets the expiry date if one was originally set, and re-triggers the notification. |
| BR-05 | Cancel changes status to Cancelled. A new invitation can be sent to the same email/phone afterwards. After cancellation, the user is redirected to the invitations list. |
| BR-06 | The timeline visualizes the invitation lifecycle with steps. |
| BR-07 | If "Send Reminder" was ON when the invitation was created, a "Reminder" step appears in the timeline with one of three statuses: |
|       | - **Sent**: Reminder was delivered successfully. Shows delivery timestamp. |
|       | - **Failed**: All 3 retry attempts were exhausted. Admin can manually resend the invitation. |
|       | - **Scheduled**: Reminder has not yet triggered (less than 3 days since initial send). |
| BR-08 | If "Send Reminder" was OFF when the invitation was created, no Reminder step appears in the timeline. |
| BR-09 | System sends reminder automatically 3 days after the initial invitation if not yet accepted. One reminder only. If delivery fails, the system retries up to 3 times with 1-hour intervals. |
| BR-10 | Only Super Admin can view/resend/cancel invitations in Phase 1. |
| BR-11 | Invitation details include: method (Email/SMS), recipient (email/phone), department, welcome points (if any), expiry date (if set), sent date, status, and the sender admin's name. |

---

## 5. Field Validations

No input fields on this page. This is a read-only details page with action buttons (Resend, Cancel).

---

## 6. Edge Cases / Error States

### Invitation Details

| State/Edge Case                         | Expected Behavior |
|-----------------------------------------|-------------------|
| Pending invitation                      | Warning colors. Timeline at "Awaiting Response". Resend + Cancel buttons available. |
| Accepted invitation                     | Success colors. All timeline steps completed. No action buttons. |
| Expired invitation                      | Danger colors. Resend button available. Cancel not available. |
| Cancelled invitation                    | Neutral colors. Resend button available. |
| Reminder sent successfully              | Timeline shows "Reminder" step with "Sent" status and delivery timestamp. |
| Reminder delivery failed (all retries)  | Timeline shows "Reminder" step with "Failed" status. Admin can manually resend the invitation. |
| Reminder not yet triggered              | Timeline shows "Reminder" step with "Scheduled" status (if Send Reminder was ON and 3 days have not yet elapsed). |
| Reminder not applicable                 | If Send Reminder was OFF, no Reminder step appears in the timeline. |

### Confirmation Dialogs

| Action              | Title               | Body | Buttons |
|---------------------|----------------------|------|---------|
| Cancel Invitation   | Cancel Invitation    | "Are you sure you want to cancel the invitation for **{email/phone}**?" | Keep Invitation / Cancel Invitation |
| Resend Invitation   | Resend Invitation    | "Are you sure you want to resend the invitation to **{email/phone}**?" | Cancel / Resend |

---

## 7. Error Messages

| Trigger | Display Type | English Text | Arabic Text |
|---------|-------------|--------------|-------------|
| Resend successful | inline (success) | "Invitation resent successfully!" | "تم إعادة إرسال الدعوة بنجاح!" |
| Cancel successful (redirect) | page (success) | "Invitation Cancelled. The invitation to **{target}** has been cancelled." | "تم إلغاء الدعوة. تم إلغاء الدعوة لـ **{target}**." |
| Resend failed | toast (error) | "Failed to resend invitation. Please try again." | "فشل إعادة إرسال الدعوة. يرجى المحاولة مرة أخرى." |
| Cancel failed | toast (error) | "Failed to cancel invitation. Please try again." | "فشل إلغاء الدعوة. يرجى المحاولة مرة أخرى." |
| Reminder delivery failed | inline (info) | "Reminder delivery failed after 3 attempts. You can manually resend this invitation." | "فشل تسليم التذكير بعد 3 محاولات. يمكنك إعادة إرسال هذه الدعوة يدوياً." |

---

## 8. Flow

```mermaid
flowchart TD
    ID[Invitation Details Page]
    ID --> ID_HEADER["Header: Status icon/color,<br/>recipient, method, department"]
    ID --> ID_INFO["Details: Welcome points, expiry date,<br/>sent date, sender admin"]
    ID --> ID_TIMELINE["Timeline: Sent → Reminder → Awaiting/Accepted/Expired"]

    ID --> ID_RESEND["Resend Invitation<br/>(pending/expired/cancelled)"]
    ID_RESEND --> R_CONFIRM{Confirm resend?}
    R_CONFIRM -- Yes --> R_DO["Update record (same ID)<br/>Reset expiry if set<br/>Re-send notification"]
    R_DO --> R_OK["Success alert: 'Invitation resent successfully!'"]
    R_CONFIRM -- No --> ID

    ID --> ID_CANCEL["Cancel Invitation<br/>(pending only)"]
    ID_CANCEL --> C_CONFIRM{Confirm cancel?}
    C_CONFIRM -- Yes --> C_DO["Set status to Cancelled"]
    C_DO --> C_REDIRECT["Redirect to invitations list"]
    C_CONFIRM -- No --> ID

    subgraph Timeline States
        T_SENT["Sent ✓"]
        T_REMINDER_SENT["Reminder: Sent ✓"]
        T_REMINDER_FAILED["Reminder: Failed ✗<br/>(Admin can resend)"]
        T_REMINDER_SCHEDULED["Reminder: Scheduled ⏳"]
        T_AWAITING["Awaiting Response ⟳"]
        T_ACCEPTED["Accepted ✓"]
        T_EXPIRED["Expired ✗"]
    end
```

---

## 9. Technical Requirements

| Requirement                       | Target |
|-----------------------------------|--------|
| Invitation details page load      | < 1.5 seconds |
| API response time                 | < 500ms for standard operations |
| Invitation sending (resend)       | < 2 seconds |

---

## 10. Security Requirements

| Requirement                       | Details |
|-----------------------------------|---------|
| Role-based access                 | Only Super Admin can view/resend/cancel invitations in Phase 1. Direct URL access by unauthorized users returns 403. |
| Entity identifiers                | Invitation IDs in URLs must use UUIDs (v4). No sequential integers. Object-level authorization on every API request. |
| Invitation token security         | Each invitation has a unique, non-guessable token (CSPRNG 256-bit, stored as SHA-256 hash). Tokens are invalidated on acceptance or cancellation. On resend, a new token is generated. |

---

## 11. Data Requirements

> All events carry `product = client_portal`. Audit log schema follows PRD-00, Section 9.

| Event                           | Fields | Purpose |
|---------------------------------|--------|---------|
| `invitation.resent`             | actor_id, invitation_id, target, timestamp | Track invitation resends from details page |
| `invitation.cancelled`          | actor_id, invitation_id, target, timestamp | Track invitation cancellations from details page |
| `invitation.reminder_sent`      | invitation_id, target, method (email, sms), attempt_number, timestamp | Track automatic reminder delivery (system-triggered, 3 days after initial send). `attempt_number` tracks retry count (1 = first attempt, max 3). |
| `invitation.reminder_failed`    | invitation_id, target, method (email, sms), total_attempts (3), last_failure_reason, timestamp | Track when all 3 reminder delivery attempts have been exhausted. Logged once after final retry failure. |

---

## 12. UI Requirements

### Pages

| Page               | File Path                        |
|--------------------|----------------------------------|
| Invitation Details | `users/invitation-details.html`  |

### Key UI Patterns

- **Header**: Status-specific icon and background color. Shows recipient (email/phone), method badge (Email/SMS), department badge.
- **Details Section**: Welcome points (if configured), expiry date (if set), sent date/time, sender admin name.
- **Timeline**: Visual vertical or horizontal timeline showing invitation lifecycle steps. Each step has a status indicator (checkmark, spinner, X mark).
- **Reminder Step**: Shown only if "Send Reminder" was ON. Displays one of: "Sent" (with timestamp), "Failed" (with resend prompt), "Scheduled" (with expected date).
- **Action Buttons**: "Resend Invitation" and/or "Cancel Invitation" — visibility depends on invitation status.

### Localization

- Page must support English and Arabic.
- Full RTL layout when Arabic is selected.
- All labels, badges, timeline steps, and messages must support EN/AR.
- Date format adapts to locale.

### Accessibility

| Requirement            | Details |
|------------------------|---------|
| Timeline               | ARIA roles for step indicators, step status communicated to screen readers |
| Confirmation dialogs   | Focus trap, Escape to close, aria-labelledby for title |
| Action buttons         | Keyboard accessible, descriptive aria-labels |
| Status badges          | Screen-reader accessible text for status labels |

### Design Reference

- Font: Poppins (Google Fonts)
- Primary color: Green (`#00CE8B`)
- Icon library: Lucide Icons
- WCAG 2.1 Level AA compliance
- Minimum 4.5:1 color contrast ratio for text

---

## 13. Definition of Done

### Implementation

- [ ] **UI implemented** — Invitation details page matches `users/invitation-details.html` wireframe
- [ ] **Responsive** — Tested on desktop, tablet, and mobile viewports
- [ ] **Header** — Status-specific icon/color, recipient, method, department displayed
- [ ] **Details section** — Welcome points, expiry, sent date, sender shown correctly
- [ ] **Timeline** — All lifecycle steps render correctly with proper status indicators
- [ ] **Reminder step** — Shows Sent/Failed/Scheduled correctly based on reminder state
- [ ] **Resend flow** — Confirmation dialog, record update, notification re-sent, success alert
- [ ] **Cancel flow** — Confirmation dialog, status change, redirect to list
- [ ] **Status-dependent actions** — Correct buttons shown per invitation status
- [ ] **Edge cases handled** — All scenarios from Section 6 are covered
- [ ] **Error messages** — All messages from Section 7 display correctly with exact copy

### Quality

- [ ] **Acceptance criteria** — All ACs from Section 3 pass
- [ ] **Localization (EN)** — All UI text displays correctly in English
- [ ] **Localization (AR + RTL)** — All UI text displays correctly with full RTL layout
- [ ] **Accessibility** — Keyboard navigation, screen reader support, ARIA labels, focus management verified
- [ ] **Cross-browser** — Tested on Chrome, Firefox, Safari, Edge

### Infrastructure

- [ ] **Audit events** — All events from Section 11 are emitting correctly with required fields
- [ ] **Security** — All requirements from Section 10 are implemented and verified
- [ ] **Performance** — Page load and response times meet targets from Section 9

### Process

- [ ] **Code review** — PR reviewed and approved by at least one team member
- [ ] **QA sign-off** — QA team has verified the story against all above criteria
