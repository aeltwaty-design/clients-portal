# USERS-08: Send Invitation (Manual)

| Field          | Value                                          |
| -------------- | ---------------------------------------------- |
| **Story ID**   | USERS-08                                       |
| **Epic**       | Epic 4 — User Management                      |
| **PRD Source** | PRD-04, UC-11 (Send Invitation — Manual)       |
| **Status**     | Draft                                          |

---

## 1. Context / User Story / Use Case

An admin navigates to the manual invitation page (from the employees or invitations list "Invite Employee > Manually" option) to send one or more invitations (up to 50 recipients per batch). The page is a 2-step flow. **Step 1 (Invitation Details)**: the admin selects the invitation method (Email or Phone/SMS), adds recipients as tags, configures optional settings (department, expiry date, send reminder, welcome points), and customizes the notification message (toggle on/off, language EN/AR, rich text editor for email or plain text for SMS). A live preview panel updates in real-time. **Step 2 (Review & Send)**: the admin reviews a summary showing valid, invalid, already registered, and duplicate counts with a recipient table, then confirms sending. On success, a modal appears and redirects to the invitations list.

### User Stories

| ID       | User Story |
|----------|------------|
| US-11.1  | As an admin, I want to choose between Email and SMS as the invitation method. |
| US-11.2  | As an admin, I want to add multiple recipients by typing and pressing Enter or comma. |
| US-11.3  | As an admin, I want to see invalid recipients highlighted in red so I can correct them. |
| US-11.4  | As an admin, I want to assign a department and optional expiry date to the invitation. |
| US-11.5  | As an admin, I want to optionally include welcome points (1–10,000) with the invitation. |
| US-11.6  | As an admin, I want to toggle send reminder (automatic after 3 days). |
| US-11.7  | As an admin, I want to preview the invitation notification (email or SMS) in real-time as I configure it. |
| US-11.8  | As an admin, I want to customize the notification message using a rich text editor (email) or plain text (SMS). |
| US-11.9  | As an admin, I want to switch the notification language between English and Arabic and see the preview update. |
| US-11.10 | As an admin, I want to review the invitation summary (valid, invalid, already registered, duplicate counts) before sending. |

---

## 2. Pre-conditions

- User is authenticated and has an active session.
- User has Super Admin role (Phase 1 — only role with access).
- Authentication module (AUTH stories) is complete.
- USERS-06 (Invitations List) or USERS-01 (Employees List) is complete (navigation entry points).

---

## 3. Acceptance Criteria

### Method Selection

| ID       | Criteria |
|----------|----------|
| AC-09.1  | **Given** the user toggles the method to "Email", **When** the form updates, **Then** the email tag input is displayed and the SMS input is hidden. |
| AC-09.2  | **Given** the user toggles the method to "Phone", **When** the form updates, **Then** the phone tag input is displayed with format hint "+966 5X XXX XXXX" and the email input is hidden. |

### Recipients

| ID       | Criteria |
|----------|----------|
| AC-09.3  | **Given** the user types an email and presses Enter or comma, **When** the email is valid, **Then** it appears as a tag. When invalid, it appears as a red tag. |
| AC-09.10 | **Given** the user is adding recipients, **When** they attempt to add more than 50 recipients, **Then** additional entries are blocked with a message: "Maximum 50 recipients per invitation." |

### Welcome Points

| ID       | Criteria |
|----------|----------|
| AC-09.4  | **Given** the user enables "Include Welcome Points", **When** the toggle is ON, **Then** a number input appears (default 100, min 1, max 10,000, integer only) and the preview updates to show the welcome points badge. |

### Notification & Preview

| ID       | Criteria |
|----------|----------|
| AC-09.5  | **Given** the notification is ON and the language is toggled to Arabic, **When** the preview updates, **Then** all preview text (heading, body, button, points badge, expiry) switches to Arabic with RTL direction. |
| AC-09.6  | **Given** the user enables "Customize Message" for email, **When** the rich text editor appears, **Then** the toolbar supports: Bold, Italic, Underline, Bullet List, Numbered List, Insert Link, Clear Formatting. No images. |
| AC-09.7  | **Given** the user enables "Customize Message" for SMS, **When** the textarea appears, **Then** it supports plain text only with a 100-character limit. |

### Review & Send (Step 2)

| ID       | Criteria |
|----------|----------|
| AC-09.8  | **Given** the user clicks "Review & Send", **When** step 2 loads, **Then** stats show Valid, Invalid, Already Registered, and Duplicate counts. Already Registered and Invalid recipients are shown with badges but excluded from the send count. "Already Registered" is determined by matching the recipient's email (case-insensitive) OR phone number (normalized to +966 format) against active employees within the same company. |
| AC-09.9  | **Given** the user clicks "Send Invitations" on step 2, **When** the invitations are sent successfully, **Then** a success modal shows: "Invitations Sent Successfully!" with the count and an OK button that redirects to the invitations list. |

---

## 4. Business Rules

| ID    | Rule |
|-------|------|
| BR-01 | Two invitation methods: Email and Phone (SMS). Only one method per invitation batch. Toggle switches between them. |
| BR-02 | Recipients are entered as tags. Press Enter or comma to add a tag. Click × to remove. |
| BR-03 | Valid tags appear as normal tags. Invalid tags appear with red background. |
| BR-04 | Email validation: must be valid email format, max 100 characters per email. |
| BR-05 | Phone validation: must match Saudi mobile format `+966 5X XXX XXXX`. |
| BR-06 | Maximum 50 recipients per invitation batch. Additional entries are blocked. |
| BR-07 | Department: optional dropdown from predefined list. One department applies to all recipients in the batch. |
| BR-08 | Expiry Date: optional date picker. If provided, must be a future date. Leave empty for no expiry (default). Invitations without expiry remain open indefinitely — the system checks at registration time whether the user was invited, not whether a token is still valid. |
| BR-09 | Send Reminder: toggle, default ON. If ON, a reminder is sent automatically 3 days after the initial invitation if not accepted. One reminder only. |
| BR-10 | Welcome Points: toggle "Include Welcome Points", default OFF. If ON: number input with default 100, min 1, max 10,000, integer only. |
| BR-11 | Notification: toggle "Send Notification", default ON. If OFF, preview shows: "No notification will be sent. Recipients will be added silently." |
| BR-12 | Language toggle: English (default) / Arabic. Switches the notification preview between languages. |
| BR-13 | Custom Email Message: rich text editor with max 500 characters. Allowed formatting: Bold, Italic, Underline, Bullet List, Numbered List, Insert Link, Clear Formatting. No images. |
| BR-14 | Custom SMS Message: plain text textarea with max 100 characters. |
| BR-15 | Live preview updates in real-time as the admin configures the invitation. Email preview shows the full email template; SMS preview shows a phone frame mockup with sender, message bubble, and app download link. |
| BR-16 | "Already Registered" detection: match recipient's email (case-insensitive) OR phone (normalized to +966 format) against active employees in the same company. |
| BR-17 | Duplicate detection: same recipient entered more than once in the same batch. |
| BR-18 | Step 2 review stats: Valid (will be sent), Invalid (bad format), Already Registered (existing employee match), Duplicate (repeated entry). Invalid, Already Registered, and Duplicate are excluded from the send count. |
| BR-19 | On successful send, a success modal shows count and OK button redirects to invitations list. |
| BR-20 | Only Super Admin can send invitations in Phase 1. |
| BR-21 | Max 5 bulk operations per admin per hour (sending to multiple recipients counts as a bulk operation). |

### Default Notification Templates

**Email — English:**
- Heading: "You're Invited!"
- Body: "{Company Name} has invited you to join WalaPlus, the employee rewards platform. Start earning points and enjoying exclusive benefits today!"
- Button: "Accept Invitation"
- Points badge (if enabled): "You'll receive {pts} welcome points!"
- App link (SMS): "Download the app: walaplus.com/app"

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

### Recipients (Email Method)

| Field       | Type | Required | Validation |
|-------------|------|----------|------------|
| Email tags  | text | Yes (>=1)| Each tag must be a valid email format. Max 100 characters per email. Max 50 recipients per invitation. Invalid tags shown with red background. Press Enter or comma to add. |

### Recipients (Phone Method)

| Field       | Type | Required | Validation |
|-------------|------|----------|------------|
| Phone tags  | text | Yes (>=1)| Each tag must match Saudi mobile format: `+966 5X XXX XXXX`. Max 50 recipients per invitation. Invalid tags shown with red background. Press Enter or comma to add. |

### Configuration

| Field           | Type     | Required | Validation |
|-----------------|----------|----------|------------|
| Department      | select   | No       | One from predefined list or empty. |
| Expiry Date     | date     | No       | If provided, must be a future date. Leave empty for no expiry (default). |
| Send Reminder   | toggle   | No       | Default: ON. If ON, a reminder is sent 3 days after initial invitation if not accepted. One reminder only. |
| Welcome Points  | number   | No       | If "Include Welcome Points" toggle is ON: min 1, max 10,000, integer only. Default: 100. |

### Notification Customization

| Field                | Type      | Required | Validation |
|----------------------|-----------|----------|------------|
| Custom Email Message | rich text | No       | Max 500 characters. Allowed formatting: bold, italic, bullet points, links. No images, no other HTML tags. |
| Custom SMS Message   | textarea  | No       | Max 100 characters. Plain text only. |

---

## 6. Edge Cases / Error States

### Send Invitation (Step 1)

| State/Edge Case                       | Expected Behavior |
|---------------------------------------|-------------------|
| No recipients added                   | "Review & Send" button is disabled |
| Invalid email tag added               | Tag appears with red background. Counted as "Invalid" in review step. |
| Invalid phone tag added               | Tag appears with red background. Counted as "Invalid" in review step. |
| Recipient already registered          | Shown in review with "Already Registered" badge, excluded from send count. Detection: email match (case-insensitive) OR phone match (normalized to +966 format) against active employees in the same company. |
| Duplicate recipient                   | Shown in review with "Duplicate" badge, excluded from send count. |
| Notification toggle OFF               | Preview shows: "No notification will be sent. Recipients will be added silently." |
| Custom email message exceeds 500 chars | Message is truncated or blocked at 500 characters. |
| Custom SMS message exceeds 100 chars  | Message is truncated or blocked at 100 characters. |
| Welcome points set to 0 or negative  | Validation prevents values below 1. |
| Welcome points set above 10,000      | Validation prevents values above 10,000. |
| Welcome points with decimal          | Only integers accepted. |
| Recipient limit reached (50)         | Additional entries are blocked with a message: "Maximum 50 recipients per invitation." |
| Expiry date in the past             | Error: "Expiry date must be in the future." |

### Send Invitation (Step 2 — Review)

| State/Edge Case                      | Expected Behavior |
|--------------------------------------|-------------------|
| All recipients are invalid or already registered | Send button is disabled. Stats show 0 valid. |
| Send fails                           | Error toast: "Failed to send invitations. Please try again." |

### Confirmation Dialogs / Success

| Action                    | Title                          | Body | Buttons |
|---------------------------|--------------------------------|------|---------|
| Invitations Sent          | Invitations Sent Successfully! | "{count} invitations have been sent." | OK |

---

## 7. Error Messages

| Trigger | Display Type | English Text | Arabic Text |
|---------|-------------|--------------|-------------|
| No recipients added | inline (error) | "Please add at least one recipient." | "يرجى إضافة مستلم واحد على الأقل." |
| Recipient limit reached (50) | inline (warning) | "Maximum 50 recipients per invitation." | "الحد الأقصى 50 مستلماً لكل دعوة." |
| Invalid email address | inline (error) | "Invalid email address: {email}" | "بريد إلكتروني غير صالح: {email}" |
| Invalid phone number | inline (error) | "Invalid phone number: {phone}. Use format: +966 5X XXX XXXX" | "رقم هاتف غير صالح: {phone}. استخدم التنسيق: +966 5X XXX XXXX" |
| Welcome points below min | inline (error) | "Welcome points must be at least 1." | "نقاط الترحيب يجب أن تكون 1 على الأقل." |
| Welcome points above max | inline (error) | "Welcome points cannot exceed 10,000." | "نقاط الترحيب لا يمكن أن تتجاوز 10,000." |
| Welcome points not integer | inline (error) | "Welcome points must be a whole number." | "نقاط الترحيب يجب أن تكون عدداً صحيحاً." |
| Expiry date in the past | inline (error) | "Expiry date must be in the future." | "تاريخ الانتهاء يجب أن يكون في المستقبل." |
| Custom email message exceeds 500 chars | inline (error) | "Custom email message cannot exceed 500 characters." | "رسالة البريد المخصصة لا يمكن أن تتجاوز 500 حرف." |
| Custom SMS message exceeds 100 chars | inline (error) | "Custom SMS message cannot exceed 100 characters." | "رسالة SMS المخصصة لا يمكن أن تتجاوز 100 حرف." |
| Send invitations failed | toast (error) | "Failed to send invitations. Please try again." | "فشل إرسال الدعوات. يرجى المحاولة مرة أخرى." |
| Invitations sent successfully | page (success) | "Invitations Sent Successfully! {count} invitations have been sent." | "تم إرسال الدعوات بنجاح! تم إرسال {count} دعوة." |

---

## 8. Flow

```mermaid
flowchart TD
    SI1["Step 1: Invitation Details"]
    SI1 --> SI1_METHOD["Select method: Email or Phone (SMS)"]
    SI1_METHOD --> SI1_RECIP["Add recipients as tags<br/>(Enter/comma to add, max 50)"]
    SI1_RECIP --> SI1_CONFIG["Configure:<br/>Department (optional),<br/>Expiry Date (optional, must be future),<br/>Send Reminder (default ON),<br/>Welcome Points (toggle, default 100, 1-10000)"]
    SI1_CONFIG --> SI1_NOTIF["Notification:<br/>Toggle ON/OFF (default ON),<br/>Language EN/AR,<br/>Customize Message (rich text / plain text)"]
    SI1_NOTIF --> SI1_PREVIEW["Live preview updates<br/>(email template or SMS phone mockup)"]
    SI1 --> SI1_VALIDATE{Recipients added<br/>and valid?}
    SI1_VALIDATE -- No --> SI1_DISABLED["'Review & Send' button disabled"]
    SI1_VALIDATE -- Yes --> SI2

    SI2["Step 2: Review & Send"]
    SI2 --> SI2_STATS["Stats: Valid / Invalid / Already Registered / Duplicate"]
    SI2 --> SI2_TABLE["Invitee list table with status badges"]
    SI2 --> SI2_CHECK{Valid count > 0?}
    SI2_CHECK -- No --> SI2_DISABLED["'Send Invitations' button disabled"]
    SI2_CHECK -- Yes --> SI2_SEND["Click 'Send Invitations'"]
    SI2_SEND --> SI2_SUCCESS["Success modal:<br/>'Invitations Sent Successfully!'<br/>OK → Redirect to invitations list"]
```

---

## 9. Technical Requirements

| Requirement                    | Target |
|--------------------------------|--------|
| Invitation sending (single)    | < 2 seconds |
| Invitation sending (batch)     | < 30 seconds for up to 50 recipients |
| Live preview render            | < 200ms after configuration change |
| API response time              | < 500ms for standard operations |

---

## 10. Security Requirements

| Requirement                       | Details |
|-----------------------------------|---------|
| Role-based access                 | Only Super Admin can send invitations in Phase 1. Direct URL access by unauthorized users returns 403. |
| Invitation token security         | Each invitation generates a unique, non-guessable token (CSPRNG 256-bit, stored as SHA-256 hash). Token is single-use — invalidated on acceptance or cancellation. |
| Custom message sanitization       | User-provided custom messages (email/SMS) must be sanitized server-side to prevent XSS and injection. Only allowed HTML tags: `<b>`, `<i>`, `<ul>`, `<ol>`, `<li>`, `<a>`. All other tags stripped. |
| Input sanitization                | All recipient inputs (email, phone) must be sanitized server-side. Phone numbers normalized to +966 format. |
| Entity identifiers                | Invitation IDs in APIs must use UUIDs (v4). No sequential integers. |
| Bulk operations rate limit        | Max 5 bulk operations per admin per hour (sending to multiple recipients counts as bulk). Counter resets at the top of each clock hour. |
| Bulk operations re-authentication | When the batch exceeds configured thresholds, 2FA re-authentication is required before execution. Exceeding thresholds also triggers a Slack alert. |

---

## 11. Data Requirements

> All events carry `product = client_portal`. Audit log schema follows PRD-00, Section 9.

| Event                    | Fields | Purpose |
|--------------------------|--------|---------|
| `invitation.sent`        | actor_id, invitation_id, method (email, sms), target (email/phone), department, welcome_points, has_expiry, send_method (`manual`), timestamp | Track individual invitation creation |
| `invitation.bulk_sent`   | actor_id, invitation_ids (list), method (email, sms), count, valid_count, invalid_count, already_registered_count, duplicate_count, send_method (`manual`), timestamp | Track batch invitation send. One event per batch. |

---

## 12. UI Requirements

### Pages

| Page                     | File Path                      |
|--------------------------|--------------------------------|
| Send Invitation (Manual) | `users/invitation-send.html`   |

### Key UI Patterns

- **Method Toggle**: Toggle buttons (Email / Phone) switch between invitation methods. The notification panel, editor, and preview all update accordingly.
- **Tag Inputs**: Email/phone recipients are entered as tags. Press Enter or comma to add. Invalid tags shown with red background. Click × to remove. Backspace removes the last tag.
- **Configuration Panel**: Department dropdown, expiry date picker, send reminder toggle, welcome points toggle + number input.
- **Notification Panel**: "Send Notification" toggle, language toggle (EN/AR), "Customize Message" toggle.
- **Rich Text Editor** (email): Toolbar with Bold, Italic, Underline, Bullet List, Numbered List, Insert Link, Clear Formatting. Contenteditable div. Max 500 characters.
- **Plain Text Editor** (SMS): Textarea with character counter. Max 100 characters.
- **Email Preview**: Full email template with heading, body, button, optional points badge, optional expiry. Switches between EN and AR.
- **SMS Phone Mockup**: SMS preview renders inside a phone frame mockup showing sender, message bubble, and app download link.
- **Step 2 — Review**: Stats cards (Valid, Invalid, Already Registered, Duplicate). Invitee table with status badges.
- **Success Modal**: Overlay modal with success icon, count message, and OK button.

### Localization

- Page must support English and Arabic.
- Full RTL layout when Arabic is selected.
- Notification templates must support both English and Arabic (see default templates in Section 4).
- Language toggle switches the preview between EN and AR.
- All labels, buttons, and messages must support EN/AR.
- Phone number prefix defaults to `+966` for Saudi Arabia.

### Accessibility

| Requirement            | Details |
|------------------------|---------|
| Tag inputs             | Keyboard navigable, Enter/comma to add, Backspace to remove |
| Rich text editor       | Toolbar buttons keyboard accessible, ARIA labels for each formatting option |
| Method toggle          | Keyboard accessible, ARIA roles for toggle group |
| Live preview           | aria-live region for real-time updates |
| Wizard steps           | ARIA roles for stepper navigation, step status communicated |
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

- [ ] **UI implemented** — Send invitation page matches `users/invitation-send.html` wireframe
- [ ] **Responsive** — Tested on desktop, tablet, and mobile viewports
- [ ] **Method toggle** — Email/Phone switching works, form and preview update accordingly
- [ ] **Tag input** — Enter/comma to add, red for invalid, × to remove, 50-recipient limit
- [ ] **Configuration** — Department, expiry date, send reminder, welcome points all work correctly
- [ ] **Notification panel** — Toggle on/off, language switch, customize message all work
- [ ] **Rich text editor** — All toolbar actions work, 500-char limit enforced
- [ ] **SMS editor** — Plain text, 100-char limit with counter
- [ ] **Live preview** — Updates in real-time for email (template) and SMS (phone mockup)
- [ ] **Step 2 review** — Stats cards, recipient table with status badges, correct send count
- [ ] **Send flow** — API call, success modal with count, redirect to invitations list
- [ ] **Validation rules** — All validations from Section 5 implemented client-side and server-side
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
- [ ] **Performance** — Send times and preview render times meet targets from Section 9

### Process

- [ ] **Code review** — PR reviewed and approved by at least one team member
- [ ] **QA sign-off** — QA team has verified the story against all above criteria
