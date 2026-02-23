# OFFERS-03: Offer Details

| Field          | Value                                          |
| -------------- | ---------------------------------------------- |
| **Story ID**   | OFFERS-03                                      |
| **Epic**       | Epic 2 — Company Special Offers               |
| **PRD Source** | PRD-02, UC-03 (View Offer Details), UC-05 (Delete Offer) |
| **Status**     | Draft                                          |

---

## 1. Context / User Story / Use Case

An admin clicks on an offer from the offers list to view its complete details. The detail page displays retailer information, offer details (bilingual), settings, eligible departments, and redemption count. From this page, the admin can edit the offer, delete it (with confirmation), or toggle its status between Active and Inactive.

### User Stories

| ID      | User Story |
|---------|------------|
| US-03.1 | As an admin, I want to see retailer information (name AR/EN, category, website, phone, about). |
| US-03.2 | As an admin, I want to see offer details (name AR/EN, type, value, code, description AR/EN, validity, attachment). |
| US-03.3 | As an admin, I want to see eligible departments and settings (active, family). |
| US-03.4 | As an admin, I want to see the total number of redemptions. |
| US-03.5 | As an admin, I want to edit, delete, or enable/disable the offer from the detail page. |

---

## 2. Pre-conditions

- User is authenticated and has an active session.
- User has Super Admin role (Phase 1).
- The offer exists in the system (not soft-deleted).

---

## 3. Acceptance Criteria

| ID      | Criteria |
|---------|----------|
| AC-03.1 | **Given** the offer details page, **When** it loads, **Then** retailer info, offer details (AR/EN), settings, eligible departments, and redemption count are displayed. |
| AC-03.2 | **Given** the detail page, **When** the user clicks "Edit Offer", **Then** they are navigated to the edit page (`offer-edit.html`). |
| AC-03.3 | **Given** the detail page, **When** the user clicks "Delete" and confirms, **Then** the offer is deleted (soft delete) and they are redirected to the offers list. |
| AC-03.4 | **Given** the detail page, **When** the user clicks "Disable", **Then** the status badge changes to Inactive and the button changes to "Enable" (and vice versa). |

---

## 4. Business Rules

| ID    | Rule |
|-------|------|
| BR-01 | Delete is a soft delete — the offer is hidden from all user-facing views but retained in the database for audit trail. |
| BR-02 | Enable is blocked if the offer's start date is in the future or end date is in the past. An error message is shown. |
| BR-03 | Disable is always allowed. When disabled from detail page, `disabled_by` is set to `"admin"`. |
| BR-04 | Only Super Admin can perform actions on the detail page in Phase 1. |

---

## 5. Field Validations

No input fields on this page (read-only view with action buttons).

---

## 6. Edge Cases / Error States

| State/Edge Case              | Expected Behavior |
|------------------------------|-------------------|
| Offer has no attachment      | Attachment section shows "None" |
| Offer has no validity period | Shows "Always valid" or similar indication |
| Offer has 0 redemptions      | Redemption count shows 0 |
| Enable blocked by dates      | Error message shown if start date is in the future or end date is in the past |

### Confirmation Dialog (Delete)

| Field   | Value |
|---------|-------|
| Title   | Delete Offer |
| Body    | "Are you sure you want to delete **{Offer Name EN}**? This action cannot be undone." |
| Buttons | Cancel / Delete |

---

## 7. Flow

Not applicable — single-page detail view with action buttons. Navigation:
- "Edit Offer" → `offer-edit.html`
- "Delete" → Confirmation dialog → Redirect to `offers.html`
- "Disable/Enable" → Inline status toggle

---

## 8. Technical Requirements

| Requirement          | Target |
|----------------------|--------|
| Page load time       | < 2 seconds |
| API response time    | < 500ms for standard operations |

---

## 9. Security Requirements

| Requirement          | Details |
|----------------------|---------|
| Role-based access    | Only Super Admin can view and manage offer details in Phase 1. |
| Offer deletion       | Requires confirmation dialog. Soft delete only. |

---

## 10. Data Requirements

All events carry `product = client_portal`. Audit log schema follows PRD-00, Section 9.

| Event                    | Fields | Purpose |
|--------------------------|--------|---------|
| `offer.status_changed`   | offer_id, actor_id, old_status, new_status, trigger (manual), timestamp | Track enable/disable from detail page |
| `offer.deleted`          | offer_id, actor_id, timestamp | Track soft deletion |

---

## 11. UI Requirements

### Pages

| Page           | File Path                                       |
|----------------|-------------------------------------------------|
| Offer Details  | `Company Special Offers/offer-details.html`     |

### Information Displayed

**Retailer Information**
- Store Name (Arabic & English)
- Store Category
- Website
- Phone Number
- About Store (Arabic & English)
- Store Logo
- Background Image

**Offer Details**
- Offer Name (Arabic & English)
- Offer Type (Discount / Cashback)
- Value
- Offer Code
- Description (Arabic & English)
- Attachment (file name or "None")

**Settings**
- Validity Period (dates or "Always valid")
- Eligible Departments (list or "All Departments")
- Active Status (Active / Inactive badge)
- Allow Family Members (Yes / No)

**Metrics**
- Total Redemptions count

### Localization

- Page must support English and Arabic.
- Full RTL layout when Arabic is selected.
- Date format adapts to locale (see PRD-00, Section 5).
- Currency: SAR (Saudi Riyal).

### Accessibility

| Requirement           | Details |
|-----------------------|---------|
| Action buttons        | Keyboard accessible, visible focus state |
| Status badge          | Screen-reader friendly (ARIA label for status) |
| Confirmation dialog   | Focus trapped within dialog, keyboard dismissible |

### Design Reference

- Font: Poppins (Google Fonts)
- Primary color: Green (`#00CE8B`)
- Icon library: Lucide Icons
- WCAG 2.1 Level AA compliance
- Minimum 4.5:1 color contrast ratio for text
