<!--
╔══════════════════════════════════════════════════════════════════════╗
║  TEMPLATE: Review Comments                                         ║
║  Purpose: Structured format for team feedback on PRDs              ║
║                                                                     ║
║  INSTRUCTIONS FOR REVIEWERS:                                       ║
║  - Use this template when reviewing a PRD                          ║
║  - Fill in ONE row per comment — do NOT combine multiple issues    ║
║  - Reference the EXACT PRD section number for each comment         ║
║  - Use the Type and Priority definitions below consistently        ║
║  - "Suggested Resolution" is optional but highly encouraged        ║
║  - Save this file as: Review-{PRD-ID}-{Team}-{Date}.md            ║
║    Example: Review-PRD-02-QC-2026-02-15.md                        ║
║                                                                     ║
║  INSTRUCTIONS FOR AI AGENT (Cursor):                               ║
║  - When processing this file, follow the review-processing rule    ║
║  - Categorize each comment, assess impact, present a change plan   ║
║  - Do NOT apply changes without user approval                      ║
╚══════════════════════════════════════════════════════════════════════╝
-->

# Review Comments: PRD-{XX} — {Feature Name}

| Field                    | Value                              |
| ------------------------ | ---------------------------------- |
| **PRD Version Reviewed** | {Version number being reviewed}    |
| **Reviewer**             | {Reviewer name}                    |
| **Team**                 | {Technical / QC / Security / Data} |
| **Review Date**          | {Month DD, YYYY}                   |

---

## Comments

| #  | Section        | Type           | Priority   | Comment                  | Suggested Resolution         |
|----|----------------|----------------|------------|--------------------------|------------------------------|
| 1  | {§ section #}  | {Type}         | {Priority} | {Detailed comment}       | {Optional suggestion}        |
| 2  | {§ section #}  | {Type}         | {Priority} | {Detailed comment}       | {Optional suggestion}        |

<!-- EXAMPLE:
| 1  | §6 (AC-03.2)   | Gap            | High       | The acceptance criteria for bulk upload don't specify what happens when a CSV contains duplicate email addresses. Should duplicates be skipped, flagged, or rejected? | Add an AC specifying: duplicate rows are skipped with a warning in the upload result summary. |
| 2  | §10.3          | Bug            | Critical   | The validation rule says "max 50 characters" for company name, but the HTML prototype shows a field that accepts up to 100 characters. Which is correct? | Align to 100 characters per the HTML prototype. |
| 3  | §7 (Flow 2)    | Enhancement    | Low        | The Mermaid diagram for the invitation flow doesn't show the "resend invitation" path. | Add a branch from "Invitation Pending" → "Resend" → "New email sent". |
| 4  | §12.2          | Security       | High       | No rate limiting specified for the "Resend Invitation" action. A user could spam the endpoint. | Add: Maximum 3 resend attempts per invitation per hour. |
| 5  | §4 (UC-05)     | Clarification  | Medium     | UC-05 says "the system sends a notification" — is this an email, SMS, push notification, or in-app notification? | Specify the notification channel explicitly. |
| 6  | §9.1           | Bug            | Medium     | Edge case table says "redirect to dashboard" on successful login, but PRD-01 says redirect to 2FA page first. | Correct to: redirect to 2FA page (per PRD-01 UC-02). |
-->

---

## Type Definitions

| Type              | When to Use                                                              |
|-------------------|--------------------------------------------------------------------------|
| **Bug**           | Incorrect information, logic error, or contradiction in the PRD          |
| **Gap**           | Missing information needed for implementation or testing                 |
| **Clarification** | Ambiguous statement that could be interpreted multiple ways              |
| **Enhancement**   | Improvement suggestion — not a blocker for current iteration             |
| **Security**      | Security concern that must be addressed before implementation            |

## Priority Definitions

| Priority     | Meaning                                                                      |
|--------------|------------------------------------------------------------------------------|
| **Critical** | Blocks development — MUST be resolved before stories are created             |
| **High**     | Significant impact — SHOULD be resolved before development starts            |
| **Medium**   | Should be addressed but won't block initial development                      |
| **Low**      | Nice to have — can be addressed in a future update or later in the iteration |

---

## General Notes

<!--
INSTRUCTION: Use this section for comments that don't fit in the table above —
overall impressions, cross-cutting concerns, or questions about the process itself.
-->

{Any general observations, cross-cutting concerns, or process-related feedback.}
