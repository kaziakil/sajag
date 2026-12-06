# 08 — Partner Security and Access Control

- Scoped credential authentication (`401` on missing/revoked/expired tokens), least-privilege scope enforcement (`403`), and strict cross-partner isolation (`listPartnerContributionsForOrg`).
- Verified in `tests/unit/ecosystem-partner.test.ts`.
- Production partner credentials must use hashed secrets, short rotation windows, and per-partner Redis rate limits (`DEC-012`).
