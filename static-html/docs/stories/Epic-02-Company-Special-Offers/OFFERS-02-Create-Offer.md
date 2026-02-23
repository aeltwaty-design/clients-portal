# OFFERS-02: Create Offer

| Field          | Value                                          |
| -------------- | ---------------------------------------------- |
| **Story ID**   | OFFERS-02                                      |
| **Epic**       | Epic 2 — Company Special Offers               |
| **PRD Source** | PRD-02, UC-02 (Create a New Offer)            |
| **Status**     | Draft                                          |

---

## 1. Context / User Story / Use Case

An admin creates a new exclusive offer for their employees through a 4-step wizard: (1) Retailer Information — store details, logo, and background image, (2) Offer Type & Details — select discount or cashback, enter bilingual offer details, (3) Settings — validity period, eligible departments, active/family toggles, and (4) Review & Confirm — read-only summary with edit links before submission. Cancelling at any step discards all entered data.

### User Stories

| ID      | User Story |
|---------|------------|
| US-02.1 | As an admin, I want to enter retailer information (name in AR/EN, category, website, phone, description, logo) in step 1. |
| US-02.2 | As an admin, I want to select an offer type (Discount, Cashback) using visual cards. |
| US-02.3 | As an admin, I want to enter offer details (name in AR/EN, value, code, description in AR/EN, attachment) in step 2. |
| US-02.4 | As an admin, I want to configure offer settings (validity period, eligible departments, active toggle, family toggle) in step 3. |
| US-02.5 | As an admin, I want to review all entered information before submitting in step 4. |
| US-02.6 | As an admin, I want to go back to any previous step from the review step to make edits. |

---

## 2. Pre-conditions

- User is authenticated and has an active session.
- User has Super Admin role (Phase 1).
- Departments module data is available (for eligible departments selection).
- Store categories are synced from Seller Center (read-only in Client Portal).

---

## 3. Acceptance Criteria

| ID       | Criteria |
|----------|----------|
| AC-02.1  | **Given** step 1 (Retailer Info), **When** the user leaves required fields (Store Name AR, Store Name EN, Category) empty and clicks "Next", **Then** validation errors are shown on the empty fields and navigation is blocked. |
| AC-02.2  | **Given** step 2 (Offer Details), **When** the user leaves required fields (Offer Name AR, Offer Name EN, Value) empty and clicks "Next", **Then** validation errors are shown. |
| AC-02.3  | **Given** step 3 (Settings), **When** the user checks "This offer is valid for a specific period", **Then** Start Date and End Date fields appear. If checked, both dates are required. |
| AC-02.4  | **Given** step 3 (Settings), **When** the checkbox is unchecked, **Then** the dates are hidden and the offer has no specific validity period (always valid). |
| AC-02.5  | **Given** step 4 (Review), **When** the page loads, **Then** all entered data is displayed in a read-only summary grouped by section (Retailer, Offer, Settings). |
| AC-02.6  | **Given** step 4 (Review), **When** the user clicks "Edit" on a section, **Then** they are navigated back to the corresponding step. |
| AC-02.7  | **Given** step 4 (Review), **When** the user clicks "Create Offer", **Then** the offer is created and the user is redirected to the offers list with a success message. The offer status is determined by the Active toggle in Step 3. |
| AC-02.8  | **Given** the stepper, **When** a step is completed, **Then** the stepper circle shows a checkmark and the step becomes clickable for backward navigation. |
| AC-02.9  | **Given** step 3 (Settings), **When** the Active toggle is ON and the start date is in the future, **Then** an error message is shown and the user cannot proceed until the toggle is turned OFF or the start date is adjusted. |
| AC-02.10 | **Given** step 3 (Settings), **When** the Active toggle is ON and the end date is in the past, **Then** an error message is shown and the user cannot proceed until the toggle is turned OFF or the end date is adjusted. |
| AC-02.11 | **Given** any step, **When** the user clicks "Cancel", **Then** all entered data is discarded and the user is redirected to the offers list. |

---

## 4. Business Rules

| ID    | Rule |
|-------|------|
| BR-01 | Only one offer type can be selected at a time (Discount or Cashback). |
| BR-02 | If the validity period checkbox is checked, both Start Date and End Date are required. If unchecked, the offer has no specific validity period. |
| BR-03 | Active toggle cannot be ON if the start date is in the future or end date is in the past. |
| BR-04 | If Active toggle is OFF, the offer is created as Inactive regardless of dates. |
| BR-05 | Cancelling at any step discards all entered data (no auto-save). |
| BR-06 | Backward navigation preserves all entered data. |
| BR-07 | Forward navigation is sequential — user cannot skip steps. |
| BR-08 | Completed steps show a checkmark and are clickable for backward navigation. |
| BR-09 | Store categories are synced from Seller Center (read-only in Client Portal). |
| BR-10 | If the offer is created as Active, it becomes visible to employees immediately (subject to validity period). |

---

## 5. Field Validations

### Step 1: Retailer Information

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

### Step 2: Offer Type & Details

| Field                 | Type     | Required | Validation |
|-----------------------|----------|----------|------------|
| Offer Type            | radio    | Yes      | One of: Discount, Cashback |
| Offer Name (Arabic)   | text     | Yes      | Non-empty, max 50 characters |
| Offer Name (English)  | text     | Yes      | Non-empty, max 50 characters |
| Value                 | text     | Yes      | Non-empty, free-text (e.g., "20 SAR", "10%", "BOGO") |
| Offer Code            | text     | No       | Alphanumeric, no spaces, max 20 characters (e.g., "RAMADAN30") |
| Description (Arabic)  | textarea | No       | Max length 500 characters |
| Description (English) | textarea | No       | Max length 500 characters |
| Attachment            | file     | No       | PDF, PNG, JPG, DOCX, max 5MB |

### Step 3: Offer Settings

| Field                  | Type     | Required    | Validation |
|------------------------|----------|-------------|------------|
| Validity Period Toggle | checkbox | No          | If checked, Start Date and End Date become required |
| Start Date             | date     | Conditional | Required if validity period is enabled. Must be today or future. |
| End Date               | date     | Conditional | Required if validity period is enabled. Must be after Start Date. |
| Eligible Departments   | checkbox | No          | At least "All Departments" or one specific department |
| Active Offer           | toggle   | No          | Default: ON. Cannot be ON if start date is in future or end date is in past. |
| Allow Family Members   | toggle   | No          | Default: ON |

---

## 6. Edge Cases / Error States

| State/Edge Case                                    | Expected Behavior |
|----------------------------------------------------|-------------------|
| Forward navigation without required fields filled  | Validation errors shown, navigation blocked |
| Backward navigation                                | All entered data is preserved |
| Click completed step in stepper                    | Navigate directly to that step (backward only) |
| Click future step in stepper                       | Not allowed (must proceed sequentially) |
| Cancel at any step                                 | All data discarded, redirect to offers list |
| Active toggle ON + start date in future            | Error message, must turn toggle OFF or adjust start date |
| Active toggle ON + end date in past                | Error message, must turn toggle OFF or adjust end date |
| Active toggle OFF + any dates                      | Always allowed. Offer created as Inactive. |
| File upload exceeds size limit                     | Show error message (logo: 2MB, attachment: 5MB) |
| Refresh browser mid-wizard                         | Unsaved data is lost (no auto-save) |
| Offer type selection                               | Only one type selected at a time |

---

## 7. Flow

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

---

## 8. Technical Requirements

| Requirement                   | Target |
|-------------------------------|--------|
| Page load time                | < 2 seconds |
| Create offer submission       | < 2 seconds |
| Image upload processing       | < 3 seconds per file |
| API response time             | < 500ms for standard operations |

---

## 9. Security Requirements

| Requirement                    | Details |
|--------------------------------|---------|
| Role-based access              | Only Super Admin can create offers in Phase 1. |
| File upload validation         | Server-side validation required in addition to client-side: validate MIME type matches allowed types (PNG, JPG for images; PDF, PNG, JPG, DOCX for attachments), enforce size limits (logo/background: 2MB, attachment: 5MB), reject files with mismatched extension/MIME type, and perform malware scanning on all uploaded files before storage. |

---

## 10. Data Requirements

All events carry `product = client_portal`. Audit log schema follows PRD-00, Section 9.

| Event            | Fields | Purpose |
|------------------|--------|---------|
| `offer.created`  | offer_id, actor_id, company_id, offer_type (discount, cashback), status (active, inactive), timestamp | Track offer creation |

---

## 11. UI Requirements

### Pages

| Page          | File Path                                |
|---------------|------------------------------------------|
| Create Offer  | `Company Special Offers/offer-add.html`  |

### Key UI Patterns

- **Stepper**: Horizontal stepper with numbered circles. Completed steps show checkmarks and are clickable for backward navigation. Future steps are not clickable.
- **Offer Type Selection**: Visual cards with icons (Discount = percent icon, Cashback = wallet icon). Only one selectable at a time (radio behavior).
- **Image Upload**: Dashed-border drop zone with upload icon. Shows file name after selection.
- **Toggle Switches**: Custom-styled for Active and Family Members.
- **Review Step**: Sections with "Edit" button linking back to the relevant wizard step.
- **Arabic Fields**: `dir="rtl"` attribute on Arabic text inputs and textareas.

### Localization

- Page must support English and Arabic.
- Full RTL layout when Arabic is selected.
- Bilingual content fields: separate Arabic and English inputs for store name, store description, offer name, offer description.
- `dir="rtl"` on Arabic text inputs and textareas.
- Date format adapts to locale (see PRD-00, Section 5).
- Currency: SAR (Saudi Riyal).

### Accessibility

| Requirement                         | Details |
|-------------------------------------|---------|
| Stepper navigation                  | Keyboard accessible, ARIA roles |
| Offer type card selection           | Keyboard accessible (radio input pattern) |
| Toggle switches                     | Keyboard accessible, visible focus state |
| File upload areas                   | Clickable area with keyboard trigger |
| Form fields                        | All fields with associated `<label>` elements |
| Error messages                      | Associated with form fields via `aria-describedby` |

### Design Reference

- Font: Poppins (Google Fonts)
- Primary color: Green (`#00CE8B`)
- Icon library: Lucide Icons
- WCAG 2.1 Level AA compliance
- Minimum 4.5:1 color contrast ratio for text
