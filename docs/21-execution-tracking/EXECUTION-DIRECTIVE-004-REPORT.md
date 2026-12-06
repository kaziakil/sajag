# SAJAG — Execution Directive 004 Report
## Advanced Scam Detection, Intelligence & ML Integration

- **Execution Date:** `2026-12-07`
- **Previous Baseline:** `main` @ `1ce77d0` (`rules-1.0.0`, `fusion-1.0.0`)

## 1. Work Packages & Improvements Implemented
- **WP 1–3, 10 (Unicode Obfuscation & Multilingual Normalization):**
  - Updated [`src/server/preprocessing/unicode.ts`](../../src/server/preprocessing/unicode.ts) so `normaliseUnicodePreserveSignals()` strips adversarial zero-width spaces/BOMs (`\u200B`, `\uFEFF`, `\u2060`) *after* recording `anomalies.zeroWidthSpaceCount`, while preserving Bangla joiners (`\u200C`, `\u200D`) and NFC form.
  - Added `normaliseBengaliNumerals()` (`০-৯` -> `0-9`) for downstream digit normalization.
- **WP 2, 4, 8, 9 (Rule Engine & Bilingual Explanations):**
  - Added `MSG-SUP-OFFCHANNEL-001` in [`src/server/detection/rules-message.ts`](../../src/server/detection/rules-message.ts) to detect financial/MFS support claims directing users to personal WhatsApp/Telegram/Imo accounts, with full Bangla/English explanations and limitations.
  - Verified 4-verdict policy (`likely_scam`, `suspicious`, `no_red_flags_found`, `cant_tell`), educational-negation exclusion on legitimate MFS notices, and fail-safe disabled ML mode.
- **WP 5 (URL & SSRF Hardening):** Verified static URL parser (`src/server/url-processing/analyzer.ts`) performs zero outbound network requests, detects punycode/mixed-script IDNs, shorteners, and sensitive query parameters.
- **WP 6, 7, 10 (Dataset, ML Governance & Adversarial Suite):**
  - Created [`tests/unit/directive-004-detection.test.ts`](../../tests/unit/directive-004-detection.test.ts) testing zero-width OTP obfuscation, Bengali numeral normalization, unofficial-channel redirection, prompt-injection resilience, and legitimate MFS negative examples.
  - Production ML model training remains **deferred** until Stage B collects consented real-world Bangladeshi field data (`DEP-007`).

## 2. Verification Results (Observed `2026-12-07`)
- `pnpm format:check`: **Passed**
- `pnpm typecheck` (`tsc --noEmit`): **Passed** (`0` errors)
- `pnpm lint` (`eslint .`): **Passed** (`0` errors, `0` warnings)
- `pnpm test`: **Passed** (`38/38` files, `132/132` tests)
- `android-app` Vitest: **Passed** (`1/1` file, `5/5` tests)
- `pnpm audit --audit-level=high --prod`: **Passed** (`No known vulnerabilities found`)
- `pnpm build`: **Passed** (Next.js `16.5.0` Turbopack, `22/22` static pages)

## 3. Remaining Limitations & External Dependencies
- Live field Precision/Recall/FPR/FNR and supervised ML baseline training await `DEC-012` staging and Owner `Gate E` Stage B Closed Alpha (`DEP-007`).
- Live external URL reputation feeds remain deferred (`DEP-015`).

## 4. Recommended Next Implementation Assignment
Owner provisioning of `DEC-012` + `EX-01`, Stage A staging rehearsal + Neon restore drill, `EX-04`/`EX-05` closure, and `Gate E` Stage B Closed Alpha to gather consented field data.
