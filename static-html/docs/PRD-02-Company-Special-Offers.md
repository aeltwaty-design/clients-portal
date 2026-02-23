# PRD-02: Company Special Offers — Product Requirements Document

| Field            | Value                                      |
|------------------|--------------------------------------------|
| **Document ID**  | PRD-02                                     |
| **Version**      | 1.2                                        |
| **Date**         | February 19, 2026                          |
| **Status**       | Draft                                      |
| **Author**       | WalaPlus Product Team                      |
| **Audience**     | Business Team, Developers, QC Team         |
| **Parent PRD**   | PRD-00 (Generic WalaPlus Client Portal)    |

---

## 1. Feature Overview & Objectives

### Overview

The Company Special Offers module enables company administrators to create, manage, and track exclusive offers for their employees. Offers are partnerships with retail stores (e.g., Amazon, Noon, Starbucks, Jarir Bookstore) that provide discounts or cashback to employees and optionally their family members.

### Objectives

- Allow admins to create offers with bilingual content (Arabic + English) linked to retail partners.
- Provide a centralized listing of all offers with filtering, search, and bulk management capabilities.
- Support two offer types: Discount and Cashback.
- Enable offer lifecycle management: Active ↔ Inactive, with manual enable/disable and automatic transitions based on validity period dates.
- Allow targeting offers to specific departments or all employees.
- Track offer redemptions for reporting purposes.

---

## 2. Actors & Roles

| Actor                      | Permissions                                                                    |
| -------------------------- | ------------------------------------------------------------------------------ |
| **Super Admin**            | Full access: create, edit, delete, enable/disable offers, bulk actions, export |

### Out of Scope (Phase 1)

- Offer analytics / detailed redemption reports (deferred to PRD-10 Reports)
- Offer templates / cloning existing offers
- Role-based offer access control (deferred to Phase 2 ACL module)
- Offer approval workflow (maker-checker deferred to Phase 2)

---

## 3. Use Cases

### UC-01: View Offers List

An admin opens the Company Offers page and sees a table of all offers with stats (total, active, inactive, total redemptions). They can search, filter by status, and paginate through results.

### UC-02: Create a New Offer

An admin creates a new offer through a 4-step wizard: (1) Retailer Information, (2) Offer Type & Details, (3) Settings (validity, departments, toggles), (4) Review & Confirm. Cancelling discards all entered data.

### UC-03: View Offer Details

An admin clicks on an offer to see its complete details including retailer information, offer details (bilingual), settings, eligible departments, and redemption count.

### UC-04: Edit an Existing Offer

An admin edits an existing offer. All fields from the create flow are editable on a single-page form (not a wizard). Pre-populated with current values.

### UC-05: Delete an Offer

An admin deletes an offer after confirming via a confirmation dialog. This is a soft delete — the offer is marked as deleted and hidden from the list but retained in the database for audit purposes.

### UC-06: Enable/Disable an Offer

An admin toggles an offer's status between Active and Inactive, either from the list (inline toggle) or from the detail page. Enabling is subject to validation — the offer cannot be enabled if its validity period has not started or has already ended. The system also manages status automatically: offers are auto-disabled when their end date passes and auto-enabled when their start date arrives (unless the offer was manually disabled by an admin).

> **Offer Status Logic**:
> - **Manual control**: Admin can enable (Active) or disable (Inactive) at any time, subject to validation.
> - **Validation**: Toggle ON is blocked with an error if the offer's start date is in the future or end date is in the past. Toggle OFF is always allowed.
> - **Auto-disable**: When an Active offer's end date passes, the system automatically sets it to Inactive.
> - **Auto-enable**: When an Inactive offer's start date arrives, the system automatically sets it to Active — **unless the offer was manually disabled by an admin**. Manually disabled offers are never auto-enabled.
> - **Tracking**: The system tracks the disable reason (`disabled_by: "admin" | "system"`) to distinguish manual from automatic disables.

### UC-07: Bulk Actions

An admin enters bulk mode, selects multiple offers via checkboxes, and performs bulk enable or bulk disable.

### UC-08: Export Offers

An admin exports all offers data as a CSV file. The export includes all offers regardless of active filters or search. The exported file contains all offer fields (retailer info, offer details, settings, status, redemption count). The file is named using the convention: `{client-name}-offers-export-{date}-{time}.csv`.

---

## 4. User Stories

### Offers List

| ID      | User Story                                                                                                          |
| ------- | ------------------------------------------------------------------------------------------------------------------- |
| US-01.1 | As an admin, I want to see a summary of offer statistics (total, active, inactive, redemptions) at a glance. |
| US-01.2 | As an admin, I want to search offers by name so I can quickly find a specific offer.                                |
| US-01.3 | As an admin, I want to filter offers by status (All, Active, Inactive) so I can focus on relevant offers.    |
| US-01.4 | As an admin, I want to paginate through offers when there are more than fit on one page.                            |
| US-01.5 | As an admin, I want to perform bulk actions (enable/disable) on multiple offers at once.                            |
| US-01.6 | As an admin, I want to export all offers as a CSV file so that I can use the data for external reporting.           |
| US-01.7 | As an admin, I want to quickly enable or disable an individual offer from the list without opening it.              |
| US-01.8 | As an admin, I want to delete an offer from the list with a confirmation prompt.                                    |

### Create Offer

| ID      | User Story                                                                                                                       |
| ------- | -------------------------------------------------------------------------------------------------------------------------------- |
| US-02.1 | As an admin, I want to enter retailer information (name in AR/EN, category, website, phone, description, logo) in step 1.        |
| US-02.2 | As an admin, I want to select an offer type (Discount, Cashback) using visual cards.                               |
| US-02.3 | As an admin, I want to enter offer details (name in AR/EN, value, code, description in AR/EN, attachment) in step 2.             |
| US-02.4 | As an admin, I want to configure offer settings (validity period, eligible departments, active toggle, family toggle) in step 3. |
| US-02.5 | As an admin, I want to review all entered information before submitting in step 4.                                               |
| US-02.6 | As an admin, I want to go back to any previous step from the review step to make edits.                                          |

### View Offer Details

| ID      | User Story                                                                                                         |
| ------- | ------------------------------------------------------------------------------------------------------------------ |
| US-03.1 | As an admin, I want to see retailer information (name AR/EN, category, website, phone, about).                     |
| US-03.2 | As an admin, I want to see offer details (name AR/EN, type, value, code, description AR/EN, validity, attachment). |
| US-03.3 | As an admin, I want to see eligible departments and settings (active, family).                                     |
| US-03.4 | As an admin, I want to see the total number of redemptions.                                                        |
| US-03.5 | As an admin, I want to edit, delete, or enable/disable the offer from the detail page.                             |

### Edit Offer

| ID      | User Story                                                                                                     |
| ------- | -------------------------------------------------------------------------------------------------------------- |
| US-04.1 | As an admin, I want to edit any field of an existing offer and save changes.                                   |
| US-04.2 | As an admin, I want to see current file names for uploaded assets (logo, background, attachment) when editing. |
| US-04.3 | As an admin, I want to cancel editing and return to the offer detail page.                                     |

---

## 5. Acceptance Criteria

### AC-01: Offers List

| ID       | Criteria                                                                                                                                                                            |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AC-01.1  | **Given** the offers page loads, **When** the stats cards are displayed, **Then** they show Total Offers, Active, Inactive, and Total Redemptions counts.                    |
| AC-01.2  | **Given** the user types at least 2 characters in the search box and presses Enter, **When** the search query matches an offer name (AR or EN) or retailer name (AR or EN) (server-side), **Then** only matching offers are displayed in the table. |
| AC-01.3  | **Given** the user clicks a filter chip (e.g., "Active"), **When** the filter is applied, **Then** only offers with that status are shown. The active chip is visually highlighted. |
| AC-01.4  | **Given** the user clicks "Bulk Actions", **When** bulk mode is activated, **Then** checkboxes appear on each row and the bulk action bar appears.                                  |
| AC-01.5  | **Given** bulk mode is active and offers are selected, **When** the user clicks "Enable Selected", **Then** all selected offers are set to Active status.                           |
| AC-01.6  | **Given** bulk mode is active and offers are selected, **When** the user clicks "Disable Selected", **Then** all selected offers are set to Inactive status.                        |
| AC-01.7  | **Given** the user clicks the "select all" checkbox in bulk mode, **When** it is checked, **Then** all visible rows are selected. When unchecked, all are deselected.               |
| AC-01.8  | **Given** the user clicks the delete icon on an offer row, **When** the confirmation dialog appears and the user confirms, **Then** the offer is removed.                           |
| AC-01.9  | **Given** the user clicks the toggle icon on an Active offer, **When** confirmed, **Then** the status changes to Inactive (and vice versa).                                         |
| AC-01.10 | **Given** there are more than 10 offers, **When** the page loads, **Then** pagination is displayed with 10 offers per page and the user can navigate between pages.                  |
| AC-01.11 | **Given** bulk mode is active, **When** the user attempts to select more than 50 offers, **Then** a message "Maximum 50 offers can be selected" is shown and additional selections are blocked. |
| AC-01.12 | **Given** a bulk enable/disable operation fails, **When** an error occurs, **Then** all affected offers are reverted to their original status and an error message is displayed. |

### AC-02: Create Offer

| ID      | Criteria                                                                                                                                                                                                                         |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AC-02.1 | **Given** step 1 (Retailer Info), **When** the user leaves required fields (Store Name AR, Store Name EN, Category) empty and clicks "Next", **Then** validation errors are shown on the empty fields and navigation is blocked. |
| AC-02.2 | **Given** step 2 (Offer Details), **When** the user leaves required fields (Offer Name AR, Offer Name EN, Value) empty and clicks "Next", **Then** validation errors are shown.                                         |
| AC-02.3 | **Given** step 3 (Settings), **When** the user checks "This offer is valid for a specific period", **Then** Start Date and End Date fields appear. If checked, both dates are required.                                          |
| AC-02.4 | **Given** step 3 (Settings), **When** the checkbox is unchecked, **Then** the dates are hidden and the offer has no specific validity period (always valid).                                                                     |
| AC-02.5 | **Given** step 4 (Review), **When** the page loads, **Then** all entered data is displayed in a read-only summary grouped by section (Retailer, Offer, Settings).                                                                |
| AC-02.6 | **Given** step 4 (Review), **When** the user clicks "Edit" on a section, **Then** they are navigated back to the corresponding step.                                                                                             |
| AC-02.7 | **Given** step 4 (Review), **When** the user clicks "Create Offer", **Then** the offer is created and the user is redirected to the offers list with a success message. The offer status is determined by the Active toggle in Step 3. |
| AC-02.8 | **Given** the stepper, **When** a step is completed, **Then** the stepper circle shows a checkmark and the step becomes clickable for backward navigation.                                                                       |
| AC-02.9 | **Given** step 3 (Settings), **When** the Active toggle is ON and the start date is in the future, **Then** an error message is shown and the user cannot proceed until the toggle is turned OFF or the start date is adjusted. |
| AC-02.10 | **Given** step 3 (Settings), **When** the Active toggle is ON and the end date is in the past, **Then** an error message is shown and the user cannot proceed until the toggle is turned OFF or the end date is adjusted. |
| AC-02.11 | **Given** any step, **When** the user clicks "Cancel", **Then** all entered data is discarded and the user is redirected to the offers list. |

### AC-02B: Offer Status Automation

| ID       | Criteria                                                                                                               |
|----------|------------------------------------------------------------------------------------------------------------------------|
| AC-02B.1 | **Given** an Active offer with a validity period, **When** the end date passes, **Then** the system automatically sets the offer to Inactive (disabled_by: "system"). |
| AC-02B.2 | **Given** an Inactive offer with a validity period that was auto-disabled or never manually disabled, **When** the start date arrives, **Then** the system automatically sets the offer to Active. |
| AC-02B.3 | **Given** an Inactive offer that was manually disabled by an admin, **When** the start date arrives, **Then** the system does NOT auto-enable it. Only the admin can re-enable it manually. |
| AC-02B.4 | **Given** an admin manually disables an offer, **When** the toggle is set to OFF, **Then** the system records `disabled_by: "admin"` to prevent auto-enable. |
| AC-02B.5 | **Given** an admin enables an offer from the list or detail page, **When** the offer has a validity period with a future start date or past end date, **Then** an error message is shown and the enable action is blocked. |

### AC-03: Offer Details

| ID       | Criteria                                                                                                               |
|----------|------------------------------------------------------------------------------------------------------------------------|
| AC-03.1  | **Given** the offer details page, **When** it loads, **Then** retailer info, offer details (AR/EN), settings, eligible departments, and redemption count are displayed. |
| AC-03.2  | **Given** the detail page, **When** the user clicks "Edit Offer", **Then** they are navigated to the edit page. |
| AC-03.3  | **Given** the detail page, **When** the user clicks "Delete" and confirms, **Then** the offer is deleted and they are redirected to the offers list. |
| AC-03.4  | **Given** the detail page, **When** the user clicks "Disable", **Then** the status badge changes to Inactive and the button changes to "Enable". |

### AC-04: Edit Offer

| ID       | Criteria                                                                                                               |
|----------|------------------------------------------------------------------------------------------------------------------------|
| AC-04.1  | **Given** the edit page, **When** it loads, **Then** all fields are pre-populated with the current offer data. |
| AC-04.2  | **Given** the edit page, **When** the user modifies fields and clicks "Save Changes", **Then** the changes are saved and they are redirected to the offer details page. |
| AC-04.3  | **Given** the edit page, **When** the user clicks "Cancel", **Then** they are navigated back to the offer details page without saving. |
| AC-04.4  | **Given** the edit page, **When** uploaded files exist, **Then** their filenames are displayed below the upload areas (e.g., "noon-logo.png"). |
| AC-04.5  | **Given** the edit page, **When** the user sets Active toggle to ON and the start date is in the future or end date is in the past, **Then** an error message is shown and save is blocked. |

### AC-05: Export Offers

| ID       | Criteria                                                                                                               |
|----------|------------------------------------------------------------------------------------------------------------------------|
| AC-05.1  | **Given** the user clicks "Export", **When** the export is triggered, **Then** a CSV file is downloaded containing all offers regardless of active filters or search. |
| AC-05.2  | **Given** the export file is generated, **When** the download completes, **Then** the file is named `{client-name}-offers-export-{date}-{time}.csv`. |
| AC-05.3  | **Given** the exported CSV, **When** opened, **Then** it contains all offer fields: retailer name (AR/EN), category, offer name (AR/EN), type, value, code, status, validity period, eligible departments, active toggle, family toggle, and redemption count. |
| AC-05.4  | **Given** there are no offers in the system, **When** the user clicks "Export", **Then** the CSV file is downloaded with headers only and no data rows. |
| AC-05.5  | **Given** the user clicks "Export", **When** the export is processing, **Then** a loading indicator is displayed until the file download begins. |
| AC-05.6  | **Given** the total number of offers exceeds 10,000, **When** the user clicks "Export", **Then** an error message is displayed: "Export is limited to 10,000 records." No file is generated. |

> **Note**: Export is capped at 10,000 rows per file (consistent with PRD-04 and PRD-00 §6.2.4). Export permission control is out of Phase 1 scope; all Super Admins can export.

---

## 6. Flows & Diagrams

### Flow 1: Offers List Management

```mermaid
flowchart TD
    OL[Offers Page] --> OL_STATS[View stats: Total / Active / Inactive / Redemptions]
    OL --> OL_SEARCH[Search offers by name]
    OL --> OL_FILTER["Filter by status (All / Active / Inactive)"]

    OL --> SINGLE[Single Offer Actions]
    SINGLE --> S_VIEW["View → offer-details.html"]
    SINGLE --> S_EDIT["Edit → offer-edit.html"]
    SINGLE --> S_DEL[Delete → Confirmation dialog → Remove offer]
    SINGLE --> S_TOGGLE["Toggle Status → Enable/Disable inline<br/>(Enable blocked if outside validity period)"]

    OL --> BULK[Bulk Actions]
    BULK --> B_ENTER["Click Bulk Actions → Enter bulk mode"]
    B_ENTER --> B_SELECT[Select offers via checkboxes or Select All]
    B_SELECT --> B_ENABLE["Enable Selected → Confirm → Set all to Active"]
    B_SELECT --> B_DISABLE["Disable Selected → Confirm → Set all to Inactive"]
    B_SELECT --> B_CANCEL["Cancel → Exit bulk mode, clear selections"]

    OL --> OL_EXPORT[Export → Download offers data]
    OL --> OL_ADD["Add Offer → offer-add.html"]
```

### Flow 2: Create Offer Wizard (4 Steps)

```mermaid
flowchart TD
    CS1["Step 1: Retailer Information<br/>Store Name AR/EN*, Category*,<br/>Website, Phone, About AR/EN,<br/>Logo*, Background Image"]
    CS1 --> CS1_CANCEL["Cancel → Discard data & return to offers list"]
    CS1 --> CS1_NEXT["Next → Validate"]
    CS1_NEXT --> CS1_V{Valid?}
    CS1_V -- No --> CS1_ERR[Show validation errors]
    CS1_ERR --> CS1
    CS1_V -- Yes --> CS2

    CS2["Step 2: Offer Type & Details<br/>Type (Discount/Cashback),<br/>Name AR/EN*, Value*, Code,<br/>Description AR/EN, Attachment"]
    CS2 --> CS2_BACK["Back → Step 1"]
    CS2 --> CS2_CANCEL["Cancel → Discard data & return to offers list"]
    CS2 --> CS2_NEXT["Next → Validate"]
    CS2_NEXT --> CS2_V{Valid?}
    CS2_V -- No --> CS2_ERR[Show validation errors]
    CS2_ERR --> CS2
    CS2_V -- Yes --> CS3

    CS3["Step 3: Offer Settings<br/>Validity Period (optional dates),<br/>Eligible Departments,<br/>Active toggle, Family toggle"]
    CS3 --> CS3_BACK["Back → Step 2"]
    CS3 --> CS3_CANCEL["Cancel → Discard data & return to offers list"]
    CS3 --> CS3_NEXT["Review → Validate"]
    CS3_NEXT --> CS3_V{Valid?}
    CS3_V -- No --> CS3_ERR["Show validation errors<br/>(includes Active toggle + date validation)"]
    CS3_ERR --> CS3
    CS3_V -- Yes --> CS4

    CS4["Step 4: Review & Confirm<br/>Read-only summary of all sections"]
    CS4 --> CS4_EDIT1["Edit Retailer → Step 1"]
    CS4 --> CS4_EDIT2["Edit Offer → Step 2"]
    CS4 --> CS4_EDIT3["Edit Settings → Step 3"]
    CS4 --> CS4_BACK["Back → Step 3"]
    CS4 --> CS4_CANCEL["Cancel → Discard data & return to offers list"]
    CS4 --> CS4_SUBMIT["Create Offer → Submit"]
    CS4_SUBMIT --> CS4_SUCCESS["Redirect to offers list with success"]
```

### Flow 3: Edit Offer

```mermaid
flowchart TD
    EDIT["Edit Offer Page<br/>(single-page form, pre-populated)"]
    EDIT --> EDIT_R[Retailer Information section]
    EDIT --> EDIT_O[Offer Type & Details section]
    EDIT --> EDIT_S[Offer Settings section]
    EDIT --> EDIT_CANCEL["Cancel → Return to offer details"]
    EDIT --> EDIT_SAVE["Save Changes → Validate → Save"]
    EDIT_SAVE --> EDIT_DONE["Redirect to offer details"]
```

---

## 7. Screen/Page Inventory

| #  | Page                | File Path                               | Description                                              |
|----|---------------------|-----------------------------------------|----------------------------------------------------------|
| 1  | Offers List         | `Company Special Offers/offers.html`    | Table of all offers with stats, search, filter, bulk actions, pagination |
| 2  | Offer Details       | `Company Special Offers/offer-details.html` | Read-only view of complete offer information          |
| 3  | Create Offer        | `Company Special Offers/offer-add.html` | 4-step wizard to create a new offer                      |
| 4  | Edit Offer          | `Company Special Offers/offer-edit.html`| Single-page edit form with pre-populated data            |

---

## 8. State Management & Edge Cases

### 8.1 Offers List

| State/Edge Case                          | Expected Behavior                                              |
|------------------------------------------|----------------------------------------------------------------|
| No offers exist                          | Show empty state: Lucide `package` icon + "Create your first offer" CTA button |
| Search returns no results                | Show empty state: Lucide `search` icon + "No offers found" message             |
| All offers filtered out                  | Show empty state: Lucide `filter` icon + "No offers match the selected filter" message |
| Bulk mode with 0 selected               | "Enable/Disable Selected" shows alert "Please select at least one offer" |
| Bulk selection limit                     | Maximum 50 offers can be selected at once. If more are attempted, show message "Maximum 50 offers can be selected for bulk actions." |
| Bulk operation failure                   | If the bulk operation fails, all changes are reverted to their original status and an error message is displayed to the user. |
| Bulk cancel mid-operation                | Not supported. Once a bulk action is confirmed, it runs to completion. |
| Select All then deselect one            | Header checkbox shows indeterminate state                      |
| Delete last offer on a page             | Navigate to previous page if current page is empty             |
| Export with no offers                    | CSV file downloaded with headers only, no data rows            |
| Export with large dataset                | Maximum 10,000 rows per export. If the dataset exceeds this limit, show error: "يقتصر التصدير على 10,000 سجل" / "Export is limited to 10,000 records." |
| Search behavior                          | Server-side search triggered on Enter key with 2-character minimum. Results are fetched from the server (no client-side dataset loading per PRD-00 §6.2.3). |
| Enable offer outside validity period     | Error message shown; enable is blocked if start date is in the future or end date is in the past. |
| System auto-disables expired offer       | Active offer whose end date passes is automatically set to Inactive (disabled_by: "system"). |
| System auto-enables offer at start date  | Inactive offer whose start date arrives is automatically set to Active — unless it was manually disabled by an admin. |

### 8.2 Create Offer

| State/Edge Case                          | Expected Behavior                                              |
|------------------------------------------|----------------------------------------------------------------|
| Forward navigation without filling required fields | Validation errors shown, navigation blocked         |
| Backward navigation                      | All entered data is preserved                                  |
| Click completed step in stepper          | Navigate directly to that step (backward only)                 |
| Click future step in stepper             | Not allowed (must proceed sequentially)                        |
| Cancel at any step                       | All entered data is discarded, user is redirected to offers list |
| Active toggle ON + start date in future  | Error message shown, user must turn toggle OFF or adjust start date to proceed |
| Active toggle ON + end date in past      | Error message shown, user must turn toggle OFF or adjust end date to proceed |
| Active toggle OFF + any dates            | Always allowed. Offer is created as Inactive.                  |
| File upload exceeds size limit           | Show error message (logo: 2MB, attachment: 5MB)               |
| Refresh browser mid-wizard               | Unsaved data is lost (no auto-save)                            |
| Offer type selection                     | Only one type can be selected at a time                        |

### 8.3 Offer Details

| State/Edge Case              | Expected Behavior                             |
| ---------------------------- | --------------------------------------------- |
| Offer has no attachment      | Attachment section shows "None"               |
| Offer has no validity period | Shows "Always valid" or similar indication    |
| Offer has 0 redemptions      | Redemption count shows 0                      |
| Delete offer                 | Confirmation dialog shown (see Section 8.5 for dialog copy) |

### 8.4 Edit Offer

| State/Edge Case                   | Expected Behavior                                           |
| --------------------------------- | ----------------------------------------------------------- |
| No changes made, click Save       | Redirect to details (no-op save is acceptable)              |
| Upload new file replaces existing | New file replaces old, old filename removed                 |
| Change offer type                 | Offer type card selection updates, value field don't update |
| Toggle validity period off        | Date fields hidden, dates cleared                           |
| Active toggle ON + start date in future or end date in past | Error message shown, save is blocked |
| Concurrent editing                       | If another admin modified the offer after the edit page was loaded, saving is blocked with an error: "This offer has been modified by another user. Please refresh and try again." (Optimistic locking) |

### 8.5 Confirmation Dialogs

| Action | Title | Body | Buttons |
|--------|-------|------|---------|
| Delete Offer | Delete Offer | "Are you sure you want to delete **{Offer Name EN}**? This action cannot be undone." | Cancel / Delete |
| Bulk Enable | Enable Selected Offers | "You are about to enable **{count}** offers. They will become visible to employees. Continue?" | Cancel / Enable All |
| Bulk Disable | Disable Selected Offers | "You are about to disable **{count}** offers. They will no longer be visible to employees. Continue?" | Cancel / Disable All |

---

## 9. Validation Rules

### 9.1 Retailer Information (Step 1 / Edit)

| Field                 | Type     | Required | Validation                                             |
| --------------------- | -------- | -------- | ------------------------------------------------------ |
| Store Name (Arabic)   | text     | Yes      | Non-empty, max 50 characters                           |
| Store Name (English)  | text     | Yes      | Non-empty, max 50 characters                           |
| Store Category        | select   | Yes      | Must select one option from the list. Categories are synced from Seller Center (read-only in Client Portal). |
| Website               | url      | No       | Valid URL format if provided (https://...)             |
| Phone Number          | tel      | No       | Valid phone format if provided                         |
| About Store (Arabic)  | textarea | No       | max length 500 characters                              |
| About Store (English) | textarea | No       | max length 500 characters                              |
| Store Logo            | file     | Yes      | Image file (PNG, JPG), max 2MB                         |
| Background Image      | file     | No       | Image file (PNG, JPG), max 2MB, recommended 1200x400px |

### 9.2 Offer Type & Details (Step 2 / Edit)

| Field                 | Type     | Required | Validation                                           |
| --------------------- | -------- | -------- | ---------------------------------------------------- |
| Offer Type            | radio    | Yes      | One of: Discount, Cashback             |
| Offer Name (Arabic)   | text     | Yes      | Non-empty, max 50 characters                         |
| Offer Name (English)  | text     | Yes      | Non-empty, max 50 characters                         |
| Value *(Discount or Cashback Value)* | text     | Yes      | Non-empty, free-text (e.g., "20 SAR", "10%", "BOGO") |
| Offer Code            | text     | No       | Alphanumeric, no spaces, max 20 characters (e.g., "RAMADAN30") |
| Description (Arabic)  | textarea | No       | max length 500 characters                            |
| Description (English) | textarea | No       | max length 500 characters                            |
| Attachment            | file     | No       | PDF, PNG, JPG, DOCX, max 5MB                         |

### 9.3 Offer Settings (Step 3 / Edit)

| Field                   | Type      | Required | Validation                                          |
|-------------------------|-----------|----------|-----------------------------------------------------|
| Validity Period Toggle  | checkbox  | No       | If checked, Start Date and End Date become required |
| Start Date              | date      | Conditional | Required if validity period is enabled. Must be today or future. |
| End Date                | date      | Conditional | Required if validity period is enabled. Must be after Start Date. |
| Eligible Departments    | checkbox  | No       | At least "All Departments" or one specific department |
| Active Offer            | toggle    | No       | Default: ON. Cannot be ON if start date is in the future or end date is in the past. Error message shown if violated. |
| Allow Family Members    | toggle    | No       | Default: ON                                         |

---

## 10. Error Message Catalog

All user-facing error, success, and informational messages for the Company Special Offers module. Messages are displayed in the user's selected language (English or Arabic).

### 10.1 Offers List Messages

| Code | Context | Display | English Message | Arabic Message |
|------|---------|---------|-----------------|----------------|
| ERR_OFFER_SEARCH_MIN | Offers list | inline | "Enter at least 2 characters to search." | "أدخل حرفين على الأقل للبحث." |
| ERR_OFFER_SELECT_LIMIT | Offers list (bulk mode) | inline | "Maximum 50 offers can be selected." | "يمكن تحديد 50 عرضاً كحد أقصى." |
| ERR_OFFER_BULK_NO_SELECTION | Offers list (bulk mode) | alert | "Please select at least one offer." | "يرجى تحديد عرض واحد على الأقل." |
| ERR_OFFER_BULK_FAILED | Offers list (bulk mode) | toast | "Bulk operation failed. All changes have been reverted." | "فشلت العملية الجماعية. تم التراجع عن جميع التغييرات." |
| ERR_OFFER_ENABLE_FUTURE_START | Offers list / detail | inline | "Cannot enable offer — start date is in the future." | "لا يمكن تفعيل العرض — تاريخ البدء في المستقبل." |
| ERR_OFFER_ENABLE_PAST_END | Offers list / detail | inline | "Cannot enable offer — end date has passed." | "لا يمكن تفعيل العرض — تاريخ الانتهاء قد مضى." |
| ERR_OFFER_STATUS_RATE_LIMIT | Offers list / detail | inline | "Maximum status change limit reached. Please try again later." | "تم تجاوز الحد الأقصى لتغيير حالة العرض. حاول مجددًا لاحقًا." |
| SUC_OFFER_ENABLED | Offers list / detail | toast | "Offer has been enabled." | "تم تفعيل العرض." |
| SUC_OFFER_DISABLED | Offers list / detail | toast | "Offer has been disabled." | "تم تعطيل العرض." |
| SUC_OFFER_DELETED | Offers list | toast | "Offer has been deleted successfully." | "تم حذف العرض بنجاح." |
| SUC_OFFER_BULK_ENABLED | Offers list | toast | "{count} offer(s) enabled successfully." | "تم تفعيل {count} عرض(عروض) بنجاح." |
| SUC_OFFER_BULK_DISABLED | Offers list | toast | "{count} offer(s) disabled successfully." | "تم تعطيل {count} عرض(عروض) بنجاح." |

### 10.2 Create / Edit Offer Messages

| Code | Context | Display | English Message | Arabic Message |
|------|---------|---------|-----------------|----------------|
| ERR_OFFER_FIELD_REQUIRED | Create / Edit offer | inline | "This field is required." | "هذا الحقل مطلوب." |
| ERR_OFFER_NAME_MAX | Create / Edit offer | inline | "Name cannot exceed 50 characters." | "الاسم لا يمكن أن يتجاوز 50 حرفاً." |
| ERR_OFFER_DESC_MAX | Create / Edit offer | inline | "Description cannot exceed 500 characters." | "الوصف لا يمكن أن يتجاوز 500 حرف." |
| ERR_OFFER_CODE_INVALID | Create / Edit offer | inline | "Offer code must be alphanumeric with no spaces (max 20 characters)." | "رمز العرض يجب أن يكون أحرف وأرقام بدون مسافات (20 حرف كحد أقصى)." |
| ERR_OFFER_URL_INVALID | Create / Edit offer | inline | "Please enter a valid URL (https://...)." | "يرجى إدخال رابط صالح (https://...)." |
| ERR_OFFER_FILE_SIZE_LOGO | Create / Edit offer | inline | "Logo file size must be less than 2MB." | "حجم ملف الشعار يجب أن يكون أقل من 2 ميجابايت." |
| ERR_OFFER_FILE_SIZE_ATTACHMENT | Create / Edit offer | inline | "Attachment file size must be less than 5MB." | "حجم المرفق يجب أن يكون أقل من 5 ميجابايت." |
| ERR_OFFER_FILE_TYPE_IMAGE | Create / Edit offer | inline | "Only PNG and JPG image files are allowed." | "يُسمح فقط بملفات الصور PNG و JPG." |
| ERR_OFFER_FILE_TYPE_ATTACHMENT | Create / Edit offer | inline | "Only PDF, PNG, JPG, and DOCX files are allowed." | "يُسمح فقط بملفات PDF و PNG و JPG و DOCX." |
| ERR_OFFER_DATE_END_BEFORE_START | Create / Edit offer | inline | "End date must be after start date." | "تاريخ الانتهاء يجب أن يكون بعد تاريخ البدء." |
| ERR_OFFER_VALIDITY_MAX | Create / Edit offer | inline | "Offer validity cannot exceed 2 years." | "مدة صلاحية العرض لا يمكن أن تتجاوز سنتين." |
| ERR_OFFER_CONCURRENT_EDIT | Edit offer | dialog | "This offer has been modified by another user. Please refresh and try again." | "تم تعديل هذا العرض بواسطة مستخدم آخر. يرجى تحديث الصفحة والمحاولة مرة أخرى." |
| SUC_OFFER_CREATED | Offers list | toast | "Offer created successfully." | "تم إنشاء العرض بنجاح." |
| SUC_OFFER_UPDATED | Offer details | toast | "Offer updated successfully." | "تم تحديث العرض بنجاح." |

### 10.3 Export Messages

| Code | Context | Display | English Message | Arabic Message |
|------|---------|---------|-----------------|----------------|
| SUC_EXPORT_STARTED | Offers list | toast | "Export started! The file will be downloaded shortly." | "بدأ التصدير! سيتم تنزيل الملف قريباً." |
| ERR_EXPORT_FAILED | Offers list | toast | "Export failed. Please try again." | "فشل التصدير. يرجى المحاولة مرة أخرى." |
| ERR_EXPORT_ROW_LIMIT | Offers list | dialog | "Export is limited to 10,000 records." | "يقتصر التصدير على 10,000 سجل." |
| ERR_EXPORT_RATE_LIMIT | Offers list | toast | "Export limit reached (10 per hour). Please try again later." | "تم الوصول لحد التصدير (10 في الساعة). يرجى المحاولة لاحقاً." |

---

## 11. Non-Functional Requirements

### 11.1 Performance

| Requirement                              | Target                                    |
|------------------------------------------|-------------------------------------------|
| Offers list page load                    | < 2 seconds                               |
| Filter/search response                   | < 300ms (server-side search response)     |
| Create offer submission                  | < 2 seconds                               |
| Image upload processing                  | < 3 seconds per file                      |

### 11.2 Security

> Platform-wide security requirements (CSRF, HTTP headers, API standards, entity UUIDs, server-side search, etc.) are defined in **PRD-00 §6.2** and apply to this module. The items below are offer-specific additions.

| Requirement                              | Details                                   |
|------------------------------------------|-------------------------------------------|
| Role-based access                        | Only Super Admin can create/edit/delete/export offers in Phase 1. Additional role-based access will be defined in the ACL module (future PRD). |
| File upload validation                   | Server-side validation required in addition to client-side: validate MIME type matches allowed types (PNG, JPG for images; PDF, PNG, JPG, DOCX for attachments), enforce size limits (logo/background: 2MB, attachment: 5MB), reject files with mismatched extension/MIME type, and perform malware scanning on all uploaded files before storage. |
| File upload SSRF prevention              | Direct file uploads only (`multipart/form-data`). URL-based fetching is disabled. Validate uploaded files using magic bytes, not just file extension. Process in sandboxed environment. (WA-05) |
| Offer deletion                           | Requires confirmation dialog. Offers use soft delete — deleted offers are hidden from all user-facing views but retained in the database for audit trail and potential recovery. |
| Concurrent edit protection               | Optimistic locking on offer edits. The system compares a version timestamp at save time; if the offer was modified since the page was loaded, the save is rejected with an error message. |
| Offer validity maximum                   | Maximum 730 days (2 years). Server-side enforced. Dates exceeding this range are rejected with error: "مدة صلاحية العرض لا يمكن أن تتجاوز سنتين" / "Offer validity cannot exceed 2 years." (BL-09) |
| Status toggle rate limit                 | Maximum 10 status changes (activate/deactivate) per offer per hour. Exceeding shows error: "تم تجاوز الحد الأقصى لتغيير حالة العرض. حاول مجددًا لاحقًا" / "Maximum status change limit reached. Please try again later." (BL-09) |
| Offer content XSS prevention             | All bilingual content fields (offer name AR/EN, description AR/EN, terms AR/EN) must be sanitized server-side before storage. Context-aware output encoding on render. Unicode control characters in Arabic text must be stripped. (WA-01) |
| CSV export injection prevention          | All exported CSV cells starting with `=`, `+`, `-`, `@` are prefixed with `'` (single quote) to prevent formula injection when opened in spreadsheet applications. (WA-02, per PRD-00 §6.2.3) |
| Export controls                          | Maximum 10 exports per admin per hour. All exported CSV files include embedded metadata: admin name/email, export timestamp, entity type, company context. (WA-09, per PRD-00 §6.2.4) |

### 11.3 Accessibility

| Requirement                              | Details                                   |
|------------------------------------------|-------------------------------------------|
| Stepper navigation (create wizard)       | Keyboard accessible, ARIA roles           |
| Toggle switches                          | Keyboard accessible, visible focus state  |
| Offer type card selection                | Keyboard accessible (radio input pattern) |
| File upload areas                        | Clickable area with keyboard trigger      |
| Table with bulk checkboxes               | Keyboard selectable, screen-reader labels |

### 11.4 Localization

| Requirement                              | Details                                   |
|------------------------------------------|-------------------------------------------|
| Bilingual content fields                 | Separate Arabic and English fields for: store name, store description, offer name, offer description |
| RTL support for Arabic fields            | `dir="rtl"` attribute on Arabic text inputs and textareas |
| UI labels                                | All labels, buttons, and messages must support EN/AR |
| Date format                              | Adapt to user's locale preference (see PRD-00, Section 5 for specific formats per language) |
| Currency                                 | SAR (Saudi Riyal) across all contexts     |

---

## 12. Dependencies & Integrations

| Dependency                       | Type         | Description                                                  |
|----------------------------------|--------------|--------------------------------------------------------------|
| Authentication (PRD-01)          | Internal     | User must be authenticated to access offers                  |
| Departments Module               | Internal     | Eligible department list is sourced from the departments module |
| File Storage                     | Internal     | Store uploaded images (logo, background) and attachments      |
| Dashboard (Homepage)             | Internal     | Dashboard shows offer statistics and "Most Used Offers"       |
| Reports — Offers                 | Internal     | Offers report references offer data for analytics             |
| Employee/Family Accounts         | Internal     | Determines who can redeem offers (employees, family members)  |
| Seller Center                    | Internal     | Provides store categories synced to the categories table. Client Portal reads from this table (read-only). |

---

## 13. Wireframe/UI References

All UI designs are implemented as static HTML prototypes in the repository:

| Reference                        | File Path                                          |
|----------------------------------|----------------------------------------------------|
| Offers List (with bulk actions)  | `Company Special Offers/offers.html`               |
| Offer Details Page               | `Company Special Offers/offer-details.html`        |
| Create Offer Wizard (4 steps)    | `Company Special Offers/offer-add.html`            |
| Edit Offer Form                  | `Company Special Offers/offer-edit.html`           |

### Key UI Patterns

- **Offer Type Selection**: Visual cards with icons (Discount = percent icon, Cashback = wallet icon). Only one can be selected at a time.
- **Stepper (Create Wizard)**: Horizontal stepper with numbered circles. Completed steps show checkmarks and are clickable for backward navigation.
- **Bulk Actions**: Toggle button activates bulk mode. Checkboxes appear on rows. Action bar shows at top with selected count and Enable/Disable/Cancel buttons.
- **Toggle Switches**: Custom-styled toggle switches for boolean settings (Active, Family Members).
- **Image Upload**: Dashed-border drop zone with upload icon. Shows current file name when a file has been uploaded previously (edit mode).
- **Review Step**: Collapsible sections with "Edit" button linking back to the relevant wizard step.

---

## 14. Data Requirements

The following events must be tracked for all offer management actions in the Client Portal. All events carry `product = client_portal`. The audit log schema referenced here follows the shared schema defined in PRD-00, Section 9.

### 14.1 Offer Lifecycle Events

| Event | Fields | Purpose |
|-------|--------|---------|
| `offer.created` | offer_id, actor_id, company_id, offer_type (discount, cashback), status (active, inactive), timestamp | Track offer creation |
| `offer.updated` | offer_id, actor_id, changed_fields (list), timestamp | Track offer edits |
| `offer.status_changed` | offer_id, actor_id (null if system), old_status, new_status, trigger (manual, auto_expired, auto_started), timestamp | Track individual enable/disable actions (both manual and automatic) |
| `offer.bulk_status_changed` | actor_id, offer_ids (list), old_status, new_status, count, timestamp | Track bulk enable/disable actions. One event per bulk operation (not per offer). |
| `offer.deleted` | offer_id, actor_id, timestamp | Track soft deletions |

> **Implementation Note**: Each offer must store a `disabled_by` field with values `"admin"` or `"system"`. This field is set when an offer is disabled (manually by admin or automatically by the system when end date passes). The auto-enable job checks this field and only enables offers where `disabled_by = "system"` or where the offer has never been manually disabled.

### 14.2 Export Events

| Event | Fields | Purpose |
|-------|--------|---------|
| `export.triggered` | actor_id, company_id, export_type (offers), row_count, file_name, timestamp | Track CSV export activity |

> **Note**: Export audit data is stored in the database and can be queried directly. No dedicated export audit UI is required in Phase 1.

---

## 15. Revision History

| Version | Date | Author | Summary |
|---------|------|--------|---------|
| 1.0 | February 2026 | WalaPlus Product Team | Initial release — offers CRUD, wizard, bulk actions, export, status automation. |
| 1.2 | February 19, 2026 | WalaPlus Product Team | Security additions: file upload SSRF prevention, offer content XSS prevention, CSV export injection prevention, export controls (rate limit, watermark), offer validity maximum (730 days), status toggle rate limit. Search changed to server-side Enter-to-trigger. Export capped at 10,000 rows. Added PRD-00 §6.2 cross-reference. |
