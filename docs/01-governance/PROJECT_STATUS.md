# SAJAG (সজাগ) — Project Status Tracker

**Last Updated:** 2026-12-06

---

## Current Position

- **Current Stage:** Stage 1 — Project Initiation and Governance
- **Current Phase:** Phase 1.1 — Master Foundation Setup (Prompt 01)
- **Active Gate:** Stage 1 Foundation Review (preceding Stage 2 / Gate G0)

---

## Work Package Status

### Completed Work Packages
| ID | Title | Stage | Notes |
| :--- | :--- | :--- | :--- |
| **WP-1.1** | Environment Inspection & Assessment | Stage 1 | Workspace inspected; confirmed greenfield directory, Node v24.11.1, pnpm 12.11.2, Python 3.14.6, Git 2.54.0, gh 2.106.0; Vercel CLI not installed globally. |
| **WP-1.2** | Documentation Architecture & Core Governance Docs | Stage 1 | Created `docs/` hierarchy and all 8 core foundation documents + Vercel deployment strategy. |
| **WP-1.3** | Git Initialisation & Baseline Commit | Stage 1 | Initialised local `main` branch with `.gitignore` and `README.md`. |

### In-Progress Work Packages
- None (awaiting Project Owner review of Stage 1 deliverables).

### Pending Work Packages (Upcoming)
| ID | Title | Stage | Dependencies |
| :--- | :--- | :--- | :--- |
| **WP-2.1** | Bangladesh Scam Taxonomy & Linguistic Corpus Research | Stage 2 | Owner approval of Stage 1 |
| **WP-2.2** | User Workflow & Moment-of-Decision Validation | Stage 2 | Owner approval of Stage 1 |
| **WP-2.3** | Legal, Regulatory & Privacy Scoping | Stage 2 | Owner approval of Stage 1 |
| **WP-2.4** | Technical Compatibility Spikes (Better Auth, Neon, Upstash, ML Hosting) | Stage 2 | Owner approval of Stage 1 |

---

## Blockers

- **No technical blockers** for Stage 1 completion.
- **Stage Transition Gate:** Work on Stage 2 must not begin until the Project Owner reviews and approves Stage 1 deliverables.

---

## Decisions Awaiting Owner Approval / Input

1. **Stage 1 Sign-Off:** Approval of the documentation structure, governance framework, roadmap, and initial registers.
2. **DEC-012 (GitHub & Vercel Setup):** Confirm whether to create a remote GitHub repository under `kaziakil` (private vs public) and when to provision the Vercel project / install Vercel CLI.
3. **DEC-006 to DEC-011:** Scheduled for investigation/resolution during Stages 2–4 (see [DECISION_LOG.md](DECISION_LOG.md)).

---

## Next Recommended Assignment

**Stage 2 — Research and Validation (Gate G0 Preparation):**
- Refine Bangladesh-specific scam taxonomy and Bangla/Banglish/English message patterns.
- Validate user-checking and reporting workflows.
- Scope local legal/privacy requirements and verify provider compatibility (Better Auth, Neon region, Upstash, external ML/URL-isolation hosting).
