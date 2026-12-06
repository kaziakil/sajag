# 13 — MVP Change Control Process (Prompt 56)

**Work Package:** `ST06-PH13-WP01`

1. **Scope Freeze Rule:** `v1.0.0-rc.1` is feature-frozen for MVP. Any new feature request is automatically routed to the post-launch backlog (`v1.0.1` / `v1.1.0`) unless required by a **P0/P1 security, privacy, legal, or pilot-blocking defect**.
2. **Change Request (CR) Criteria:** Any proposed change during Sprints 7–10 must document: (a) blocking defect or legal/security mandate, (b) impact on Sprints 7–10 timeline, and (c) regression test plan.
3. **Approval Authority:**
   - **P0/P1 Bugfix / Security Patch:** Tech Lead approves and merges with full regression pass.
   - **Scope Addition or Gate Waiver:** Requires explicit Founder + Tech Lead sign-off and update to `docs/01-governance/`.
4. **No Silent Gate Waivers:** No release gate (`G1`–`G4`) may be bypassed informally; any deferral must be logged as an explicit Decision (`DEC-xxx`) with a remediation deadline.
