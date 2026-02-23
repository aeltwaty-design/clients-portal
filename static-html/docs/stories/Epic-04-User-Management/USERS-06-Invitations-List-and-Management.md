# USERS-06: Invitations List & Management

| Field          | Value                                          |
| -------------- | ---------------------------------------------- |
| **Story ID**   | USERS-06                                       |
| **Epic**       | Epic 4 — User Management                      |
| **PRD Source** | PRD-04, UC-09 (View Invitations List) & UC-13 (Resend Invitation — from List) & UC-14 (Cancel Invitation — from List) & UC-15 (Export Data — Invitations) |
| **Status**     | Draft                                          |

---

## 1. Context / User Story / Use Case

An admin opens the Invitations page and sees summary statistics (total, pending, accepted, expired) and a table of all invitations sent by the company. The page supports searching by email or phone number, filtering by status/method/department/sent date range/expiry date range, and configurable pagination. Each invitation row has a kebab menu with actions that vary by status: View Details (all), Resend (pending/expired/cancelled), and Cancel (pending only). The admin can also export all invitations as CSV and initiate new invitations (manual or bulk) from this page.

### User Stories

| ID      | User Story |
|---------|------------|
| US-09.1 | As an admin, I want to see a summary of invitation statistics (total, pending, accepted, expired) at a glance. |
| US-09.2 | As an admin, I want to search invitations by email or phone number. |
| US-09.3 | As an admin, I want to filter invitations by status, method, department, sent date range, and expiry date range. |
| US-09.4 | As an admin, I want to resend a pending, expired, or cancelled invitation from the list. |
| US-09.5 | As an admin, I want to cancel a pending invitation from the list. |
| US-09.6 | As an admin, I want to export all invitations as a CSV file for external reporting. |

---

## 2. Pre-conditions

- User is authenticated and has an active session.
- User has Super Admin role (Phase 1 — only role with access).
- Authentication module (AUTH stories) is complete.

---

## 3. Acceptance Criteria

### Stats Cards

| ID       | Criteria |
|----------|----------|
| AC-08.1  | **Given** the invitations page loads, **When** the stats cards are displayed, **Then** they show Total Invitations, Pending, Accepted, and Expired counts. |

### Search

| ID       | Criteria |
|----------|----------|
| AC-08.2  | **Given** the user types at least 2 characters in the search box, **When** they press Enter, **Then** only invitations matching by email or phone are displayed. |

### Filter

| ID       | Criteria |
|----------|----------|
| AC-08.3  | **Given** the user opens the filter drawer, **When** they select filters (status checkboxes, method checkboxes, department, sent date range, expiry date range) and click "Apply Filters", **Then** only matching invitations are shown. |

### Resend Invitation (from List)

| ID       | Criteria |
|----------|----------|
| AC-08.4  | **Given** the user clicks "Resend" from the kebab menu on a pending/expired/cancelled invitation, **When** the resend confirmation is shown and confirmed, **Then** the existing invitation is updated (same ID), the expiry is reset if applicable, the notification is re-sent, and a success message is shown: "Invitation Resent" with the target. |

### Cancel Invitation (from List)

| ID       | Criteria |
|----------|----------|
| AC-08.5  | **Given** the user clicks "Cancel Invitation" from the kebab menu on a pending invitation, **When** the cancel confirmation is shown and confirmed, **Then** the invitation status changes to Cancelled and a success message is shown: "Invitation Cancelled" with the target. |

### Export

| ID       | Criteria |
|----------|----------|
| AC-12.3  | **Given** the user clicks "Export", **When** the export is triggered, **Then** a CSV file is downloaded containing all invitations. Named: `{client-name}-invitations-export-{date}-{time}.csv`. |
| AC-12.4  | **Given** there are no invitation records, **When** the user clicks "Export", **Then** the CSV is downloaded with headers only and no data rows. |
| AC-12.5  | **Given** the user clicks "Export", **When** the export is processing, **Then** a loading indicator is displayed until the file download begins. |
| AC-12.6  | **Given** the total invitation count exceeds 10,000, **When** the user clicks "Export", **Then** the export is blocked and an error message is shown: "Export is limited to 10,000 records. Please use filters to narrow your data." |

---

## 4. Business Rules

| ID    | Rule |
|-------|------|
| BR-01 | Search requires minimum 2 characters, triggered on Enter. Matches by email or phone number. |
| BR-02 | Filters reset to defaults on page refresh. |
| BR-03 | Default sort: created date descending (most recent first). |
| BR-04 | Default pagination: 10 invitations per page, configurable. |
| BR-05 | Invitation statuses: Pending, Accepted, Expired, Cancelled. |
| BR-06 | Kebab menu actions vary by invitation status: |
|       | - **Pending**: View Details, Resend, Cancel |
|       | - **Accepted**: View Details only (no Resend, no Cancel) |
|       | - **Expired**: View Details, Resend (no Cancel) |
|       | - **Cancelled**: View Details, Resend (no Cancel) |
| BR-07 | Resend updates the existing invitation record (same ID). It resets the expiry date if one was originally set, and re-triggers the notification via the original method (email or SMS). |
| BR-08 | Cancel changes the invitation status to Cancelled. A new invitation can be sent to the same email/phone afterwards. |
| BR-09 | Cancel is only available for Pending invitations. Not available for Expired, Accepted, or Cancelled. |
| BR-10 | Export includes ALL invitations regardless of active filters or search, up to 10,000 rows. If total exceeds 10,000, export is blocked. |
| BR-11 | Export file naming: `{client-name}-invitations-export-{date}-{time}.csv`. |
| BR-12 | Only Super Admin can manage invitations in Phase 1. |
| BR-13 | All search, filter, sort, and pagination operations must be server-side. |
| BR-14 | Export rate limit: max 10 exports per admin per hour across all entity types. |
| BR-15 | Filter options include: status checkboxes (Pending, Accepted, Expired, Cancelled), method checkboxes (Email, SMS), department dropdown, sent date range, expiry date range. |

---

## 5. Field Validations

### Search Input

| Field               | Type | Required | Validation |
|---------------------|------|----------|------------|
| Invitations search  | text | No       | Min 2 characters to trigger search. Triggered on Enter. Search by: email or phone. |

---

## 6. Edge Cases / Error States

### Invitations List

| State/Edge Case                        | Expected Behavior |
|----------------------------------------|-------------------|
| No invitations exist                   | Show empty state: icon + "No invitations found" message |
| Search returns no results              | Show empty state: search icon + "No invitations match your search" message |
| Resend a cancelled invitation          | Allowed. Updates the existing record, resets expiry, re-sends notification. |
| Cancel an already expired invitation   | "Cancel Invitation" is not available for expired invitations (only for pending). |
| Invitation accepted by user            | Status changes to "Accepted". Resend and Cancel actions are not available. |
| Export with > 10,000 invitations       | Export blocked with error: "Export is limited to 10,000 records. Please use filters to narrow your data." |
| Export with no invitations             | CSV downloaded with headers only, no data rows. |

### Confirmation Dialogs

| Action              | Title               | Body | Buttons |
|---------------------|----------------------|------|---------|
| Cancel Invitation   | Cancel Invitation    | "Are you sure you want to cancel the invitation for **{email/phone}**?" | Keep Invitation / Cancel Invitation |
| Resend Invitation   | Resend Invitation    | "Are you sure you want to resend the invitation to **{email/phone}**?" | Cancel / Resend |

### Success Messages (Page-Level)

| Action              | Title                  | Body |
|---------------------|------------------------|------|
| Invitation Cancelled | Invitation Cancelled  | "The invitation to **{email/phone}** has been cancelled." |
| Invitation Resent    | Invitation Resent     | "The invitation to **{email/phone}** has been resent." |

---

## 7. Error Messages

| Trigger | Display Type | English Text | Arabic Text |
|---------|-------------|--------------|-------------|
| Cancel invitation failed | toast (error) | "Failed to cancel invitation. Please try again." | "فشل إلغاء الدعوة. يرجى المحاولة مرة أخرى." |
| Resend invitation failed | toast (error) | "Failed to resend invitation. Please try again." | "فشل إعادة إرسال الدعوة. يرجى المحاولة مرة أخرى." |
| Invitation cancelled successfully | page (success) | "Invitation Cancelled. The invitation to **{target}** has been cancelled." | "تم إلغاء الدعوة. تم إلغاء الدعوة لـ **{target}**." |
| Invitation resent successfully | page (success) | "Invitation Resent. The invitation to **{target}** has been resent." | "تم إعادة إرسال الدعوة. تم إعادة إرسال الدعوة لـ **{target}**." |
| Export started | toast (success) | "Export started! The file will be downloaded shortly." | "بدأ التصدير! سيتم تنزيل الملف قريباً." |
| Export failed | toast (error) | "Export failed. Please try again." | "فشل التصدير. يرجى المحاولة مرة أخرى." |
| Export exceeds 10,000 records | dialog (error) | "Export is limited to 10,000 records. Please use filters to narrow your data." | "التصدير محدود بـ 10,000 سجل. يرجى استخدام الفلاتر لتضييق نطاق البيانات." |

---

## 8. Flow

```mermaid
flowchart TD
    IL[Invitations Page] --> IL_STATS["View stats: Total / Pending / Accepted / Expired"]
    IL --> IL_SEARCH["Search by email or phone<br/>(Enter to trigger, min 2 chars)"]
    IL --> IL_FILTER["Filter by status, method, department,<br/>sent date range, expiry date range"]

    IL --> KEBAB[Kebab Menu Actions per Row]
    KEBAB --> K_VIEW["View Details → invitation-details page"]
    KEBAB --> K_RESEND["Resend (pending/expired/cancelled)"]
    KEBAB --> K_CANCEL["Cancel (pending only)"]

    K_RESEND --> R_CONFIRM{Confirm resend?}
    R_CONFIRM -- Yes --> R_DO["Update existing record (same ID)<br/>Reset expiry if set<br/>Re-send notification"]
    R_DO --> R_OK["Success: 'Invitation Resent'"]
    R_CONFIRM -- No --> IL

    K_CANCEL --> C_CONFIRM{Confirm cancel?}
    C_CONFIRM -- Yes --> C_DO["Set status to Cancelled"]
    C_DO --> C_OK["Success: 'Invitation Cancelled'"]
    C_CONFIRM -- No --> IL

    IL --> IL_EXPORT["Export → Download all invitations CSV<br/>(max 10,000 rows)"]
    IL --> IL_INVITE["Invite Employee dropdown"]
    IL_INVITE --> INV_MANUAL["Manually → invitation-send page"]
    IL_INVITE --> INV_BULK["Upload File → invitation-bulk-send page"]
```

---

## 9. Technical Requirements

| Requirement                    | Target |
|--------------------------------|--------|
| Invitations list page load     | < 2 seconds |
| Export generation              | < 10 seconds for up to 10,000 records |
| API response time              | < 500ms for standard operations |

---

## 10. Security Requirements

| Requirement                       | Details |
|-----------------------------------|---------|
| Role-based access                 | Only Super Admin can access invitations in Phase 1. Direct URL access by unauthorized users returns 403. |
| Server-side operations            | All search, filter, sort, and pagination must be server-side. The browser must never receive the full invitation dataset. |
| CSV export injection prevention   | Prepend `'` to any cell value starting with `=`, `+`, `-`, or `@`. |
| Export rate limit                 | Max 10 exports per admin per hour across all entity types. |
| Export watermarking               | All exported CSV files include embedded metadata: admin name/email, export timestamp, entity type, company context. |
| Entity identifiers                | Invitation IDs in URLs/APIs must use UUIDs (v4). No sequential integers. Object-level authorization on every API request. |
| Invitation token security         | Each invitation has a unique, non-guessable token (CSPRNG 256-bit, stored as SHA-256 hash). Tokens are invalidated on acceptance or cancellation. |

---

## 11. Data Requirements

> All events carry `product = client_portal`. Audit log schema follows PRD-00, Section 9.

| Event                      | Fields | Purpose |
|----------------------------|--------|---------|
| `invitation.resent`        | actor_id, invitation_id, target, timestamp | Track invitation resends from list |
| `invitation.cancelled`     | actor_id, invitation_id, target, timestamp | Track invitation cancellations from list |
| `export.triggered`         | actor_id, company_id, export_type (`invitations`), row_count, file_name, timestamp | Track CSV export activity |

---

## 12. UI Requirements

### Pages

| Page             | File Path                    |
|------------------|------------------------------|
| Invitations List | `users/invitations.html`     |

### Key UI Patterns

- **Stats Cards**: 4 cards — Total Invitations, Pending, Accepted, Expired.
- **Search**: Text input with search icon, triggered on Enter, min 2 characters.
- **Filter Drawer**: Right slide-out drawer with status checkboxes, method checkboxes, department dropdown, sent date range, expiry date range. Apply Filters and Reset buttons.
- **Table**: Columns include recipient (email/phone), method (Email/SMS badge), department, status badge, sent date, expiry date, actions (kebab menu).
- **Kebab Menus**: Three-dot menu with View Details, Resend, Cancel — actions vary by invitation status.
- **Pagination**: Default 10 per page, configurable. Page navigation at bottom.
- **Empty States**: Icon and message for no invitations or no search results.
- **Status Badges**: Color-coded — Pending (warning/yellow), Accepted (success/green), Expired (danger/red), Cancelled (neutral/gray).
- **Invite Dropdown**: Button with two options — "Manually" and "Upload File".

### Localization

- Page must support English and Arabic.
- Full RTL layout when Arabic is selected.
- All labels, buttons, badges, and messages must support EN/AR.
- Date format adapts to locale.
- Numbers: Latin numerals (0-9) with comma as thousand separator.

### Accessibility

| Requirement            | Details |
|------------------------|---------|
| Kebab menus            | Keyboard accessible, focus trap within menu |
| Filter drawer          | Focus trap when open, Escape to close |
| Confirmation dialogs   | Focus trap, Escape to close, aria-labelledby for title |
| Pagination             | Keyboard navigable, ARIA labels for page numbers |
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

- [ ] **UI implemented** — Invitations list page matches `users/invitations.html` wireframe
- [ ] **Responsive** — Tested on desktop, tablet, and mobile viewports
- [ ] **Stats cards** — Display correct counts for Total, Pending, Accepted, Expired
- [ ] **Search** — Server-side search by email/phone works with 2-char minimum
- [ ] **Filter drawer** — All filter fields (status, method, department, date ranges) work correctly
- [ ] **Pagination** — Default 10 per page, configurable, navigation works
- [ ] **Kebab menu** — Correct actions per status (View/Resend/Cancel)
- [ ] **Resend flow** — Confirmation dialog, record update, notification re-sent, success message
- [ ] **Cancel flow** — Confirmation dialog, status change, success message
- [ ] **Export** — CSV download with correct naming, injection prevention, watermarking
- [ ] **Empty states** — Render correctly for no data and no search results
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
