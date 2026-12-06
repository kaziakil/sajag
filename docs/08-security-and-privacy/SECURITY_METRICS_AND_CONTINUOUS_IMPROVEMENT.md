# SAJAG (সজাগ) — Security Metrics & Continuous Improvement

**Date:** 2026-12-06  
*(Zero personal data collected in security metrics; reviewed monthly & ahead of Gates B/C/D.)*

| Metric | Target / Guardrail | Cadence |
| :--- | :--- | :--- |
| Open Critical / High Vulnerabilities | **0** unresolved at Pilot/Launch | Weekly / Pre-release |
| Dependency & Secret-Scan Findings | **0** leaked secrets; High CVEs patched ≤ 7d | Every PR (CI) |
| Admin MFA Coverage | **100%** of `super_admin`/`moderator`/`intel_reviewer` | Monthly |
| Security Test Pass Rate (`TEST-SEC-01..05`) | **100%** pass on every PR | Every PR (CI) |
| Rate-Limit & `401`/`403` Spike Monitoring | Alert on sustained anomaly | Continuous (Sentry/Redis) |
