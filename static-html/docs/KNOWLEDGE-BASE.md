# WalaPlus Business Knowledge Base

> **Living document**: This file accumulates every business decision made during PRD development.
> Cursor reads this BEFORE asking clarifying questions and SKIPS topics already covered here.
> After each Q&A session, new decisions are appended to the relevant category.

---

## How This File Works

1. **Before Q&A**: Cursor reads this file and skips questions whose answers are already here
2. **During PRD generation**: Cursor references this file for consistent business rules
3. **After PRD generation**: Cursor extracts new decisions and proposes additions to this file
4. **You approve**: New entries are appended under the right category with source attribution

### Applies To Tags

Every entry is tagged with which application(s) it applies to:

| Tag | Meaning |
|-----|---------|
| `All` | Applies to Admin Portal, Client Portal, and Mobile App |
| `Portals` | Applies to Admin Portal and Client Portal (web only) |
| `Admin` | Admin Portal only |
| `Client` | Client Portal only |
| `Mobile` | Mobile App only |

**When Cursor reads this file**, it should only apply entries tagged `All` or matching the current workspace's application.

---

## 1. Authentication & Security

| Decision | Details | Applies To | Source |
|----------|---------|-----------|--------|
| Auth method (portals) | Email + password with mandatory 2FA (SMS or Authenticator App) | Portals | PRD-01 |
| Auth method (mobile) | Invitation verification (phone/email) + OTP for onboarding; PIN + biometrics for returning login | Mobile | Mobile PRD-01 |
| 2FA is mandatory (portals) | Every portal login requires 2FA. If "Trust this device" was checked (30 days, no password change), 2FA is auto-skipped. | Portals | PRD-01 |
| 2FA methods (portals) | SMS code or Authenticator App (TOTP). User chooses during account setup. | Portals | PRD-01 |
| Trusted device invalidation | Invalidated on: password change, 2FA reset, account disabled by admin, admin unlock after permanent lockout. Explicit logout does NOT invalidate. | Portals | PRD-01 |
| PIN policy (mobile) | 6 digits. Sequential (123456) and repeated (000000) PINs are not allowed. | Mobile | Mobile PRD-00 |
| Biometrics (mobile) | Face ID, Touch ID, Fingerprint. Optional, user-controlled. | Mobile | Mobile PRD-00 |
| OTP format | 6 digits, numeric only. Auto-focus next field on entry. Backspace moves to previous field. Paste support for full 6-digit code. | All | PRD-01 |
| OTP expiry | 5 minutes for both email and SMS OTP. Authenticator App follows TOTP standard (30s rotation, ±1 step drift). | All | PRD-01 |
| OTP resend cooldown | 30 seconds cooldown before "Resend code" link becomes active. | All | PRD-01 |
| SMS rate limiting (admin) | Maximum 20 OTPs per phone number per day. Email OTP has no daily cap. | Admin | Admin PRD-01 |
| Progressive lockout (portals) | Per-step independent counters. 5 failures → 15 min, 5 more → 60 min, 5 more → permanent (admin unlock). Counter resets on success. After lockout expires, counter resets but tier persists. | Portals | PRD-01 |
| Login and 2FA lockout independence | Login attempt counter and 2FA attempt counter are independent. | Portals | PRD-01 |
| PIN lockout (mobile) | 5 failed PIN attempts → forced PIN reset via OTP. | Mobile | Mobile PRD-00 |
| OTP lockout (mobile) | 5 attempts per stage. Progressive: Stage 1 → 30 min, Stage 2 → 24 hours, Stage 3 → permanent lock. | Mobile | Mobile PRD-01 |
| Session timeout (admin) | 30 minutes of inactivity. On timeout, redirect to session-expired page with session info (last activity, duration, masked IP). | Admin | Admin PRD-01 |
| Session timeout (client) | 30 minutes of inactivity. | Client | Client PRD-00 |
| Session lifetime (mobile) | Fixed 30-day lifetime regardless of activity. After 30 days, must re-authenticate with PIN or biometrics. | Mobile | Mobile PRD-00 |
| Transaction auth (mobile) | Biometric or PIN required for transfers, cashout, and card linking. | Mobile | Mobile PRD-00 |
| Password policy (portals) | Minimum 8 characters, at least one uppercase (A-Z), one lowercase (a-z), one number (0-9), one special character (@, #, $, !, %, &, *). | Portals | PRD-01 |
| Password strength indicator | Real-time indicator during password creation: Weak / Medium / Strong. | Portals | PRD-01 |
| Credential error messages | Generic "Invalid email or password" — never reveal whether email exists. | Portals | PRD-01 |
| Account provisioning (portals) | Invitation-based only. Admin sends invitation email → user clicks link → 4-step setup wizard (Welcome, Details, Password, 2FA). | Portals | PRD-01 |
| Account provisioning (mobile) | Invitation-only. Employee receives invitation (email/SMS) → installs app → enters phone/email → system verifies active invitation → onboarding (OTP, profile, PIN, biometrics). No invitation code needed. | Mobile | Mobile PRD-00 |
| Invitation link states (portals) | Valid, Expired (shows dates + "Request New" button), Already Used (shows "Go to Login"), Invalid (security notice + contact info). | Portals | PRD-01 |
| Invitation link expiration (client) | 30 days. | Client | Client PRD-00 |
| Post-password-change behavior | All active sessions except current are terminated. All trusted device tokens are invalidated. | Portals | PRD-01 |
| Auto-redirect after success | Password reset and account setup success screens auto-redirect to login after 5 seconds. | Portals | PRD-01 |
| IP masking (portals) | Partial IP display in session info (e.g., `192.168.1.***`). | Portals | PRD-01 |
| Data masking — phone (mobile) | Context-dependent: OTP screen = `+966 5XX XXX X89` (first 2 + last 2 visible). Profile/settings = shown in full. | Mobile | Mobile PRD-00 §6.2, PRD-01 AC-04.1 |
| Data masking — email (mobile) | OTP screen = `ma****@domain.com` (first 2 chars + domain). Profile/settings = shown in full. | Mobile | Mobile PRD-00 §6.2, PRD-01 AC-04.13 |
| Data masking — card (mobile) | Card numbers masked — only last 4 digits shown. | Mobile | Mobile PRD-00 |
| Card data storage (mobile) | Tokenized, PCI DSS compliant. | Mobile | Mobile PRD-00 |
| Data encryption | TLS 1.2+ in transit; encrypted at rest. | All | PRD-00 |
| Multi-company accounts (mobile) | A single user can be linked to multiple companies. Each profile has isolated data (points, transactions, cards, offers). Cross-profile features: top-up, transfers, Financial Health, Sanad AI, settings. | Mobile | Mobile PRD-00 |
| Account suspension (mobile) | If employee is removed from all company profiles, app access is suspended until a new invitation is accepted. Losing a profile forfeits that profile's points and data. | Mobile | Mobile PRD-00 |
| Background lock timeout (mobile) | 3 minutes. App in OS background (home button, app switcher, screen lock, switching apps) ≥3 min → PIN/biometric on return. Timer resets if <3 min. | Mobile | Mobile PRD-01 UC-11, AC-11.2 |
| Single active session (mobile) | Only one device per account. Login on new device invalidates previous device session. Old device clears local auth data on next open → redirect to login. No push to old device. | Mobile | Mobile PRD-01 UC-11, AC-11.7 |
| Session expiry re-auth (mobile) | When 30-day session expires: OTP auto-sent (no phone/email entry), employee enters existing PIN (no biometric auto-trigger), new 30-day session created. PIN/biometrics stay on device. | Mobile | Mobile PRD-01 UC-11, AC-11.4 |
| Logout behavior (mobile) | No confirmation dialog; immediate logout. Clears all local auth data (PIN, biometric enrollment, session token). PIN remains server-side. Next open shows onboarding slides. | Mobile | Mobile PRD-01 AC-11.6, Mobile PRD-02 UC-33 |
| Uninstall/reinstall (mobile) | Same as logout — all local data cleared. Full re-auth required (OTP → existing PIN → optional biometric setup). | Mobile | Mobile PRD-01 UC-11 |
| OTP resend cooldown (mobile) | 2 minutes (not 30 seconds). Countdown: "ما وصلك؟ بنرسله مره ثانيه بعد [MM:SS]". Active: "ما وصلك؟ **بنرسله لك مره ثانيه**". | Mobile | Mobile PRD-01 §7.2, AC-04.6 |
| OTP lockout scope — pre-registration (mobile) | Per identifier (phone or email). Each has its own counter. Locking one doesn't lock the other. Error: "هذا الرقم معلق لمدة [X]، يمكنك الدخول برقم آخر". | Mobile | Mobile PRD-01 §7.9 |
| OTP lockout scope — post-registration (mobile) | Per account. Phone and email share one lockout. Switching tabs doesn't bypass. Error: "حسابك معلق لمدة [X]، يرجى المحاولة لاحقاً". | Mobile | Mobile PRD-01 §7.9, AC-03.11b |
| OTP lockout progression (mobile) | Stage 1 = 30 min, Stage 2 = 24 hours, Stage 3 = permanent. 5 attempts per stage. 15 total failures → permanent lock. Admin unlock resets to Stage 1. Successful OTP resets to Stage 1. | Mobile | Mobile PRD-01 §7.8, §8.3 |
| PIN failure counter scope (mobile) | Server-side per account. Failures accumulate across devices (e.g. 3 on Device A + 2 on Device B = 5 total → forced reset). | Mobile | Mobile PRD-01 §7.6, §7.9 |
| PIN storage (mobile) | Hash stored server-side; never stored in plaintext. All validation is server-side. | Mobile | Mobile PRD-01 UC-06, §10.2 |
| PIN validation patterns (mobile) | Rejects sequential (123456, 654321, 234567, etc.) and repeated (000000, 111111, 222222, etc.). | Mobile | Mobile PRD-01 AC-06.5, §8.7 |
| PIN reset reuse (mobile) | Employee may reset to the same PIN. | Mobile | Mobile PRD-01 §7.7 |
| PIN change not in Settings (mobile) | Change PIN is intentionally not available in Settings. PIN reset is via OTP only (triggered by 5 failed attempts or "forgot PIN"). | Mobile | Mobile PRD-02 v2.0 |
| Forgot PIN flow (mobile) | Bottom sheet: (1) Logout — clears local data, returns to onboarding. (2) Reset PIN — sends OTP, then new PIN creation + optional biometric re-setup. | Mobile | Mobile PRD-01 UC-10, AC-09.9 |
| Biometric retry (mobile) | Retry count delegated to OS. No app-level limit. Biometric failures do NOT count toward 5-attempt PIN lockout. User can re-trigger via biometric icon on PIN screen. | Mobile | Mobile PRD-01 AC-09.11, AC-09.13 |
| Biometric setup — no hardware | If device has no biometric hardware, biometric setup screen skipped entirely. | Mobile | Mobile PRD-01 AC-07.7 |
| Biometric setup — not enrolled | If OS-level biometric enrollment missing, prompt user to set up in device settings. | Mobile | Mobile PRD-01 §7.5 |
| Biometric toggle error (mobile) | If device has no biometric hardware OR biometrics not enrolled: "لا يمكن تفعيل البصمة على هذا الجهاز"; toggle remains off. | Mobile | Mobile PRD-02 §7.11, UC-27 |
| 30-day expiry: no biometric trigger | When re-auth is due to 30-day session expiry, biometric prompt is NOT shown; must use PIN. | Mobile | Mobile PRD-01 AC-11.4 |
| SMS OTP auto-suggest (mobile) | For phone-based OTP, code suggested above keyboard for tap-to-autofill. Email OTP is manual or paste only. | Mobile | Mobile PRD-01 AC-04.2a |
| OTP screen title — no user enumeration | Same title "نورت ولاء بلس" for new and returning users. No personalized text until after full authentication. | Mobile | Mobile PRD-01 AC-03.8, AC-04.11, WA-08 |
| OTP generation security | OTP codes must be cryptographically random in all environments (including staging). No hardcoded or predictable values. | Mobile | Mobile PRD-01 §10.2, WA-13 |
| Deep link validation (mobile) | All deep link params validated against allowlist. Deep links must not trigger state-changing actions without user confirmation. | Mobile | Mobile PRD-00 §6.2, WA-14 |
| Legal consent placement (mobile) | T&C and Privacy Policy links shown before submission on phone/email entry: "بمتابعتك، توافق على الشروط والأحكام وسياسة الخصوصية". | Mobile | Mobile PRD-01 AC-03.12 |
| Phone change OTP (mobile) | 2-minute resend timer, max 3 resend attempts per OTP. No account lockout on failed verification. Rate limit: max 5 OTP requests/day for phone number change. | Mobile | Mobile PRD-02 §7.7 |
| Lockout counter storage (mobile) | All lockout counters (OTP stages, PIN failures) are server-side. Changing device does not reset counters. | Mobile | Mobile PRD-01 §7.9 |
| Session invalidation on new device (mobile) | Server rejects old session token; app clears local PIN, biometrics, and session token; redirect to login. No "logged in elsewhere" message. | Mobile | Mobile PRD-01 AC-11.8 |
| Stage 3 lockout admin panel | Admin sees: Account ID, name, phone, email, company, lock date, device info, location, lockout history, last login. Actions: Remove lockout (resets to Stage 1) or Keep locked. | Mobile | Mobile PRD-01 §7.8 |

## 2. Companies & Subscription

| Decision | Details | Applies To | Source |
|----------|---------|-----------|--------|
| Company short name | Must be unique. Used in URL format: `{shortname}.walaplus.com`. | All | PRD-00 |
| Subscription plans | 4 tiers: Platinum, Gold, Silver, Bronze. Each has different feature limits. | All | PRD-00 |
| Trial period | New companies get 14-day free trial. Access disabled 7 days after expiry. | All | PRD-00 |
| Company deactivation cascade | Deactivating a company suspends ALL employee access immediately. | All | PRD-00 |
| Subscription expiry warning | Orange warning color when remaining days ≤ 30. | Admin | Admin PRD-02 |
| Company creation | 5-step wizard: Company Info → Subscription → Appearance → Settings → Review. Separate page with stepper. | Admin | Admin PRD-02 |
| Company details | 8 tabs: Info, Departments, Employees, Wallet, Offers, Invitations, Settings, Catalog. Header shows stats + Quick Actions Panel (6 shortcut cards). | Admin | Admin PRD-02 |
| Quick Actions Panel | 6 cards on company details: Add Client Portal Manager, Bulk Send Points, Bulk Invitation, Bulk Withdraw, Bulk Delete, Manage Retailer Visibility. Each navigates to its page with company pre-selected. | Admin | Admin PRD-02 |
| Company Info tab | 7 inline edit drawers: Basic Data, Sales Manager, Contact Person, Account Manager, Subscription, Appearance, Email Domains. | Admin | Admin PRD-02 |
| Account Manager reassignment | Via modal on company details: shows current manager, searchable dropdown for new, reason textarea. | Admin | Admin PRD-02 |
| Total price auto-calculation | Step 2 of wizard: Paid Count × Employee Price = Total Price (real-time). | Admin | Admin PRD-02 |
| Logo upload | Max 2MB. Error message: "حجم الصورة كبير أو الصيغة غير مدعومة". | Admin | Admin PRD-02 |
| Company status toggle | Inline via row actions dropdown. Deactivation requires confirmation dialog warning about employee access. | Admin | Admin PRD-02 |
| Payment status filter | Companies list has tabs: All / Paid / Unpaid with count badges. | Admin | Admin PRD-02 |
| Company filter panel | Filter by: Plan (checkboxes), Account Manager (dropdown), Payment Status (checkboxes). Active filters show as removable chips. | Admin | Admin PRD-02 |
| Client branding | Company logo displayed in portal header. Color theme NOT customizable. Shared domain. Not white-label. | Client | Client PRD-00 |

## 3. Employees & Users

| Decision | Details | Applies To | Source |
|----------|---------|-----------|--------|
| Employee email uniqueness | Email must be unique within the same company. | All | PRD-00 |
| Family member limits | By plan: Bronze=0, Silver=2, Gold=4, Platinum=6. | All | PRD-00 |
| Invitation expiry (admin) | Configurable by admin during send (default: no expiry). | Admin | Admin PRD-00 |
| Employee export formats | CSV and Excel. Export applies to currently filtered list. | Admin | Admin PRD-02 |
| Employee search | Real-time filtering after 300ms debounce. | Portals | PRD-02 |
| Client Portal Manager permission levels | 3 levels: مدير عام (Super), مدير فرعي (Limited), مشاهد (Viewer). | Admin | Admin PRD-02 |
| Client portal roles | Super Admin (full access) and Admin (limited, role-based). Phase 1: Super Admin only. | Client | Client PRD-00 |
| Mobile user lifecycle | Invited → Onboarding → Active (Single) → Active (Multi) → Returning → Locked → Expired Session → Suspended. | Mobile | Mobile PRD-00 |
| Family members (mobile) | Invited by employee (not company). Can receive free point transfers and shared rewards. | Mobile | Mobile PRD-00 |
| No standalone accounts (mobile) | No self-registration. Every app user enters via a company invitation. | Mobile | Mobile PRD-00 §2 |
| Company profile limits (mobile) | Minimum 1 active company required for app access. Maximum unlimited (based on invitations received). | Mobile | Mobile PRD-00 §4 |
| Account creation trigger (mobile) | Account is created on first successful invitation verification during onboarding. | Mobile | Mobile PRD-00 §4 |
| Profile name field (mobile) | Single combined field (first + last), 2–50 characters (not 20 like portals), Arabic and English allowed. | Mobile | Mobile PRD-01 §8.4 |
| Profile alternate identifier (mobile) | If registered via phone, email is required. If via email, phone (+966, 9 digits, starts with 5) is required. Both identifiers kept on file. | Mobile | Mobile PRD-01 UC-05 |
| Profile optional fields (mobile) | Gender (Male/Female) and DOB optional. DOB must be ≥18 years. | Mobile | Mobile PRD-01 UC-05, §8.6 |
| Company email validation (mobile) | When company requires whitelisted domain, personal emails rejected: "يرجى استخدام بريد الشركة". Otherwise, personal domains accepted. | Mobile | Mobile PRD-01 AC-05.5a |
| Whitelisted domain registration (mobile) | If email domain matches a company's whitelisted domain and no existing account, user treated as new (full registration flow) even without a specific invitation. | Mobile | Mobile PRD-01 UC-03, §7.1 |
| Avatar system (mobile) | 6 pre-made pixel-art avatars. User can delete avatar to revert to WalaPlus logo placeholder. No photo upload. | Mobile | Mobile PRD-02 UC-02, §7.1 |
| Account type badge (mobile) | Always shows "حساب موظف" (Employee Account). | Mobile | Mobile PRD-02 §7.1 |
| Customer ID (mobile) | Display-only, not editable. Copy button copies to clipboard with toast confirmation. | Mobile | Mobile PRD-02 UC-24, §7.7 |
| Family section visibility (mobile) | Shown only if company has family feature enabled (company-level, tier-based). If disabled, section removed from My Account. | Mobile | Mobile PRD-02 §7.3, UC-04 |
| Family member limit source (mobile) | Max from backend per company; app enforces client-side from API value. Not hardcoded. | Mobile | Mobile PRD-02 §7.3 |
| Family invitation form (mobile) | Phone (+966), name (2–50 chars), gender, relationship (Spouse, Parent, Sibling, Son/Daughter, Other). Benefits shown before form. | Mobile | Mobile PRD-02 §8.7, UC-05 |
| Remove family member warning (mobile) | Before removal: warn that removing causes loss of all their points. Confirmation required. | Mobile | Mobile PRD-02 UC-06, AC-04.4 |
| Phone change restriction (mobile) | Phone number cannot be changed more than once every 30 days. Warning shown when edit is blocked. | Mobile | Mobile PRD-02 §7.7, §8.5 |
| Interests categories source (mobile) | Main (L0) categories from Seller Center API; same source as onboarding. At least 1 required to save. | Mobile | Mobile PRD-01 UC-08, Mobile PRD-02 UC-12 |
| Invitation expiry types | Three types: Employee = configurable (default: no expiry); Client Portal Manager = fixed 30 days; Admin Panel Manager = fixed 30 days. | All | Admin PRD-02 |
| Client Portal Manager invitation resend | Resending creates a new 30-day window from the resend date. Original invitation is invalidated. | Portals | Admin PRD-02 |

## 4. Points & Wallet

| Decision | Details | Applies To | Source |
|----------|---------|-----------|--------|
| Points expiry | Expire after 12 months of no activity. | All | PRD-00 |
| Minimum withdrawal | 100 points minimum for withdrawal. | All | PRD-00 |
| Daily company limit | Maximum 100,000 points per company per day. | All | PRD-00 |
| Withdrawal processing | Processed within 5 business days. | All | PRD-00 |
| Wallet stats (admin) | 3 stats: Current Balance (الرصيد الحالي), Total Sent (إجمالي المُرسل), Total Used (إجمالي المستخدم). | Admin | Admin PRD-02 |
| Send points modal (admin) | Shows points input, reason, and confirmation with balance check. | Admin | Admin PRD-02 |
| Transaction history (admin) | Filterable by date range and type. Exportable as CSV/Excel. | Admin | Admin PRD-02 |
| Dual wallet (mobile) | Two wallets: Points wallet and Cash wallet. Separate balances and histories. | Mobile | Mobile PRD-00 |
| Top-up methods (mobile) | Apple Pay, bank cards, partner loyalty programs, voucher codes. | Mobile | Mobile PRD-00 |
| Transfer destinations (mobile) | Family members, colleagues, or WalaOne. Instant processing. | Mobile | Mobile PRD-00 |
| Conversion rate | 10 points = 1 SAR. Top-up: 1 SAR = 10 points. Redemption: 10 points = 1 SAR value. Transfer: 1:1 for all types. | Mobile | Mobile PRD-00 §7 |
| Cashback rate range | 3%–30% depending on partner. | Mobile | Mobile PRD-00 §7 |
| Minimum top-up | SAR 10 (100 points). | Mobile | Mobile PRD-00 §7 |
| Minimum transfer | 100 points. | Mobile | Mobile PRD-00 §7 |
| Minimum cash conversion | 500 points (SAR 50). | Mobile | Mobile PRD-00 §7 |
| Maximum balance | 10,000,000 points (SAR 1,000,000). | Mobile | Mobile PRD-00 §7 |
| Daily transfer limit (Family/Colleague) | 50,000 points (SAR 5,000). | Mobile | Mobile PRD-00 §7 |
| Daily transfer limit (WalaOne) | 100,000 points (SAR 10,000). | Mobile | Mobile PRD-00 §7 |
| Daily cash conversion limit | 500,000 points (SAR 50,000). | Mobile | Mobile PRD-00 §7 |
| Points expiry from earning date | 12 months from earning date. | Mobile | Mobile PRD-00 §7 |
| Insufficient balance shared pattern | Shared bottom sheet for offers/vouchers/gifts. Dynamic labels: "قيمة العرض" / "قيمة القسيمة" / "قيمة الهدية", "رصيدك الحالي", "النقاط اللي تحتاجها". CTA: "اشحن" → Top-Up (PRD-04) with amount rounded up to nearest 10. | Mobile | Mobile PRD-06 |

## 5. Offers & Catalog

| Decision | Details | Applies To | Source |
|----------|---------|-----------|--------|
| Sponsored retailers | Appear first in catalog. Lower rank number = higher priority. | All | PRD-00 |
| Store disabling | Disabling a store removes it from the mobile app immediately. | All | PRD-00 |
| Offer types | Two categories: **Company Special Offers** (created by client Companies via Client Portal or Admin Portal, scoped to company employees) and **Marketplace Offers** (from retailers via Seller Center integration, appear in mobile app marketplace). Both support Discount and Cashback types. | All | PRD-02 |
| Offer creation (admin) | 4-step wizard: Store (company + store info) → Offer (type + details) → Settings (departments, toggles, validity) → Review. | Admin | Admin PRD-02 |
| Offer details page (admin) | Shows store info, offer details, target company, settings, activity log. Inline editing via multi-section edit drawer. | Admin | Admin PRD-02 |
| Offers list bulk actions (admin) | Activate, Deactivate, Delete (with checkbox selection). | Admin | Admin PRD-02 |
| Offers status tabs (admin) | All / Active / Inactive. | Admin | Admin PRD-02 |
| Catalog visibility per company | Admin can toggle which retailers are visible to a company's employees. Supports bulk Show All / Hide All. | Admin | Admin PRD-02 |
| Catalog stats (admin) | 3 stats per company: Total Retailers, Visible, Hidden. | Admin | Admin PRD-02 |
| 4 retailer types (mobile) | Mobile market has 4 retailer types for browsing and filtering. | Mobile | Mobile PRD-00 |
| Market tab structure (mobile) | Three tabs: Vouchers (default), Offers, Cashback. Vouchers & Cashback = 2-column grid. Offers = vertical list. | Mobile | Mobile PRD-06 |
| Tab-specific filter chips (mobile) | Vouchers: "خصومات" chip (partners with "خصم X%" badges). Offers: "كسب النقاط" chip (affiliate partners). Cashback: no extra chips. Online/In-Store on all tabs. All chips multi-select with AND logic. | Mobile | Mobile PRD-06 |
| Tab switch resets filters (mobile) | Switching between Vouchers/Offers/Cashback tabs resets all filter and sort state to defaults. | Mobile | Mobile PRD-06 |
| Scrolled header behavior (mobile) | When user scrolls past map preview, map collapses and search icon moves inline in header bar. Same across all three Market tabs. | Mobile | Mobile PRD-06 |
| Voucher denomination selection (mobile) | Tap selects in place (green highlight), no direct navigation. Bottom CTAs appear: "برسلها هدية" (outlined, left) + "بشتريها" (green filled, right). One denomination at a time. | Mobile | Mobile PRD-06 |
| Voucher purchase confirmation (mobile) | Title: "شراء قسيمة". CTA: "تمم الدفع" with points. How to Use tabs follow voucher channel type (not partner type). | Mobile | Mobile PRD-06 |
| Voucher success summary (mobile) | Section "ملخص العملية" with "رقم العملية" (Transaction Number), merchant, points used, date/time. Copy button: inline "نسخ" → "تم النسخ" with checkmark (no separate toast). | Mobile | Mobile PRD-06 |
| Free vs paid offer activation (mobile) | Free: "تفعيل العرض" CTA, no auth. Paid: "تمم الدفع" with points, PIN/biometric "تأكيد شراء العرض". | Mobile | Mobile PRD-06 |
| Offer card usage count (mobile) | Shows remaining per-user uses ("استخدام x3" / "∞"). Points cost with icon only on paid offer cards. | Mobile | Mobile PRD-06 |
| QR scanning — WalaPlus stand (mobile) | At retailer stores: WalaPlus QR code stand. Employee scans stand → validates location → code revealed → shows code to store team. Not the other direction. | Mobile | Mobile PRD-06 |
| QR scanning — two camera states (mobile) | Not granted: "قم بتفعيل الوصول للكاميرا" + "تفعيل". Granted: "قم بفتح الكاميرا ومسح الكود" + "امسح الكود". In-place transition on grant. | Mobile | Mobile PRD-06 |
| QR scanner — separate screen (mobile) | Opens as full-screen page (green background, X close). "حاول مرة أخرى" reopens scanner. "تطبق الشروط والأحكام" is non-tappable static text. | Mobile | Mobile PRD-06 |
| Offer success CTA styling (mobile) | In-store before QR success: "ارجع للسوق" outlined. After QR success or online: "ارجع للسوق" green filled. Paid: "فعل عرض ثاني" green filled. | Mobile | Mobile PRD-06 |
| Usage exhausted — renewable (mobile) | Backend-configurable countdown "{X} يوم". "ذكرني وقت ما يرجع" schedules push + email when offer renews. "تم" closes without reminder. Offer stays greyed out at end of list. | Mobile | Mobile PRD-06 |
| Usage exhausted — non-renewable (mobile) | Lifetime usage limit, never resets. "تم" only, no reminder option. Offer stays greyed out at end of list. | Mobile | Mobile PRD-06 |
| Cashback types — mutually exclusive (mobile) | Affiliate (Offers tab): shop via link, no card. Card-linked (Cashback tab): linked card or invoice upload. Per partner, never both. | Mobile | Mobile PRD-06 |
| Affiliate rate display (mobile) | Per-category "اربح X%" in horizontal scroll. "فعل الكسب" is stateless (always opens Shop & Earn). | Mobile | Mobile PRD-06 |
| Card-linked rate display (mobile) | Single "كاش باك X%" badge with checkmark (always shown). Not per-category. | Mobile | Mobile PRD-06 |
| Invoice upload — card dependency (mobile) | Available only when no card linked; removed when card is linked. 3 sources: Camera, Photo Library, File Upload. Accepts JPEG/JPG/PNG/PDF. Points = invoice value × cashback %. Timeline backend-configurable. | Mobile | Mobile PRD-06 |
| About Brand modal (mobile) | Opened by tapping floating partner card. Available for all partner types. Bottom sheet; full-screen if content exceeds height. Dynamic: description, contact info, Freshchat, branches by city (conditional on offline), external links. | Mobile | Mobile PRD-06 |
| Partner detail tabs rule (mobile) | Tabs only when partner has both vouchers and offers. Tab icons: voucher/gift card for القسائم, discount/tag for العروض. | Mobile | Mobile PRD-06 |
| How to Use dual entry points (mobile) | Partner detail: modal, checks partner type for tabs. Purchase confirmation: inline, checks voucher type for tabs. Same content, different tab source. | Mobile | Mobile PRD-06 |
| Gift recipient eligibility (mobile) | Gifts only to WalaPlus colleagues (same company) or family members. No external recipients. | Mobile | Mobile PRD-06 |
| Gift Step 1 — occasion carousel (mobile) | Horizontal carousel, centered card auto-selected. Tabs "أعياد" / "مناسبات وطنية". CTA: "اللي بعده". | Mobile | Mobile PRD-06 |
| Gift Step 2 — message (mobile) | Card preview shows back only (no flip). 1–150 chars, no live counter. Red border + error if exceeded. Placeholder: "اكتب هنا بحد اقصى 150 حرف". | Mobile | Mobile PRD-06 |
| Gift Step 3 — recipient (mobile) | Tabs "زملاء العمل" / "أفراد العائلة". Recent recipients shared across tabs. Selection mutually exclusive (recent vs list). Cards show name + phone (no avatar). | Mobile | Mobile PRD-06 |
| Gift review & success (mobile) | Review: partner card + "ملخص الإهداء" (recipient, phone, points) — no occasion/message. CTA: "تمم الإهداء". Success: "حلو!" + "العودة للرئيسية", "رقم العملية". | Mobile | Mobile PRD-06 |
| Gift received overlay (mobile) | "وصلتك هدية .. افتحها!" without sender name. Tap card or banner to open detail. Detail: X close only, sender name + phone (no avatar) under "تفاصيل الهدية". "كيف استخدمها؟" = bottom sticky CTA → bottom sheet. | Mobile | Mobile PRD-06 |
| Channel distribution icons (mobile) | Globe = online, store = offline. On partner cards. No favorite/share on cards (only on partner detail hero). | Mobile | Mobile PRD-06 |
| Offer validity max | 730 days (2 years). Server-side enforced. Error: "مدة صلاحية العرض لا يمكن أن تتجاوز سنتين". | Admin | Admin PRD-02 |
| Offer status toggle rate limit | 10 status changes per offer per hour. Error: "تم تجاوز الحد الأقصى لتغيير حالة العرض. حاول مجددًا لاحقًا". | Admin | Admin PRD-02 |

## 6. Departments

| Decision | Details | Applies To | Source |
|----------|---------|-----------|--------|
| Department name | Requires both Arabic and English names. | All | PRD-02 |
| Multiple managers | A department can have multiple managers. | All | PRD-02 |
| Delete with employees | Warning shows employee count. Employees are unassigned from department (not deleted). Requires confirmation. | Admin | Admin PRD-02 |
| Department details stats (admin) | 4 stats: Employee count, Balance, Manager count, Creation date. | Admin | Admin PRD-02 |
| Employee role in department | Employee or Manager (مدير القسم). Can be promoted/demoted via row actions. | Admin | Admin PRD-02 |

## 7. Invitations

| Decision | Details | Applies To | Source |
|----------|---------|-----------|--------|
| Manual invitation (admin) | Multi-recipient via email/phone tag-based entry. Supports department selection, welcome points, notification customization. 2-step wizard. | Admin | Admin PRD-02 |
| Bulk invitation (admin) | 3-step wizard: Upload CSV → Configure settings → Review and send. | Admin | Admin PRD-02 |
| Invitation stats (admin) | 4 stats: Total, Accepted (green), Pending (orange), Expired (red). | Admin | Admin PRD-02 |
| Invitation actions (admin) | Resend (pending only), Cancel (pending only), View Details. | Admin | Admin PRD-02 |
| Invitation details (admin) | Timeline progress: Created → Sent → Awaiting Response → Activation. | Admin | Admin PRD-02 |
| Inline invitation from list (admin) | Modal on companies list with two types: New Company and Employees. | Admin | Admin PRD-02 |
| Employee invitation (mobile) | Via email or SMS from company. Employee installs app → enters phone/email → system matches active invitation. No invitation code required. | Mobile | Mobile PRD-00 |
| Family invitation (mobile) | Invited by employee via phone number. Can accept/decline. | Mobile | Mobile PRD-00 |
| Blocked domain enforcement | Tags rejected during manual send; rows flagged as errors in bulk CSV. Error: "نطاق البريد الإلكتروني محظور لهذه الشركة". | Admin | Admin PRD-02 |
| Allowed domains | Enable self-registration only. Not used to filter invitations. Must be unique across all companies. | All | Admin PRD-02 |
| Invitation reminder | Single reminder 72 hours after send. Same channel. Not sent if expired or accepted. | All | Admin PRD-02 |
| Welcome points | UI captures toggle + amount during invitation. Backend crediting deferred to post-Bravo+. | Admin | Admin PRD-02 |

## 8. Bulk Operations

| Decision | Details | Applies To | Source |
|----------|---------|-----------|--------|
| File format | CSV only, max 3MB, max 1,000 rows per file. | Admin | Admin PRD-00 |
| Bulk invite | Upload CSV for email/SMS invitations with customizable templates. | Admin | Admin PRD-02 |
| Bulk send points | Select employees (all, department, active, custom list), specify points amount and reason/date. | Admin | Admin PRD-02 |
| Bulk withdraw | Withdraw fixed amount, percentage, or all points. Requires reason and confirmation. | Admin | Admin PRD-02 |
| Bulk delete | Soft delete. Requires typed confirmation phrase "حذف نهائي". | Admin | Admin PRD-02 |
| Bulk retailer visibility | Select multiple companies + retailers, then show/hide in bulk. | Admin | Admin PRD-02 |
| Destructive bulk confirmation | Bulk delete requires typing "حذف نهائي" to confirm. Other destructive actions use standard confirmation dialog. | Admin | Admin PRD-00 |

## 9. UI Patterns & Standards

| Decision | Details | Applies To | Source |
|----------|---------|-----------|--------|
| Default items per page | 10. Options: 10, 25, 50, 100. | Portals | PRD-00 |
| Default sort | Descending by created date. | Portals | PRD-00 |
| Search debounce | 300ms, minimum 2 characters. | Portals | PRD-00 |
| Empty state (portals) | Icon + "لا توجد بيانات" message. | Portals | PRD-00 |
| Loading state (portals) | Skeleton loader or spinner. | Portals | PRD-00 |
| Loading state (mobile) | Lazy loading with skeleton/placeholder for images. | Mobile | Mobile PRD-00 |
| Export formats (admin) | Excel (.xlsx), CSV (UTF-8), PDF. | Admin | Admin PRD-00 |
| Toast types | Success (green), Error (red), Warning (orange), Info (blue). | Portals | PRD-00 |
| Confirmation dialogs | All destructive actions require confirmation. | All | PRD-00 |
| Status colors | Active=Green #22C55E, Inactive=Gray #6B7280, Pending=Yellow #F59E0B, Suspended=Orange #F97316, Expired=Red #EF4444, Scheduled=Yellow, Completed=Green, In Progress=Blue #3B82F6. | Portals | PRD-00 |
| Row hover | Background color #F9FAFB. | Portals | PRD-00 |
| Select all | Checkbox in header selects current page only. | Portals | PRD-00 |
| Wizard stepper | Completed steps show checkmark + green connector. Clicking completed steps navigates back. | Portals | PRD-02 |
| Filter chips | Active filters display as removable chips above the table/list. | Portals | PRD-02 |
| Stats cards pattern | Colored cards at top of list pages showing KPIs (count, active, etc.). | Portals | PRD-02 |
| Tab URL persistence | Clicking a tab updates URL with tab parameter. Direct URL with tab param opens that tab. | Portals | PRD-02 |
| Inline edit drawers | Edit sections via side drawers with pre-populated fields and Save/Cancel buttons. | Portals | PRD-02 |
| Screen transition time (mobile) | < 300ms. | Mobile | Mobile PRD-00 |
| Touch targets (mobile) | Minimum 44x44 pt tap targets. | Mobile | Mobile PRD-00 |
| Haptic feedback (mobile) | On PIN entry, pull-to-refresh, and key interactions. | Mobile | Mobile PRD-00 |
| Infinite scroll vs pagination (mobile) | Lists in mobile typically use infinite scroll. | Mobile | Mobile PRD-00 |
| Employee count progress bar | Colored by usage: Green 0-79%, Yellow 80-89%, Red 90-100% of paid employee count. | Admin | Admin PRD-02 |
| Quick Actions Panel | Shortcut cards pattern on detail pages. Each card: icon + label, navigates to target page with entity pre-selected in context. | Portals | Admin PRD-02 |
| Bottom tab navigation (mobile) | 5 tabs: Home, Market, Scan (centered), Wallet, Account. | Mobile | Mobile PRD-00 §6.5 |
| Design language (mobile) | Modern, card-based UI with rounded corners. Primary color: WalaPlus Green. Typography: SF Pro (iOS), Roboto (Android) + Arabic font. Dark mode: not in scope. | Mobile | Mobile PRD-00 §6.5 |
| Accessibility (mobile) | iOS VoiceOver and Android TalkBack. Min 4.5:1 color contrast for text. Dynamic type support for system font sizes. | Mobile | Mobile PRD-00 §6.3 |
| Onboarding slides (mobile) | 3 slides. Slides 1–2: arrow only, no skip. Slide 3: "ابدأ الآن". Swipe supported. Segmented 3-segment progress bar. | Mobile | Mobile PRD-01 UC-02 |
| PIN keypad (mobile) | Custom numeric keypad (1–9, 0, backspace). Haptic on entry. 6 dot indicators (green entering, black complete, red on error). Auto-navigate to confirmation after 6 digits. | Mobile | Mobile PRD-01 AC-06.6 |
| Chat support placement (mobile) | Chat button on: phone/email entry, profile creation (1/4), interests (4/4). Not on PIN (2/4) or biometrics (3/4). | Mobile | Mobile PRD-01 UC-12 |
| Push notification primer (mobile) | Two-step: in-app primer → OS prompt. Shown when never requested before. "فعّل الإشعارات" triggers OS. "مو الحين" skips (keeps future prompt possible). Android <13: auto-granted, primer skipped. | Mobile | Mobile PRD-01 UC-13 |
| Settings screen structure (mobile) | 5 sections: Main Information (Personal Data, Payment Cards, Language), Security (Biometrics), About the App (About WalaPlus, Terms & Privacy, Rate), Social Media, bottom actions (Delete Account, Logout). | Mobile | Mobile PRD-02 Appendix B |
| Language toggle (mobile) | Tapping Language in Settings switches immediately (no selection screen). Full RTL/LTR layout change. Persisted across sessions. | Mobile | Mobile PRD-02 UC-26 |
| Backend content caching (mobile) | FAQs, About WalaPlus, Terms & Privacy: first load fetches and caches. Revisit = cached content. Fail + no cache = error + retry. Fail + cache = show cache, no error. | Mobile | Mobile PRD-02 §7.9 |
| Support channels (mobile) | Phone 8001240461, email wecare@walaplus.com, in-app chat (Freshchat), social media (Instagram, X, TikTok). | Mobile | Mobile PRD-02 UC-15 |
| Rate Experience flow (mobile) | 3 levels: "ما عجبني" / "يمشي الحال!" / "رهيب!". If "رهيب!" → App Store/Google Play redirect. Other ratings → success confirmation only. | Mobile | Mobile PRD-02 UC-30 |
| Terms & Privacy presentation (mobile) | Combined in one scrollable screen (T&C + Privacy Policy). Content from backend, cached locally. | Mobile | Mobile PRD-02 UC-29 |
| Filter bottom sheet pattern (mobile) | Title "فلترة التصنيفات". L0/L1 categories with checkboxes. Apply: "فلترها" (gray when nothing selected, green when selected). Clear: "إزالة". | Mobile | Mobile PRD-06 |
| Sort bottom sheet pattern (mobile) | Title "رتبها". Options: "هات الجديد" (default), "القديم". Apply: "رتبها" (gray when default, green when non-default). | Mobile | Mobile PRD-06 |
| No-results empty state (mobile) | Magnifying glass + dashed circle, "لا توجد نتائج", "حاول مره ثانية وجرب خيارات أخرى", "إزالة كل الفلاتر" CTA (clears all active filters). | Mobile | Mobile PRD-06 |
| Payment card delete confirmation (mobile) | Dialog: "ودك تحذف البطاقة xxxx-1234?" with "احذف" + "غيرت رأيي". | Mobile | Mobile PRD-02 UC-25 |
| Default tab on entry (mobile) | Phone number tab selected by default on login/entry screen. | Mobile | Mobile PRD-01 AC-03.1 |

## 10. Validation Standards

| Decision | Details | Applies To | Source |
|----------|---------|-----------|--------|
| Email field | Valid email format (contains `@`). | All | PRD-01 |
| Password (portals) | Min 8 chars, uppercase, lowercase, number, special character. | Portals | PRD-01 |
| PIN (mobile) | 6 digits. No sequential (123456) or repeated (000000). | Mobile | Mobile PRD-00 |
| OTP input | 6 digits, numeric only, auto-focus, paste support, backspace navigation. | All | PRD-01 |
| First/Last name | Non-empty, max 20 characters. | Portals | PRD-01 |
| Company name | Required in both Arabic and English. | Admin | Admin PRD-02 |
| Phone number | Default prefix `+966` for Saudi Arabia. | All | PRD-01 |
| Message/textarea | Non-empty, max 500 characters, min-height 120px. | Portals | PRD-01 |
| CRM ID | Required field in company creation. | Admin | Admin PRD-02 |
| Short name | Required, must be unique (URL-safe). | Admin | Admin PRD-02 |
| Profile name (mobile) | 2–50 characters (different from portals' 20). Single combined first+last field. Arabic and English allowed. | Mobile | Mobile PRD-01 §8.4 |
| Phone input validation (mobile) | Non-numeric characters rejected. Exactly 9 digits starting with 5 required. Default prefix +966. | Mobile | Mobile PRD-01 AC-03.13 |
| Personal info validation (mobile) | Name: 2–50 chars. Email: valid format. DOB: valid past date, optional, ≥18 years. Gender: Male/Female, optional. Phone: +966, required. | Mobile | Mobile PRD-02 §8.1–8.6 |
| Help Us Improve form (mobile) | Idea title: 1–100 chars (required). Description: 1–1000 chars (required). | Mobile | Mobile PRD-02 §8.8 |
| Rate Experience form (mobile) | Rating: 3 levels required. Comments: 0–500 chars, optional. | Mobile | Mobile PRD-02 §8.9 |
| Gift message validation (mobile) | 1–150 characters. No live counter; limit via placeholder. Red border + error text if exceeded. | Mobile | Mobile PRD-06 |
| Family invitation validation (mobile) | Phone: +966, 9 digits. Name: 2–50 chars. Gender: required. Relationship: required (Spouse, Parent, Sibling, Son/Daughter, Other). | Mobile | Mobile PRD-02 §8.7 |

## 11. Notifications & Emails

| Decision | Details | Applies To | Source |
|----------|---------|-----------|--------|
| Email language | Determined by user's language preference. New users default to Arabic. | All | PRD-01 |
| Email templates | All templates support both EN and AR. Separate template files per language. | Portals | PRD-01 |
| Invitation email (portals) | Contains "Set Up Your Account" CTA button. | Portals | PRD-01 |
| Account setup confirmation email | Contains user's email, organization, 2FA method, and setup date. | Portals | PRD-01 |
| OTP emails | Contain 6-digit code, 5-minute validity notice, security warning. | All | PRD-01 |
| Expiry notifications | Points expiry warning 7 days before. Subscription alert 30 days before expiry. | All | PRD-00 |
| Push notifications (mobile) | Content adapts to user's language preference. | Mobile | Mobile PRD-00 |
| Time-of-day greetings (mobile) | Localized strings: "Good Morning" / "صباح الخير". | Mobile | Mobile PRD-00 |
| Notification preferences removed (mobile) | Notification preferences were removed from Account screen. Not in current scope. | Mobile | Mobile PRD-02 v2.0 |
| Exhausted offer renewal reminder (mobile) | Push notification + email sent when a renewable exhausted offer's usage limit resets. Only if employee tapped "ذكرني وقت ما يرجع". | Mobile | Mobile PRD-06 |

## 12. Permissions & Access Control

| Decision | Details | Applies To | Source |
|----------|---------|-----------|--------|
| Permission model (admin) | Dynamic, permission-based (not hardcoded roles). Configured via System Management. | Admin | Admin PRD-00 |
| Permission format | snake_case, module.action (e.g., `companies.view`, `companies.create`). | Admin | Admin PRD-02 |
| Permission granularity | Module, screen, and action level (view, create, edit, delete, export, toggle_status). | Admin | Admin PRD-00 |
| Support Staff access | Read-only on applicable modules. No create/edit/delete actions. | Admin | Admin PRD-02 |
| Account Manager | Data entity, NOT a portal role. Managed as records within B2B module. | Admin | Admin PRD-00 |
| Client portal roles | Super Admin (full access), Admin (limited by assigned role). Phase 1: Super Admin only. | Client | Client PRD-00 |
| Mobile access | No roles — all employees have the same access. Features scoped by company subscription plan. | Mobile | Mobile PRD-00 |

## 13. Data & Audit

| Decision | Details | Applies To | Source |
|----------|---------|-----------|--------|
| Audit log actions | create, update, delete, login, logout, export, status_change, assignment_change. | All | PRD-00 |
| Product identifier | `admin_panel`, `client_portal`, `mobile_app`. | All | PRD-00 |
| Retention | Minimum 2 years, queryable by actor, action, entity, date range. | All | PRD-00 |
| Audit log access (admin) | Super Admin: full access. Admin Panel Manager: read-only. Others: no access. | Admin | Admin PRD-00 |
| Invitation tracking | Shared invitation_id (UUID) across all products for conversion tracking. | All | PRD-00 |

## 14. Localization

| Decision | Details | Applies To | Source |
|----------|---------|-----------|--------|
| Primary language | Arabic (RTL). English is secondary (LTR). | All | PRD-00 |
| Bilingual content fields | Names, descriptions need separate Arabic and English inputs. | All | PRD-00 |
| Currency | Saudi Riyal (SAR / ر.س). | All | PRD-00 |
| Number format | Latin numerals (0-9) in both languages, comma as thousand separator. | All | PRD-00 |
| Calendar | Gregorian. Day names in Arabic when Arabic locale is active. | All | PRD-00 |
| RTL (portals) | Full RTL layout when Arabic is selected. | Portals | PRD-00 |
| RTL (mobile) | Full RTL layout including navigation, text alignment, and swipe gestures. | Mobile | Mobile PRD-00 |
| Language preference persistence (mobile) | Language preference stored per user and persists across sessions. | Mobile | Mobile PRD-00 §5 |
| Partner content localization (mobile) | Partner/offer content (names, descriptions) provided by backend in both languages. | Mobile | Mobile PRD-00 §5 |
| Date format (client portal) | Arabic: `20 يوليو 2025` / `20 يوليو 2025، 08:30 م`. English: `25.07.2026` / `25.07.2026, 08:30 AM`. | Client | Client PRD-00 |

## 15. Security & Compliance

> Decisions from formal security review (22 findings). Finding IDs (WA-XX, SF-XX, BL-XX) reference the security review document.

| Decision | Details | Applies To | Source |
|----------|---------|-----------|--------|
| Trust token binding | Trust tokens bound to device fingerprint (SHA-256 hash of user-agent). Mismatched fingerprint → silent rejection, 2FA required. | Portals | Admin PRD-01 §14.1 (WA-06) |
| Trust token generation | CSPRNG with 256-bit entropy. Stored as SHA-256 hash in DB. Raw token only in HttpOnly/Secure/SameSite=Strict cookie. | Portals | Admin PRD-01 §14.1 (SF-10) |
| Logout does not invalidate trust | Design decision: trust token recognizes the device, not the session. Logout clears session but device remains trusted. | Portals | Admin PRD-01 §14.1 (WA-06) |
| Concurrent session limit | Max 2 sessions per admin. Oldest session auto-terminated when limit reached. | Portals | Admin PRD-01 §14.2 (WA-07) |
| Server-side session revocation | Logout must invalidate session token server-side. Client-side clearing alone is insufficient. | All | Admin PRD-01 §14.2 (BL-10) |
| Lockout tier preservation | Attempt counter resets on success, but escalation tier persists. Design retained over security team's recommendation to never reset. | Portals | Admin PRD-01 §14.5 (BL-07) |
| Lockout event logging | Every lockout (Tier 1, 2, 3) logged with: actor_id, trigger, lockout_tier, duration, ip_address, device_info. | Portals | Admin PRD-01 §14.5 (BL-07) |
| Forced password reset after permanent lockout | When admin unlocks a Tier 3 account, user's password is invalidated. Next login → forced password reset (email OTP → new password). | Portals | Admin PRD-01 §14.5 (BL-07) |
| Admin unlock audit event | New `auth.account_unlocked` event: admin who unlocked, target user, tier at unlock, password_invalidated flag. | Portals | Admin PRD-01 §13.2 (BL-07) |
| User enumeration prevention | Generic login errors ("Invalid email or password"). No name reveal before authentication. Generic "code sent" for forgot password. | Portals | Admin PRD-01 §14.3 (WA-08) |
| Invitation token security | Strict single-use (invalidated on account creation). CSPRNG 256-bit. Stored as SHA-256 hash (raw only in email link). | Portals | Admin PRD-01 §14.4 (BL-03) |
| Re-authentication method | 2FA only (SMS OTP or Authenticator App). Password alone is NOT sufficient for re-auth on sensitive actions. | All | Admin PRD-00 §15.7 (SF-20) |
| Bulk ops global rate limit | 5 bulk operations per admin per hour. Error: "لقد وصلت للحد الأقصى للاستخدام للساعة". Counter resets at top of clock hour. | Portals | Admin PRD-00 §15.7 (BL-04) |
| Bulk ops configurable thresholds | Per operation type (record count / point value). Exceeding threshold → 2FA re-auth + Slack alert. Values TBD by ops team (pre-production). | Portals | Admin PRD-00 §15.7.1 (BL-04) |
| Bulk ops anomaly detection | 6 criteria: 3x daily volume, >50% company employees, >50% wallet balance, first-time operation, after-hours (7AM-10PM AST), multi-company (3+ in 1hr). Slack alerts. | Portals | Admin PRD-00 §15.7.2 (BL-04) |
| Maker-checker deferred | Full dual-approval workflow deferred to Phase 2. Phase 1 mitigations: thresholds, rate limits, anomaly alerts, 2FA re-auth. | Portals | Admin PRD-00 §15.10 (BL-04) |
| Export scoping | Permission-based, NOT filter-based. Admin exporting while filtering "active" gets all data in their permission scope (active + inactive). | Portals | Admin PRD-02 §14.7 / PRD-00 §15.6 (WA-09) |
| Export rate limit | 10 exports per admin per hour. | Portals | Admin PRD-00 §15.6 (WA-09) |
| Export audit metadata | Files include watermark/embedded properties: admin name/email, timestamp, entity context. | Portals | Admin PRD-00 §15.6 (WA-09) |
| Entity IDs | UUIDs (v4) for all API/URL-exposed entities. No sequential integers. | All | Admin PRD-00 §15.4 (WA-03) |
| Object-level authorization | Every API request verifies access to the specific object, not just the resource type. Account-manager scoping enforced. | All | Admin PRD-00 §15.4 (WA-03) |
| Financial operation atomicity | Atomic DB transactions, pessimistic/optimistic locking on wallet balances, idempotency keys on every wallet API request. | All | Admin PRD-00 §15.7 / PRD-02 §14.2 (BL-02) |
| CSV injection prevention | All exports: prepend `'` to cells starting with `=`, `+`, `-`, `@`. All CSV uploads: server-side parsing, never execute formulas. | All | Admin PRD-00 §15.6 / PRD-02 §14.6 (WA-02) |
| Server-side search/filter | All search, filtering, pagination must be server-side. No full dataset loading to browser. < 500ms target via API pagination. | Portals | Admin PRD-00 §15.6 / PRD-02 §14.8 (WA-10) |
| Input sanitization | Server-side sanitization for all user content (especially bilingual AR/EN fields with Unicode control chars). Context-aware output encoding. | All | Admin PRD-00 §15.3 (WA-01) |
| HTTP security headers | HSTS (1yr, preload), CSP (strict, no unsafe-inline/eval), X-Frame-Options (DENY), X-Content-Type-Options (nosniff), Referrer-Policy (strict-origin-when-cross-origin). | All | Admin PRD-00 §15.2 (SF-14) |
| API security standard | OAuth 2.0, JWT validation on every request, API gateway for external traffic, global rate limiting, input/output schema validation, mTLS for internal services. | All | Admin PRD-00 §15.1 (SF-09) |
| File upload security | Direct uploads only (multipart/form-data). No URL fetching (SSRF prevention). Magic byte validation. Secure image processing in sandbox. | All | Admin PRD-00 §15.5 (WA-05) |
| Draft data storage | If drafts/auto-save implemented, must be server-side (session-associated). Client stores only draft reference ID, not data. | Portals | Admin PRD-02 §14.3 (BL-08) |
| Offer validity max | 2 years (730 days). Error: "مدة صلاحية العرض لا يمكن أن تتجاوز سنتين". | Admin | Admin PRD-02 §14.4 (BL-09) |
| Offer toggle rate limit | 10 status changes per offer per hour. Error: "تم تجاوز الحد الأقصى لتغيير حالة العرض. حاول مجددًا لاحقًا". | Admin | Admin PRD-02 §14.4 (BL-09) |
| Developer Tools module | Under review — may be removed or retained with restrictions. If retained: restricted access + no production data decryption. | Admin | Admin PRD-00 §15.8 (WA-13) |
| KSA PDPL compliance | Deferred to dedicated compliance workstream (post-launch). Requires: gap analysis, consent framework, data subject rights, retention policy, DPIA. | All | Admin PRD-00 §15.9 (SF-16) |
| Role separation & privilege escalation | Dynamic permission system (EPIC-008). 2FA re-auth for admin account changes and role modifications. Full maker-checker deferred to Phase 2. | Admin | Admin PRD-00 §15.7 / §4 (SF-20) |

## 16. PRD-02 Iteration Decisions (Admin Portal)

| Decision | Details | Applies To | Source |
|----------|---------|-----------|--------|
| Edit Company wizard removed | Company editing is handled via inline edit drawers on the Company Info tab. No separate edit wizard exists. UC-04 in PRD-02 is marked as removed. | Admin | Admin PRD-02 Iteration 1 |
| Programs page removed | Intentionally removed from HTML prototypes and PRD. Not part of B2B module scope. | Admin | Admin PRD-02 Iteration 1 |
| Bulk Add Client Portal Manager does not exist | There is no bulk add feature for Client Portal Managers. Adding a Client Portal Manager is done via a single-record drawer (email + role). | Admin | Admin PRD-02 Iteration 1 |
| Points stories deferred | Wallet Tab — Send & Withdraw Points, Bulk Send Points, and Bulk Withdraw Points are not ready for development. Stories not yet written. | Admin | Admin PRD-02 Iteration 1 |
| PRD-02 story count | 19 user stories created from PRD-02 (EPIC-002). Stories are fully self-contained with all details from the PRD. | Admin | Admin PRD-02 Iteration 1 |
| Terminology rename | "System Manager" renamed to "Admin Panel Manager". "Portal Manager"/"Portal Admin" renamed to "Client Portal Manager". Applied across all workspaces. | All | Cross-PRD decision |
| Two offer types | Company Special Offers (from Client Portal/Admin Panel, scoped to company employees) and Marketplace Offers (from Seller Center, appear in mobile marketplace). | All | Cross-PRD decision |

## 17. Deletion Policy

| Decision | Details | Applies To | Source |
|----------|---------|-----------|--------|
| Soft delete only | All deletions across all apps are soft deletes. Records marked with actor, timestamp, and reason. Retained in database for audit, compliance, and historical reporting. | All | Admin PRD-02 |
| Soft-deleted records hidden | Soft-deleted records are excluded from all UI lists, searches, and exports. Only visible in audit logs. | All | Admin PRD-02 |
| Concurrent edit strategy | Last-write-wins (no locking or conflict detection). All saves are tracked in audit log with before/after values. | Portals | Admin PRD-02 |
| Account deletion 30-day recovery (mobile) | Employee-initiated deletion: 30-day soft-delete; recoverable via login within that window. After 30 days, permanent deletion. | Mobile | Mobile PRD-02 UC-32, §7.10 |
| Account deletion requires PIN (mobile) | PIN verification required before deletion proceeds. 5 failed PIN attempts → forced PIN reset via OTP. | Mobile | Mobile PRD-02 UC-32, §7.10 |
| Multi-profile deletion scope (mobile) | Deleting one company profile: only that profile's data is soft-deleted. Account-level data (phone, PIN, biometrics, settings, other profiles) stays. | Mobile | Mobile PRD-02 UC-32 |
| Deleting last profile (mobile) | Deleting the last company profile = full account deletion. Account suspended until new invitation. | Mobile | Mobile PRD-02 UC-32 |
| Deletion confirmation email (mobile) | Sent on employee-initiated deletion with: account deleted, 30-day recovery window with exact expiry date, instructions to log in to recover. Not sent for admin-initiated deactivations. | Mobile | Mobile PRD-02 AC-12.5a, BL-05 |
| Admin-initiated deactivation (mobile) | Next API call returns auth error. App clears all local data → redirect to login: "تم تعطيل حسابك، يرجى التواصل مع الدعم". | Mobile | Mobile PRD-02 §7.14, BL-05 |
| Recoverable accounts section (mobile) | Multi-account: previously deleted profiles appear in a recoverable section with recover button within 30-day window. | Mobile | Mobile PRD-02 UC-32 |

## 18. Performance Targets

| Decision | Details | Applies To | Source |
|----------|---------|-----------|--------|
| App cold launch time | Target < 3 seconds. | Mobile | Mobile PRD-00 §6.1 |
| API response time | Target < 500ms for standard operations. | Mobile | Mobile PRD-00 §6.1 |
| Screen transition time | < 300ms. | Mobile | Mobile PRD-00 §6.1 |
| OTP delivery (SMS) | Target < 15 seconds. | Mobile | Mobile PRD-00 §6.1 |
| Sanad AI response time | Target < 3 seconds. | Mobile | Mobile PRD-00 §6.1 |
| Transaction processing | Target < 3 seconds for transfers and top-ups. | Mobile | Mobile PRD-00 §6.1 |

## 19. Platform Support

| Decision | Details | Applies To | Source |
|----------|---------|-----------|--------|
| Minimum platform versions | iOS 15+; Android 10+ (API 29). | Mobile | Mobile PRD-00 §6.4 |
| Device support — iPhone | Full support. iPhone 11+ recommended. | Mobile | Mobile PRD-00 §6.4 |
| Device support — Android Phone | Full support. | Mobile | Mobile PRD-00 §6.4 |
| Device support — iPad/Tablet | Responsive layout, not primary target. | Mobile | Mobile PRD-00 §6.4 |

## 20. Company Branding (Mobile)

| Decision | Details | Applies To | Source |
|----------|---------|-----------|--------|
| Company logo placement | Shown in Home Screen header for the active company profile. | Mobile | Mobile PRD-00 §8 |
| Color theme application | Company branding colors applied to header and key UI elements. WalaPlus core branding always visible; company branding layered on top. | Mobile | Mobile PRD-00 §8 |
| Company offers visibility | Dedicated company offers section visible only to employees of that company. | Mobile | Mobile PRD-00 §8 |
| Employee tier display | Company-specific tier/level badge on user profile. | Mobile | Mobile PRD-00 §8 |
| Single vs multiple profile UI | Single profile: no profile switcher. Multiple profiles: profile switcher in Account; switching updates branding, balance, and all profile-specific data. | Mobile | Mobile PRD-00 §8 |

## 21. Integrations (Mobile)

| Decision | Details | Applies To | Source |
|----------|---------|-----------|--------|
| Third-party integrations | SMS Gateway, Email, Apple Pay, Payment Gateway, 3D Secure, Bank Partner APIs (Mokafaa, Akthar, NCB Rewards), Card Linking Provider, Maps SDK, AI/NLP Service, Push (FCM/APNs), Deep Linking, Analytics, Image CDN. | Mobile | Mobile PRD-00 §9 |
| Freshchat integration | In-app chat support. Used on FAQ detail, voucher detail, offer detail, and About Brand bottom sheet ("ارسل لنا وبنضبطك"). | Mobile | Mobile PRD-02 UC-14, Mobile PRD-06 |
| Seller Center sync | Marketplace offers and categories sourced from Seller Center API. L0 categories used for interests selection and Market filtering. | Mobile | Mobile PRD-00, Mobile PRD-01 UC-08, Mobile PRD-06 |

## 22. Data & Analytics (Mobile)

| Decision | Details | Applies To | Source |
|----------|---------|-----------|--------|
| Analytics PII masking | All PII in analytics is SHA-256 hashed unless required by client/user request. | Mobile | Mobile PRD-00 §6.6 |
| On-device cache policy | Retained while session is active and data has not been updated from server. | Mobile | Mobile PRD-00 §6.6 |
| Audit log retention (mobile) | Retained indefinitely unless otherwise decided. | Mobile | Mobile PRD-00 §6.6 |
| Data deletion handling | Handled per client/user request on a case-by-case basis. | Mobile | Mobile PRD-00 §6.6 |