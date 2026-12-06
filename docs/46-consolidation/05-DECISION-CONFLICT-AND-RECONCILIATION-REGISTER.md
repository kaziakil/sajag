# 05 — Decision Conflict and Reconciliation Register

| Conflict Area | Earlier / Conflicting Position | Authoritative Resolution | Status |
|---|---|---|---|
| **Naming** | Early working title `Shotorko` | **SAJAG (সজাগ)** everywhere | **Resolved** |
| **Verdicts** | Unrelated `Safe` / `Review` / `Refer` terms | Strict 4 verdicts (`Likely scam`, `Suspicious`, `No red flags found`, `Can't tell`) | **Resolved** |
| **ML in Prod** | Early assumptions of live BanglaBERT | Fail-safe disabled until >1,000 verified real samples (`DEC-008`) | **Resolved** |
| **URL Fetching** | Fetching arbitrary submitted URLs | Never fetch submitted URLs in normal analysis; SSRF/private IP blocked | **Resolved** |
| **Mobile Framework** | Native Kotlin vs Capacitor vs Expo | **React Native + Expo (`android-app/`)** with `withSajagShareIntent.js` | **Resolved** |
| **Timeline** | Original 3–4 month fixed schedule | Phased readiness gated by `DEC-012`, Phase B, pentest & legal review | **Reconciled** |
