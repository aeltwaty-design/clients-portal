# USERS-01: Employees List & Management

| Field          | Value                                          |
| -------------- | ---------------------------------------------- |
| **Story ID**   | USERS-01                                       |
| **Epic**       | Epic 4 — User Management                      |
| **PRD Source** | PRD-04, UC-01 (View Employees List) & UC-15 (Export Data — Employees) |
| **Status**     | Draft                                          |

---

## 1. Context / User Story / Use Case

An admin opens the Employees page and sees summary statistics (total, active, inactive, pending invitations) and a table of all employees. The page supports searching by name/email/employee number, filtering by status/department/join date/points balance, sorting via column headers, and configurable pagination. Admins can perform single-employee actions via a kebab menu (view details, grant points, delete), select multiple employees (max 50) for bulk actions (delete, grant points), export all employees as CSV, initiate the invite flow (manual or file upload), and navigate to the bulk delete page.

### User Stories

| ID       | User Story |
|----------|------------|
| US-01.1  | As an admin, I want to see a summary of employee statistics (total, active, inactive, pending invitations) at a glance. |
| US-01.2  | As an admin, I want to search employees by name, email, or employee number so I can quickly find a specific person. |
| US-01.3  | As an admin, I want to filter employees by status, department, join date range, and points balance range. |
| US-01.4  | As an admin, I want to sort the employees table by clicking column headers so I can organize the data. |
| US-01.5  | As an admin, I want to paginate through employees with a configurable page size (default 10). |
| US-01.6  | As an admin, I want to select multiple employees (max 50) and perform bulk actions (delete, grant points). |
| US-01.7  | As an admin, I want to export all employees as a CSV file for external reporting. |
| US-01.8  | As an admin, I want to delete an employee from the list via the kebab menu with a confirmation prompt. |
| US-01.9  | As an admin, I want to invite new employees (manually or via file upload) from a dropdown on the employees page. |
| US-01.10 | As an admin, I want to navigate to the bulk delete page to delete employees via CSV file upload. |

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
| AC-01.1  | **Given** the employees page loads, **When** the stats cards are displayed, **Then** they show Total Employees, Active, Inactive, and Pending Invitations counts. |

### Search

| ID       | Criteria |
|----------|----------|
| AC-01.2  | **Given** the user types at least 2 characters in the search box, **When** they press Enter, **Then** only employees matching by name, email, or employee number are displayed. When the search field is cleared, results are restored to default. |

### Filter

| ID       | Criteria |
|----------|----------|
| AC-01.3  | **Given** the user opens the filter drawer, **When** they select filters (status, department, join date range, points balance range) and click "Apply", **Then** only matching employees are shown. Filters reset to defaults on page refresh. |

### Sort & Pagination

| ID       | Criteria |
|----------|----------|
| AC-01.4  | **Given** the user clicks a sortable column header, **When** clicked, **Then** the table sorts by that column. Default sort: created date descending (most recent first). |
| AC-01.5  | **Given** there are more than 10 employees, **When** the page loads, **Then** pagination is displayed with 10 employees per page (default). The user can change the page size. |

### Selection & Bulk Actions

| ID       | Criteria |
|----------|----------|
| AC-01.6  | **Given** the user selects employee checkboxes, **When** at least one is selected, **Then** the selection action bar appears showing the count, with Delete and Grant Points buttons. |
| AC-01.7  | **Given** bulk mode is active, **When** the user attempts to select more than 50 employees, **Then** additional selections are blocked with a message: "Maximum 50 employees can be selected." |
| AC-01.10 | **Given** the user clicks "Select All" checkbox, **When** checked, **Then** all visible rows (current page) are selected. When unchecked, all are deselected. |

### Single Employee Actions

| ID       | Criteria |
|----------|----------|
| AC-01.9  | **Given** the user clicks the kebab menu "Delete" on an employee, **When** the confirmation dialog is shown and confirmed, **Then** the employee is soft-deleted and removed from the list. |

### Export

| ID       | Criteria |
|----------|----------|
| AC-01.8  | **Given** the user clicks "Export", **When** the export is triggered, **Then** a CSV file is downloaded containing all employees regardless of active filters. Named: `{client-name}-employees-export-{date}-{time}.csv`. |
| AC-12.4  | **Given** there are no employee records, **When** the user clicks "Export", **Then** the CSV is downloaded with headers only and no data rows. |
| AC-12.5  | **Given** the user clicks "Export", **When** the export is processing, **Then** a loading indicator is displayed until the file download begins. |
| AC-12.6  | **Given** the total employee count exceeds 10,000, **When** the user clicks "Export", **Then** the export is blocked and an error message is shown: "Export is limited to 10,000 records. Please use filters to narrow your data." |

---

## 4. Business Rules

| ID    | Rule |
|-------|------|
| BR-01 | Search requires minimum 2 characters and is triggered on Enter. Matches by name, email, or employee number. Results restored when search field is cleared. |
| BR-02 | Filters reset to defaults on page refresh. No persistent filter state. |
| BR-03 | Default sort: created date descending (most recent first). |
| BR-04 | Default pagination: 10 employees per page, configurable by the user. |
| BR-05 | Bulk selection limit: maximum 50 employees at once. Additional selections are blocked with a message. |
| BR-06 | "Select All" selects only the current page's visible rows, not all employees. |
| BR-07 | Delete from list is a soft delete — the employee record is marked inactive, not physically removed. Their family members become inactive, pending invitations become unusable, points balance is preserved. UI messaging intentionally uses "permanently deleted" language for deterrence. |
| BR-08 | Export includes ALL employees regardless of active filters or search, up to 10,000 rows. If total exceeds 10,000, export is blocked. |
| BR-09 | Export file naming: `{client-name}-employees-export-{date}-{time}.csv`. |
| BR-10 | Only Super Admin can manage employees in Phase 1. Non-Super-Admin users do not exist in Phase 1; direct URL access by unauthorized users returns 403. |
| BR-11 | All search, filter, sort, and pagination operations must be server-side. The browser must never receive the full employee dataset. |
| BR-12 | "Grant Points" button appears in the UI but the flow is owned by the Points & Wallet module (future). Button should be present but action is deferred. |
| BR-13 | "Invite Employee" dropdown offers two options: "Manually" (navigates to invitation-send page) and "Upload File" (navigates to invitation-bulk-send page). |
| BR-14 | "Delete Multiple" option navigates to the bulk delete wizard page (employee-delete-multiple). |
| BR-15 | Export rate limit: max 10 exports per admin per hour across all entity types. |

---

## 5. Field Validations

### Search Input

| Field            | Type | Required | Validation |
|------------------|------|----------|------------|
| Employee search  | text | No       | Min 2 characters to trigger search. Triggered on Enter. Results restored when cleared. Search by: name, email, employee number. |

---

## 6. Edge Cases / Error States

### Employees List

| State/Edge Case                     | Expected Behavior |
|-------------------------------------|-------------------|
| No employees exist                  | Show empty state: icon + "No employees found" message |
| Search returns no results           | Show empty state: search icon + "No employees match your search" message |
| All employees filtered out          | Show empty state: filter icon + "No employees match the selected filters" message |
| Bulk selection limit reached (50)   | Additional selections are blocked with a message: "Maximum 50 employees can be selected." |
| Delete last employee on current page | Navigate to previous page if current page becomes empty |
| Export with no employees            | CSV downloaded with headers only, no data rows |
| Export with > 10,000 employees      | Export blocked with error: "Export is limited to 10,000 records. Please use filters to narrow your data." |
| Page refresh with active filters    | Filters reset to defaults; results show all employees |
| Search with fewer than 2 characters | No search is triggered; table shows current data |
| Select All then deselect one        | Header checkbox shows indeterminate state |

### Confirmation Dialogs

| Action                          | Title              | Body | Buttons |
|---------------------------------|--------------------|------|---------|
| Delete Employee (single, from kebab) | Delete Employee | "Are you sure you want to delete this employee? **{Employee Name}** will be permanently removed. This action cannot be undone." | Cancel / Delete Employee |
| Delete Employee(s) (bulk, from selection bar) | Confirm Deletion | Warning box: "Are you sure? This action cannot be undone." + List of selected employee names | Cancel / Delete |

---

## 7. Error Messages

| Trigger | Display Type | English Text | Arabic Text |
|---------|-------------|--------------|-------------|
| Employee deleted successfully (single) | toast (success) | "Employee has been deleted successfully." | "تم حذف الموظف بنجاح." |
| Bulk employees deleted | toast (success) | "{count} employee(s) deleted successfully." | "تم حذف {count} موظف(ين) بنجاح." |
| Delete employee failed | toast (error) | "Failed to delete employee. Please try again." | "فشل حذف الموظف. يرجى المحاولة مرة أخرى." |
| Bulk selection limit reached | inline (warning) | "Maximum 50 employees can be selected." | "يمكن تحديد 50 موظفاً كحد أقصى." |
| Search with < 2 characters | inline (info) | "Enter at least 2 characters to search." | "أدخل حرفين على الأقل للبحث." |
| Export started | toast (success) | "Export started! The file will be downloaded shortly." | "بدأ التصدير! سيتم تنزيل الملف قريباً." |
| Export failed | toast (error) | "Export failed. Please try again." | "فشل التصدير. يرجى المحاولة مرة أخرى." |
| Export exceeds 10,000 records | dialog (error) | "Export is limited to 10,000 records. Please use filters to narrow your data." | "التصدير محدود بـ 10,000 سجل. يرجى استخدام الفلاتر لتضييق نطاق البيانات." |

---

## 8. Flow

```mermaid
flowchart TD
    EL[Employees Page] --> EL_STATS["View stats: Total / Active / Inactive / Pending"]
    EL --> EL_SEARCH["Search by name, email, or employee number<br/>(Enter to trigger, min 2 chars)"]
    EL --> EL_FILTER["Filter by status, department,<br/>join date range, points balance range"]

    EL --> SINGLE[Single Employee Actions via Kebab Menu]
    SINGLE --> S_VIEW["View Details → employee-details page"]
    SINGLE --> S_POINTS["Grant Points → Future module"]
    SINGLE --> S_DEL["Delete → Confirmation dialog → Soft delete"]

    EL --> BULK[Bulk Actions via Checkboxes]
    BULK --> B_SELECT["Select employees (max 50, current page)"]
    B_SELECT --> B_DELETE["Delete → Confirmation dialog → Soft delete all"]
    B_SELECT --> B_POINTS["Grant Points → Future module"]

    EL --> EL_EXPORT["Export → Download all employees CSV<br/>(max 10,000 rows)"]
    EL --> EL_INVITE["Invite Employee dropdown"]
    EL_INVITE --> INV_MANUAL["Manually → invitation-send page"]
    EL_INVITE --> INV_BULK["Upload File → invitation-bulk-send page"]
    EL --> EL_DEL_MULTI["Delete Multiple → employee-delete-multiple page"]
```

---

## 9. Technical Requirements

| Requirement                  | Target |
|------------------------------|--------|
| Employees list page load     | < 2 seconds |
| Export generation            | < 10 seconds for up to 10,000 records |
| API response time            | < 500ms for standard operations |

---

## 10. Security Requirements

| Requirement                       | Details |
|-----------------------------------|---------|
| Role-based access                 | Only Super Admin can access the employees list in Phase 1. Direct URL access by unauthorized users returns 403. |
| Server-side operations            | All search, filter, sort, and pagination must be server-side. The browser must never receive the full employee dataset. |
| CSV export injection prevention   | Prepend `'` to any cell value starting with `=`, `+`, `-`, or `@` to prevent formula execution in spreadsheet software. |
| Export rate limit                 | Max 10 exports per admin per hour across all entity types (employees, family accounts, invitations). |
| Export watermarking               | All exported CSV files include embedded metadata: admin name/email, export timestamp, entity type, company context. |
| Entity identifiers                | Employee IDs exposed in URLs/APIs must use UUIDs (v4). No sequential integers. Object-level authorization on every API request. |
| Soft delete                       | Employee deletion is always a soft delete — record marked inactive, retained for audit. |
| Bulk operations rate limit        | Max 5 bulk operations per admin per hour. Counter resets at the top of each clock hour. |
| Bulk operations re-authentication | When a bulk delete exceeds configured thresholds (record count), 2FA re-authentication is required before execution. Exceeding thresholds also triggers a Slack alert. |

---

## 11. Data Requirements

> All events carry `product = client_portal`. Audit log schema follows PRD-00, Section 9.

| Event                    | Fields | Purpose |
|--------------------------|--------|---------|
| `employee.deleted`       | actor_id, employee_id, deletion_method (`single`), timestamp | Track single employee soft deletion from list kebab menu |
| `employee.bulk_deleted`  | actor_id, employee_ids (list), count, deletion_method (`bulk_list`), timestamp | Track bulk deletion from list checkbox selection. One event per bulk operation. |
| `export.triggered`       | actor_id, company_id, export_type (`employees`), row_count, file_name, timestamp | Track CSV export activity |

---

## 12. UI Requirements

### Pages

| Page           | File Path                |
|----------------|--------------------------|
| Employees List | `users/employees.html`   |

### Key UI Patterns

- **Stats Cards**: 4 cards at top — Total Employees, Active, Inactive, Pending Invitations.
- **Search**: Text input with search icon, triggered on Enter, min 2 characters.
- **Filter Drawer**: Right slide-out drawer with fields for status, department, join date range, points balance range. Apply and Reset buttons. Focus trap when open, Escape to close.
- **Table**: Columns include employee name, email, employee number, department, status, join date, actions (kebab menu).
- **Kebab Menus**: Three-dot menu on each row with View Details, Grant Points, and Delete actions. Keyboard accessible, focus trap within menu.
- **Selection Bar**: Appears above the table when checkboxes are selected, showing count and bulk action buttons (Delete, Grant Points).
- **Pagination**: Default 10 per page, configurable. Page navigation at bottom. Keyboard navigable, ARIA labels.
- **Empty States**: Different icons and messages for no employees, no search results, no filter matches.
- **Invite Dropdown**: Button with two options — "Manually" and "Upload File".
- **Export Button**: Triggers CSV download with loading indicator.

### Localization

- Page must support English and Arabic.
- Full RTL layout when Arabic is selected.
- All labels, buttons, messages, and empty states must support EN/AR.
- Date format adapts to locale.
- Numbers: Latin numerals (0-9) with comma as thousand separator.

### Accessibility

| Requirement            | Details |
|------------------------|---------|
| Table checkboxes       | Keyboard selectable, screen-reader labels for "Select employee" |
| Kebab menus            | Keyboard accessible, focus trap within menu |
| Filter drawer          | Focus trap when open, Escape to close |
| Confirmation dialogs   | Focus trap, Escape to close, aria-labelledby for title |
| Pagination             | Keyboard navigable, ARIA labels for page numbers |

### Design Reference

- Font: Poppins (Google Fonts)
- Primary color: Green (`#00CE8B`)
- Icon library: Lucide Icons
- WCAG 2.1 Level AA compliance
- Minimum 4.5:1 color contrast ratio for text

---

## 13. Definition of Done

### Implementation

- [ ] **UI implemented** — Employees list page matches `users/employees.html` wireframe
- [ ] **Responsive** — Tested on desktop, tablet, and mobile viewports
- [ ] **Stats cards** — Display correct counts for Total, Active, Inactive, Pending Invitations
- [ ] **Search** — Server-side search by name/email/employee number works with 2-char minimum
- [ ] **Filter drawer** — All filter fields work, Apply/Reset function correctly
- [ ] **Sort** — Column header sorting works, default is created date descending
- [ ] **Pagination** — Default 10 per page, page size configurable, navigation works
- [ ] **Bulk selection** — Checkboxes, Select All, max 50 limit enforced
- [ ] **Kebab menu** — View Details, Grant Points (placeholder), Delete all functional
- [ ] **Export** — CSV download with correct naming, injection prevention, watermarking
- [ ] **Empty states** — All three empty states render correctly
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
