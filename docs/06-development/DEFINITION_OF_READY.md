# SAJAG (সজাগ) — Definition of Ready (DoR)

**Date:** 2026-12-06

A backlog task (`TASK-XXX-NNN`) may enter active implementation **only** when all 7 criteria are met:
1. **Clear Objective:** Linked to a specific `FR-*`, `NFR-*`, and `US-*` ID.
2. **Documented Behaviour:** Normal, alternative, and error states are specified.
3. **Dependencies Identified:** All blocking technical, data, or legal dependencies are resolved or mocked safely.
4. **Testable Acceptance Criteria:** Observable Given–When–Then `AC-*` items exist.
5. **Contracts & Designs Ready:** Relevant `/api/v1/` schema and screen interaction specs are available.
6. **Privacy & Security Checked:** Applicable `BR-PRV-*` / `TEST-SEC-*` controls are understood.
7. **Approvals Obtained:** Required owner gate (`G0`, `G1`, `G2`, etc.) is signed off.
