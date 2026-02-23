# USERS-05: Family Member Details

| Field          | Value                                          |
| -------------- | ---------------------------------------------- |
| **Story ID**   | USERS-05                                       |
| **Epic**       | Epic 4 — User Management                      |
| **PRD Source** | PRD-04, UC-07 (View Family Member Details) & UC-08 (Remove Family Member — Single from Details) |
| **Status**     | Draft                                          |

---

## 1. Context / User Story / Use Case

An admin clicks on a family member from the family accounts list (or from an employee's Family Members tab) to view their full profile. The details page shows a header with avatar, name, masked email, family ID, status badge, and relationship badge. Personal information fields display masked sensitive data (email shown as `s***@email.com`, phone shown as `+966 5X XXX XX89`). A linked employee card shows the parent employee's information with a "View Employee" navigation link. The admin can remove the family member from this page via a confirmation dialog.

### User Stories

| ID      | User Story |
|---------|------------|
| US-07.1 | As an admin, I want to see the family member's personal information with masked sensitive data (email, phone). |
| US-07.2 | As an admin, I want to see the relationship details and the linked employee. |
| US-07.3 | As an admin, I want to navigate to the linked employee's details page. |
| US-07.4 | As an admin, I want to remove the family member from the details page with a confirmation prompt. |

---

## 2. Pre-conditions

- User is authenticated and has an active session.
- User has Super Admin role (Phase 1 — only role with access).
- Family member record exists in the system.
- USERS-04 (Family Accounts List) is complete (primary navigation entry point).
- USERS-02 (Employee Details) is complete (secondary entry point via Family Members tab).

---

## 3. Acceptance Criteria

### Family Member Header & Profile

| ID       | Criteria |
|----------|----------|
| AC-07.1  | **Given** the family member details page loads, **When** the header is displayed, **Then** it shows the member's avatar, name, masked email, family ID, status badge, and relationship badge. |

### Linked Employee

| ID       | Criteria |
|----------|----------|
| AC-07.2  | **Given** the linked employee card, **When** the user clicks "View Employee", **Then** they are navigated to the linked employee's detail page. |

### Remove Family Member

| ID       | Criteria |
|----------|----------|
| AC-07.3  | **Given** the user clicks "Remove Member", **When** the confirmation dialog is shown and confirmed, **Then** the family member is removed and the user is redirected to the family accounts list. |

---

## 4. Business Rules

| ID    | Rule |
|-------|------|
| BR-01 | Sensitive personal data (email, phone) is partially masked in the UI: email as `s***@email.com`, phone as `+966 5X XXX XX89`. Full data accessible only through API with proper authorization. |
| BR-02 | The linked employee card shows the parent employee's name, email, employee ID, and department. |
| BR-03 | "View Employee" navigates to the linked employee's details page (USERS-02). |
| BR-04 | If the linked employee has been deleted (soft-deleted/inactive), the "View Employee" button still navigates to the employee page, which shows the employee as inactive/deleted. |
| BR-05 | Remove is a soft delete — the family member record is marked inactive, retained for audit. |
| BR-06 | After successful removal, the admin is redirected to the family accounts list. |
| BR-07 | Only Super Admin can view/remove family members in Phase 1. |
| BR-08 | Relationship types: Spouse, Son, Daughter, Brother, Sister, Parent, Other. |
| BR-09 | The page shows a points summary for the family member (if applicable). |

---

## 5. Field Validations

No input fields on this page. This is a read-only details page with a single action (Remove Member).

---

## 6. Edge Cases / Error States

### Family Member Details

| State/Edge Case                    | Expected Behavior |
|------------------------------------|-------------------|
| Linked employee has been deleted   | "View Employee" button navigates to the employee page showing the employee as inactive/deleted |
| All personal data is masked        | Email shown as `s***@email.com`, Phone shown as `+966 5X XXX XX89` |
| Family member is already inactive  | Status badge shows "Inactive", Remove button may still be available |

### Confirmation Dialogs

| Action               | Title                | Body | Buttons |
|----------------------|----------------------|------|---------|
| Remove Family Member | Remove Family Member | "Are you sure you want to remove this family member? **{Member Name}** will be removed." | Cancel / Remove Member |

---

## 7. Error Messages

| Trigger | Display Type | English Text | Arabic Text |
|---------|-------------|--------------|-------------|
| Family member removed successfully | toast (success) | "Family member has been removed successfully." | "تم إزالة فرد العائلة بنجاح." |
| Remove family member failed | toast (error) | "Failed to remove family member. Please try again." | "فشل إزالة فرد العائلة. يرجى المحاولة مرة أخرى." |

---

## 8. Flow

```mermaid
flowchart TD
    FM[Family Member Details Page]
    FM --> FM_HEADER["Header: Avatar, name, masked email,<br/>family ID, status badge, relationship badge"]
    FM --> FM_INFO["Personal Info: Masked email, masked phone,<br/>DOB, relationship, status"]
    FM --> FM_EMPLOYEE["Linked Employee Card:<br/>Name, email, ID, department"]
    FM_EMPLOYEE --> FM_VIEW["Click 'View Employee' → Employee details page"]

    FM --> FM_REMOVE["Click 'Remove Member'"]
    FM_REMOVE --> FM_CONFIRM{Confirm removal?}
    FM_CONFIRM -- Yes --> FM_DELETE["Soft delete family member"]
    FM_DELETE --> FM_REDIRECT["Redirect to family accounts list"]
    FM_CONFIRM -- No --> FM
```

---

## 9. Technical Requirements

| Requirement                       | Target |
|-----------------------------------|--------|
| Family member details page load   | < 1.5 seconds |
| API response time                 | < 500ms for standard operations |

---

## 10. Security Requirements

| Requirement                       | Details |
|-----------------------------------|---------|
| Role-based access                 | Only Super Admin can view/remove family members in Phase 1. Direct URL access by unauthorized users returns 403. |
| Entity identifiers                | Family member IDs in URLs must use UUIDs (v4). No sequential integers. Object-level authorization on every API request. |
| Data masking                      | Email and phone are partially masked in the UI. Full data accessible only through API with proper authorization. |
| Soft delete                       | Family member removal is a soft delete — record marked inactive with actor, timestamp. Retained for audit. |

---

## 11. Data Requirements

> All events carry `product = client_portal`. Audit log schema follows PRD-00, Section 9.

| Event                      | Fields | Purpose |
|----------------------------|--------|---------|
| `family_member.viewed`     | actor_id, family_member_id, employee_id, timestamp | Track family member profile views |
| `family_member.removed`    | actor_id, family_member_id, employee_id, removal_method (`single`), timestamp | Track single family member removal from details page |

---

## 12. UI Requirements

### Pages

| Page                  | File Path                          |
|-----------------------|------------------------------------|
| Family Member Details | `users/family-member-details.html` |

### Key UI Patterns

- **Header**: Avatar, name, masked email, family ID badge, status badge (Active/Inactive), relationship badge.
- **Personal Info Section**: Field rows showing label and value. Email and phone are masked.
- **Linked Employee Card**: Card showing employee name, email, ID, department with "View Employee" button.
- **Points Summary**: Points balance, earned, used (if applicable).
- **Action Button**: "Remove Member" button.

### Localization

- Page must support English and Arabic.
- Full RTL layout when Arabic is selected.
- Relationship labels (Spouse, Son, Daughter, Brother, Sister, Parent, Other) must be translated.
- Date format adapts to locale.

### Accessibility

| Requirement            | Details |
|------------------------|---------|
| Confirmation dialogs   | Focus trap, Escape to close, aria-labelledby for title |
| "View Employee" link   | Keyboard accessible, descriptive aria-label |
| Status/relationship badges | Screen-reader accessible text |

### Design Reference

- Font: Poppins (Google Fonts)
- Primary color: Green (`#00CE8B`)
- Icon library: Lucide Icons
- WCAG 2.1 Level AA compliance
- Minimum 4.5:1 color contrast ratio for text

---

## 13. Definition of Done

### Implementation

- [ ] **UI implemented** — Family member details page matches `users/family-member-details.html` wireframe
- [ ] **Responsive** — Tested on desktop, tablet, and mobile viewports
- [ ] **Header** — Displays avatar, name, masked email, family ID, status badge, relationship badge
- [ ] **Personal info** — All fields display correctly with masked email and phone
- [ ] **Linked employee card** — Shows employee info, "View Employee" navigates correctly
- [ ] **Remove flow** — Confirmation dialog, soft delete, redirect to family accounts list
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
- [ ] **Performance** — Page load time meets target from Section 9

### Process

- [ ] **Code review** — PR reviewed and approved by at least one team member
- [ ] **QA sign-off** — QA team has verified the story against all above criteria
