# SAJAG (সজাগ) — Bangladesh Security & Privacy Control Mapping

**Date:** 2026-12-06  
*(Technical controls support compliance readiness; **qualified Bangladesh legal counsel verification is still required**.)*

| Legal / Regulatory Instrument | Key Requirement | SAJAG Technical / Governance Control | Counsel Check Needed? |
| :--- | :--- | :--- | :---: |
| **Personal Data Protection Act, 2026** (Act No. 63 of 2026) | Lawful consent, minimisation, sensitive-data security, breach & cross-border rules | Zero raw retention, in-memory OTP/PIN redaction, separate opt-in consent, TLS/encryption, IR plan | **Yes (Gate B)** |
| **Cyber Security Act, 2026** (Act No. 81 of 2026) | Unauthorised access prevention, digital evidence & CERT alignment | Admin MFA/RBAC, immutable `audit_logs`, SSRF prevention | **Yes (Gate B)** |
| **Defamation / Consumers' Right Protection Act, 2009** | No false/misleading claims or unverified public accusations | No `"Safe"` verdict, `user_reported` non-public, immediate `disputed` hide & appeal | **Yes (Gate B/C)** |
| **Bangladesh Bank Cybersecurity Framework v1.0** (BRPD Cir. 02, Mar 29, 2026; deadline **Dec 31, 2026**) | Third-party/outsourcing vendor security, VAPT, access control, reporting (for regulated Banks/MFSPs) | Independent VAPT (`Gate G4`), DPA/SLA, NIST/ISO-aligned controls for Horizon 3 `Gate D` | **Yes (Gate D / H3)** |
