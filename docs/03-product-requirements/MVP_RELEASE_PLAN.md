# SAJAG (সজাগ) — Phased MVP Release Plan

**Date:** 2026-12-06  
*(No fixed calendar dates are promised until Stage 2 field/legal dependencies and Stage 4 engineering estimates are locked.)*

| Phase | Scope & Deliverables | Dependencies & Exit Criteria | Gate |
| :--- | :--- | :--- | :---: |
| **Phase 0: Validation & Definition** | Research (Prompts 04–11), PRD (Prompt 12), Field Validation (`EXP-A/B/C`), Tech Spikes (`DEC-006/008/011`) | Owner sign-off on PRD & `Act No. 63` legal review plan | **Gate G0 / G1** |
| **Phase 1: MVP Foundation** | Brand/UX prototype, Drizzle schema/migrations, Neon + Upstash setup, CI/CD & Vercel Preview | Design system & accessibility targets verified | **Gate G2** |
| **Phase 2: Core Checker** | Message & static URL checking, 4-verdict `reason_code` UI, recovery help, feedback widget | Unit/adversarial/E2E tests pass; zero `"Safe"` labels | **Gate G3 (Alpha)** |
| **Phase 3: Reporting & Intelligence** | Consent-gated reporting, Better Auth RBAC+MFA moderation queue, optional verified domain index | Legal counsel sign-off (`Gate B`); PII redaction verified | **Gate G3+** |
| **Phase 4: Closed Pilot** | Controlled university/community cohort; measure comprehension & false positives | Pilot error analysis & usability targets met | **Gate G4 (Security/QA)** |
| **Phase 5: Public MVP** | Independent VAPT/SSRF audit, Lighthouse CI (Perf ≥ 90, A11y ≥ 95), Privacy/Appeal live | Full Gate C compliance & owner sign-off | **Gate G5 (Launch)** |
| **Phase 6: Post-MVP Expansion** | PWA Web Share Target, Stage B `scikit-learn` ML, evaluated OCR/phone intel | Real-world evaluation corpus & legal clearance | Owner Review |
| **Phase 7: Institutional Readiness** | B2B API, DPA/SLA, BB Cybersecurity Framework v1.0 vendor controls | Validated B2B demand (`EXP-E/F`) | **Gate D** |
