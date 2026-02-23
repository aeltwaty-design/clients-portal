# WalaPlus Rebuild — Iteration Process

This document defines the streamlined process for each iteration of the WalaPlus rebuild. It applies to all three applications (Admin Portal, Client Portal, Mobile App) with minor variations noted.

---

## Overview

Each iteration covers a defined scope (one or more modules/features) and produces:
1. Refined HTML prototypes (or Figma designs for mobile)
2. A feature PRD
3. Implementation-ready user stories

The process is designed to minimize back-and-forth, standardize outputs, and leverage Cursor automation at every step.

---

## Iteration Steps

### Step 1: Define Scope

**Who**: Product Owner
**Output**: A list of screens/modules to cover in this iteration

- Identify which module(s) from PRD-00's Feature Map to work on
- List the specific screens from PRD-00's Screen Inventory
- Note any dependencies on modules from previous iterations

### Step 2: Refine Designs

**Who**: Product Owner + Cursor
**Output**: Final HTML prototypes (or Figma designs for mobile)

For web portals:
- Review and refine HTML prototype files in `walaplus-html/`
- Ensure all UI states are represented (default, empty, error, loading, validation)
- Use feature flag panels to show different states within the same HTML file
- Include both Arabic and English text

For mobile:
- Review and refine Figma designs
- Export key screens as images for Cursor reference

### Step 3: Structured Q&A with Cursor

**Who**: Product Owner + Cursor
**Output**: Complete business context for PRD generation

**How to trigger**: Open a new Cursor chat and say:

> "I want to create a PRD for {Module Name}. The HTML prototypes are in `walaplus-html/{folder}/`. Please review them and ask me clarifying questions."

Cursor will (following the `prd-generation` rule):
1. Read the HTML prototypes silently
2. Read PRD-00 and existing PRDs for context
3. Present ALL questions in one organized message, grouped by category
4. You answer by question number
5. Cursor may ask ONE follow-up round (maximum 2 rounds total)

**Tips for faster Q&A**:
- Answer with specifics (exact numbers, exact error messages, exact rules)
- If a rule already exists in PRD-00, say "same as PRD-00" — Cursor will reference it
- If you're unsure, say "use reasonable default and flag as assumption"

### Step 4: Generate PRD + Consistency Check

**Who**: Cursor (automated)
**Output**: Complete feature PRD in `docs/PRD-XX-{Feature-Name}.md`

After the Q&A, say:

> "Generate the PRD now."

Cursor will:
1. Generate the full PRD using the template
2. Run a self-consistency check (terminology, IDs, cross-references, completeness)
3. Present the PRD with any assumptions flagged

### Step 5: Product Owner Review

**Who**: Product Owner
**Output**: Approved or revised PRD

Review the PRD for:
- Business accuracy (do the rules match your intent?)
- Completeness (are all screens and flows covered?)
- Assumptions (do you agree with flagged assumptions?)

If changes are needed, describe them to Cursor in the same chat. Cursor will update the PRD and re-run the consistency check.

### Step 6: Team Review

**Who**: Technical, QC, Security, and Data teams
**Output**: Review comments file

Share the PRD (the `.md` file) with all reviewing teams. Each team uses the structured review template:

> `docs/templates/TEMPLATE-Review-Comments.md`

Each team saves their feedback as:
> `Review-{PRD-ID}-{Team}-{Date}.md` (e.g., `Review-PRD-03-QC-2026-02-20.md`)

### Step 7: Process Review Feedback

**Who**: Product Owner + Cursor
**Output**: Updated PRD + updated HTML prototypes (if needed)

Open a new Cursor chat and say:

> "Process the review comments in {path-to-review-file}. The PRD is {path-to-prd}."

Cursor will (following the `review-processing` rule):
1. Read and categorize each comment
2. Assess impact (which sections, which files, cascade effects)
3. Present a change plan table
4. Wait for your approval
5. Apply approved changes to PRD and HTML files
6. Update the PRD's Revision History
7. Run a post-change consistency check

If multiple teams submitted feedback, process them in order: Security → Technical → QC → Data.

Repeat this step if teams have additional rounds of feedback.

### Step 8: Generate User Stories

**Who**: Product Owner + Cursor
**Output**: User story files in `docs/User-stories/EPIC-XXX-{Name}/`

Once the PRD is finalized, say:

> "Break PRD-XX into user stories."

Cursor will (following the `user-story-generation` rule):
1. Read the PRD and story template
2. Propose a story breakdown table (story boundaries, scope, complexity)
3. Wait for your approval
4. Generate each story file
5. Verify complete coverage (every use case and screen covered)

### Step 9: Add to JIRA

**Who**: Product Owner / Scrum Master
**Output**: JIRA tickets

Transfer the user stories from the markdown files to JIRA. Each story's Definition of Done checklist becomes the JIRA ticket's acceptance criteria.

### Step 10: Post-Iteration Retrospective (Update Rules & Shared Knowledge)

**Who**: Product Owner + Cursor
**Output**: Updated rules and templates

After completing an iteration, review what was learned and update the system so the next iteration is smoother. Open a Cursor chat and say:

> "Let's do a post-iteration retrospective. We just completed {Module Name}. Review what we produced and suggest updates to our rules and shared knowledge."

#### What to Check

| Check | Where to Update | Example |
|-------|----------------|---------|
| **New terminology** discovered during Q&A | `shared/cursor-rules/shared-context.mdc` → Glossary | Added "Reward Request" as a distinct entity from "Offer" |
| **New business rules** that are cross-cutting | `shared/cursor-rules/shared-context.mdc` → Cross-Cutting Rules | "All file uploads must be virus-scanned before processing" |
| **Project-specific rules** learned | `.cursor/rules/project-context.mdc` (in the relevant workspace) | Admin Portal has a 50-item limit on bulk select |
| **Q&A questions that were missed** in the first round | `shared/cursor-rules/prd-generation.mdc` → Q&A Categories | Add "What are the export formats?" to the Data & Validation category |
| **Consistency issues** found during review | `shared/cursor-rules/consistency-check.mdc` → Add new checklist item | "Verify all bulk operations reference PRD-00 file size limits" |
| **Template sections** that needed adjustment | `shared/templates/TEMPLATE-*.md` | Added a "Bulk Operations" section to the feature PRD template |
| **Review feedback patterns** — same type of comment keeps coming from the same team | `shared/cursor-rules/prd-generation.mdc` → Add to Q&A checklist so it's addressed proactively | Security team always asks about rate limiting → add to Security Q&A category |

#### How to Apply Updates

1. **Shared updates** (affect all three projects):
   - Edit the source file in `WalaPlus Rebuild/shared/`
   - Run `./shared/sync.sh` to push changes to all workspaces

2. **Project-specific updates** (affect one project):
   - Edit the file directly in that workspace's `.cursor/rules/project-context.mdc`
   - Do NOT run sync (it won't touch project-specific files)

3. **After syncing**, verify by opening Cursor in each workspace and checking that the rules load correctly.

---

## Quick Reference: What to Say to Cursor

| Goal | Prompt |
|------|--------|
| Start a new PRD | "I want to create a PRD for {Module}. The HTML prototypes are in `walaplus-html/{folder}/`. Review them and ask me clarifying questions." |
| Generate the PRD | "Generate the PRD now." |
| Run consistency check | "Run a consistency check on PRD-XX against PRD-00 and all existing PRDs." |
| Process review comments | "Process the review comments in {file}. The PRD is {file}." |
| Break into stories | "Break PRD-XX into user stories." |
| Update after feedback | "Update PRD-XX based on these changes: {description}" |
| Post-iteration retro | "Let's do a post-iteration retrospective. We just completed {Module}. Suggest updates to our rules." |

---

## File Structure

### Shared (Single Source of Truth)

```
WalaPlus Rebuild/shared/
├── cursor-rules/                        ← Shared Cursor rules (source of truth)
│   ├── shared-context.mdc               ← Entity hierarchy, glossary, cross-cutting rules
│   ├── prd-generation.mdc               ← PRD workflow + Q&A checklist
│   ├── user-story-generation.mdc        ← Story breakdown rules
│   ├── review-processing.mdc            ← Review feedback workflow
│   └── consistency-check.mdc            ← Cross-PRD validation
├── templates/                           ← Shared document templates
│   ├── TEMPLATE-PRD-00-Generic.md
│   ├── TEMPLATE-PRD-Feature.md
│   ├── TEMPLATE-Story.md
│   └── TEMPLATE-Review-Comments.md
├── PROCESS.md                           ← This file (synced to all workspaces)
└── sync.sh                              ← Sync script → pushes to all workspaces
```

### Per Workspace

```
{workspace}/
├── .cursor/rules/
│   ├── shared-context.mdc               ← SYNCED from shared/ (do not edit here)
│   ├── prd-generation.mdc               ← SYNCED from shared/ (do not edit here)
│   ├── user-story-generation.mdc        ← SYNCED from shared/ (do not edit here)
│   ├── review-processing.mdc            ← SYNCED from shared/ (do not edit here)
│   ├── consistency-check.mdc            ← SYNCED from shared/ (do not edit here)
│   ├── project-context.mdc              ← LOCAL (project-specific — not synced)
│   └── html-prototype.mdc / figma-designs.mdc  ← LOCAL (platform-specific)
├── docs/
│   ├── PRD-00-Generic-*.md              ← System-level PRD
│   ├── PRD-XX-*.md                      ← Feature PRDs
│   ├── PROCESS.md                       ← SYNCED from shared/
│   ├── templates/                       ← SYNCED from shared/
│   └── User-stories/ or stories/        ← User stories
└── walaplus-html/ or Figma (external)   ← Design reference
```

### What's Shared vs Local

| File | Shared? | Why |
|------|---------|-----|
| `shared-context.mdc` | Yes | Entity hierarchy, glossary, business rules are the same across all apps |
| `prd-generation.mdc` | Yes | The PRD workflow is the same everywhere |
| `user-story-generation.mdc` | Yes | Story format is the same everywhere |
| `review-processing.mdc` | Yes | Review workflow is the same everywhere |
| `consistency-check.mdc` | Yes | Validation rules are the same everywhere |
| All templates | Yes | Document structure is the same everywhere |
| `PROCESS.md` | Yes | The iteration process is the same everywhere |
| `project-context.mdc` | **No** | Module map, tech stack, screen inventory differ per app |
| `html-prototype.mdc` | **No** | Only applies to web portals (Admin + Client) |
| `figma-designs.mdc` | **No** | Only applies to mobile app |

---

## Managing Shared Rules

### Sync Workflow

```bash
# From the WalaPlus Rebuild root:
cd shared/

# Sync to all three workspaces:
./sync.sh

# Or sync to a specific workspace:
./sync.sh admin    # Admin Portal only
./sync.sh client   # Client Portal only
./sync.sh mobile   # Mobile App only
```

### When to Sync

Run `sync.sh` after:
- Editing any file in `shared/cursor-rules/` or `shared/templates/`
- Completing a post-iteration retrospective that updated shared rules
- Adding new templates to `shared/templates/`

### Rules for Editing

- **Shared files**: ALWAYS edit the source in `shared/`, then run `sync.sh`. Never edit the synced copies in workspaces directly — they'll be overwritten on next sync.
- **Local files** (`project-context.mdc`, `html-prototype.mdc`, `figma-designs.mdc`): Edit directly in the workspace. `sync.sh` will never touch them.
