# SAJAG (সজাগ) — Non-Functional Requirements

**Date:** 2026-12-06

| ID | Category | Measurable Target | Validation Method | Release Blocker? |
| :--- | :--- | :--- | :--- | :---: |
| **NFR-PRF-01** | Performance | LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1; Lighthouse Perf ≥ 90 | Lighthouse CI on Preview builds | **Yes (Gate C)** |
| **NFR-PRF-02** | API Latency | Stage A rules+allowlist `/api/v1/analyze/*`: p50 ≤ 150ms, p95 ≤ 400ms | Load & integration tests | **Yes (Gate B)** |
| **NFR-REL-01** | Availability & Degradation | Graceful fallback to `Can't tell` if external intel times out; zero crashes on DB loss during check | Fault-injection tests | **Yes (Gate B)** |
| **NFR-SEC-01** | Security | Zod validation, Upstash rate limit, `Cache-Control: no-store`, admin MFA, zero raw logs | VAPT / SSRF audit (`Gate G4`) | **Yes (Gate B/C)** |
| **NFR-PRV-01** | Privacy | Zero raw submission retention for basic checks; 100% OTP/PIN masking in-memory | Automated redaction tests | **Yes (Gate B)** |
| **NFR-A11-01** | Accessibility | WCAG 2.2 AA (`axe-core` ≥ 95, keyboard nav, ≥ 4.5:1 contrast, clean Bengali conjuncts) | `axe-core` + manual Android/desktop check | **Yes (Gate C)** |
| **NFR-LNG-01** | Language | Bangla UI default + English toggle; handles Bangla, Banglish, English & mixed-script inputs | Disaggregated eval suite | **Yes (Gate B)** |
| **NFR-MNT-01** | Maintainability | TypeScript `strict: true`, ESLint, Vitest/Playwright CI gates, versioned `/api/v1/` | GitHub Actions CI | **Yes (Gate A)** |
