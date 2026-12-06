# SAJAG (সজাগ) — Security Testing & Verification Plan

**Date:** 2026-12-06  
*(Do not run destructive tests against Production.)*

---

| Layer | Tests & Tools | Mandatory Release Gate |
| :--- | :--- | :--- |
| **Static (CI)** | `tsc --noEmit`, ESLint, `pnpm audit`, GitHub secret scan | Zero high/critical unmitigated findings |
| **Unit & API Security (Vitest)** | `TEST-SEC-01` (OTP/PIN redaction & zero log leak), `TEST-SEC-02` (SSRF/IP-literal/scheme block), `TEST-SEC-03` (rate limit & consent gate), `TEST-SEC-04` (public intel hides unverified/disputed), `TEST-SEC-05` (RBAC `401`/`403`), `TEST-ADV-01` (prompt injection) | **100% Pass (Gate A/B)** |
| **Dynamic & Headers (Preview)** | Verify CSP, HSTS, `no-store`, CSRF origin rejection, MFA enforcement | **Pass (Gate B/C)** |
| **External VAPT** | Independent penetration & SSRF audit before public launch | **Zero unresolved Crit/High (Gate G4 / C)** |
