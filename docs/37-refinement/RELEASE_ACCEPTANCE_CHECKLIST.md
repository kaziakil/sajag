# Release Acceptance Checklist

| Criterion | Status | Evidence |
|---|---|---|
| Core workflows & 4-verdict invariants | **Passed** | `103/103` web Vitest, `5/5` Android Vitest, `12/12` Playwright |
| Independent holdout evaluation | **Passed** | `tests/unit/release-candidate-benchmark.test.ts` (`0` FP) |
| Security headers, RBAC, IDOR, SSRF & PII | **Passed** | `tests/unit/security-hardening.test.ts`, `pnpm audit` (`0` CVEs) |
| Deployment & CI/CD pipeline | **Configured** | `vercel.json`, `ci.yml`, `release.yml`, `/api/v1/status` |
| External infra (`DEC-012`), APK, Phase B human pilot, pentest & counsel review | **Pending** | Required before public launch |
