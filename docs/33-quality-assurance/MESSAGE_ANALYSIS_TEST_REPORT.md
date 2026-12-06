# Message Analysis Test Report

## 1. Executed Test Coverage
- **Unit & Integration:** `tests/unit/preprocessing.test.ts` (5 tests), `tests/unit/rule-engine.test.ts`, `tests/unit/message-check.test.ts`, `tests/unit/analysis-orchestrator.test.ts` (8 tests), `tests/unit/system-qa-integration.test.ts` (3 tests).
- **Playwright E2E:** Verified `/check/message` UI rendering, `axe-core` compliance, and `POST /api/v1/analyze/message` returning `200` with `likely_scam`/`suspicious` on Bangla OTP/PIN solicitation.

## 2. Policy Checks
- Legitimate Bangla, Banglish, English, and mixed-language messages produced `0` false positives in the evaluation suite.
- Sensitive tokens (OTPs/PINs) are redacted before persistence and logging.
