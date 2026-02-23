# OFFERS-04: Edit Offer

| Field          | Value                                          |
| -------------- | ---------------------------------------------- |
| **Story ID**   | OFFERS-04                                      |
| **Epic**       | Epic 2 — Company Special Offers               |
| **PRD Source** | PRD-02, UC-04 (Edit an Existing Offer)        |
| **Status**     | Draft                                          |

---

## 1. Context / User Story / Use Case

An admin edits an existing offer from the offer detail page. The edit page is a single-page form (not a wizard) with all fields from the create flow. All fields are pre-populated with the current offer data. The admin can modify any field, upload new files (replacing existing ones), and save changes. Cancelling returns to the offer detail page without saving.

### User Stories

| ID      | User Story |
|---------|------------|
| US-04.1 | As an admin, I want to edit any field of an existing offer and save changes. |
| US-04.2 | As an admin, I want to see current file names for uploaded assets (logo, background, attachment) when editing. |
| US-04.3 | As an admin, I want to cancel editing and return to the offer detail page. |

---

## 2. Pre-conditions

- User is authenticated and has an active session.
- User has Super Admin role (Phase 1).
- The offer exists in the system (not soft-deleted).
- User navigated from the offer detail page or offers list.

---

## 3. Acceptance Criteria

| ID      | Criteria |
|---------|----------|
| AC-04.1 | **Given** the edit page, **When** it loads, **Then** all fields are pre-populated with the current offer data. |
| AC-04.2 | **Given** the edit page, **When** the user modifies fields and clicks "Save Changes", **Then** the changes are saved and they are redirected to the offer details page. |
| AC-04.3 | **Given** the edit page, **When** the user clicks "Cancel", **Then** they are navigated back to the offer details page without saving. |
| AC-04.4 | **Given** the edit page, **When** uploaded files exist, **Then** their filenames are displayed below the upload areas (e.g., "noon-logo.png"). |
| AC-04.5 | **Given** the edit page, **When** the user sets Active toggle to ON and the start date is in the future or end date is in the past, **Then** an error message is shown and save is blocked. |

---

## 4. Business Rules

| ID    | Rule |
|-------|------|
| BR-01 | All fields from the create flow are editable. |
| BR-02 | The edit page is a single-page form, not a wizard. |
| BR-03 | Active toggle cannot be ON if the start date is in the future or end date is in the past. Save is blocked with an error message. |
| BR-04 | If Active toggle is OFF, save is always allowed regardless of dates. |
| BR-05 | Uploading a new file replaces the existing one. The old filename is removed. |
| BR-06 | No changes made + click Save → acceptable no-op save, redirect to details. |
| BR-07 | Toggling validity period off clears date fields. |
| BR-08 | Changing offer type updates the type card selection; the value field is not cleared. |
| BR-09 | Optimistic locking: if another admin modified the offer after the edit page was loaded, saving is blocked with an error: "This offer has been modified by another user. Please refresh and try again." |
| BR-10 | Only Super Admin can edit offers in Phase 1. |

---

## 5. Field Validations

### Retailer Information

| Field                 | Type     | Required | Validation |
|-----------------------|----------|----------|------------|
| Store Name (Arabic)   | text     | Yes      | Non-empty, max 50 characters |
| Store Name (English)  | text     | Yes      | Non-empty, max 50 characters |
| Store Category        | select   | Yes      | Must select one option from the list. Categories synced from Seller Center. |
| Website               | url      | No       | Valid URL format if provided (https://...) |
| Phone Number          | tel      | No       | Valid phone format if provided |
| About Store (Arabic)  | textarea | No       | Max length 500 characters |
| About Store (English) | textarea | No       | Max length 500 characters |
| Store Logo            | file     | Yes      | Image file (PNG, JPG), max 2MB |
| Background Image      | file     | No       | Image file (PNG, JPG), max 2MB, recommended 1200x400px |

### Offer Type & Details

| Field                 | Type     | Required | Validation |
|-----------------------|----------|----------|------------|
| Offer Type            | radio    | Yes      | One of: Discount, Cashback |
| Offer Name (Arabic)   | text     | Yes      | Non-empty, max 50 characters |
| Offer Name (English)  | text     | Yes      | Non-empty, max 50 characters |
| Value                 | text     | Yes      | Non-empty, free-text (e.g., "20 SAR", "10%", "BOGO") |
| Offer Code            | text     | No       | Alphanumeric, no spaces, max 20 characters |
| Description (Arabic)  | textarea | No       | Max length 500 characters |
| Description (English) | textarea | No       | Max length 500 characters |
| Attachment            | file     | No       | PDF, PNG, JPG, DOCX, max 5MB |

### Offer Settings

| Field                  | Type     | Required    | Validation |
|------------------------|----------|-------------|------------|
| Validity Period Toggle | checkbox | No          | If checked, Start Date and End Date become required |
| Start Date             | date     | Conditional | Required if validity period is enabled. Must be today or future. |
| End Date               | date     | Conditional | Required if validity period is enabled. Must be after Start Date. |
| Eligible Departments   | checkbox | No          | At least "All Departments" or one specific department |
| Active Offer           | toggle   | No          | Cannot be ON if start date is in future or end date is in past. |
| Allow Family Members   | toggle   | No          | Default preserved from current offer data |

---

## 6. Edge Cases / Error States

| State/Edge Case                                  | Expected Behavior |
|--------------------------------------------------|-------------------|
| No changes made, click Save                      | Redirect to details (no-op save is acceptable) |
| Upload new file replaces existing                | New file replaces old, old filename removed |
| Change offer type                                | Type card selection updates, value field is not cleared |
| Toggle validity period off                       | Date fields hidden, dates cleared |
| Active toggle ON + start date in future          | Error message shown, save is blocked |
| Active toggle ON + end date in past              | Error message shown, save is blocked |
| File upload exceeds size limit                   | Show error message (logo: 2MB, attachment: 5MB) |
| Concurrent editing                               | If another admin modified the offer since page load, save is blocked: "This offer has been modified by another user. Please refresh and try again." (Optimistic locking) |

---

## 7. Flow

```mermaid
flowchart TD
    EDIT["Edit Offer Page<br/>(single-page form, pre-populated)"]
    EDIT --> EDIT_R[Retailer Information section]
    EDIT --> EDIT_O[Offer Type & Details section]
    EDIT --> EDIT_S[Offer Settings section]
    EDIT --> EDIT_CANCEL["Cancel → Return to offer details"]
    EDIT --> EDIT_SAVE["Save Changes → Validate"]
    EDIT_SAVE --> EDIT_V{Valid?}
    EDIT_V -- No --> EDIT_ERR[Show validation errors]
    EDIT_ERR --> EDIT
    EDIT_V -- Yes --> EDIT_LOCK{Optimistic lock check}
    EDIT_LOCK -- "Conflict detected" --> EDIT_CONFLICT["Error: Offer modified by another user.<br/>Please refresh and try again."]
    EDIT_LOCK -- "No conflict" --> EDIT_DONE["Save → Redirect to offer details"]
```

---

## 8. Technical Requirements

| Requirement                   | Target |
|-------------------------------|--------|
| Page load time                | < 2 seconds |
| Save operation                | < 2 seconds |
| Image upload processing       | < 3 seconds per file |
| API response time             | < 500ms for standard operations |

---

## 9. Security Requirements

| Requirement                      | Details |
|----------------------------------|---------|
| Role-based access                | Only Super Admin can edit offers in Phase 1. |
| File upload validation           | Server-side validation: validate MIME type, enforce size limits (logo/background: 2MB, attachment: 5MB), reject mismatched extension/MIME, malware scanning. |
| Concurrent edit protection       | Optimistic locking: compare version timestamp at save time. If modified since page load, reject save with error. |

---

## 10. Data Requirements

All events carry `product = client_portal`. Audit log schema follows PRD-00, Section 9.

| Event            | Fields | Purpose |
|------------------|--------|---------|
| `offer.updated`  | offer_id, actor_id, changed_fields (list), timestamp | Track offer edits |

---

## 11. UI Requirements

### Pages

| Page        | File Path                                      |
|-------------|------------------------------------------------|
| Edit Offer  | `Company Special Offers/offer-edit.html`       |

### Key UI Patterns

- **Single-page form**: All sections (Retailer, Offer, Settings) displayed on one page. Not a wizard.
- **Pre-populated fields**: All fields filled with current offer data on load.
- **File upload areas**: Dashed-border drop zone. Current file names displayed below upload areas (e.g., "noon-logo.png").
- **Offer Type Selection**: Visual cards (same as create), current type pre-selected.
- **Toggle Switches**: Custom-styled for Active and Family Members, pre-set to current values.
- **Arabic Fields**: `dir="rtl"` attribute on Arabic text inputs and textareas.

### Localization

- Page must support English and Arabic.
- Full RTL layout when Arabic is selected.
- Bilingual content fields: separate Arabic and English inputs for store name, store description, offer name, offer description.
- `dir="rtl"` on Arabic text inputs and textareas.
- Date format adapts to locale (see PRD-00, Section 5).
- Currency: SAR (Saudi Riyal).

### Accessibility

| Requirement                        | Details |
|------------------------------------|---------|
| Offer type card selection          | Keyboard accessible (radio input pattern) |
| Toggle switches                    | Keyboard accessible, visible focus state |
| File upload areas                  | Clickable area with keyboard trigger |
| Form fields                       | All fields with associated `<label>` elements |
| Error messages                     | Associated with form fields via `aria-describedby` |

### Design Reference

- Font: Poppins (Google Fonts)
- Primary color: Green (`#00CE8B`)
- Icon library: Lucide Icons
- WCAG 2.1 Level AA compliance
- Minimum 4.5:1 color contrast ratio for text
