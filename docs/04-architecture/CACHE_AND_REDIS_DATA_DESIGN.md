# SAJAG (সজাগ) — Cache & Redis Data Design (Upstash)

**Date:** 2026-12-06  
**Rule:** PostgreSQL is the sole authoritative store. Never store private analysis results or long-term records exclusively in Redis.

| Key Pattern | Purpose | TTL | Sensitivity | Failure Behaviour |
| :--- | :--- | :---: | :--- | :--- |
| `rl:analyze:{ip_hash}` | Rate limiting (`/api/v1/analyze/*`) | 60s | Internal | Fail-closed or strict fallback limit |
| `rl:report:{ip_hash}` | Anti-spam throttling (`/api/v1/reports`) | 3600s | Internal | Reject or degrade cleanly |
| `intel:phishtank:domain:{hash}` | Cached PhishTank domain/URL snapshot | 6–12h | Public | Fall back to DB or `Can't tell` |
| `intel:verified:{type}:{norm}` | Short-lived cache of `verified` indicators | 5m | Public | Invalidate immediately on `disputed` / `removed` |
| `ctrl:killswitch:{feature}` | Emergency disable (e.g., live URL worker) | Manual | Internal | Default safe (`disabled`) |
