# Threat Register

| ID | Threat | Component | Likelihood | Impact | Risk | Existing Controls | Proposed / Remaining Mitigation | Status |
|---|---|---|---|---|---|---|---|---|
| **THR-01** | Cross-user IDOR on history/reports/export | `/api/v1/dashboard/*` | Medium | High | High | Strict `ownerUserId === session.userId` checks (`403`) | Continuous regression tests (`user-dashboard.test.ts`) | **Verified** |
| **THR-02** | SSRF via submitted URLs | `/api/v1/analyze/url` | High | High | High | No outbound fetch in normal analysis; private/local IP & scheme blocking | Isolate any future worker fetchers in egress-restricted sandbox | **Verified** |
| **THR-03** | Coordinated false-report intelligence poisoning | `/api/v1/reports`, `/intelligence` | High | Critical | Critical | Candidates never auto-publish; separation of duties | Rate-limiting via Upstash Redis (`DEC-012`) | **Partially Mitigated** |
| **THR-04** | Sensitive OTP/PIN leakage in logs/cache | Preprocessing & APIs | Medium | Critical | High | `pii-redactor.ts`, `Cache-Control: no-store`, Android `public:` cache | Enforce log scrubbing in production APM | **Verified** |
| **THR-05** | Distributed API abuse without Redis | Public APIs | High | Medium | Medium | Payload size limits, Zod validation | Provision Upstash Redis (`DEC-012`) | **Pending DEC-012** |
| **THR-06** | Cleartext / MITM on Android | `android-app/` | Low | High | Medium | `assertHttpsApiUrl`, `usesCleartextTraffic="false"` | Pin production TLS / Play Integrity if threat model escalates | **Verified** |
