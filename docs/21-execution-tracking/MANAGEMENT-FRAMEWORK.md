# SAJAG — Risk, Issue, Dependency & Decision Management Framework (`Version: 1.0`)

- **Canonical Directory:** `docs/21-execution-tracking/`
- **Integrated With:** [`MASTER-EXECUTION-TRACKER.md`](./MASTER-EXECUTION-TRACKER.md), [`PROMPT-EXECUTION-LOG.md`](./PROMPT-EXECUTION-LOG.md), [`WORK-PACKAGE-REGISTER.md`](./WORK-PACKAGE-REGISTER.md), [`PROJECT-ACCEPTANCE-AND-QUALITY-CHECKLIST.md`](./PROJECT-ACCEPTANCE-AND-QUALITY-CHECKLIST.md), and [`docs/01-governance/`](../01-governance/)

## Operating Rules
1. **Single Source of Truth:** One canonical register per category (`RISK-REGISTER.md`, `ISSUE-REGISTER.md`, `DEPENDENCY-REGISTER.md`, `DECISION-REGISTER.md`, `MANAGEMENT-REVIEW-LOG.md`) with unique `RISK-###`, `ISSUE-###`, `DEP-###`, `DEC-###`, and `MR-###` IDs.
2. **Evidence-Based & Early Escalation:** Immediately escalate any P0 security, privacy, false-reassurance, or unverified-publication risk to the Project Owner.
3. **Decision Classes:** **Class A** (Owner approval required: scope, verdict policy, retention, production infra/deploy, partnerships, spend), **Class B** (Agent reversible implementation within approved scope), **Class C** (Specialist legal/security/validation review).
4. **Closure Discipline:** Issues close only after regression verification; materialized risks spawn linked `ISSUE-###` records.
