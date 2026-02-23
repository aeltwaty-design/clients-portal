# OFFERS-01: Offers List & Management

| Field          | Value                                          |
| -------------- | ---------------------------------------------- |
| **Story ID**   | OFFERS-01                                      |
| **Epic**       | Epic 2 — Company Special Offers               |
| **PRD Source** | PRD-02, UC-01 (View Offers List), UC-06 (Enable/Disable), UC-07 (Bulk Actions), UC-08 (Export) |
| **Status**     | Draft                                          |

---

## 1. Context / User Story / Use Case

An admin opens the Company Offers page and sees a table of all offers with summary statistics (total, active, inactive, total redemptions). The page provides search, filter, pagination, inline enable/disable toggle, delete, bulk actions (select multiple offers to enable/disable), CSV export, and automatic offer status management based on validity period dates.

### User Stories

| ID      | User Story |
|---------|------------|
| US-01.1 | As an admin, I want to see a summary of offer statistics (total, active, inactive, redemptions) at a glance. |
| US-01.2 | As an admin, I want to search offers by name so I can quickly find a specific offer. |
| US-01.3 | As an admin, I want to filter offers by status (All, Active, Inactive) so I can focus on relevant offers. |
| US-01.4 | As an admin, I want to paginate through offers when there are more than fit on one page. |
| US-01.5 | As an admin, I want to perform bulk actions (enable/disable) on multiple offers at once. |
| US-01.6 | As an admin, I want to export all offers as a CSV file so that I can use the data for external reporting. |
| US-01.7 | As an admin, I want to quickly enable or disable an individual offer from the list without opening it. |
| US-01.8 | As an admin, I want to delete an offer from the list with a confirmation prompt. |

---

## 2. Pre-conditions

- User is authenticated and has an active session.
- User has Super Admin role (Phase 1 — only role with access).
- Authentication module (AUTH-01) is complete.

---

## 3. Acceptance Criteria

### Offers List

| ID       | Criteria |
|----------|----------|
| AC-01.1  | **Given** the offers page loads, **When** the stats cards are displayed, **Then** they show Total Offers, Active, Inactive, and Total Redemptions counts. |
| AC-01.2  | **Given** the user types at least 2 characters in the search box, **When** the search query matches an offer name (AR or EN) or retailer name (AR or EN) (after 500ms debounce), **Then** only matching offers are displayed in the table. |
| AC-01.3  | **Given** the user clicks a filter chip (e.g., "Active"), **When** the filter is applied, **Then** only offers with that status are shown. The active chip is visually highlighted. |
| AC-01.4  | **Given** the user clicks "Bulk Actions", **When** bulk mode is activated, **Then** checkboxes appear on each row and the bulk action bar appears. |
| AC-01.5  | **Given** bulk mode is active and offers are selected, **When** the user clicks "Enable Selected", **Then** all selected offers are set to Active status. |
| AC-01.6  | **Given** bulk mode is active and offers are selected, **When** the user clicks "Disable Selected", **Then** all selected offers are set to Inactive status. |
| AC-01.7  | **Given** the user clicks the "select all" checkbox in bulk mode, **When** it is checked, **Then** all visible rows are selected. When unchecked, all are deselected. |
| AC-01.8  | **Given** the user clicks the delete icon on an offer row, **When** the confirmation dialog appears and the user confirms, **Then** the offer is removed. |
| AC-01.9  | **Given** the user clicks the toggle icon on an Active offer, **When** confirmed, **Then** the status changes to Inactive (and vice versa). |
| AC-01.10 | **Given** there are more than 10 offers, **When** the page loads, **Then** pagination is displayed with 10 offers per page and the user can navigate between pages. |
| AC-01.11 | **Given** bulk mode is active, **When** the user attempts to select more than 50 offers, **Then** a message "Maximum 50 offers can be selected" is shown and additional selections are blocked. |
| AC-01.12 | **Given** a bulk enable/disable operation fails, **When** an error occurs, **Then** all affected offers are reverted to their original status and an error message is displayed. |

### Offer Status Automation

| ID       | Criteria |
|----------|----------|
| AC-02B.1 | **Given** an Active offer with a validity period, **When** the end date passes, **Then** the system automatically sets the offer to Inactive (`disabled_by: "system"`). |
| AC-02B.2 | **Given** an Inactive offer with a validity period that was auto-disabled or never manually disabled, **When** the start date arrives, **Then** the system automatically sets the offer to Active. |
| AC-02B.3 | **Given** an Inactive offer that was manually disabled by an admin, **When** the start date arrives, **Then** the system does NOT auto-enable it. Only the admin can re-enable it manually. |
| AC-02B.4 | **Given** an admin manually disables an offer, **When** the toggle is set to OFF, **Then** the system records `disabled_by: "admin"` to prevent auto-enable. |
| AC-02B.5 | **Given** an admin enables an offer from the list or detail page, **When** the offer has a validity period with a future start date or past end date, **Then** an error message is shown and the enable action is blocked. |

### Export

| ID       | Criteria |
|----------|----------|
| AC-05.1  | **Given** the user clicks "Export", **When** the export is triggered, **Then** a CSV file is downloaded containing all offers regardless of active filters or search. |
| AC-05.2  | **Given** the export file is generated, **When** the download completes, **Then** the file is named `{client-name}-offers-export-{date}-{time}.csv`. |
| AC-05.3  | **Given** the exported CSV, **When** opened, **Then** it contains all offer fields: retailer name (AR/EN), category, offer name (AR/EN), type, value, code, status, validity period, eligible departments, active toggle, family toggle, and redemption count. |
| AC-05.4  | **Given** there are no offers in the system, **When** the user clicks "Export", **Then** the CSV file is downloaded with headers only and no data rows. |
| AC-05.5  | **Given** the user clicks "Export", **When** the export is processing, **Then** a loading indicator is displayed until the file download begins. |

---

## 4. Business Rules

| ID    | Rule |
|-------|------|
| BR-01 | Search is client-side with 500ms debounce and 2-character minimum. Search matches offer name (AR/EN) and retailer name (AR/EN). |
| BR-02 | Pagination: 10 offers per page. |
| BR-03 | Bulk selection limit: maximum 50 offers can be selected at once. |
| BR-04 | Bulk cancel mid-operation is not supported. Once confirmed, the action runs to completion. |
| BR-05 | If a bulk operation fails, all changes are reverted to their original status. |
| BR-06 | Enable is blocked if the offer's start date is in the future or end date is in the past. Disable is always allowed. |
| BR-07 | Auto-disable: When an Active offer's end date passes, the system sets it to Inactive (`disabled_by: "system"`). |
| BR-08 | Auto-enable: When an Inactive offer's start date arrives, the system sets it to Active — unless `disabled_by: "admin"`. Manually disabled offers are never auto-enabled. |
| BR-09 | The system tracks `disabled_by` field: `"admin"` or `"system"`. |
| BR-10 | Delete is a soft delete — the offer is hidden from the list but retained in the database for audit purposes. |
| BR-11 | Export includes ALL offers regardless of active filters, search, or dataset size. No row limit. |
| BR-12 | Export file naming: `{client-name}-offers-export-{date}-{time}.csv`. |
| BR-13 | Only Super Admin can manage offers in Phase 1. |

---

## 5. Field Validations

No input fields on the list page (search is a filter, not a validated form field).

---

## 6. Edge Cases / Error States

| State/Edge Case                     | Expected Behavior |
|-------------------------------------|-------------------|
| No offers exist                     | Show empty state: Lucide `package` icon + "Create your first offer" CTA button |
| Search returns no results           | Show empty state: Lucide `search` icon + "No offers found" message |
| All offers filtered out             | Show empty state: Lucide `filter` icon + "No offers match the selected filter" message |
| Bulk mode with 0 selected           | "Enable/Disable Selected" shows alert "Please select at least one offer" |
| Bulk selection limit exceeded        | Message: "Maximum 50 offers can be selected for bulk actions." Additional selections blocked. |
| Bulk operation failure              | All changes reverted to original status, error message displayed |
| Select All then deselect one        | Header checkbox shows indeterminate state |
| Delete last offer on a page         | Navigate to previous page if current page is empty |
| Export with no offers               | CSV file downloaded with headers only, no data rows |
| Export with large dataset           | No row limit. All offers included. |
| Enable offer outside validity period | Error message shown; enable is blocked if start date is in the future or end date is in the past |
| System auto-disables expired offer  | Active offer whose end date passes is automatically set to Inactive (`disabled_by: "system"`) |
| System auto-enables at start date   | Inactive offer whose start date arrives is set to Active — unless manually disabled by admin |

### Confirmation Dialogs

| Action       | Title                    | Body | Buttons |
|--------------|--------------------------|------|---------|
| Delete Offer | Delete Offer             | "Are you sure you want to delete **{Offer Name EN}**? This action cannot be undone." | Cancel / Delete |
| Bulk Enable  | Enable Selected Offers   | "You are about to enable **{count}** offers. They will become visible to employees. Continue?" | Cancel / Enable All |
| Bulk Disable | Disable Selected Offers  | "You are about to disable **{count}** offers. They will no longer be visible to employees. Continue?" | Cancel / Disable All |

---

## 7. Flow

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

---

## 8. Technical Requirements

| Requirement                  | Target |
|------------------------------|--------|
| Offers list page load        | < 2 seconds |
| Filter/search response       | < 500ms (client-side for loaded data) |
| API response time            | < 500ms for standard operations |

---

## 9. Security Requirements

| Requirement                    | Details |
|--------------------------------|---------|
| Role-based access              | Only Super Admin can manage offers in Phase 1. Additional role-based access defined in future ACL module. |
| Offer deletion                 | Requires confirmation dialog. Soft delete — hidden from views, retained in database for audit. |
| Export permission              | All Super Admins can export. Export permission control is out of Phase 1 scope. |

---

## 10. Data Requirements

All events carry `product = client_portal`. Audit log schema follows PRD-00, Section 9.

### Offer Lifecycle Events

| Event                        | Fields | Purpose |
|------------------------------|--------|---------|
| `offer.status_changed`       | offer_id, actor_id (null if system), old_status, new_status, trigger (manual, auto_expired, auto_started), timestamp | Track individual enable/disable (manual and automatic) |
| `offer.bulk_status_changed`  | actor_id, offer_ids (list), old_status, new_status, count, timestamp | Track bulk enable/disable. One event per bulk operation. |
| `offer.deleted`              | offer_id, actor_id, timestamp | Track soft deletions |

### Export Events

| Event                | Fields | Purpose |
|----------------------|--------|---------|
| `export.triggered`   | actor_id, company_id, export_type (offers), row_count, file_name, timestamp | Track CSV export activity |

### Implementation Note

Each offer must store a `disabled_by` field with values `"admin"` or `"system"`. This field is set when an offer is disabled. The auto-enable job checks this field and only enables offers where `disabled_by = "system"` or where the offer has never been manually disabled.

---

## 11. UI Requirements

### Pages

| Page        | File Path                              |
|-------------|----------------------------------------|
| Offers List | `Company Special Offers/offers.html`   |

### Key UI Patterns

- **Stats Cards**: 4 cards at top showing Total Offers, Active, Inactive, Total Redemptions.
- **Search**: Text input with search icon, 500ms debounce, 2-character minimum.
- **Filter Chips**: Horizontal chips for All / Active / Inactive. Active chip visually highlighted.
- **Table**: Columns include offer name, retailer, type, status, actions.
- **Pagination**: 10 rows per page, page navigation at bottom.
- **Bulk Actions**: Toggle button activates bulk mode. Checkboxes appear on rows. Action bar at top with selected count and Enable/Disable/Cancel buttons.
- **Toggle Switches**: Custom-styled toggle switches for inline enable/disable.
- **Empty States**: Different icons and messages for no offers, no search results, no filter matches.

### Localization

- Page must support English and Arabic.
- Full RTL layout when Arabic is selected.
- All labels, buttons, messages must support EN/AR.
- Date format adapts to locale (see PRD-00, Section 5).
- Currency: SAR (Saudi Riyal).

### Accessibility

| Requirement                     | Details |
|---------------------------------|---------|
| Toggle switches                 | Keyboard accessible, visible focus state |
| Table with bulk checkboxes      | Keyboard selectable, screen-reader labels |
| Filter chips                    | Keyboard navigable |
| Confirmation dialogs            | Focus trapped within dialog, keyboard dismissible |

### Design Reference

- Font: Poppins (Google Fonts)
- Primary color: Green (`#00CE8B`)
- Icon library: Lucide Icons
- WCAG 2.1 Level AA compliance
- Minimum 4.5:1 color contrast ratio for text
