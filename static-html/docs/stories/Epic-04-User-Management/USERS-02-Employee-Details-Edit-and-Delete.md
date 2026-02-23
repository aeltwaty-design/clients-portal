# USERS-02: Employee Details, Edit & Delete

| Field          | Value                                          |
| -------------- | ---------------------------------------------- |
| **Story ID**   | USERS-02                                       |
| **Epic**       | Epic 4 — User Management                      |
| **PRD Source** | PRD-04, UC-02 (View Employee Details) & UC-03 (Edit Employee) & UC-04 (Delete Employee — Single) |
| **Status**     | Draft                                          |

---

## 1. Context / User Story / Use Case

An admin clicks on an employee from the employees list to view their full profile. The details page shows a header with avatar, name, email, employee ID, status badge, and department badge. A stats grid displays points balance, points earned, points used, and family members count. The page has two tabs: "Personal Info" (showing all employee fields with inline edit modals for email, phone, and department) and "Family Members" (listing linked family members with navigation to their details). The admin can also delete the employee from this page or grant points (future module).

### User Stories

| ID      | User Story |
|---------|------------|
| US-02.1 | As an admin, I want to see the employee's personal information (name, email, phone, date of birth). |
| US-02.2 | As an admin, I want to see the employee's employment details (ID, department, join date, status). |
| US-02.3 | As an admin, I want to see the employee's points summary (balance, earned, used). |
| US-02.4 | As an admin, I want to see a count of the employee's family members. |
| US-02.5 | As an admin, I want to edit the employee's email, phone, or department via an inline edit modal. |
| US-02.6 | As an admin, I want to view the employee's family members in a separate tab and navigate to their details. |
| US-02.7 | As an admin, I want to delete the employee from the details page with a confirmation prompt. |

---

## 2. Pre-conditions

- User is authenticated and has an active session.
- User has Super Admin role (Phase 1 — only role with access).
- Employee record exists in the system.
- USERS-01 (Employees List) is complete (navigation entry point).

---

## 3. Acceptance Criteria

### Employee Header & Stats

| ID       | Criteria |
|----------|----------|
| AC-02.1  | **Given** the employee details page loads, **When** the header is displayed, **Then** it shows the employee's avatar, name, email, employee ID, status badge, and department badge. |
| AC-02.2  | **Given** the employee details page, **When** the stats grid is displayed, **Then** it shows Points Balance, Points Earned, Points Used, and Family Members count. |

### Personal Info Tab

| ID       | Criteria |
|----------|----------|
| AC-02.3  | **Given** the "Personal Info" tab is active, **When** the user clicks the pencil icon next to Email, **Then** an edit modal opens with the current email pre-filled. |
| AC-02.4  | **Given** the edit modal is open, **When** the user clears the field and clicks "Save Changes", **Then** the field border turns red and saving is blocked. |
| AC-02.5  | **Given** the edit modal is open with a valid value, **When** the user clicks "Save Changes", **Then** the field value updates on the page and the modal closes. |

### Edit Validation

| ID       | Criteria |
|----------|----------|
| AC-03.1  | **Given** the edit modal for Email, **When** the user enters an invalid email format, **Then** browser validation prevents saving. |
| AC-03.2  | **Given** the edit modal for Phone, **When** the user enters a phone number not matching Saudi mobile format (+966 5X XXX XXXX), **Then** an error is shown. |
| AC-03.3  | **Given** the edit modal for Department, **When** the modal opens, **Then** a dropdown of predefined departments (from Settings) is displayed with the current value pre-selected. |

### Family Members Tab

| ID       | Criteria |
|----------|----------|
| AC-02.6  | **Given** the "Family Members" tab is clicked, **When** the tab content loads, **Then** family members are listed with avatar, name, relationship, and a "View Details" link. |

### Delete Employee

| ID       | Criteria |
|----------|----------|
| AC-02.7  | **Given** the user clicks "Delete Employee", **When** the confirmation dialog is shown and confirmed, **Then** the employee is soft-deleted and the user is redirected to the employees list. |
| AC-04.1  | **Given** the user confirms employee deletion, **When** the system processes it, **Then** the employee account becomes inactive (soft delete). |
| AC-04.2  | **Given** an employee is deleted, **When** the deletion is processed, **Then** all linked family members' accounts become inactive. |
| AC-04.3  | **Given** an employee is deleted, **When** the deletion is processed, **Then** any pending invitations associated with the employee remain in the system but become unusable. |
| AC-04.4  | **Given** an employee is deleted, **When** the deletion is processed, **Then** the employee's points balance is preserved as-is (not forfeited). |

---

## 4. Business Rules

| ID    | Rule |
|-------|------|
| BR-01 | Only three fields are editable: Email, Phone, and Department. All other fields are read-only. |
| BR-02 | Each editable field has its own pencil icon that opens a dedicated edit modal. |
| BR-03 | Edit modal pre-fills with the current value. Saving with an empty field is blocked (red border). |
| BR-04 | Department dropdown is populated from the predefined department list (sourced from Departments module). |
| BR-05 | Delete is a soft delete — the employee record is marked inactive, not physically removed. |
| BR-06 | On employee deletion: all linked family members become inactive, pending invitations become unusable, points balance is preserved as-is. |
| BR-07 | After successful deletion, the admin is redirected to the employees list. |
| BR-08 | "Grant Points" button appears on the page but the flow is owned by the Points & Wallet module (future). |
| BR-09 | Only Super Admin can view/edit/delete employees in Phase 1. |
| BR-10 | The Personal Info tab shows: name, email (editable), phone (editable), date of birth, employee ID, department (editable), join date, status. |
| BR-11 | The Family Members tab shows a list of linked family members with avatar, name, relationship, and "View Details" navigation link. |

---

## 5. Field Validations

### Edit Employee — Email

| Field | Type  | Required | Validation |
|-------|-------|----------|------------|
| Email | email | Yes      | Valid email format (contains `@` and valid domain), max 100 characters, non-empty. |

### Edit Employee — Phone

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| Phone | tel  | Yes      | Saudi mobile format: `+966 5X XXX XXXX`. 9 digits without country code, 12 digits with country code. Non-empty. |

### Edit Employee — Department

| Field      | Type   | Required | Validation |
|------------|--------|----------|------------|
| Department | select | Yes      | Must select one from predefined list (sourced from Departments module). Non-empty. |

---

## 6. Edge Cases / Error States

### Employee Details

| State/Edge Case                     | Expected Behavior |
|-------------------------------------|-------------------|
| Employee has no family members      | Family Members tab shows empty state: "No family members found" |
| Employee has 0 points               | Points Balance, Points Earned, Points Used all show 0 |
| Edit field with empty value         | Field border turns red, save is blocked |
| Edit email with invalid format      | Browser validation prevents saving |
| Edit phone with non-Saudi format    | Error shown: "Please enter a valid Saudi mobile number (+966 5X XXX XXXX)." Save is blocked. |
| Close edit modal via Escape key     | Modal closes without saving |
| Close edit modal via overlay click  | Modal closes without saving |

### Confirmation Dialogs

| Action          | Title           | Body | Buttons |
|-----------------|-----------------|------|---------|
| Delete Employee | Delete Employee | "Are you sure you want to delete this employee? **{Employee Name}** will be permanently removed. This action cannot be undone." | Cancel / Delete Employee |

---

## 7. Error Messages

| Trigger | Display Type | English Text | Arabic Text |
|---------|-------------|--------------|-------------|
| Edit field is empty | inline (error) | "This field cannot be empty." | "هذا الحقل مطلوب." |
| Invalid email format | inline (error) | "Please enter a valid email address." | "يرجى إدخال بريد إلكتروني صالح." |
| Invalid phone format | inline (error) | "Please enter a valid Saudi mobile number (+966 5X XXX XXXX)." | "يرجى إدخال رقم جوال سعودي صالح (+966 5X XXX XXXX)." |
| Edit saved successfully | toast (success) | "Employee details updated successfully." | "تم تحديث بيانات الموظف بنجاح." |
| Delete failed | toast (error) | "Failed to delete employee. Please try again." | "فشل حذف الموظف. يرجى المحاولة مرة أخرى." |
| Delete successful | toast (success) | "Employee has been deleted successfully." | "تم حذف الموظف بنجاح." |

---

## 8. Flow

```mermaid
flowchart TD
    ED[Employee Details Page] --> ED_INFO["Tab 1: Personal Info<br/>(name, email*, phone*, DOB, ID, department*, join date, status)<br/>* = editable"]
    ED --> ED_FAMILY["Tab 2: Family Members<br/>(list with View Details links)"]
    ED --> ED_POINTS["Grant Points → Future module"]
    ED --> ED_DELETE["Delete Employee"]
    ED_DELETE --> ED_CONFIRM{Confirm?}
    ED_CONFIRM -- Yes --> ED_SOFT["Soft delete employee<br/>→ Family members become inactive<br/>→ Points balance preserved<br/>→ Pending invitations unusable"]
    ED_SOFT --> ED_REDIRECT["Redirect to employees list"]
    ED_CONFIRM -- No --> ED
    ED_INFO --> ED_EDIT["Click pencil icon → Edit Modal"]
    ED_EDIT --> ED_MODAL{Valid input?}
    ED_MODAL -- Yes --> ED_SAVE["Save → Update field on page"]
    ED_MODAL -- No --> ED_ERR["Red border on field"]
    ED_ERR --> ED_EDIT
```

---

## 9. Technical Requirements

| Requirement                    | Target |
|--------------------------------|--------|
| Employee details page load     | < 1.5 seconds |
| Edit employee field save       | < 1 second |
| API response time              | < 500ms for standard operations |

---

## 10. Security Requirements

| Requirement                       | Details |
|-----------------------------------|---------|
| Role-based access                 | Only Super Admin can view/edit/delete employees in Phase 1. Direct URL access by unauthorized users returns 403. |
| Entity identifiers                | Employee IDs in URLs must use UUIDs (v4). No sequential integers. Object-level authorization on every API request. |
| Soft delete                       | Employee deletion is always a soft delete — record marked inactive with actor, timestamp, and reason. Retained for audit. |
| Input sanitization                | All editable fields (email, phone, department) must be sanitized server-side. Context-aware output encoding on render. |
| PII handling in audit             | For PII fields (email, phone): audit events log hashed values using SHA-256 (`old_email_hash`, `new_email_hash`, `old_phone_hash`, `new_phone_hash`). For non-PII fields (department): log plain old/new values. |

---

## 11. Data Requirements

> All events carry `product = client_portal`. Audit log schema follows PRD-00, Section 9.

| Event                  | Fields | Purpose |
|------------------------|--------|---------|
| `employee.viewed`      | actor_id, employee_id, timestamp | Track employee profile views |
| `employee.updated`     | actor_id, employee_id, changed_fields (list), timestamp. PII fields (email, phone): `old_email_hash`, `new_email_hash`, `old_phone_hash`, `new_phone_hash` (SHA-256). Non-PII fields (department): `old_department`, `new_department`. | Track edits to employee details |
| `employee.deleted`     | actor_id, employee_id, deletion_method (`single`), timestamp | Track employee soft deletion from details page |

---

## 12. UI Requirements

### Pages

| Page             | File Path                        |
|------------------|----------------------------------|
| Employee Details | `users/employee-details.html`    |

### Key UI Patterns

- **Header**: Avatar, name, email, employee ID badge, status badge (Active/Inactive), department badge.
- **Stats Grid**: 4 stat cards — Points Balance, Points Earned, Points Used, Family Members count.
- **Tabs**: "Personal Info" (default active) and "Family Members".
- **Personal Info Tab**: Field rows showing label and value. Editable fields (email, phone, department) have a pencil icon button.
- **Edit Modal**: Overlay modal with field label, pre-filled input, Cancel and "Save Changes" buttons. Auto-focus on input field.
- **Family Members Tab**: List of family members with avatar, name, relationship badge, "View Details" link.
- **Action Buttons**: "Grant Points" (future) and "Delete Employee" in the header area.

### Localization

- Page must support English and Arabic.
- Full RTL layout when Arabic is selected.
- All labels, badges, buttons, and messages must support EN/AR.
- Date format adapts to locale.
- Family member relationship labels (Spouse, Son, Daughter, Brother, Sister, Parent, Other) must be translated.

### Accessibility

| Requirement            | Details |
|------------------------|---------|
| Edit modal             | Focus trap, auto-focus on input, Escape to close |
| Confirmation dialogs   | Focus trap, Escape to close, aria-labelledby for title |
| Tabs                   | Keyboard navigable, ARIA roles for tablist/tab/tabpanel |
| Pencil edit buttons    | Keyboard accessible, aria-label "Edit {field name}" |

### Design Reference

- Font: Poppins (Google Fonts)
- Primary color: Green (`#00CE8B`)
- Icon library: Lucide Icons
- WCAG 2.1 Level AA compliance
- Minimum 4.5:1 color contrast ratio for text

---

## 13. Definition of Done

### Implementation

- [ ] **UI implemented** — Employee details page matches `users/employee-details.html` wireframe
- [ ] **Responsive** — Tested on desktop, tablet, and mobile viewports
- [ ] **Header** — Displays avatar, name, email, ID, status badge, department badge
- [ ] **Stats grid** — Shows Points Balance, Earned, Used, Family Members count
- [ ] **Personal Info tab** — All fields display correctly, pencil icons on editable fields
- [ ] **Edit modals** — Email, Phone, Department modals open/close/save correctly
- [ ] **Validation rules** — Client-side and server-side validation per Section 5
- [ ] **Family Members tab** — Lists family members with navigation links
- [ ] **Delete flow** — Confirmation dialog, soft delete, redirect to list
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
