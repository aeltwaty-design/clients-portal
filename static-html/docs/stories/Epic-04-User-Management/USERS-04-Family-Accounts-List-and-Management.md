# USERS-04: Family Accounts List & Management

| Field          | Value                                          |
| -------------- | ---------------------------------------------- |
| **Story ID**   | USERS-04                                       |
| **Epic**       | Epic 4 — User Management                      |
| **PRD Source** | PRD-04, UC-06 (View Family Accounts List) & UC-08 (Remove Family Member — Bulk from List) & UC-15 (Export Data — Family Accounts) |
| **Status**     | Draft                                          |

---

## 1. Context / User Story / Use Case

An admin opens the Family Accounts page and sees summary statistics (total, active, inactive, pending invitations) and a table of all family members across all employees in the company. The page supports searching by family member name or linked employee name, filtering by status/relationship/join date range, and configurable pagination. Admins can select multiple family members (max 50) via checkboxes and bulk-delete them. Each row links to the family member's details page. The admin can also export all family accounts as CSV.

### User Stories

| ID      | User Story |
|---------|------------|
| US-06.1 | As an admin, I want to see a summary of family member statistics (total, active, inactive, pending invitations) at a glance. |
| US-06.2 | As an admin, I want to search family members by name or linked employee name. |
| US-06.3 | As an admin, I want to filter family members by status, relationship, and join date range. |
| US-06.4 | As an admin, I want to select multiple family members (max 50) and bulk delete them. |
| US-06.5 | As an admin, I want to export all family accounts as a CSV file for external reporting. |

---

## 2. Pre-conditions

- User is authenticated and has an active session.
- User has Super Admin role (Phase 1 — only role with access).
- Authentication module (AUTH stories) is complete.
- Employees exist in the system (family members are linked to employees).

---

## 3. Acceptance Criteria

### Stats Cards

| ID       | Criteria |
|----------|----------|
| AC-06.1  | **Given** the family accounts page loads, **When** the stats cards are displayed, **Then** they show Total Family Members, Active, Inactive, and Pending Invitations counts. |

### Search

| ID       | Criteria |
|----------|----------|
| AC-06.2  | **Given** the user types at least 2 characters in the search box, **When** they press Enter, **Then** only family members matching by name or linked employee name are displayed. |

### Filter

| ID       | Criteria |
|----------|----------|
| AC-06.3  | **Given** the user opens the filter drawer, **When** they select filters (status, relationship, join date range) and click "Apply", **Then** only matching family members are shown. |

### Selection & Bulk Delete

| ID       | Criteria |
|----------|----------|
| AC-06.4  | **Given** the user selects family member checkboxes, **When** at least one is selected, **Then** the selection bar appears with a "Delete Selected" button. Max 50 selections. |
| AC-06.5  | **Given** the user clicks "Delete Selected", **When** the bulk delete confirmation dialog is shown and confirmed, **Then** all selected family members are removed. |

### Export

| ID       | Criteria |
|----------|----------|
| AC-06.6  | **Given** the user clicks "Export", **When** the export is triggered, **Then** a CSV file is downloaded containing all family members. Named: `{client-name}-family-accounts-export-{date}-{time}.csv`. |
| AC-12.4  | **Given** there are no family member records, **When** the user clicks "Export", **Then** the CSV is downloaded with headers only and no data rows. |
| AC-12.5  | **Given** the user clicks "Export", **When** the export is processing, **Then** a loading indicator is displayed until the file download begins. |
| AC-12.6  | **Given** the total family member count exceeds 10,000, **When** the user clicks "Export", **Then** the export is blocked and an error message is shown: "Export is limited to 10,000 records. Please use filters to narrow your data." |

---

## 4. Business Rules

| ID    | Rule |
|-------|------|
| BR-01 | Search requires minimum 2 characters, triggered on Enter. Matches by family member name or linked employee name. |
| BR-02 | Filters reset to defaults on page refresh. |
| BR-03 | Default sort: created date descending (most recent first). |
| BR-04 | Default pagination: 10 family members per page, configurable. |
| BR-05 | Bulk selection limit: maximum 50 family members at once. |
| BR-06 | "Select All" selects only the current page's visible rows. |
| BR-07 | Bulk delete removes family member records. Confirmation dialog required. |
| BR-08 | Family member removal is a soft delete — the record is marked inactive. |
| BR-09 | If a family member's parent employee account is inactive, the family member shows with an Inactive status badge. |
| BR-10 | Export includes ALL family members regardless of active filters or search, up to 10,000 rows. If total exceeds 10,000, export is blocked. |
| BR-11 | Export file naming: `{client-name}-family-accounts-export-{date}-{time}.csv`. |
| BR-12 | Only Super Admin can manage family accounts in Phase 1. |
| BR-13 | All search, filter, sort, and pagination operations must be server-side. |
| BR-14 | Export rate limit: max 10 exports per admin per hour across all entity types. |
| BR-15 | Family member relationship types: Spouse, Son, Daughter, Brother, Sister, Parent, Other. |

---

## 5. Field Validations

### Search Input

| Field                    | Type | Required | Validation |
|--------------------------|------|----------|------------|
| Family accounts search   | text | No       | Min 2 characters to trigger search. Triggered on Enter. Search by: name, linked employee name. |

---

## 6. Edge Cases / Error States

### Family Accounts List

| State/Edge Case                        | Expected Behavior |
|----------------------------------------|-------------------|
| No family members exist                | Show empty state: icon + "No family members found" message |
| Search returns no results              | Show empty state: search icon + "No family members match your search" message |
| Bulk delete with 0 selected            | Delete button does not appear (selection bar only shows when >= 1 selected) |
| Family member's parent account inactive | Family member shown with Inactive status badge |
| Export with > 10,000 family members    | Export blocked with error: "Export is limited to 10,000 records. Please use filters to narrow your data." |
| Export with no family members          | CSV downloaded with headers only, no data rows |
| Bulk selection limit reached (50)      | Additional selections are blocked with a message: "Maximum 50 family members can be selected." |
| Delete last family member on current page | Navigate to previous page if current page becomes empty |

### Confirmation Dialogs

| Action                     | Title                   | Body | Buttons |
|----------------------------|-------------------------|------|---------|
| Bulk Delete Family Members | Delete Family Members   | "Are you sure you want to delete the selected accounts? **{count}** family members will be removed." | Cancel / Delete All |

---

## 7. Error Messages

| Trigger | Display Type | English Text | Arabic Text |
|---------|-------------|--------------|-------------|
| Bulk family members removed | toast (success) | "{count} family member(s) removed successfully." | "تم إزالة {count} فرد(أفراد) عائلة بنجاح." |
| Remove family member failed | toast (error) | "Failed to remove family member. Please try again." | "فشل إزالة فرد العائلة. يرجى المحاولة مرة أخرى." |
| Bulk selection limit reached | inline (warning) | "Maximum 50 family members can be selected." | "يمكن تحديد 50 فرد عائلة كحد أقصى." |
| Export started | toast (success) | "Export started! The file will be downloaded shortly." | "بدأ التصدير! سيتم تنزيل الملف قريباً." |
| Export failed | toast (error) | "Export failed. Please try again." | "فشل التصدير. يرجى المحاولة مرة أخرى." |
| Export exceeds 10,000 records | dialog (error) | "Export is limited to 10,000 records. Please use filters to narrow your data." | "التصدير محدود بـ 10,000 سجل. يرجى استخدام الفلاتر لتضييق نطاق البيانات." |

---

## 8. Flow

```mermaid
flowchart TD
    FA[Family Accounts Page] --> FA_STATS["View stats: Total / Active / Inactive / Pending"]
    FA --> FA_SEARCH["Search by family member name or<br/>linked employee name<br/>(Enter to trigger, min 2 chars)"]
    FA --> FA_FILTER["Filter by status, relationship,<br/>join date range"]

    FA --> FA_VIEW["Click row → Family member details page"]

    FA --> FA_SELECT["Select family members via checkboxes (max 50)"]
    FA_SELECT --> FA_BAR["Selection bar appears with count"]
    FA_BAR --> FA_BULK_DEL["Delete Selected"]
    FA_BULK_DEL --> FA_CONFIRM{Confirm deletion?}
    FA_CONFIRM -- Yes --> FA_REMOVE["Remove selected family members"]
    FA_REMOVE --> FA_SUCCESS["Success toast with count"]
    FA_CONFIRM -- No --> FA

    FA --> FA_EXPORT["Export → Download all family accounts CSV<br/>(max 10,000 rows)"]
```

---

## 9. Technical Requirements

| Requirement                       | Target |
|-----------------------------------|--------|
| Family accounts list page load    | < 2 seconds |
| Export generation                 | < 10 seconds for up to 10,000 records |
| API response time                 | < 500ms for standard operations |

---

## 10. Security Requirements

| Requirement                       | Details |
|-----------------------------------|---------|
| Role-based access                 | Only Super Admin can access family accounts in Phase 1. Direct URL access by unauthorized users returns 403. |
| Server-side operations            | All search, filter, sort, and pagination must be server-side. The browser must never receive the full family member dataset. |
| CSV export injection prevention   | Prepend `'` to any cell value starting with `=`, `+`, `-`, or `@`. |
| Export rate limit                 | Max 10 exports per admin per hour across all entity types. |
| Export watermarking               | All exported CSV files include embedded metadata: admin name/email, export timestamp, entity type, company context. |
| Entity identifiers                | Family member IDs in URLs/APIs must use UUIDs (v4). No sequential integers. Object-level authorization on every API request. |
| Soft delete                       | Family member removal is a soft delete — record marked inactive, retained for audit. |

---

## 11. Data Requirements

> All events carry `product = client_portal`. Audit log schema follows PRD-00, Section 9.

| Event                         | Fields | Purpose |
|-------------------------------|--------|---------|
| `family_member.removed`       | actor_id, family_member_id, employee_id, removal_method (`bulk`), timestamp | Track individual family member removal from bulk selection |
| `family_member.bulk_removed`  | actor_id, family_member_ids (list), count, timestamp | Track bulk removal operations. One event per bulk operation. |
| `export.triggered`            | actor_id, company_id, export_type (`family_accounts`), row_count, file_name, timestamp | Track CSV export activity |

---

## 12. UI Requirements

### Pages

| Page                 | File Path                      |
|----------------------|--------------------------------|
| Family Accounts List | `users/family-accounts.html`   |

### Key UI Patterns

- **Stats Cards**: 4 cards — Total Family Members, Active, Inactive, Pending Invitations.
- **Search**: Text input with search icon, triggered on Enter, min 2 characters.
- **Filter Drawer**: Right slide-out drawer with status, relationship, and join date range fields. Apply and Reset buttons.
- **Table**: Columns include family member name, linked employee name, relationship, status, join date.
- **Selection Bar**: Appears when checkboxes are selected, showing count and "Delete Selected" button.
- **Pagination**: Default 10 per page, configurable. Page navigation at bottom.
- **Empty States**: Different icons and messages for no family members, no search results.

### Localization

- Page must support English and Arabic.
- Full RTL layout when Arabic is selected.
- Family member relationships (Spouse, Son, Daughter, Brother, Sister, Parent, Other) must be translated.
- Date format adapts to locale.
- Numbers: Latin numerals (0-9) with comma as thousand separator.

### Accessibility

| Requirement            | Details |
|------------------------|---------|
| Table checkboxes       | Keyboard selectable, screen-reader labels for "Select family member" |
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

- [ ] **UI implemented** — Family accounts list matches `users/family-accounts.html` wireframe
- [ ] **Responsive** — Tested on desktop, tablet, and mobile viewports
- [ ] **Stats cards** — Display correct counts for Total, Active, Inactive, Pending Invitations
- [ ] **Search** — Server-side search by name/linked employee name works with 2-char minimum
- [ ] **Filter drawer** — Status, relationship, join date range filters work correctly
- [ ] **Pagination** — Default 10 per page, configurable, navigation works
- [ ] **Bulk selection** — Checkboxes, Select All, max 50 limit enforced
- [ ] **Bulk delete** — Confirmation dialog, soft delete, success toast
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
