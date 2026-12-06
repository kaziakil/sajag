# Independent Security Assessment Preparation

## 1. Ready Assessment Package
- Architecture & STRIDE threat model (`SECURITY_ARCHITECTURE_REVIEW.md`, `THREAT_MODEL.md`, `THREAT_REGISTER.md`).
- Asset & data inventory (`ASSET_AND_DATA_INVENTORY.md`).
- API, RBAC, and Android security specifications (`API_SECURITY_HARDENING.md`, `AUTHORISATION_AND_RBAC_HARDENING.md`, `ANDROID_SECURITY_HARDENING.md`).
- Defect & remediation history (`docs/33-quality-assurance/DEFECT_REGISTER.md`, `VULNERABILITY_AND_REMEDIATION_REGISTER.md`).

## 2. External Assessor Scope
An independent penetration test has **not** yet been conducted. Before public launch, engage an external assessor to test:
1. Web & API penetration testing (auth, IDOR, SSRF, rate limits).
2. Android `.apk` dynamic & static analysis (MASVS).
3. Staging infrastructure & Neon/Upstash/Vercel IAM review.
