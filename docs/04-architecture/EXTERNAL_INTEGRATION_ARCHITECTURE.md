# SAJAG (সজাগ) — External Integration Architecture

**Date:** 2026-12-06  
*(Do not activate paid services or send real user data externally without owner approval and privacy review.)*

| Integration | Provider | Purpose & Data Exchanged | Commercial / Licensing Terms | Failure Behaviour | MVP? |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **Database** | Neon PostgreSQL | Reports, verified intel, audit logs (no raw checks) | Free tier → Pro | Rules-only check still works; reports return `503` | **Yes** |
| **Cache & Rate Limit** | Upstash Redis | IP rate limits, PhishTank snapshot cache | Free tier → Pay-as-you-go | Fail-safe fallback limits + `Can't tell` on uncached intel | **Yes** |
| **URL Intel (Free)** | PhishTank | Cached phishing URL feed | Permitted "as-is" (no warranty) | Degrade to `Can't tell` if stale/unavailable | **Yes (Cached)** |
| **URL Intel (Non-Comm)** | Google Safe Browsing / OpenPhish | **Prohibited in commercial H3** | **Non-commercial only** (requires **Google Web Risk** / paid tier for commercial) | Excluded from commercial path | **No (H3 Web Risk)** |
| **VirusTotal** | VirusTotal Public API | **Prohibited as commercial scanning backend** | Non-commercial / strict TOS | **Excluded** | **No** |
| **Email** | Resend | Admin MFA / verification / appeal notices | Free tier → Paid | Retry / queue; non-blocking for checks | **Phase 3** |
| **Monitoring** | Sentry | PII-scrubbed error digests | Free tier → Team | Non-blocking | **Yes (Pilot+)** |
| **ML Worker** | External FastAPI | Redacted text features → ML score | Self-hosted container | Fall back to Stage A rules | **Stage B (Post-MVP)** |
