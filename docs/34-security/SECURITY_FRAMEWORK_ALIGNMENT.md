# Security Framework Alignment

> Note: Used as engineering references only, not certification claims.

| Framework | Implemented Controls | Partially Implemented / Pending |
|---|---|---|
| **OWASP Top 10 & API Top 10** | Server-side RBAC & IDOR (`ownerUserId`), Zod input validation, SSRF IP/scheme blocking, safe error envelopes, security headers | Distributed Redis rate limiting (`DEC-012`) |
| **OWASP ASVS / MASVS** | `expo-secure-store` tokens, HTTPS-only remote APIs, `usesCleartextTraffic="false"`, `allowBackup="false"`, minimal Android permissions | Certificate pinning & live device dynamic testing |
| **NIST CSF / Privacy Framework** | Asset inventory, STRIDE threat model, PII redaction, unbundled consent, data export/deletion, tabletop IR | Live SIEM/APM alerting & counsel-verified legal sign-off |
