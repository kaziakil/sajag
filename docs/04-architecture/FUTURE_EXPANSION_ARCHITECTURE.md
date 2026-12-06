# SAJAG (সজাগ) — Future Expansion Architecture (Horizon 2 & 3)

**Date:** 2026-12-06  
*(Boundary design only — do not implement premature abstractions in MVP.)*

---

## Future Institutional Integration Architecture (Horizon 3)

```mermaid
flowchart LR
    Partners["Banks / MFS Providers / Telcos / CIRT"] -->|mTLS / API Key| PartnerGW["/api/partner/v1/ Gateway (Rate-Limited + Audit Logged)"]
    PartnerGW --> IntelSvc["Verified Threat-Intel Service (PII-Redacted Only)"]
    PartnerGW --> Webhook["Async Alert / Feed Sync (Inngest / Trigger.dev)"]
    IntelSvc --> Neon[("Neon PostgreSQL (Verified Public/Partner Views)")]
```

- **Horizon 2 Additions:** Android PWA `share_target` (or lightweight native Android wrapper), Stage B `scikit-learn` FastAPI worker, and legally cleared OCR / phone-number modules.
- **Horizon 3 Additions:** Separate `/api/partner/v1/` gateway aligned with **Bangladesh Bank Cybersecurity Framework v1.0**, DPA/SLAs, and commercial threat-intel feeds (Google Web Risk / Spamhaus).
