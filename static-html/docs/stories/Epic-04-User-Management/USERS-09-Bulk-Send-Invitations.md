# USERS-09: Bulk Send Invitations (CSV)

| Field          | Value                                          |
| -------------- | ---------------------------------------------- |
| **Story ID**   | USERS-09                                       |
| **Epic**       | Epic 4 — User Management                      |
| **PRD Source** | PRD-04, UC-12 (Send Invitations — Bulk via CSV) |
| **Status**     | Draft                                          |

---

## 1. Context / User Story / Use Case

An admin navigates to the bulk invite page (from the employees or invitations list "Invite Employee > Upload File" option) to send invitations in bulk via CSV upload. The page is a 3-step wizard. **Step 1 (Upload)**: the admin uploads a CSV file containing invitee data with either an `email` or `phone` column (not both — one method per file), plus optional `department` and `welcome_points` columns. The system auto-detects the method from the CSV header. **Step 2 (Configure)**: the admin configures import settings (auto-create departments, send reminder, expiry date) and notification settings (send notification toggle, language, custom message) with a live preview. **Step 3 (Review & Send)**: the admin reviews stats (valid, invalid, already registered, duplicate), an invitee preview table, and confirms sending. On success, a modal appears and redirects to the invitations list.

### User Stories

| ID       | User Story |
|----------|------------|
| US-12.1  | As an admin, I want to upload a CSV file with invitee data to send invitations in bulk. |
| US-12.2  | As an admin, I want to download a CSV template so I know the required format. |
| US-12.3  | As an admin, I want to configure import settings (auto-create departments, send reminder, expiry date). |
| US-12.4  | As an admin, I want to configure notification settings (send notification, language, custom message) with a live preview. |
| US-12.5  | As an admin, I want to review the import summary (valid, invalid, already registered, duplicate) and invitee table before sending. |

---

## 2. Pre-conditions

- User is authenticated and has an active session.
- User has Super Admin role (Phase 1 — only role with access).
- Authentication module (AUTH stories) is complete.
- USERS-06 (Invitations List) or USERS-01 (Employees List) is complete (navigation entry points).

---

## 3. Acceptance Criteria

### Step 1: Upload

| ID        | Criteria |
|-----------|----------|
| AC-10.1   | **Given** the user is on step 1, **When** they upload a valid CSV, **Then** the file preview shows the file name, size, and stats (Total Rows, Valid Records, Errors Found, Duplicates). |
| AC-10.5   | **Given** a valid CSV with more than 1,000 rows, **When** the user attempts to upload, **Then** an error is shown indicating the maximum is 1,000 rows per file. |
| AC-10.6   | **Given** a CSV file with only phone numbers (no email column), **When** the system detects the method, **Then** the notification panel switches to SMS mode and the SMS preview is shown. |

### Step 2: Configure

| ID        | Criteria |
|-----------|----------|
| AC-10.2   | **Given** the user is on step 2 (Configure), **When** they toggle "Auto-Create Departments" OFF and the CSV has unknown departments, **Then** those invitees are still imported but without a department assigned. |
| AC-10.3   | **Given** the user is on step 2 (Configure), **When** they toggle "Auto-Create Departments" ON and the CSV has unknown departments, **Then** new departments are created in the system. |
| AC-10.4   | **Given** the user toggles "Send Notification" OFF, **When** the preview updates, **Then** it shows: "No notification will be sent. Employees will be added silently." |

### Step 3: Review & Send

| ID        | Criteria |
|-----------|----------|
| AC-10.7   | **Given** the user clicks "Send Invitations" on step 3, **When** the invitations are sent successfully, **Then** a success modal shows: "Invitations Sent Successfully!" with the count and an OK button that redirects to the invitations list. |

---

## 4. Business Rules

| ID    | Rule |
|-------|------|
| BR-01 | CSV file must be `.csv` format only. Max file size: 3MB. Max rows: 1,000. |
| BR-02 | CSV must contain one of: `email` or `phone` column (not both — one method per file). Optional columns: `department`, `welcome_points`. First row must be column headers. |
| BR-03 | If CSV has both `email` and `phone` columns, an error is shown: "CSV file must contain either email or phone column, not both." |
| BR-04 | The system auto-detects the invitation method from the CSV header (email column → Email method, phone column → Phone/SMS method). |
| BR-05 | A downloadable CSV template is available on step 1. |
| BR-06 | Auto-Create Departments toggle (step 2): if ON and CSV contains department names not in the system, new departments are created. If OFF, invitees with unknown departments are imported without a department assigned. |
| BR-07 | Send Reminder toggle (step 2): default ON. If ON, a reminder is sent 3 days after initial invitation if not accepted. One reminder only. |
| BR-08 | Expiry Date (step 2): optional. If provided, must be a future date. Applies to all invitations in the batch. |
| BR-09 | Send Notification toggle (step 2): default ON. If OFF, preview shows: "No notification will be sent. Employees will be added silently." |
| BR-10 | Language toggle (step 2): English (default) / Arabic. Switches the notification preview. |
| BR-11 | Custom message (step 2): rich text for email (max 500 chars), plain text for SMS (max 100 chars). Same editor and rules as manual invitation (USERS-08). |
| BR-12 | Live preview updates in real-time (email template or SMS phone mockup) based on detected method. |
| BR-13 | "Already Registered" detection: match recipient's email (case-insensitive) OR phone (normalized to +966 format) against active employees in the same company. |
| BR-14 | Duplicate detection: same recipient appearing more than once in the CSV. |
| BR-15 | Step 3 review stats: Valid (will be sent), Invalid (bad format), Already Registered (existing employee match), Duplicate (repeated entry). Invalid, Already Registered, and Duplicate are excluded from the send count. |
| BR-16 | If all rows are already registered or invalid, step 3 shows 0 valid and the Send button is disabled. |
| BR-17 | On successful send, a success modal shows count and OK button redirects to invitations list. |
| BR-18 | Only Super Admin can perform bulk invitations in Phase 1. |
| BR-19 | Max 5 bulk operations per admin per hour. Counter resets at the top of each clock hour. |
| BR-20 | When the bulk operation exceeds configured thresholds (record count / point value), 2FA re-authentication is required before execution. Exceeding thresholds also triggers a Slack alert. |
| BR-21 | Wizard stepper: horizontal steps with numbered circles. Completed steps show checkmarks. Only backward navigation is clickable. |
| BR-22 | Cancelling at any step discards all data and redirects to the invitations or employees list. No auto-save. Browser refresh mid-wizard loses data. |

### Default Notification Templates

(Same templates as USERS-08 — included here for self-containment)

**Email — English:**
- Heading: "You're Invited!"
- Body: "{Company Name} has invited you to join WalaPlus, the employee rewards platform. Start earning points and enjoying exclusive benefits today!"
- Button: "Accept Invitation"
- Points badge (if enabled): "You'll receive {pts} welcome points!"

**Email — Arabic:**
- Heading: "!أنت مدعو"
- Body: "قامت {اسم الشركة} بدعوتك للانضمام إلى ولاء بلس، منصة مكافآت الموظفين. ابدأ بجمع النقاط والاستمتاع بالمزايا الحصرية اليوم!"
- Button: "قبول الدعوة"
- Points badge (if enabled): "ستحصل على {pts} نقطة ترحيبية!"

**SMS — English:**
- "{Company Name} has invited you to join WalaPlus! Accept your invitation and start earning rewards."

**SMS — Arabic:**
- "{اسم الشركة} تدعوك للانضمام إلى ولاء بلس! اقبل الدعوة وابدأ بجمع المكافآت."

---

## 5. Field Validations

### Bulk Invite CSV File

| Field    | Type | Required | Validation |
|----------|------|----------|------------|
| CSV File | file | Yes      | Format: CSV only (`.csv`). Max size: 3MB. Max rows: 1,000. Must contain one of: `email` or `phone` column (not both). Optional columns: `department`, `welcome_points`. First row must be column headers. |

### Import Settings (Step 2)

| Field                   | Type    | Required | Validation |
|-------------------------|---------|----------|------------|
| Auto-Create Departments | toggle  | No       | Default: OFF. Controls behavior for unknown departments in CSV. |
| Send Reminder           | toggle  | No       | Default: ON. If ON, reminder sent 3 days after initial invitation. |
| Expiry Date             | date    | No       | If provided, must be a future date. Leave empty for no expiry. |

### Notification Settings (Step 2)

| Field                | Type      | Required | Validation |
|----------------------|-----------|----------|------------|
| Send Notification    | toggle    | No       | Default: ON. |
| Language             | toggle    | No       | Default: English. Options: English / Arabic. |
| Custom Email Message | rich text | No       | Max 500 characters. Allowed: bold, italic, bullet points, links. No images. |
| Custom SMS Message   | textarea  | No       | Max 100 characters. Plain text only. |

---

## 6. Edge Cases / Error States

### Bulk Send Wizard

| State/Edge Case                          | Expected Behavior |
|------------------------------------------|-------------------|
| Upload non-CSV file                      | Error: "Please upload a CSV file only." |
| Upload file > 3MB                        | Error: "File size must be less than 3MB." |
| Upload file > 1,000 rows                 | Error: "Maximum 1,000 rows per file." |
| CSV with mixed email and phone columns   | Error: "CSV file must contain either email or phone column, not both." |
| CSV with no email or phone column        | Error: "The file must contain an email or phone column." |
| Auto-create departments OFF + unknown dept | Invitees are imported without a department assigned. |
| Auto-create departments ON + unknown dept  | New departments are created in the system. |
| Notification OFF                          | Preview shows: "No notification will be sent. Employees will be added silently." |
| All rows already registered               | Step 3 shows 0 valid, Send button is disabled. |
| Cancel at any step                        | Discard all data, redirect to previous page. |
| Browser refresh mid-wizard                | Unsaved data is lost (no auto-save). |

### Confirmation Dialogs / Success

| Action              | Title                          | Body | Buttons |
|---------------------|--------------------------------|------|---------|
| Invitations Sent    | Invitations Sent Successfully! | "{count} invitations have been sent." | OK |

---

## 7. Error Messages

| Trigger | Display Type | English Text | Arabic Text |
|---------|-------------|--------------|-------------|
| Non-CSV file uploaded | dialog (error) | "Please upload a CSV file only." | "يرجى تحميل ملف CSV فقط." |
| File exceeds 3MB | dialog (error) | "File size must be less than 3MB." | "حجم الملف يجب أن يكون أقل من 3 ميجابايت." |
| File exceeds 1,000 rows | dialog (error) | "Maximum 1,000 rows per file." | "الحد الأقصى 1,000 صف لكل ملف." |
| Mixed email and phone columns | dialog (error) | "CSV file must contain either email or phone column, not both." | "يجب أن يحتوي ملف CSV على عمود email أو phone فقط، وليس كليهما." |
| Missing required column | dialog (error) | "The file must contain an email or phone column." | "يجب أن يحتوي الملف على عمود email أو phone." |
| Send invitations failed | toast (error) | "Failed to send invitations. Please try again." | "فشل إرسال الدعوات. يرجى المحاولة مرة أخرى." |
| Invitations sent successfully | page (success) | "Invitations Sent Successfully! {count} invitations have been sent." | "تم إرسال الدعوات بنجاح! تم إرسال {count} دعوة." |
| Custom email exceeds 500 chars | inline (error) | "Custom email message cannot exceed 500 characters." | "رسالة البريد المخصصة لا يمكن أن تتجاوز 500 حرف." |
| Custom SMS exceeds 100 chars | inline (error) | "Custom SMS message cannot exceed 100 characters." | "رسالة SMS المخصصة لا يمكن أن تتجاوز 100 حرف." |
| Expiry date in the past | inline (error) | "Expiry date must be in the future." | "تاريخ الانتهاء يجب أن يكون في المستقبل." |

---

## 8. Flow

```mermaid
flowchart TD
    BI1["Step 1: Upload File"]
    BI1 --> BI1_DL["Download Template"]
    BI1 --> BI1_UP["Upload CSV (max 3MB, 1000 rows)<br/>One method per file (email OR phone)"]
    BI1_UP --> BI1_V{Valid file?}
    BI1_V -- No --> BI1_ERR["Show error (wrong type, too large,<br/>too many rows, mixed columns, missing column)"]
    BI1_ERR --> BI1
    BI1_V -- Yes --> BI1_DETECT["Auto-detect method from CSV header"]
    BI1_DETECT --> BI1_PREVIEW["File preview: name, size,<br/>Total Rows, Valid, Errors, Duplicates"]
    BI1_PREVIEW --> BI2

    BI2["Step 2: Configure"]
    BI2 --> BI2_IMPORT["Import Settings:<br/>Auto-Create Departments (default OFF),<br/>Send Reminder (default ON),<br/>Expiry Date (optional, must be future)"]
    BI2 --> BI2_NOTIF["Notification Settings:<br/>Send Notification (default ON),<br/>Language EN/AR,<br/>Customize Message (rich text / plain text)"]
    BI2 --> BI2_PREVIEW["Live preview<br/>(email or SMS based on detected method)"]
    BI2 --> BI3

    BI3["Step 3: Review & Send"]
    BI3 --> BI3_STATS["Stats: Valid / Invalid / Already Registered / Duplicate"]
    BI3 --> BI3_TABLE["Invitee preview table with status badges"]
    BI3 --> BI3_CHECK{Valid count > 0?}
    BI3_CHECK -- No --> BI3_DISABLED["'Send Invitations' button disabled"]
    BI3_CHECK -- Yes --> BI3_SEND["Click 'Send Invitations'"]
    BI3_SEND --> BI3_REAUTH{Threshold exceeded?}
    BI3_REAUTH -- Yes --> BI3_2FA["2FA re-authentication required"]
    BI3_2FA --> BI3_PROCESS["Process invitations"]
    BI3_REAUTH -- No --> BI3_PROCESS
    BI3_PROCESS --> BI3_SUCCESS["Success modal:<br/>'Invitations Sent Successfully!'<br/>OK → Redirect to invitations list"]
```

---

## 9. Technical Requirements

| Requirement                        | Target |
|------------------------------------|--------|
| CSV file upload processing         | < 5 seconds for a 1,000-row file |
| Invitation sending (bulk, 1,000)   | < 30 seconds |
| Live preview render                | < 200ms after configuration change |
| API response time                  | < 500ms for standard operations |
| Invitation reminder delivery       | Within 3 days +/- 1 hour of initial send |

---

## 10. Security Requirements

| Requirement                       | Details |
|-----------------------------------|---------|
| Role-based access                 | Only Super Admin can perform bulk invitations in Phase 1. Direct URL access by unauthorized users returns 403. |
| CSV upload validation             | Server-side validation: validate file MIME type matches CSV, enforce size limits (3MB), enforce row limits (1,000), sanitize all imported data to prevent injection attacks. |
| CSV upload SSRF prevention        | Direct file uploads only (`multipart/form-data`). URL-based fetching is disabled. Validate CSV files using magic bytes, not just `.csv` extension. |
| Invitation token security         | Each invitation generates a unique, non-guessable token (CSPRNG 256-bit, stored as SHA-256 hash). Token is single-use — invalidated on acceptance or cancellation. |
| Custom message sanitization       | User-provided custom messages (email/SMS) must be sanitized server-side to prevent XSS and injection. Only allowed HTML tags: `<b>`, `<i>`, `<ul>`, `<ol>`, `<li>`, `<a>`. |
| Input sanitization                | All CSV data must be sanitized server-side. Bilingual AR/EN fields must strip Unicode control characters. |
| Entity identifiers                | Invitation IDs in APIs must use UUIDs (v4). No sequential integers. |
| Bulk operations rate limit        | Max 5 bulk operations per admin per hour. Counter resets at the top of each clock hour. |
| Bulk operations re-authentication | When the bulk invitation exceeds configured thresholds (record count / point value), 2FA re-authentication is required before execution. Exceeding thresholds also triggers a Slack alert. |

---

## 11. Data Requirements

> All events carry `product = client_portal`. Audit log schema follows PRD-00, Section 9.

| Event                    | Fields | Purpose |
|--------------------------|--------|---------|
| `invitation.bulk_sent`   | actor_id, invitation_ids (list), method (email, sms), count, valid_count, invalid_count, already_registered_count, duplicate_count, send_method (`bulk_csv`), timestamp | Track bulk invitation send via CSV. One event per batch. |

---

## 12. UI Requirements

### Pages

| Page                    | File Path                          |
|-------------------------|------------------------------------|
| Bulk Send Invitations   | `users/invitation-bulk-send.html`  |

### Key UI Patterns

- **Wizard Stepper**: Horizontal 3-step stepper with numbered circles. Completed steps show checkmarks. Only backward navigation is clickable.
- **Step 1 — Upload**: Drag-and-drop zone or file picker. Download Template link. File preview with name, size, Total Rows, Valid Records, Errors Found, Duplicates.
- **Step 2 — Configure**: Two panels side by side — Import Settings (left) and Notification Settings (right). Live preview below or beside the notification settings.
  - Import Settings: Auto-Create Departments toggle, Send Reminder toggle, Expiry Date picker.
  - Notification Settings: Send Notification toggle, Language toggle (EN/AR), Customize Message toggle + editor.
- **Step 2 — Preview**: Email template preview or SMS phone frame mockup, switches based on auto-detected method.
- **Rich Text Editor** (email): Same as USERS-08 — toolbar with Bold, Italic, Underline, Bullet List, Numbered List, Insert Link, Clear Formatting. Max 500 characters.
- **Plain Text Editor** (SMS): Textarea with character counter. Max 100 characters.
- **Step 3 — Review**: Stats cards (Valid, Invalid, Already Registered, Duplicate). Invitee preview table with status badges. Send Invitations button.
- **Success Modal**: Overlay modal with success icon, count message, and OK button.

### Localization

- Page must support English and Arabic.
- Full RTL layout when Arabic is selected.
- Notification templates must support both English and Arabic.
- Language toggle switches the preview between EN and AR.
- All step labels, buttons, and messages must support EN/AR.
- Phone number prefix defaults to `+966` for Saudi Arabia.

### Accessibility

| Requirement            | Details |
|------------------------|---------|
| Wizard steps           | ARIA roles for stepper navigation, step status communicated |
| File upload            | Keyboard accessible, ARIA labels for drag-and-drop area |
| Rich text editor       | Toolbar buttons keyboard accessible, ARIA labels |
| Toggle switches        | Keyboard accessible, visible focus state |
| Review table           | Keyboard navigable, status badges screen-reader accessible |
| Success modal          | Focus trap, aria-labelledby for title |

### Design Reference

- Font: Poppins (Google Fonts)
- Primary color: Green (`#00CE8B`)
- Icon library: Lucide Icons
- WCAG 2.1 Level AA compliance
- Minimum 4.5:1 color contrast ratio for text

---

## 13. Definition of Done

### Implementation

- [ ] **UI implemented** — Bulk send wizard matches `users/invitation-bulk-send.html` wireframe
- [ ] **Responsive** — Tested on desktop, tablet, and mobile viewports
- [ ] **Step 1** — File upload with validation (type, size, rows, columns), template download, auto-detect method, file preview with stats
- [ ] **Step 2 — Import settings** — Auto-create departments, send reminder, expiry date all work
- [ ] **Step 2 — Notification settings** — Send notification toggle, language switch, custom message editor, live preview
- [ ] **Step 2 — Preview** — Email template or SMS phone mockup renders correctly based on detected method
- [ ] **Step 3** — Stats cards, invitee table with status badges, send button (disabled when 0 valid)
- [ ] **Wizard navigation** — Forward/backward, cancel at any step, stepper state
- [ ] **Success modal** — Displays count, OK redirects to invitations list
- [ ] **Validation rules** — All validations from Section 5 implemented
- [ ] **Edge cases handled** — All scenarios from Section 6 are covered
- [ ] **Error messages** — All messages from Section 7 display correctly with exact copy

### Quality

- [ ] **Acceptance criteria** — All ACs from Section 3 pass
- [ ] **Localization (EN)** — All UI text and notification templates display correctly in English
- [ ] **Localization (AR + RTL)** — All UI text and notification templates display correctly with full RTL layout
- [ ] **Accessibility** — Keyboard navigation, screen reader support, ARIA labels, focus management verified
- [ ] **Cross-browser** — Tested on Chrome, Firefox, Safari, Edge

### Infrastructure

- [ ] **Audit events** — All events from Section 11 are emitting correctly with required fields
- [ ] **Security** — All requirements from Section 10 are implemented and verified
- [ ] **Performance** — Upload processing and send times meet targets from Section 9

### Process

- [ ] **Code review** — PR reviewed and approved by at least one team member
- [ ] **QA sign-off** — QA team has verified the story against all above criteria
