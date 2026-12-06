# 11 — MVP Release Gates (Prompt 56)

**Work Package:** `ST06-PH13-WP01`

| Gate | Sprint | Mandatory Pass Criteria | Approver |
|---|---|---|---|
| **Gate G1: Staging Live** | Sprint 7 | `DEC-012` provisioned; Drizzle migrations applied; `/api/health` = `200`; Flows 1–4 pass on live staging URL; Upstash rate limiting verified. | Tech Lead |
| **Gate G2: Mobile & Security Kickoff** | Sprint 8 | EAS preview `.apk` built; physical Android Share-to-Check (Flow 5) verified; external pentest started against staging. | Tech Lead + Mobile Lead |
| **Gate G3: Pilot, Legal & Security Clear** | Sprint 9 | Zero open Critical/High pentest findings; Bangladesh legal counsel sign-off memo received; Phase B pilot (`n = 20–50`) completed with calibrated verdict thresholds. | Founder + Security Lead |
| **Gate G4: Public Launch Go/No-Go** | Sprint 10 | `v1.0.0` production deploy verified; DNS/TLS active; SRE alert routing tested; `0` P0/P1 defects; Day-1 rollback plan rehearsed. | Launch Commander |
