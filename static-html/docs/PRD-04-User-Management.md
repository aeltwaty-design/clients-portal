# PRD-04: User Management — Product Requirements Document

| Field            | Value                                      |
|------------------|--------------------------------------------|
| **Document ID**  | PRD-04                                     |
| **Version**      | 1.2                                        |
| **Date**         | February 19, 2026                          |
| **Status**       | Draft                                      |
| **Author**       | WalaPlus Product Team                      |
| **Audience**     | Business Team, Developers, QC Team         |
| **Parent PRD**   | PRD-00 (Generic WalaPlus Client Portal)    |

---

## Revision History

| Version | Date              | Author             | Changes       |
| ------- | ----------------- | ------------------ | ------------- |
| 1.2     | February 19, 2026 | WalaPlus Product Team | Address security team review: add module-specific security requirements (BL-04, WA-02, WA-03, WA-09, WA-10, WA-01, WA-05, SF-20). Cross-reference PRD-00 §6.2 for platform-wide security baseline. |
| 1.1     | February 19, 2026 | WalaPlus Product Team | Address QC team review (AMB-001/004/005/007/008/010/014/017) and Data team review (§1.1, §1.7). Add: 50-recipient cap, reminder retry/status, Already Registered matching logic, export 10K cap, PII hashing in audit events. Clarify: soft delete messaging, invitation expiry, Phase 1 role scope. |
| 1.0     | February 15, 2026 | WalaPlus Product Team | Initial draft |

---

## 1. Feature Overview & Objectives

### Overview

The User Management module is the central hub for managing the people within the WalaPlus Client Portal ecosystem. It consolidates three closely related areas — **Employee Management**, **Family Accounts**, and **Invitations** — into a single module because they share data, workflows, and lifecycle dependencies.

Employees are the core entity: they are added to the system via invitations, can have family members linked to their accounts, and earn/use loyalty points. Family members extend the benefit reach of the employee. Invitations are the gateway for onboarding new employees — sent individually or in bulk via CSV upload, through email or SMS.

> **Consolidation Note**: PRD-00 originally mapped these to PRD-04 (Employee Management), PRD-05 (Family Accounts), and PRD-07 (Invitations). This PRD consolidates all three into PRD-04 for coherent documentation of tightly coupled features. PRD-00's feature map should be updated to reflect this.

### Objectives

- Provide a complete employee lifecycle management experience: view, search, filter, edit, and delete employees.
- Enable family member account management with full visibility into the relationship hierarchy.
- Support two invitation methods (Email and SMS) with customizable notification templates in both English and Arabic.
- Support bulk operations: bulk invite via CSV upload and bulk delete via CSV upload.
- Deliver export functionality for all three entities (employees, family accounts, invitations) in CSV format.
- Ensure all management operations are auditable and comply with the global audit log schema (PRD-00, Section 9).

---

## 2. Out of Scope / Deferred

| Item                                            | Reason / Deferred To                                                                 |
| ----------------------------------------------- | ------------------------------------------------------------------------------------ |
| Grant Points to employees                       | Belongs to Points & Wallet module (PRD-08, TBD). Button appears in UI but flow is owned by PRD-08. |
| Employee status toggle (Active/Inactive)        | Employee becomes inactive only via account deletion (soft delete). No manual toggle in this module. |
| Family member max limit configuration           | Configured per client in Admin Panel settings, not in the Client Portal.             |
| Department CRUD management                      | Belongs to Departments module (PRD-06, future). This module only reads the department list. |
| Bulk invite via API                             | Deferred to API Integration module (PRD-12, future).                                 |
| Invitation analytics/reporting                  | Belongs to Reports module (PRD-10, future).                                          |
| Employee import (adding existing employees)     | Phase 2. Phase 1 only supports inviting new employees.                               |
| Advanced role-based permissions for user management | Deferred to ACL module. Phase 1: Super Admin only. Non-Super-Admin users do not exist in Phase 1; direct URL access by unauthorized users returns 403. |
| Welcome Points credit event (`wallet.welcome_points_credited`) | Deferred post-BravoPlus module. PRD-04 records the *intent* (`invitation.sent` with `welcome_points`); the actual wallet credit event will be defined in the Points & Wallet module (PRD-08). |
| "Skip (Use Sample Data)" button in bulk invite wizard | Development/demo artifact only. Not a production feature. Must be removed from production builds. |

---

## 3. Actors & Roles

| Actor            | Description                                                                                                                                |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| **Super Admin**  | Full access: view, edit, delete employees; manage family accounts; send/resend/cancel invitations; bulk operations; export data.           |
| **System**       | Automatically sends reminder notifications for pending invitations (3 days after initial send). If delivery fails, retries up to 3 times with 1-hour intervals. Manages invitation status transitions and tracks reminder delivery status. |

---

## 4. Use Cases

### UC-01: View Employees List

An admin opens the Employees page and sees a summary of statistics (total, active, inactive, pending invitations) and a table of all employees. They can search, filter, sort, paginate, and perform actions on individual or multiple employees.

### UC-02: View Employee Details

An admin clicks on an employee to see their full profile including personal information, employment details, points summary, and family members. Tabs separate personal info from family members.

### UC-03: Edit Employee Details

An admin edits an employee's email, phone number, or department via an inline edit modal on the employee details page. Only these three fields are editable.

### UC-04: Delete Employee (Single)

An admin deletes an employee from the detail page or list page after confirming via a confirmation dialog. This is a soft delete — the employee's account becomes inactive, their family members become inactive, their pending invitations remain but become unusable, and their points balance is preserved as-is.

### UC-05: Delete Employees (Bulk via CSV)

An admin uploads a CSV file containing employee identifiers (employee_id, email, or phone — one column) to delete multiple employees at once. A 3-step wizard guides them through upload, review, and confirmation.

### UC-06: View Family Accounts List

An admin opens the Family Accounts page and sees statistics (total, active, inactive, pending invitations) and a table of all family members across all employees. They can search, filter, sort, and paginate.

### UC-07: View Family Member Details

An admin clicks on a family member to see their profile including personal information (masked for privacy), relationship details, the linked employee, and points summary.

### UC-08: Remove Family Member

An admin removes a family member from the details page or from the family accounts list. Bulk deletion is supported via checkbox selection (max 50 at a time). Removal is confirmed via a dialog.

### UC-09: View Invitations List

An admin opens the Invitations page and sees statistics (total, pending, accepted, expired) and a table of all invitations. They can search, filter, sort, and paginate.

### UC-10: View Invitation Details

An admin clicks on an invitation to see its complete details including method, status, timeline, invitee information, and available actions (resend, cancel).

### UC-11: Send Invitation (Manual)

An admin sends one or more invitations manually (up to 50 recipients per batch) by entering email addresses or phone numbers. A 2-step flow allows configuring the invitation (method, recipients, department, expiry, welcome points, notification settings) and reviewing before sending.

### UC-12: Send Invitations (Bulk via CSV)

An admin uploads a CSV file containing invitee data (email or phone, department, welcome_points) to send invitations in bulk. A 3-step wizard guides them through upload, configuration, and review.

### UC-13: Resend Invitation

An admin resends a pending, expired, or cancelled invitation. This updates the existing invitation record (same ID), resets the expiry date if one was set, and re-triggers the notification.

### UC-14: Cancel Invitation

An admin cancels a pending invitation after confirming via a dialog. The invitation status changes to Cancelled. A new invitation can be sent to the same email/phone afterwards.

### UC-15: Export Data

An admin exports records for employees, family accounts, or invitations as a CSV file. The export includes all records regardless of active filters or search, up to a maximum of 10,000 rows. If the total exceeds 10,000, the admin must apply filters to narrow the dataset. The file naming convention is `{client-name}-{entity}-export-{date}-{time}.csv`.

---

## 5. User Stories

### Employees List

| ID      | User Story                                                                                                                           |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| US-01.1 | As an admin, I want to see a summary of employee statistics (total, active, inactive, pending invitations) at a glance.              |
| US-01.2 | As an admin, I want to search employees by name, email, or employee number so I can quickly find a specific person.                  |
| US-01.3 | As an admin, I want to filter employees by status, department, join date range, and points balance range.                            |
| US-01.4 | As an admin, I want to sort the employees table by clicking column headers so I can organize the data.                               |
| US-01.5 | As an admin, I want to paginate through employees with a configurable page size (default 10).                                        |
| US-01.6 | As an admin, I want to select multiple employees (max 50) and perform bulk actions (delete, grant points).                           |
| US-01.7 | As an admin, I want to export all employees as a CSV file for external reporting.                                                    |
| US-01.8 | As an admin, I want to delete an employee from the list via the kebab menu with a confirmation prompt.                               |
| US-01.9 | As an admin, I want to invite new employees (manually or via file upload) from a dropdown on the employees page.                     |
| US-01.10| As an admin, I want to navigate to the bulk delete page to delete employees via CSV file upload.                                     |

### Employee Details

| ID      | User Story                                                                                                           |
| ------- | -------------------------------------------------------------------------------------------------------------------- |
| US-02.1 | As an admin, I want to see the employee's personal information (name, email, phone, date of birth).                  |
| US-02.2 | As an admin, I want to see the employee's employment details (ID, department, join date, status).                    |
| US-02.3 | As an admin, I want to see the employee's points summary (balance, earned, used).                                    |
| US-02.4 | As an admin, I want to see a count of the employee's family members.                                                 |
| US-02.5 | As an admin, I want to edit the employee's email, phone, or department via an inline edit modal.                     |
| US-02.6 | As an admin, I want to view the employee's family members in a separate tab and navigate to their details.           |
| US-02.7 | As an admin, I want to delete the employee from the details page with a confirmation prompt.                         |

### Bulk Delete Employees

| ID      | User Story                                                                                                                              |
| ------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| US-05.1 | As an admin, I want to upload a CSV file with employee identifiers to delete multiple employees at once.                                |
| US-05.2 | As an admin, I want to download a CSV template so I know the required format for bulk deletion.                                         |
| US-05.3 | As an admin, I want to review the uploaded data and see which employees are valid, not found, or invalid before confirming deletion.     |
| US-05.4 | As an admin, I want to remove individual employees from the review list before confirming.                                              |
| US-05.5 | As an admin, I want to optionally export the deleted employees' data before confirming the deletion.                                    |

### Family Accounts

| ID      | User Story                                                                                                                          |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| US-06.1 | As an admin, I want to see a summary of family member statistics (total, active, inactive, pending invitations) at a glance.        |
| US-06.2 | As an admin, I want to search family members by name or linked employee name.                                                       |
| US-06.3 | As an admin, I want to filter family members by status, relationship, and join date range.                                          |
| US-06.4 | As an admin, I want to select multiple family members (max 50) and bulk delete them.                                                |
| US-06.5 | As an admin, I want to export all family accounts as a CSV file for external reporting.                                             |

### Family Member Details

| ID      | User Story                                                                                                                 |
| ------- | -------------------------------------------------------------------------------------------------------------------------- |
| US-07.1 | As an admin, I want to see the family member's personal information with masked sensitive data (email, phone).              |
| US-07.2 | As an admin, I want to see the relationship details and the linked employee.                                               |
| US-07.3 | As an admin, I want to navigate to the linked employee's details page.                                                     |
| US-07.4 | As an admin, I want to remove the family member from the details page with a confirmation prompt.                          |

### Invitations List

| ID      | User Story                                                                                                                      |
| ------- | ------------------------------------------------------------------------------------------------------------------------------- |
| US-09.1 | As an admin, I want to see a summary of invitation statistics (total, pending, accepted, expired) at a glance.                  |
| US-09.2 | As an admin, I want to search invitations by email or phone number.                                                             |
| US-09.3 | As an admin, I want to filter invitations by status, method, department, sent date range, and expiry date range.                |
| US-09.4 | As an admin, I want to resend a pending, expired, or cancelled invitation from the list.                                        |
| US-09.5 | As an admin, I want to cancel a pending invitation from the list.                                                               |
| US-09.6 | As an admin, I want to export all invitations as a CSV file for external reporting.                                             |

### Send Invitation (Manual)

| ID       | User Story                                                                                                                                |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| US-11.1  | As an admin, I want to choose between Email and SMS as the invitation method.                                                             |
| US-11.2  | As an admin, I want to add multiple recipients by typing and pressing Enter or comma.                                                     |
| US-11.3  | As an admin, I want to see invalid recipients highlighted in red so I can correct them.                                                   |
| US-11.4  | As an admin, I want to assign a department and optional expiry date to the invitation.                                                    |
| US-11.5  | As an admin, I want to optionally include welcome points (1–10,000) with the invitation.                                                 |
| US-11.6  | As an admin, I want to toggle send reminder (automatic after 3 days).                                                                    |
| US-11.7  | As an admin, I want to preview the invitation notification (email or SMS) in real-time as I configure it.                                 |
| US-11.8  | As an admin, I want to customize the notification message using a rich text editor (email) or plain text (SMS).                           |
| US-11.9  | As an admin, I want to switch the notification language between English and Arabic and see the preview update.                             |
| US-11.10 | As an admin, I want to review the invitation summary (valid, invalid, already registered, duplicate counts) before sending.               |

### Bulk Send Invitations

| ID       | User Story                                                                                                                                |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| US-12.1  | As an admin, I want to upload a CSV file with invitee data to send invitations in bulk.                                                   |
| US-12.2  | As an admin, I want to download a CSV template so I know the required format.                                                             |
| US-12.3  | As an admin, I want to configure import settings (auto-create departments, send reminder, expiry date).                                   |
| US-12.4  | As an admin, I want to configure notification settings (send notification, language, custom message) with a live preview.                  |
| US-12.5  | As an admin, I want to review the import summary (valid, invalid, already registered, duplicate) and invitee table before sending.         |

---

## 6. Acceptance Criteria

### AC-01: Employees List

| ID       | Criteria |
|----------|----------|
| AC-01.1  | **Given** the employees page loads, **When** the stats cards are displayed, **Then** they show Total Employees, Active, Inactive, and Pending Invitations counts. |
| AC-01.2  | **Given** the user types at least 2 characters in the search box, **When** they press Enter, **Then** only employees matching by name, email, or employee number are displayed. When the search field is cleared, results are restored to default. |
| AC-01.3  | **Given** the user opens the filter drawer, **When** they select filters (status, department, join date range, points balance range) and click "Apply", **Then** only matching employees are shown. Filters reset to defaults on page refresh. |
| AC-01.4  | **Given** the user clicks a sortable column header, **When** clicked, **Then** the table sorts by that column. Default sort: created date descending (most recent first). |
| AC-01.5  | **Given** there are more than 10 employees, **When** the page loads, **Then** pagination is displayed with 10 employees per page (default). The user can change the page size. |
| AC-01.6  | **Given** the user selects employee checkboxes, **When** at least one is selected, **Then** the selection action bar appears showing the count, with Delete and Grant Points buttons. |
| AC-01.7  | **Given** bulk mode is active, **When** the user attempts to select more than 50 employees, **Then** additional selections are blocked with a message: "Maximum 50 employees can be selected." |
| AC-01.8  | **Given** the user clicks "Export", **When** the export is triggered, **Then** a CSV file is downloaded containing all employees regardless of active filters. Named: `{client-name}-employees-export-{date}-{time}.csv`. |
| AC-01.9  | **Given** the user clicks the kebab menu "Delete" on an employee, **When** the confirmation dialog is shown and confirmed, **Then** the employee is soft-deleted and removed from the list. |
| AC-01.10 | **Given** the user clicks "Select All" checkbox, **When** checked, **Then** all visible rows (current page) are selected. When unchecked, all are deselected. |

### AC-02: Employee Details

| ID       | Criteria |
|----------|----------|
| AC-02.1  | **Given** the employee details page loads, **When** the header is displayed, **Then** it shows the employee's avatar, name, email, employee ID, status badge, and department badge. |
| AC-02.2  | **Given** the employee details page, **When** the stats grid is displayed, **Then** it shows Points Balance, Points Earned, Points Used, and Family Members count. |
| AC-02.3  | **Given** the "Personal Info" tab is active, **When** the user clicks the pencil icon next to Email, **Then** an edit modal opens with the current email pre-filled. |
| AC-02.4  | **Given** the edit modal is open, **When** the user clears the field and clicks "Save Changes", **Then** the field border turns red and saving is blocked. |
| AC-02.5  | **Given** the edit modal is open with a valid value, **When** the user clicks "Save Changes", **Then** the field value updates on the page and the modal closes. |
| AC-02.6  | **Given** the "Family Members" tab is clicked, **When** the tab content loads, **Then** family members are listed with avatar, name, relationship, and a "View Details" link. |
| AC-02.7  | **Given** the user clicks "Delete Employee", **When** the confirmation dialog is shown and confirmed, **Then** the employee is soft-deleted and the user is redirected to the employees list. |

### AC-03: Edit Employee

| ID       | Criteria |
|----------|----------|
| AC-03.1  | **Given** the edit modal for Email, **When** the user enters an invalid email format, **Then** browser validation prevents saving. |
| AC-03.2  | **Given** the edit modal for Phone, **When** the user enters a phone number not matching Saudi mobile format (+966 5X XXX XXXX), **Then** an error is shown. |
| AC-03.3  | **Given** the edit modal for Department, **When** the modal opens, **Then** a dropdown of predefined departments (from Settings) is displayed with the current value pre-selected. |

### AC-04: Delete Employee (Single)

| ID       | Criteria |
|----------|----------|
| AC-04.1  | **Given** the user confirms employee deletion, **When** the system processes it, **Then** the employee account becomes inactive (soft delete). |
| AC-04.2  | **Given** an employee is deleted, **When** the deletion is processed, **Then** all linked family members' accounts become inactive. |
| AC-04.3  | **Given** an employee is deleted, **When** the deletion is processed, **Then** any pending invitations associated with the employee remain in the system but become unusable. |
| AC-04.4  | **Given** an employee is deleted, **When** the deletion is processed, **Then** the employee's points balance is preserved as-is (not forfeited). |

### AC-05: Bulk Delete Employees (CSV)

| ID       | Criteria |
|----------|----------|
| AC-05.1  | **Given** the user is on step 1 (Upload), **When** they upload a non-CSV file, **Then** an error is shown: "Please upload a CSV file only." |
| AC-05.2  | **Given** the user is on step 1 (Upload), **When** they upload a file larger than 3MB, **Then** an error is shown: "File size must be less than 3MB." |
| AC-05.3  | **Given** the user uploads a valid CSV, **When** the upload completes, **Then** a file preview shows the file name, size, and an upload progress indicator. The "Next" button becomes enabled. |
| AC-05.4  | **Given** the user is on step 2 (Review), **When** the review table loads, **Then** stats cards show counts for Valid for Deletion, Not Found, and Invalid. |
| AC-05.5  | **Given** the review table, **When** the user clicks the remove button on a row, **Then** the row is removed from the list and counts are updated. |
| AC-05.6  | **Given** the user is on step 3 (Confirm), **When** the confirmation page loads, **Then** a red warning box states: "Warning: This action cannot be undone. {count} employees will be permanently deleted from the system." Only valid employees are shown. **Design note:** The message intentionally uses "permanently deleted" language for user deterrence. The backend operation is a soft delete (see Section 12.2). This is a deliberate UX choice — not a contradiction. |
| AC-05.7  | **Given** the user checks "Export deleted employees data before deletion", **When** they confirm deletion, **Then** a CSV of the deleted employees is downloaded before the deletion proceeds. |
| AC-05.8  | **Given** the user confirms deletion, **When** the operation succeeds, **Then** a success modal shows: "Deletion Successful! {count} employees have been deleted from the system." with an OK button that redirects to the employees list. |

### AC-06: Family Accounts List

| ID       | Criteria |
|----------|----------|
| AC-06.1  | **Given** the family accounts page loads, **When** the stats cards are displayed, **Then** they show Total Family Members, Active, Inactive, and Pending Invitations counts. |
| AC-06.2  | **Given** the user types at least 2 characters in the search box, **When** they press Enter, **Then** only family members matching by name or linked employee name are displayed. |
| AC-06.3  | **Given** the user opens the filter drawer, **When** they select filters (status, relationship, join date range) and click "Apply", **Then** only matching family members are shown. |
| AC-06.4  | **Given** the user selects family member checkboxes, **When** at least one is selected, **Then** the selection bar appears with a "Delete Selected" button. Max 50 selections. |
| AC-06.5  | **Given** the user clicks "Delete Selected", **When** the bulk delete confirmation dialog is shown and confirmed, **Then** all selected family members are removed. |
| AC-06.6  | **Given** the user clicks "Export", **When** the export is triggered, **Then** a CSV file is downloaded containing all family members. Named: `{client-name}-family-accounts-export-{date}-{time}.csv`. |

### AC-07: Family Member Details

| ID       | Criteria |
|----------|----------|
| AC-07.1  | **Given** the family member details page loads, **When** the header is displayed, **Then** it shows the member's avatar, name, masked email, family ID, status badge, and relationship badge. |
| AC-07.2  | **Given** the linked employee card, **When** the user clicks "View Employee", **Then** they are navigated to the linked employee's detail page. |
| AC-07.3  | **Given** the user clicks "Remove Member", **When** the confirmation dialog is shown and confirmed, **Then** the family member is removed and the user is redirected to the family accounts list. |

### AC-08: Invitations List

| ID       | Criteria |
|----------|----------|
| AC-08.1  | **Given** the invitations page loads, **When** the stats cards are displayed, **Then** they show Total Invitations, Pending, Accepted, and Expired counts. |
| AC-08.2  | **Given** the user types at least 2 characters in the search box, **When** they press Enter, **Then** only invitations matching by email or phone are displayed. |
| AC-08.3  | **Given** the user opens the filter drawer, **When** they select filters (status checkboxes, method checkboxes, department, sent date range, expiry date range) and click "Apply Filters", **Then** only matching invitations are shown. |
| AC-08.4  | **Given** the user clicks "Resend" from the kebab menu on a pending/expired/cancelled invitation, **When** the resend confirmation is shown and confirmed, **Then** the existing invitation is updated (same ID), the expiry is reset if applicable, the notification is re-sent, and a success message is shown: "Invitation Resent" with the target. |
| AC-08.5  | **Given** the user clicks "Cancel Invitation" from the kebab menu on a pending invitation, **When** the cancel confirmation is shown and confirmed, **Then** the invitation status changes to Cancelled and a success message is shown: "Invitation Cancelled" with the target. |

### AC-09: Send Invitation (Manual)

| ID       | Criteria |
|----------|----------|
| AC-09.1  | **Given** the user toggles the method to "Email", **When** the form updates, **Then** the email tag input is displayed and the SMS input is hidden. |
| AC-09.2  | **Given** the user toggles the method to "Phone", **When** the form updates, **Then** the phone tag input is displayed with format hint "+966 5X XXX XXXX" and the email input is hidden. |
| AC-09.3  | **Given** the user types an email and presses Enter or comma, **When** the email is valid, **Then** it appears as a tag. When invalid, it appears as a red tag. |
| AC-09.4  | **Given** the user enables "Include Welcome Points", **When** the toggle is ON, **Then** a number input appears (default 100, min 1, max 10,000, integer only) and the preview updates to show the welcome points badge. |
| AC-09.5  | **Given** the notification is ON and the language is toggled to Arabic, **When** the preview updates, **Then** all preview text (heading, body, button, points badge, expiry) switches to Arabic with RTL direction. |
| AC-09.6  | **Given** the user enables "Customize Message" for email, **When** the rich text editor appears, **Then** the toolbar supports: Bold, Italic, Underline, Bullet List, Numbered List, Insert Link, Clear Formatting. No images. |
| AC-09.7  | **Given** the user enables "Customize Message" for SMS, **When** the textarea appears, **Then** it supports plain text only with a 100-character limit. |
| AC-09.8  | **Given** the user clicks "Review & Send", **When** step 2 loads, **Then** stats show Valid, Invalid, Already Registered, and Duplicate counts. Already Registered and Invalid recipients are shown with badges but excluded from the send count. "Already Registered" is determined by matching the recipient's email (case-insensitive) OR phone number (normalized to +966 format) against active employees within the same company. |
| AC-09.9  | **Given** the user clicks "Send Invitations" on step 2, **When** the invitations are sent successfully, **Then** a success modal shows: "Invitations Sent Successfully!" with the count and an OK button that redirects to the invitations list. |
| AC-09.10 | **Given** the user is adding recipients, **When** they attempt to add more than 50 recipients, **Then** additional entries are blocked with a message: "Maximum 50 recipients per invitation." |

### AC-10: Bulk Send Invitations (CSV)

| ID        | Criteria |
|-----------|----------|
| AC-10.1   | **Given** the user is on step 1, **When** they upload a valid CSV, **Then** the file preview shows the file name, size, and stats (Total Rows, Valid Records, Errors Found, Duplicates). |
| AC-10.2   | **Given** the user is on step 2 (Configure), **When** they toggle "Auto-Create Departments" OFF and the CSV has unknown departments, **Then** those invitees are still imported but without a department assigned. |
| AC-10.3   | **Given** the user is on step 2 (Configure), **When** they toggle "Auto-Create Departments" ON and the CSV has unknown departments, **Then** new departments are created in the system. |
| AC-10.4   | **Given** the user toggles "Send Notification" OFF, **When** the preview updates, **Then** it shows: "No notification will be sent. Employees will be added silently." |
| AC-10.5   | **Given** a valid CSV with more than 1,000 rows, **When** the user attempts to upload, **Then** an error is shown indicating the maximum is 1,000 rows per file. |
| AC-10.6   | **Given** a CSV file with only phone numbers (no email column), **When** the system detects the method, **Then** the notification panel switches to SMS mode and the SMS preview is shown. |
| AC-10.7   | **Given** the user clicks "Send Invitations" on step 3, **When** the invitations are sent successfully, **Then** a success modal shows: "Invitations Sent Successfully!" with the count and an OK button that redirects to the invitations list. |

### AC-11: Invitation Details

| ID        | Criteria |
|-----------|----------|
| AC-11.1   | **Given** the invitation details page loads, **When** the invitation is Pending, **Then** the header shows a warning icon/color, the timeline shows "Awaiting Response" as the current step. |
| AC-11.2   | **Given** the invitation details page, **When** the invitation is Accepted, **Then** the header shows a success icon/color and all timeline steps are completed. |
| AC-11.3   | **Given** the invitation details page, **When** the invitation is Expired, **Then** the header shows a danger icon/color. |
| AC-11.4   | **Given** the user clicks "Resend Invitation", **When** the action completes, **Then** the invitation record is updated (same ID), the expiry is reset, and a success alert is shown: "Invitation resent successfully!" |
| AC-11.5   | **Given** the user clicks "Cancel Invitation", **When** confirmed, **Then** the invitation is cancelled and the user is redirected to the invitations list. |
| AC-11.6   | **Given** the invitation has a reminder configured, **When** the timeline is displayed, **Then** a "Reminder" step is shown with one of three statuses: "Sent" (delivered successfully), "Failed" (all 3 retry attempts exhausted), or "Scheduled" (not yet triggered). If "Failed", the admin can manually resend the invitation. |

### AC-12: Export Data

| ID        | Criteria |
|-----------|----------|
| AC-12.1   | **Given** the user clicks "Export" on the employees page, **When** the export completes, **Then** a CSV with all employee fields is downloaded. File named: `{client-name}-employees-export-{date}-{time}.csv`. |
| AC-12.2   | **Given** the user clicks "Export" on the family accounts page, **When** the export completes, **Then** a CSV with all family member fields is downloaded. File named: `{client-name}-family-accounts-export-{date}-{time}.csv`. |
| AC-12.3   | **Given** the user clicks "Export" on the invitations page, **When** the export completes, **Then** a CSV with all invitation fields is downloaded. File named: `{client-name}-invitations-export-{date}-{time}.csv`. |
| AC-12.4   | **Given** there are no records, **When** the user clicks "Export", **Then** the CSV is downloaded with headers only and no data rows. |
| AC-12.5   | **Given** the user clicks "Export", **When** the export is processing, **Then** a loading indicator is displayed until the file download begins. |
| AC-12.6   | **Given** the total record count exceeds 10,000, **When** the user clicks "Export", **Then** the export is blocked and an error message is shown: "Export is limited to 10,000 records. Please use filters to narrow your data." |

---

## 7. Flows & Diagrams

### Flow 1: Employees List Management

```mermaid
flowchart TD
    EL[Employees Page] --> EL_STATS["View stats: Total / Active / Inactive / Pending"]
    EL --> EL_SEARCH["Search by name, email, or employee number<br/>(Enter to trigger, min 2 chars)"]
    EL --> EL_FILTER["Filter by status, department,<br/>join date range, points balance range"]

    EL --> SINGLE[Single Employee Actions via Kebab Menu]
    SINGLE --> S_VIEW["View Details → employee-details.html"]
    SINGLE --> S_POINTS["Grant Points → PRD-08 (TBD)"]
    SINGLE --> S_DEL["Delete → Confirmation dialog → Soft delete"]

    EL --> BULK[Bulk Actions via Checkboxes]
    BULK --> B_SELECT["Select employees (max 50)"]
    B_SELECT --> B_DELETE["Delete → Confirmation dialog → Soft delete all"]
    B_SELECT --> B_POINTS["Grant Points → PRD-08 (TBD)"]

    EL --> EL_EXPORT["Export → Download all employees CSV"]
    EL --> EL_INVITE["Invite Employee dropdown"]
    EL_INVITE --> INV_MANUAL["Manually → invitation-send.html"]
    EL_INVITE --> INV_BULK["Upload File → invitation-bulk-send.html"]
    EL --> EL_DEL_MULTI["Delete Multiple → employee-delete-multiple.html"]
```

### Flow 2: Employee Details

```mermaid
flowchart TD
    ED[Employee Details Page] --> ED_INFO["Tab 1: Personal Info<br/>(name, email*, phone*, DOB, ID, department*, join date, status)<br/>* = editable"]
    ED --> ED_FAMILY["Tab 2: Family Members<br/>(list with View Details links)"]
    ED --> ED_POINTS["Grant Points → PRD-08 (TBD)"]
    ED --> ED_DELETE["Delete Employee"]
    ED_DELETE --> ED_CONFIRM{Confirm?}
    ED_CONFIRM -- Yes --> ED_SOFT["Soft delete employee<br/>→ Family members become inactive<br/>→ Points balance preserved<br/>→ Pending invitations unusable"]
    ED_SOFT --> ED_REDIRECT["Redirect to employees list"]
    ED_CONFIRM -- No --> ED
    ED_INFO --> ED_EDIT["Click pencil icon → Edit Modal"]
    ED_EDIT --> ED_MODAL{Valid input?}
    ED_MODAL -- Yes --> ED_SAVE["Save → Update field"]
    ED_MODAL -- No --> ED_ERR["Red border on field"]
    ED_ERR --> ED_EDIT
```

### Flow 3: Bulk Delete Employees via CSV (3-Step Wizard)

```mermaid
flowchart TD
    BD1["Step 1: Upload File"]
    BD1 --> BD1_DL["Download Template"]
    BD1 --> BD1_UP["Upload CSV (max 3MB, 1000 rows)"]
    BD1_UP --> BD1_V{Valid file?}
    BD1_V -- No --> BD1_ERR["Show error (wrong type or too large)"]
    BD1_ERR --> BD1
    BD1_V -- Yes --> BD1_PREVIEW["Show file preview + progress"]
    BD1_PREVIEW --> BD2

    BD2["Step 2: Review"]
    BD2 --> BD2_STATS["Stats: Valid / Not Found / Invalid"]
    BD2 --> BD2_TABLE["Review table with status badges"]
    BD2 --> BD2_REMOVE["Remove individual rows"]
    BD2 --> BD3

    BD3["Step 3: Confirm"]
    BD3 --> BD3_WARN["Red warning: This action cannot be undone"]
    BD3 --> BD3_TABLE["Valid employees table (read-only)"]
    BD3 --> BD3_EXPORT["Optional: Export data before deletion"]
    BD3 --> BD3_CONFIRM["Confirm Deletion"]
    BD3_CONFIRM --> BD3_SUCCESS["Success modal → Redirect to employees list"]
```

### Flow 4: Send Invitation (Manual, 2-Step)

```mermaid
flowchart TD
    SI1["Step 1: Invitation Details"]
    SI1 --> SI1_METHOD["Select method: Email or Phone (SMS)"]
    SI1_METHOD --> SI1_RECIP["Add recipients (Enter/comma to add tags)"]
    SI1_RECIP --> SI1_CONFIG["Configure: Department, Expiry Date,<br/>Send Reminder, Welcome Points"]
    SI1_CONFIG --> SI1_NOTIF["Notification: Toggle ON/OFF,<br/>Language EN/AR, Customize Message"]
    SI1_NOTIF --> SI1_PREVIEW["Live preview updates (email or SMS)"]
    SI1 --> SI2["Click 'Review & Send'"]

    SI2["Step 2: Review & Send"]
    SI2 --> SI2_STATS["Stats: Valid / Invalid / Already Registered / Duplicate"]
    SI2 --> SI2_TABLE["Invitee list table"]
    SI2 --> SI2_SEND["Send Invitations"]
    SI2_SEND --> SI2_SUCCESS["Success modal → Redirect to invitations list"]
```

### Flow 5: Bulk Send Invitations (3-Step Wizard)

```mermaid
flowchart TD
    BI1["Step 1: Upload File"]
    BI1 --> BI1_DL["Download Template"]
    BI1 --> BI1_UP["Upload CSV (max 3MB, 1000 rows)<br/>One method per file (email OR phone)"]
    BI1_UP --> BI1_DETECT["System detects method from CSV header"]
    BI1_DETECT --> BI2

    BI2["Step 2: Configure"]
    BI2 --> BI2_IMPORT["Import Settings:<br/>Auto-Create Departments, Send Reminder, Expiry Date"]
    BI2 --> BI2_NOTIF["Notification Settings:<br/>Toggle ON/OFF, Language EN/AR, Customize Message"]
    BI2 --> BI2_PREVIEW["Live preview (email or SMS based on detected method)"]
    BI2 --> BI3

    BI3["Step 3: Review & Send"]
    BI3 --> BI3_STATS["Stats: Valid / Invalid / Already Registered / Duplicate"]
    BI3 --> BI3_TABLE["Invitee preview table"]
    BI3 --> BI3_SEND["Send Invitations"]
    BI3_SEND --> BI3_SUCCESS["Success modal → Redirect to invitations list"]
```

### Flow 6: Resend / Cancel Invitation

```mermaid
flowchart TD
    INV[Invitation - Pending/Expired/Cancelled]
    INV --> RESEND["Resend Invitation"]
    RESEND --> RESEND_CONFIRM{Confirm resend?}
    RESEND_CONFIRM -- Yes --> RESEND_DO["Update existing record (same ID)<br/>Reset expiry if set<br/>Re-send notification"]
    RESEND_DO --> RESEND_OK["Success: 'Invitation Resent'"]
    RESEND_CONFIRM -- No --> INV

    INV --> CANCEL["Cancel Invitation (pending only)"]
    CANCEL --> CANCEL_CONFIRM{Confirm cancel?}
    CANCEL_CONFIRM -- Yes --> CANCEL_DO["Set status to Cancelled"]
    CANCEL_DO --> CANCEL_OK["Success: 'Invitation Cancelled'"]
    CANCEL_CONFIRM -- No --> INV
```

---

## 8. Screen/Page Inventory

| #  | Page                          | File Path                               | Description                                                            |
|----|-------------------------------|-----------------------------------------|------------------------------------------------------------------------|
| 1  | Employees List                | `users/employees.html`                  | Table of all employees with stats, search, filter, bulk actions, pagination |
| 2  | Employee Details              | `users/employee-details.html`           | Employee profile with tabs (Personal Info, Family Members), inline edit |
| 3  | Bulk Delete Employees         | `users/employee-delete-multiple.html`   | 3-step wizard: Upload CSV → Review → Confirm deletion                  |
| 4  | Family Accounts List          | `users/family-accounts.html`            | Table of all family members with stats, search, filter, bulk delete    |
| 5  | Family Member Details         | `users/family-member-details.html`      | Family member profile with masked data, linked employee card           |
| 6  | Invitations List              | `users/invitations.html`                | Table of all invitations with stats, search, filter, resend/cancel     |
| 7  | Invitation Details            | `users/invitation-details.html`         | Invitation profile with timeline, status, resend/cancel actions        |
| 8  | Send Invitation (Manual)      | `users/invitation-send.html`            | 2-step form: Configure invitation → Review & Send                      |
| 9  | Bulk Send Invitations         | `users/invitation-bulk-send.html`       | 3-step wizard: Upload CSV → Configure → Review & Send                  |

---

## 9. State Management & Edge Cases

### 9.1 Employees List

| State/Edge Case                          | Expected Behavior |
|------------------------------------------|-------------------|
| No employees exist                       | Show empty state: icon + "No employees found" message |
| Search returns no results                | Show empty state: search icon + "No employees match your search" message |
| All employees filtered out               | Show empty state: filter icon + "No employees match the selected filters" message |
| Bulk selection limit reached (50)        | Additional selections are blocked with a message: "Maximum 50 employees can be selected." |
| Delete last employee on current page     | Navigate to previous page if current page becomes empty |
| Export with no employees                 | CSV downloaded with headers only, no data rows |
| Export with > 10,000 employees           | Export blocked with error: "Export is limited to 10,000 records. Please use filters to narrow your data." |
| Page refresh with active filters         | Filters reset to defaults; results show all employees |
| Search with fewer than 2 characters      | No search is triggered; table shows current data |

### 9.2 Employee Details

| State/Edge Case                          | Expected Behavior |
|------------------------------------------|-------------------|
| Employee has no family members           | Family Members tab shows empty state: "No family members found" |
| Employee has 0 points                    | Points Balance, Points Earned, Points Used all show 0 |
| Edit field with empty value              | Field border turns red, save is blocked |
| Edit email with invalid format           | Browser validation prevents saving |
| Edit phone with non-Saudi format         | Error shown, save is blocked |
| Close edit modal via Escape key          | Modal closes without saving |
| Close edit modal via overlay click       | Modal closes without saving |

### 9.3 Bulk Delete Employees

| State/Edge Case                          | Expected Behavior |
|------------------------------------------|-------------------|
| Upload non-CSV file                      | Error: "Please upload a CSV file only." |
| Upload file > 3MB                        | Error: "File size must be less than 3MB." |
| Upload file > 1,000 rows                 | Error: "Maximum 1,000 rows per file." |
| All rows are invalid/not found           | Step 2 shows stats, but no rows proceed to step 3. "Next" button is disabled. |
| User removes all rows in review          | Alert: "No employees left in the list. Returning to upload step." Redirect to step 1. |
| CSV missing required column              | Error: file must contain a column "employee_id" or "email" or "phone" |
| Cancel at any step                       | Discard all data, redirect to employees list |
| Browser refresh mid-wizard               | Unsaved data is lost (no auto-save) |

### 9.4 Family Accounts List

| State/Edge Case                          | Expected Behavior |
|------------------------------------------|-------------------|
| No family members exist                  | Show empty state: icon + "No family members found" message |
| Search returns no results                | Show empty state: search icon + "No family members match your search" message |
| Bulk delete with 0 selected              | Delete button does not appear (selection bar only shows when ≥ 1 selected) |
| Family member's parent account inactive  | Family member shown with Inactive status badge |
| Export with > 10,000 family members      | Export blocked with error: "Export is limited to 10,000 records. Please use filters to narrow your data." |

### 9.5 Family Member Details

| State/Edge Case                          | Expected Behavior |
|------------------------------------------|-------------------|
| Linked employee has been deleted         | "View Employee" button navigates to a page showing the employee as inactive/deleted |
| All personal data is masked              | Email shown as `s***@email.com`, Phone shown as `+966 5X XXX XX89` |

### 9.6 Invitations List

| State/Edge Case                          | Expected Behavior |
|------------------------------------------|-------------------|
| No invitations exist                     | Show empty state: icon + "No invitations found" message |
| Resend a cancelled invitation            | Allowed. Updates the existing record, resets expiry, re-sends notification. |
| Cancel an already expired invitation     | "Cancel Invitation" is not available for expired invitations (only for pending). |
| Invitation accepted by user              | Status changes to "Accepted". Resend and Cancel actions are not available. |
| Export with > 10,000 invitations         | Export blocked with error: "Export is limited to 10,000 records. Please use filters to narrow your data." |

### 9.7 Send Invitation (Manual)

| State/Edge Case                          | Expected Behavior |
|------------------------------------------|-------------------|
| No recipients added                      | "Review & Send" button is disabled |
| Invalid email tag added                  | Tag appears with red background. Counted as "Invalid" in review step. |
| Invalid phone tag added                  | Tag appears with red background. Counted as "Invalid" in review step. |
| Recipient already registered             | Shown in review with "Already Registered" badge, excluded from send count. Detection: email match (case-insensitive) OR phone match (normalized to +966 format) against active employees in the same company. |
| Duplicate recipient                      | Shown in review with "Duplicate" badge, excluded from send count |
| Notification toggle OFF                  | Preview shows: "No notification will be sent. Recipients will be added silently." |
| Custom email message exceeds 500 chars   | Message is truncated or blocked at 500 characters |
| Custom SMS message exceeds 100 chars     | Message is truncated or blocked at 100 characters |
| Welcome points set to 0 or negative      | Validation prevents values below 1 |
| Welcome points set above 10,000          | Validation prevents values above 10,000 |
| Welcome points with decimal              | Only integers accepted |
| Recipient limit reached (50)             | Additional entries are blocked with a message: "Maximum 50 recipients per invitation." |

### 9.8 Bulk Send Invitations

| State/Edge Case                          | Expected Behavior |
|------------------------------------------|-------------------|
| CSV with mixed email and phone columns   | Not supported. Error shown. One method per file only. |
| CSV with > 1,000 rows                    | Error: "Maximum 1,000 rows per file." |
| Auto-create departments OFF + unknown dept | Invitees are imported without a department assigned |
| Auto-create departments ON + unknown dept  | New departments are created in the system |
| Notification OFF                          | Preview shows: "No notification will be sent. Employees will be added silently." |
| All rows already registered              | Step 3 shows 0 valid, Send button is disabled |

### 9.9 Invitation Details

| State/Edge Case                          | Expected Behavior |
|------------------------------------------|-------------------|
| Pending invitation                       | Warning colors. Timeline at "Awaiting Response". Resend + Cancel buttons available. |
| Accepted invitation                      | Success colors. All timeline steps completed. No action buttons. |
| Expired invitation                       | Danger colors. Resend button available. Cancel not available. |
| Cancelled invitation                     | Neutral colors. Resend button available. |
| Reminder sent successfully               | Timeline shows "Reminder" step with "Sent" status and delivery timestamp. |
| Reminder delivery failed (all retries)   | Timeline shows "Reminder" step with "Failed" status. Admin can manually resend the invitation. |
| Reminder not yet triggered               | Timeline shows "Reminder" step with "Scheduled" status (if Send Reminder was ON and 3 days have not yet elapsed). |
| Reminder not applicable                  | If Send Reminder was OFF, no Reminder step appears in the timeline. |

### 9.10 Confirmation Dialogs

| Action                   | Title                          | Body                                                                                                              | Buttons                     |
|--------------------------|--------------------------------|-------------------------------------------------------------------------------------------------------------------|-----------------------------|
| Delete Employee (single, from details) | Delete Employee | "Are you sure you want to delete this employee? **{Employee Name}** will be permanently removed. This action cannot be undone." *(UI language intentionally strong for deterrence; backend is soft delete — see §12.2)* | Cancel / Delete Employee |
| Delete Employee(s) (bulk, from list) | Confirm Deletion | Warning box: "Are you sure? This action cannot be undone." + List of selected employee names | Cancel / Delete |
| Remove Family Member (single) | Remove Family Member | "Are you sure you want to remove this family member? **{Member Name}** will be removed." | Cancel / Remove Member |
| Bulk Delete Family Members | Delete Family Members | "Are you sure you want to delete the selected accounts? **{count}** family members will be removed." | Cancel / Delete All |
| Cancel Invitation        | Cancel Invitation              | "Are you sure you want to cancel the invitation for **{email/phone}**?"                                          | Keep Invitation / Cancel Invitation |
| Resend Invitation        | Resend Invitation              | "Are you sure you want to resend the invitation to **{email/phone}**?"                                           | Cancel / Resend |
| Bulk Delete Success      | Deletion Successful!           | "{count} employees have been deleted from the system."                                                            | OK |
| Invitation Send Success  | Invitations Sent Successfully! | "{count} invitations have been sent."                                                                             | OK |
| Invitation Cancel Success| Invitation Cancelled           | "The invitation to **{email/phone}** has been cancelled."                                                         | OK |
| Invitation Resend Success| Invitation Resent              | "The invitation to **{email/phone}** has been resent."                                                            | OK |

---

## 10. Validation Rules

### 10.1 Edit Employee — Email

| Field   | Type  | Required | Validation                                    |
|---------|-------|----------|-----------------------------------------------|
| Email   | email | Yes      | Valid email format (contains `@` and valid domain), max 100 characters, non-empty |

### 10.2 Edit Employee — Phone

| Field   | Type | Required | Validation                                                  |
|---------|------|----------|-------------------------------------------------------------|
| Phone   | tel  | Yes      | Saudi mobile format: `+966 5X XXX XXXX`. 9 digits without country code, 12 digits with country code. Non-empty. |

### 10.3 Edit Employee — Department

| Field      | Type   | Required | Validation                                                |
|------------|--------|----------|-----------------------------------------------------------|
| Department | select | Yes      | Must select one from predefined list (sourced from Departments module, PRD-06). Non-empty. |

### 10.4 Invitation — Recipients (Email Method)

| Field          | Type | Required | Validation                                                     |
|----------------|------|----------|----------------------------------------------------------------|
| Email tags     | text | Yes (≥1) | Each tag must be a valid email format. Max 100 characters per email. Max 50 recipients per invitation. Invalid tags shown with red background. Press Enter or comma to add. |

### 10.5 Invitation — Recipients (Phone Method)

| Field          | Type | Required | Validation                                                      |
|----------------|------|----------|-----------------------------------------------------------------|
| Phone tags     | text | Yes (≥1) | Each tag must match Saudi mobile format: `+966 5X XXX XXXX`. Max 50 recipients per invitation. Invalid tags shown with red background. Press Enter or comma to add. |

### 10.6 Invitation — Configuration

| Field             | Type     | Required | Validation                                                     |
|-------------------|----------|----------|----------------------------------------------------------------|
| Department        | select   | No       | One from predefined list or empty                              |
| Expiry Date       | date     | No       | If provided, must be a future date. Leave empty for no expiry (default). **Clarification:** Invitations are notification records, not security tokens. "No expiry" means the invitation record remains open indefinitely. The actual validation occurs at mobile app registration time — the system checks whether the user was invited, not whether a token is still valid. There is no system-wide maximum invitation lifetime. |
| Send Reminder     | toggle   | No       | Default: ON. If ON, a reminder is sent 3 days after the initial invitation if not accepted. One reminder only. |
| Welcome Points    | number   | No       | If "Include Welcome Points" toggle is ON: min 1, max 10,000, integer only. Default: 100. |

### 10.7 Invitation — Notification Customization

| Field              | Type      | Required | Validation                                                              |
|--------------------|-----------|----------|-------------------------------------------------------------------------|
| Custom Email Message | rich text | No     | Max 500 characters. Allowed formatting: bold, italic, bullet points, links. No images, no other HTML tags. |
| Custom SMS Message   | textarea  | No     | Max 100 characters. Plain text only.                                    |

### 10.8 Bulk Invite CSV File

| Field          | Type | Required | Validation                                                              |
|----------------|------|----------|-------------------------------------------------------------------------|
| CSV File       | file | Yes      | Format: CSV only (`.csv`). Max size: 3MB. Max rows: 1,000. Must contain one of: `email` or `phone` column (not both). Optional columns: `department`, `welcome_points`. First row must be column headers. |

### 10.9 Bulk Delete CSV File

| Field          | Type | Required | Validation                                                              |
|----------------|------|----------|-------------------------------------------------------------------------|
| CSV File       | file | Yes      | Format: CSV only (`.csv`). Max size: 3MB. Max rows: 1,000. Must contain one column: `employee_id` or `email` or `phone`. First row must be a column header. |

### 10.10 Search Inputs

| Field                     | Type | Required | Validation                                |
|---------------------------|------|----------|-------------------------------------------|
| Employee search           | text | No       | Min 2 characters to trigger search. Triggered on Enter. Results restored when cleared. Search by: name, email, employee number. |
| Family accounts search    | text | No       | Min 2 characters to trigger search. Triggered on Enter. Search by: name, linked employee name. |
| Invitations search        | text | No       | Min 2 characters to trigger search. Triggered on Enter. Search by: email or phone. |

---

## 11. Error Message Catalog

### 11.1 Employee Management

| Message ID                          | Context / Page      | Display Type | English Text                                                                   | Arabic Text |
|-------------------------------------|---------------------|--------------|--------------------------------------------------------------------------------|-------------|
| ERR_EMP_EDIT_EMPTY                  | Employee details    | inline       | "This field cannot be empty."                                                  | "هذا الحقل مطلوب." |
| ERR_EMP_EDIT_EMAIL_INVALID          | Employee details    | inline       | "Please enter a valid email address."                                          | "يرجى إدخال بريد إلكتروني صالح." |
| ERR_EMP_EDIT_PHONE_INVALID          | Employee details    | inline       | "Please enter a valid Saudi mobile number (+966 5X XXX XXXX)."                 | "يرجى إدخال رقم جوال سعودي صالح (+966 5X XXX XXXX)." |
| ERR_EMP_DELETE_FAILED               | Employee details    | toast        | "Failed to delete employee. Please try again."                                 | "فشل حذف الموظف. يرجى المحاولة مرة أخرى." |
| SUC_EMP_EDIT_SAVED                  | Employee details    | toast        | "Employee details updated successfully."                                       | "تم تحديث بيانات الموظف بنجاح." |
| SUC_EMP_DELETED                     | Employees list      | toast        | "Employee has been deleted successfully."                                      | "تم حذف الموظف بنجاح." |
| SUC_EMP_BULK_DELETED                | Employees list      | toast        | "{count} employee(s) deleted successfully."                                    | "تم حذف {count} موظف(ين) بنجاح." |
| ERR_EMP_SELECT_LIMIT                | Employees list      | inline       | "Maximum 50 employees can be selected."                                        | "يمكن تحديد 50 موظفاً كحد أقصى." |
| ERR_EMP_SEARCH_MIN                  | Employees list      | inline       | "Enter at least 2 characters to search."                                       | "أدخل حرفين على الأقل للبحث." |

### 11.2 Bulk Delete

| Message ID                          | Context / Page          | Display Type | English Text                                                                | Arabic Text |
|-------------------------------------|-------------------------|--------------|-----------------------------------------------------------------------------|-------------|
| ERR_BULKDEL_FILE_TYPE               | Bulk delete (step 1)    | dialog       | "Please upload a CSV file only."                                            | "يرجى تحميل ملف CSV فقط." |
| ERR_BULKDEL_FILE_SIZE               | Bulk delete (step 1)    | dialog       | "File size must be less than 3MB."                                          | "حجم الملف يجب أن يكون أقل من 3 ميجابايت." |
| ERR_BULKDEL_FILE_ROWS               | Bulk delete (step 1)    | dialog       | "Maximum 1,000 rows per file."                                              | "الحد الأقصى 1,000 صف لكل ملف." |
| ERR_BULKDEL_MISSING_COL             | Bulk delete (step 1)    | dialog       | "The file must contain a column: employee_id, email, or phone."             | "يجب أن يحتوي الملف على عمود: employee_id أو email أو phone." |
| ERR_BULKDEL_EMPTY_LIST              | Bulk delete (step 2)    | dialog       | "No employees left in the list. Returning to upload step."                  | "لا يوجد موظفون في القائمة. العودة لخطوة التحميل." |
| SUC_BULKDEL_COMPLETE                | Bulk delete (step 3)    | page         | "Deletion Successful! {count} employees have been deleted from the system." | "تم الحذف بنجاح! تم حذف {count} موظف(ين) من النظام." |

### 11.3 Family Accounts

| Message ID                          | Context / Page          | Display Type | English Text                                                                | Arabic Text |
|-------------------------------------|-------------------------|--------------|-----------------------------------------------------------------------------|-------------|
| ERR_FAM_DELETE_FAILED               | Family member details   | toast        | "Failed to remove family member. Please try again."                         | "فشل إزالة فرد العائلة. يرجى المحاولة مرة أخرى." |
| SUC_FAM_DELETED                     | Family member details   | toast        | "Family member has been removed successfully."                              | "تم إزالة فرد العائلة بنجاح." |
| SUC_FAM_BULK_DELETED                | Family accounts list    | toast        | "{count} family member(s) removed successfully."                            | "تم إزالة {count} فرد(أفراد) عائلة بنجاح." |
| ERR_FAM_SELECT_LIMIT                | Family accounts list    | inline       | "Maximum 50 family members can be selected."                                | "يمكن تحديد 50 فرد عائلة كحد أقصى." |

### 11.4 Invitations

| Message ID                          | Context / Page              | Display Type | English Text                                                                    | Arabic Text |
|-------------------------------------|-----------------------------|--------------|---------------------------------------------------------------------------------|-------------|
| ERR_INV_NO_RECIPIENTS               | Send invitation (step 1)    | inline       | "Please add at least one recipient."                                            | "يرجى إضافة مستلم واحد على الأقل." |
| ERR_INV_RECIPIENT_LIMIT             | Send invitation (step 1)    | inline       | "Maximum 50 recipients per invitation."                                         | "الحد الأقصى 50 مستلماً لكل دعوة." |
| ERR_INV_EMAIL_INVALID               | Send invitation (step 1)    | inline       | "Invalid email address: {email}"                                                | "بريد إلكتروني غير صالح: {email}" |
| ERR_INV_PHONE_INVALID               | Send invitation (step 1)    | inline       | "Invalid phone number: {phone}. Use format: +966 5X XXX XXXX"                  | "رقم هاتف غير صالح: {phone}. استخدم التنسيق: +966 5X XXX XXXX" |
| ERR_INV_POINTS_MIN                  | Send invitation (step 1)    | inline       | "Welcome points must be at least 1."                                            | "نقاط الترحيب يجب أن تكون 1 على الأقل." |
| ERR_INV_POINTS_MAX                  | Send invitation (step 1)    | inline       | "Welcome points cannot exceed 10,000."                                          | "نقاط الترحيب لا يمكن أن تتجاوز 10,000." |
| ERR_INV_POINTS_INTEGER              | Send invitation (step 1)    | inline       | "Welcome points must be a whole number."                                        | "نقاط الترحيب يجب أن تكون عدداً صحيحاً." |
| ERR_INV_EXPIRY_PAST                 | Send invitation (step 1)    | inline       | "Expiry date must be in the future."                                            | "تاريخ الانتهاء يجب أن يكون في المستقبل." |
| ERR_INV_EMAIL_CHAR_LIMIT            | Send invitation (step 1)    | inline       | "Custom email message cannot exceed 500 characters."                            | "رسالة البريد المخصصة لا يمكن أن تتجاوز 500 حرف." |
| ERR_INV_SMS_CHAR_LIMIT              | Send invitation (step 1)    | inline       | "Custom SMS message cannot exceed 100 characters."                              | "رسالة SMS المخصصة لا يمكن أن تتجاوز 100 حرف." |
| ERR_INV_SEND_FAILED                 | Send invitation (step 2)    | toast        | "Failed to send invitations. Please try again."                                 | "فشل إرسال الدعوات. يرجى المحاولة مرة أخرى." |
| SUC_INV_SENT                        | Send invitation (step 2)    | page         | "Invitations Sent Successfully! {count} invitations have been sent."            | "تم إرسال الدعوات بنجاح! تم إرسال {count} دعوة." |
| ERR_INV_BULK_FILE_TYPE              | Bulk send (step 1)          | dialog       | "Please upload a CSV file only."                                                | "يرجى تحميل ملف CSV فقط." |
| ERR_INV_BULK_FILE_SIZE              | Bulk send (step 1)          | dialog       | "File size must be less than 3MB."                                              | "حجم الملف يجب أن يكون أقل من 3 ميجابايت." |
| ERR_INV_BULK_FILE_ROWS              | Bulk send (step 1)          | dialog       | "Maximum 1,000 rows per file."                                                  | "الحد الأقصى 1,000 صف لكل ملف." |
| ERR_INV_BULK_MIXED_METHOD           | Bulk send (step 1)          | dialog       | "CSV file must contain either email or phone column, not both."                 | "يجب أن يحتوي ملف CSV على عمود email أو phone فقط، وليس كليهما." |
| ERR_INV_CANCEL_FAILED               | Invitations list            | toast        | "Failed to cancel invitation. Please try again."                                | "فشل إلغاء الدعوة. يرجى المحاولة مرة أخرى." |
| ERR_INV_RESEND_FAILED               | Invitations list            | toast        | "Failed to resend invitation. Please try again."                                | "فشل إعادة إرسال الدعوة. يرجى المحاولة مرة أخرى." |
| SUC_INV_CANCELLED                   | Invitations list            | page         | "Invitation Cancelled. The invitation to **{target}** has been cancelled."      | "تم إلغاء الدعوة. تم إلغاء الدعوة لـ **{target}**." |
| SUC_INV_RESENT                      | Invitations list            | page         | "Invitation Resent. The invitation to **{target}** has been resent."            | "تم إعادة إرسال الدعوة. تم إعادة إرسال الدعوة لـ **{target}**." |
| INF_INV_REMINDER_FAILED             | Invitation details          | inline       | "Reminder delivery failed after 3 attempts. You can manually resend this invitation." | "فشل تسليم التذكير بعد 3 محاولات. يمكنك إعادة إرسال هذه الدعوة يدوياً." |

### 11.5 Export

| Message ID                          | Context / Page    | Display Type | English Text                                              | Arabic Text |
|-------------------------------------|-------------------|--------------|-----------------------------------------------------------|-------------|
| SUC_EXPORT_STARTED                  | All list pages    | toast        | "Export started! The file will be downloaded shortly."     | "بدأ التصدير! سيتم تنزيل الملف قريباً." |
| ERR_EXPORT_FAILED                   | All list pages    | toast        | "Export failed. Please try again."                        | "فشل التصدير. يرجى المحاولة مرة أخرى." |
| ERR_EXPORT_ROW_LIMIT                | All list pages    | dialog       | "Export is limited to 10,000 records. Please use filters to narrow your data." | "التصدير محدود بـ 10,000 سجل. يرجى استخدام الفلاتر لتضييق نطاق البيانات." |

---

## 12. Non-Functional Requirements

### 12.1 Performance

| Requirement                              | Target                                    |
|------------------------------------------|-------------------------------------------|
| Employees list page load                 | < 2 seconds                               |
| Employee details page load               | < 1.5 seconds                             |
| Invitations list page load               | < 2 seconds                               |
| Family accounts list page load           | < 2 seconds                               |
| CSV file upload processing               | < 5 seconds for a 1,000-row file          |
| Invitation sending (single)              | < 2 seconds                               |
| Invitation sending (bulk, 1,000)         | < 30 seconds                              |
| Export generation                        | < 10 seconds for up to 10,000 records (maximum exportable rows) |
| Edit employee field save                 | < 1 second                                |
| Invitation reminder delivery             | Within 3 days ± 1 hour of initial send    |

### 12.2 Security

> Platform-wide security requirements (CSRF, HTTP headers, API standards, entity UUIDs, financial atomicity, etc.) are defined in **PRD-00 §6.2** and apply to this module. The items below are user-management-specific additions.

| Requirement                              | Details                                                                            |
|------------------------------------------|------------------------------------------------------------------------------------|
| Role-based access                        | Only Super Admin can manage employees, family accounts, and invitations in Phase 1. |
| CSV upload validation                    | Server-side validation: validate file MIME type matches CSV, enforce size limits (3MB), enforce row limits (1,000), sanitize all imported data to prevent injection attacks. |
| CSV upload SSRF prevention               | Direct file uploads only (`multipart/form-data`). URL-based fetching is disabled. Validate CSV files using magic bytes, not just `.csv` extension. (WA-05) |
| CSV export injection prevention          | All CSV exports (employees, family accounts, invitations): prepend `'` to any cell value starting with `=`, `+`, `-`, or `@` to prevent formula execution in spreadsheet software. (WA-02) |
| Employee deletion                        | Soft delete: employee record is marked inactive, not physically removed from database. Retained for audit trail and potential recovery. **Note:** UI-facing messages intentionally use "permanently deleted/removed" language for deterrence, but the backend always performs a soft delete. This is a deliberate design choice (see AC-05.6, §9.10). |
| Family member data masking               | Email and phone are partially masked in the UI (e.g., `s***@email.com`, `+966 5X XXX XX89`). Full data accessible only through API with proper authorization. |
| Invitation token security                | Each invitation generates a unique, non-guessable token (CSPRNG 256-bit, stored as SHA-256 hash). Tokens are invalidated on acceptance or cancellation. (BL-03) |
| Custom message sanitization              | User-provided custom messages (email/SMS) must be sanitized to prevent XSS and injection. Only allowed tags: `<b>`, `<i>`, `<ul>`, `<ol>`, `<li>`, `<a>`. |
| Input sanitization (all fields)          | All user-editable content fields (employee name, email, phone, department) must be sanitized server-side. Bilingual AR/EN fields must strip Unicode control characters. Context-aware output encoding on render. (WA-01) |
| Entity identifiers                       | Employee IDs, family member IDs, and invitation IDs exposed in URLs/APIs must use UUIDs (v4). No sequential integers. Object-level authorization on every API request. (WA-03) |
| Server-side search & pagination          | All list page operations (search, filter, sort, paginate) must be server-side. The browser must never receive the full employee/family/invitation dataset. (WA-10) |
| Bulk operations rate limit               | Max 5 bulk operations (bulk delete, bulk invite) per admin per hour. Counter resets at the top of each clock hour. (BL-04) |
| Bulk operations re-authentication        | When a bulk operation exceeds configured thresholds (record count), 2FA re-authentication is required before execution. Threshold values configured by ops team pre-production. Exceeding thresholds also triggers a Slack alert. (SF-20, BL-04) |
| Export rate limit                        | Max 10 exports per admin per hour across all entity types (employees, family accounts, invitations). (WA-09) |
| Export watermarking                      | All exported CSV files include embedded metadata: admin name/email, export timestamp, entity type, company context. (WA-09) |

### 12.3 Accessibility

| Requirement                              | Details                                                         |
|------------------------------------------|-----------------------------------------------------------------|
| Table checkboxes                         | Keyboard selectable, screen-reader labels for "Select employee" |
| Kebab menus                              | Keyboard accessible, focus trap within menu                     |
| Filter drawer                            | Focus trap when open, Escape to close                           |
| Edit modal                               | Focus trap, auto-focus on input, Escape to close                |
| Confirmation dialogs                     | Focus trap, Escape to close, aria-labelledby for title          |
| Tag inputs (invitation recipients)       | Keyboard navigable, Enter/comma to add, Backspace to remove     |
| Rich text editor                         | Toolbar buttons keyboard accessible, ARIA labels                |
| Wizard steps                             | ARIA roles for stepper navigation, step status communicated     |
| Pagination                               | Keyboard navigable, ARIA labels for page numbers                |

### 12.4 Localization

| Requirement                              | Details                                                    |
|------------------------------------------|------------------------------------------------------------|
| All pages                                | Must support English and Arabic                            |
| RTL layout                               | Full RTL support when Arabic is selected                   |
| Invitation notification templates        | Support both English and Arabic. Language selected per invitation. |
| Phone number prefix                      | Default `+966` for Saudi Arabia                            |
| Date format                              | Adapt to user's locale (see PRD-00, Section 5)             |
| Family member relationships              | Predefined labels (Spouse, Son, Daughter, Brother, Sister, Parent, Other) must be translated |

---

## 13. Dependencies & Integrations

| Dependency                           | Type         | Description                                                                |
|--------------------------------------|--------------|----------------------------------------------------------------------------|
| Authentication (PRD-01)              | Internal     | User must be authenticated to access user management                       |
| Departments Module (PRD-06, future)  | Internal     | Provides the predefined department list for filters and dropdowns. Auto-create department (bulk invite) writes to this module. |
| Points & Wallet (PRD-08, TBD)       | Internal     | "Grant Points" buttons appear in employees UI but the flow is owned by PRD-08. Welcome Points on invitations triggers a points grant on account setup completion. **Note:** The `wallet.welcome_points_credited` event (tracking when points are actually credited vs. just promised) is deferred to PRD-08, post-BravoPlus. See Out of Scope (Section 2). |
| Email Service (SMTP/API)             | Third-party  | For sending email invitations, reminder notifications                      |
| SMS Gateway                          | Third-party  | For sending SMS invitations and reminders                                  |
| Dashboard (Homepage)                 | Internal     | Dashboard shows employee/invitation summary statistics                     |
| Reports Module (PRD-10, future)      | Internal     | Reports reference employee, family, and invitation data                    |
| Admin Panel                          | External     | Controls per-client settings: max family members per employee              |
| File Storage                         | Internal     | Temporary storage for uploaded CSV files during processing                 |

---

## 14. Wireframe/UI References

All UI designs are implemented as static HTML prototypes in the repository:

| Reference                           | File Path                                   |
|-------------------------------------|---------------------------------------------|
| Employees List                      | `users/employees.html`                      |
| Employee Details                    | `users/employee-details.html`               |
| Bulk Delete Employees               | `users/employee-delete-multiple.html`       |
| Family Accounts List                | `users/family-accounts.html`                |
| Family Member Details               | `users/family-member-details.html`          |
| Invitations List                    | `users/invitations.html`                    |
| Invitation Details                  | `users/invitation-details.html`             |
| Send Invitation (Manual)            | `users/invitation-send.html`                |
| Bulk Send Invitations               | `users/invitation-bulk-send.html`           |

### Key UI Patterns

- **Tag Inputs**: Email/phone recipients are entered as tags. Press Enter or comma to add. Invalid tags shown with red background. Click × to remove.
- **Method Toggle**: Toggle buttons (Email / Phone) switch between invitation methods. The notification panel, editor, and preview all update accordingly.
- **Rich Text Editor**: Toolbar with Bold, Italic, Underline, Bullet List, Numbered List, Insert Link, Clear Formatting. Contenteditable div.
- **SMS Phone Mockup**: SMS preview renders inside a phone frame mockup showing sender, message bubble, and app download link.
- **Filter Drawer**: Right slide-out drawer with filter fields, Apply and Reset buttons.
- **Kebab Menus**: Three-dot menu on table rows with View Details, Grant Points (employees), and Delete/Resend/Cancel actions.
- **Selection Bar**: Appears above the table when checkboxes are selected, showing count and bulk action buttons.
- **Wizard Stepper**: Horizontal steps with numbered circles. Completed steps show checkmarks. Only backward navigation is clickable.

### Default Notification Templates

**Email — English:**
- Heading: "You're Invited!"
- Body: "{Company Name} has invited you to join WalaPlus, the employee rewards platform. Start earning points and enjoying exclusive benefits today!"
- Button: "Accept Invitation"
- Points badge (if enabled): "🎁 You'll receive {pts} welcome points!"
- App link (SMS): "Download the app: walaplus.com/app"

**Email — Arabic:**
- Heading: "!أنت مدعو"
- Body: "قامت {اسم الشركة} بدعوتك للانضمام إلى ولاء بلس، منصة مكافآت الموظفين. ابدأ بجمع النقاط والاستمتاع بالمزايا الحصرية اليوم!"
- Button: "قبول الدعوة"
- Points badge (if enabled): "🎁 ستحصل على {pts} نقطة ترحيبية!"
- App link (SMS): "حمّل التطبيق: walaplus.com/app"

**SMS — English:**
- "{Company Name} has invited you to join WalaPlus! Accept your invitation and start earning rewards."

**SMS — Arabic:**
- "{اسم الشركة} تدعوك للانضمام إلى ولاء بلس! اقبل الدعوة وابدأ بجمع المكافآت."

---

## 15. Data Requirements

The following events must be tracked for all user management actions in the Client Portal. All events carry `product = client_portal`. The audit log schema referenced here follows the shared schema defined in PRD-00, Section 9.

### 15.1 Employee Events

| Event | Fields | Purpose |
|-------|--------|---------|
| `employee.viewed` | actor_id, employee_id, timestamp | Track employee profile views |
| `employee.updated` | actor_id, employee_id, changed_fields (list), timestamp. For PII fields (email, phone): log hashed values using SHA-256 (`old_email_hash`, `new_email_hash`, `old_phone_hash`, `new_phone_hash`). For non-PII fields (department): log plain old/new values (`old_department`, `new_department`). | Track edits to employee details (email, phone, department) with PII protection consistent with Mobile App PRD-01 §12.0 hashing standard. |
| `employee.deleted` | actor_id, employee_id, deletion_method (single, bulk_list, bulk_csv), timestamp | Track employee soft deletions |
| `employee.bulk_deleted` | actor_id, employee_ids (list), count, deletion_method (bulk_list, bulk_csv), timestamp | Track bulk deletion operations. One event per bulk operation. |

### 15.2 Family Account Events

| Event | Fields | Purpose |
|-------|--------|---------|
| `family_member.viewed` | actor_id, family_member_id, employee_id, timestamp | Track family member profile views |
| `family_member.removed` | actor_id, family_member_id, employee_id, removal_method (single, bulk), timestamp | Track family member removals |
| `family_member.bulk_removed` | actor_id, family_member_ids (list), count, timestamp | Track bulk removal operations |

### 15.3 Invitation Events

| Event | Fields | Purpose |
|-------|--------|---------|
| `invitation.sent` | actor_id, invitation_id, method (email, sms), target (email/phone), department, welcome_points, has_expiry, send_method (manual, bulk_csv), timestamp | Track invitation creation |
| `invitation.bulk_sent` | actor_id, invitation_ids (list), method (email, sms), count, valid_count, invalid_count, already_registered_count, duplicate_count, send_method (manual, bulk_csv), timestamp | Track bulk invitation operations. One event per batch. |
| `invitation.resent` | actor_id, invitation_id, target, timestamp | Track invitation resends |
| `invitation.cancelled` | actor_id, invitation_id, target, timestamp | Track invitation cancellations |
| `invitation.reminder_sent` | invitation_id, target, method (email, sms), attempt_number, timestamp | Track automatic reminder delivery (system-triggered, 3 days after initial send). `attempt_number` tracks retry count (1 = first attempt, max 3). |
| `invitation.reminder_failed` | invitation_id, target, method (email, sms), total_attempts (3), last_failure_reason, timestamp | Track when all 3 reminder delivery attempts have been exhausted. Logged once after final retry failure. |

### 15.4 Export Events

| Event | Fields | Purpose |
|-------|--------|---------|
| `export.triggered` | actor_id, company_id, export_type (employees, family_accounts, invitations), row_count, file_name, timestamp | Track CSV export activity |
