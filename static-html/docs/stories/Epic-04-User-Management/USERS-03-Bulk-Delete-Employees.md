# USERS-03: Bulk Delete Employees (CSV)

| Field          | Value                                          |
| -------------- | ---------------------------------------------- |
| **Story ID**   | USERS-03                                       |
| **Epic**       | Epic 4 — User Management                      |
| **PRD Source** | PRD-04, UC-05 (Delete Employees — Bulk via CSV) |
| **Status**     | Draft                                          |

---

## 1. Context / User Story / Use Case

An admin navigates to the bulk delete page (from the employees list "Delete Multiple" option) and uses a 3-step wizard to delete multiple employees via CSV upload. Step 1 (Upload): the admin uploads a CSV file containing employee identifiers (employee_id, email, or phone — one column). Step 2 (Review): the system validates each row and shows stats (Valid for Deletion, Not Found, Invalid) with a review table where individual rows can be removed. Step 3 (Confirm): a final confirmation page with a warning message shows only valid employees, with an optional pre-deletion data export. On confirmation, the employees are soft-deleted and a success modal appears.

### User Stories

| ID      | User Story |
|---------|------------|
| US-05.1 | As an admin, I want to upload a CSV file with employee identifiers to delete multiple employees at once. |
| US-05.2 | As an admin, I want to download a CSV template so I know the required format for bulk deletion. |
| US-05.3 | As an admin, I want to review the uploaded data and see which employees are valid, not found, or invalid before confirming deletion. |
| US-05.4 | As an admin, I want to remove individual employees from the review list before confirming. |
| US-05.5 | As an admin, I want to optionally export the deleted employees' data before confirming the deletion. |

---

## 2. Pre-conditions

- User is authenticated and has an active session.
- User has Super Admin role (Phase 1 — only role with access).
- USERS-01 (Employees List) is complete (navigation entry point via "Delete Multiple").
- At least one employee exists in the system for a meaningful bulk delete.

---

## 3. Acceptance Criteria

### Step 1: Upload

| ID       | Criteria |
|----------|----------|
| AC-05.1  | **Given** the user is on step 1 (Upload), **When** they upload a non-CSV file, **Then** an error is shown: "Please upload a CSV file only." |
| AC-05.2  | **Given** the user is on step 1 (Upload), **When** they upload a file larger than 3MB, **Then** an error is shown: "File size must be less than 3MB." |
| AC-05.3  | **Given** the user uploads a valid CSV, **When** the upload completes, **Then** a file preview shows the file name, size, and an upload progress indicator. The "Next" button becomes enabled. |

### Step 2: Review

| ID       | Criteria |
|----------|----------|
| AC-05.4  | **Given** the user is on step 2 (Review), **When** the review table loads, **Then** stats cards show counts for Valid for Deletion, Not Found, and Invalid. |
| AC-05.5  | **Given** the review table, **When** the user clicks the remove button on a row, **Then** the row is removed from the list and counts are updated. |

### Step 3: Confirm

| ID       | Criteria |
|----------|----------|
| AC-05.6  | **Given** the user is on step 3 (Confirm), **When** the confirmation page loads, **Then** a red warning box states: "Warning: This action cannot be undone. {count} employees will be permanently deleted from the system." Only valid employees are shown. |
| AC-05.7  | **Given** the user checks "Export deleted employees data before deletion", **When** they confirm deletion, **Then** a CSV of the deleted employees is downloaded before the deletion proceeds. |
| AC-05.8  | **Given** the user confirms deletion, **When** the operation succeeds, **Then** a success modal shows: "Deletion Successful! {count} employees have been deleted from the system." with an OK button that redirects to the employees list. |

---

## 4. Business Rules

| ID    | Rule |
|-------|------|
| BR-01 | CSV file must be `.csv` format only. Max file size: 3MB. Max rows: 1,000. |
| BR-02 | CSV must contain exactly one column: `employee_id`, `email`, or `phone`. First row must be a column header. |
| BR-03 | A downloadable CSV template is available on step 1 so admins know the required format. |
| BR-04 | Each row is validated and categorized as: Valid for Deletion, Not Found, or Invalid. |
| BR-05 | Admins can remove individual rows from the review list in step 2. Removing a row updates the stats counts. |
| BR-06 | If all rows are removed or all are invalid/not found, the "Next" button in step 2 is disabled. |
| BR-07 | Step 3 only shows valid employees (not found and invalid rows are excluded). |
| BR-08 | The warning message on step 3 intentionally uses "permanently deleted" language for user deterrence. The backend operation is always a soft delete. |
| BR-09 | Optional pre-deletion export: if the checkbox is checked, a CSV of the to-be-deleted employees is downloaded before the deletion executes. |
| BR-10 | Delete is a soft delete — each employee record is marked inactive. Their family members become inactive, pending invitations become unusable, points balance is preserved. |
| BR-11 | After successful deletion, a success modal appears. Clicking OK redirects to the employees list. |
| BR-12 | Cancelling at any step discards all data and redirects to the employees list. No auto-save. |
| BR-13 | Browser refresh mid-wizard loses all unsaved data. |
| BR-14 | Only Super Admin can perform bulk deletes in Phase 1. |
| BR-15 | Wizard stepper: horizontal steps with numbered circles. Completed steps show checkmarks. Only backward navigation is clickable. |
| BR-16 | Max 5 bulk operations per admin per hour. Counter resets at the top of each clock hour. |
| BR-17 | When the bulk delete exceeds configured thresholds (record count), 2FA re-authentication is required before execution. Exceeding thresholds also triggers a Slack alert. |

---

## 5. Field Validations

### Bulk Delete CSV File

| Field    | Type | Required | Validation |
|----------|------|----------|------------|
| CSV File | file | Yes      | Format: CSV only (`.csv`). Max size: 3MB. Max rows: 1,000. Must contain one column: `employee_id` or `email` or `phone`. First row must be a column header. |

---

## 6. Edge Cases / Error States

### Bulk Delete Wizard

| State/Edge Case                     | Expected Behavior |
|-------------------------------------|-------------------|
| Upload non-CSV file                 | Error: "Please upload a CSV file only." |
| Upload file > 3MB                   | Error: "File size must be less than 3MB." |
| Upload file > 1,000 rows            | Error: "Maximum 1,000 rows per file." |
| CSV missing required column         | Error: "The file must contain a column: employee_id, email, or phone." |
| All rows are invalid/not found      | Step 2 shows stats, but no rows proceed to step 3. "Next" button is disabled. |
| User removes all rows in review     | Alert: "No employees left in the list. Returning to upload step." Redirect to step 1. |
| Cancel at any step                  | Discard all data, redirect to employees list |
| Browser refresh mid-wizard          | Unsaved data is lost (no auto-save) |

### Confirmation Dialogs

| Action              | Title                   | Body | Buttons |
|---------------------|-------------------------|------|---------|
| Confirm Deletion    | (Step 3 page content)   | Red warning box: "Warning: This action cannot be undone. {count} employees will be permanently deleted from the system." | Cancel / Confirm Deletion |
| Deletion Successful | Deletion Successful!    | "{count} employees have been deleted from the system." | OK |

---

## 7. Error Messages

| Trigger | Display Type | English Text | Arabic Text |
|---------|-------------|--------------|-------------|
| Non-CSV file uploaded | dialog (error) | "Please upload a CSV file only." | "يرجى تحميل ملف CSV فقط." |
| File exceeds 3MB | dialog (error) | "File size must be less than 3MB." | "حجم الملف يجب أن يكون أقل من 3 ميجابايت." |
| File exceeds 1,000 rows | dialog (error) | "Maximum 1,000 rows per file." | "الحد الأقصى 1,000 صف لكل ملف." |
| Missing required column | dialog (error) | "The file must contain a column: employee_id, email, or phone." | "يجب أن يحتوي الملف على عمود: employee_id أو email أو phone." |
| All rows removed in review | dialog (warning) | "No employees left in the list. Returning to upload step." | "لا يوجد موظفون في القائمة. العودة لخطوة التحميل." |
| Deletion successful | page (success) | "Deletion Successful! {count} employees have been deleted from the system." | "تم الحذف بنجاح! تم حذف {count} موظف(ين) من النظام." |

---

## 8. Flow

```mermaid
flowchart TD
    BD1["Step 1: Upload File"]
    BD1 --> BD1_DL["Download Template"]
    BD1 --> BD1_UP["Upload CSV (max 3MB, 1000 rows)"]
    BD1_UP --> BD1_V{Valid file?}
    BD1_V -- No --> BD1_ERR["Show error (wrong type, too large, too many rows, or missing column)"]
    BD1_ERR --> BD1
    BD1_V -- Yes --> BD1_PREVIEW["Show file preview (name, size, progress)"]
    BD1_PREVIEW --> BD2

    BD2["Step 2: Review"]
    BD2 --> BD2_STATS["Stats: Valid / Not Found / Invalid"]
    BD2 --> BD2_TABLE["Review table with status badges"]
    BD2 --> BD2_REMOVE["Remove individual rows → Update counts"]
    BD2 --> BD2_CHECK{Any valid rows left?}
    BD2_CHECK -- No --> BD2_EMPTY["Alert: No employees left → Return to step 1"]
    BD2_CHECK -- Yes --> BD3

    BD3["Step 3: Confirm"]
    BD3 --> BD3_WARN["Red warning: This action cannot be undone"]
    BD3 --> BD3_TABLE["Valid employees table (read-only)"]
    BD3 --> BD3_EXPORT["Optional: Export data before deletion"]
    BD3 --> BD3_CONFIRM["Confirm Deletion"]
    BD3_CONFIRM --> BD3_REAUTH{Threshold exceeded?}
    BD3_REAUTH -- Yes --> BD3_2FA["2FA re-authentication required"]
    BD3_2FA --> BD3_PROCESS["Process deletion"]
    BD3_REAUTH -- No --> BD3_PROCESS
    BD3_PROCESS --> BD3_SUCCESS["Success modal → OK → Redirect to employees list"]
```

---

## 9. Technical Requirements

| Requirement                     | Target |
|---------------------------------|--------|
| CSV file upload processing      | < 5 seconds for a 1,000-row file |
| Bulk delete operation           | < 30 seconds for 1,000 employees |
| API response time               | < 500ms for standard operations |

---

## 10. Security Requirements

| Requirement                       | Details |
|-----------------------------------|---------|
| Role-based access                 | Only Super Admin can perform bulk deletes in Phase 1. Direct URL access by unauthorized users returns 403. |
| CSV upload validation             | Server-side validation: validate file MIME type matches CSV, enforce size limits (3MB), enforce row limits (1,000), sanitize all imported data to prevent injection attacks. |
| CSV upload SSRF prevention        | Direct file uploads only (`multipart/form-data`). URL-based fetching is disabled. Validate CSV files using magic bytes, not just `.csv` extension. |
| Soft delete                       | All deletions are soft deletes — records marked inactive with actor, timestamp. Retained for audit. |
| Entity identifiers                | Employee IDs in URLs/APIs must use UUIDs (v4). No sequential integers. |
| Bulk operations rate limit        | Max 5 bulk operations per admin per hour. Counter resets at the top of each clock hour. |
| Bulk operations re-authentication | When the bulk delete exceeds configured thresholds (record count), 2FA re-authentication is required before execution. Exceeding thresholds also triggers a Slack alert. |
| Pre-deletion export security      | If pre-deletion export is selected, apply CSV injection prevention (prepend `'` to cells starting with `=`, `+`, `-`, `@`). |

---

## 11. Data Requirements

> All events carry `product = client_portal`. Audit log schema follows PRD-00, Section 9.

| Event                    | Fields | Purpose |
|--------------------------|--------|---------|
| `employee.bulk_deleted`  | actor_id, employee_ids (list), count, deletion_method (`bulk_csv`), timestamp | Track bulk deletion via CSV upload. One event per bulk operation. |
| `export.triggered`       | actor_id, company_id, export_type (`employees`), row_count, file_name, timestamp | Track pre-deletion export (only if the optional export checkbox is checked) |

---

## 12. UI Requirements

### Pages

| Page                  | File Path                              |
|-----------------------|----------------------------------------|
| Bulk Delete Employees | `users/employee-delete-multiple.html`  |

### Key UI Patterns

- **Wizard Stepper**: Horizontal 3-step stepper with numbered circles. Completed steps show checkmarks. Only backward navigation is clickable.
- **Step 1 — Upload**: Drag-and-drop zone or file picker. Download Template link. File preview with name, size, and progress indicator after upload.
- **Step 2 — Review**: Stats cards (Valid for Deletion, Not Found, Invalid). Table with employee identifier, matched name, status badge, and remove button per row.
- **Step 3 — Confirm**: Red warning box. Read-only table of valid employees. Checkbox: "Export deleted employees data before deletion". Confirm Deletion button.
- **Success Modal**: Overlay modal with success icon, count message, and OK button.

### Localization

- Page must support English and Arabic.
- Full RTL layout when Arabic is selected.
- All step labels, buttons, warnings, and messages must support EN/AR.

### Accessibility

| Requirement            | Details |
|------------------------|---------|
| Wizard steps           | ARIA roles for stepper navigation, step status communicated |
| File upload            | Keyboard accessible, ARIA labels for drag-and-drop area |
| Review table           | Keyboard navigable, remove button accessible |
| Confirmation dialogs   | Focus trap, Escape to close, aria-labelledby for title |

### Design Reference

- Font: Poppins (Google Fonts)
- Primary color: Green (`#00CE8B`)
- Icon library: Lucide Icons
- WCAG 2.1 Level AA compliance
- Minimum 4.5:1 color contrast ratio for text

---

## 13. Definition of Done

### Implementation

- [ ] **UI implemented** — Bulk delete wizard matches `users/employee-delete-multiple.html` wireframe
- [ ] **Responsive** — Tested on desktop, tablet, and mobile viewports
- [ ] **Step 1** — File upload with validation (type, size, rows, column), template download, file preview
- [ ] **Step 2** — Stats cards, review table with status badges, row removal updates counts
- [ ] **Step 3** — Warning box, valid employees table, optional pre-deletion export, confirm button
- [ ] **Wizard navigation** — Forward/backward, cancel at any step, stepper state
- [ ] **Success modal** — Displays count, OK redirects to employees list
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
- [ ] **Performance** — Upload processing and deletion times meet targets from Section 9

### Process

- [ ] **Code review** — PR reviewed and approved by at least one team member
- [ ] **QA sign-off** — QA team has verified the story against all above criteria
