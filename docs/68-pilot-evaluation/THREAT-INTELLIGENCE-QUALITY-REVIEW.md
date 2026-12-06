# Threat Intelligence Quality Review — SAJAG

## 1. Governance & Provenance Posture (`src/server/intelligence/`)
- Public intelligence records track provenance, verification status, freshness/expiration, and revocation (`retracted`).
- Role separation (`tests/unit/auth-rbac.test.ts`) ensures `moderator` can verify (`indicators:verify`) while only `admin` can publish (`indicators:publish`).
- **Gap:** Live external reputation feed reliability, stale-indicator decay under real traffic, and public correction turnaround remain **unmeasured** pending `DEC-012` and Stage B.
