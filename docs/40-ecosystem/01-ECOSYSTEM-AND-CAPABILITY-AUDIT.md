# 01 — Ecosystem and Capability Audit (`ST06-PH06-WP01`)

## 1. Existing SAJAG Capabilities
- **Implemented:** Public intelligence directory (`/intelligence`, `GET /api/v1/intelligence`), indicator verification & separate-duty publication (`src/server/intelligence/`), correction/appeal workflow (`/intelligence/correction`), public awareness API (`/api/v1/awareness`), and synthetic Partner Sandbox (`src/server/ecosystem/partner-sandbox.ts`).
- **Proposed / Pending Approval:** Live partner production credentials, institutional partner dashboard, and external STIX/TAXII adapters.

## 2. Critical Ecosystem Assessment: ScamCheck (`scamcheck.gov.bd`) & BGD e-GOV CIRT (`cirt.gov.bd`)
- **ScamCheck (`scamcheck.gov.bd`):** Official Bangladesh government-backed utility offering AI-assisted link/email/message checking, a centralised database of reported scams (fake jobs, MFS fraud, investment traps), and citizen reporting.
- **BGD e-GOV CIRT (`cirt.gov.bd`):** National computer incident response team under BCC, ICT Division, handling cyber incidents, advisories, phishing/malware warnings, and imposter-fraud notices.
- **SAJAG's Complementary Position (Hypothesis to Validate):** SAJAG must **not** position itself as a replacement for ScamCheck or BGD e-GOV CIRT. Instead, SAJAG can complement the ecosystem via Bangla/Banglish message-pattern analysis, Android Share-to-Check UX, transparent 4-verdict evidence explanations, and future interoperable APIs if approved.
