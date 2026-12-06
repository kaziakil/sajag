# Launch Risk Register

| ID | Risk | Likelihood | Impact | Mitigation | Owner | Status |
|---|---|---|---|---|---|---|
| **LNK-01** | Public misinterprets `No red flags found` as guaranteed safety | High | High | Clear Bangla/English disclaimers + onboarding comprehension check | Product Owner | **Mitigated in UI; Beta validation pending** |
| **LNK-02** | Coordinated false-report poisoning | Medium | Critical | Unverified reports isolated; separation of duties; Upstash rate limits (`DEC-012`) | Moderation / Tech Lead | **Partially Mitigated (`DEC-012`)** |
| **LNK-03** | Impersonation of SAJAG / fake support accounts | Medium | High | Official domain/social links only; explicit "never asks for OTP/money" banner | Comms Lead | **Controlled** |
| **LNK-04** | Infrastructure outage or viral cost spike | Medium | Medium | Upstash rate limiting (`DEC-012`), `maxDuration: 15`, cost alerts | Ops Monitor | **Pending `DEC-012`** |
| **LNK-05** | Legal/regulatory gap under 2025 Ordinances | Medium | High | Qualified Bangladesh counsel review prior to public launch | Product Owner | **Open Blocker** |
