# 02 — Canonical Indicator Schema

**Work Package:** `ST06-PH22-WP01`  
**Implementation:** [src/server/intelligence/types.ts](../../src/server/intelligence/types.ts)

`InternalIndicatorRecord` tracks `id`, `indicatorType`, `normalisedValue`, `category`, `sourceReliability`, lifecycle state, `firstObservedAt`, `lastVerifiedAt`, `publishedAt`, `expiresAt`, `policyVersion` (`INTELLIGENCE_POLICY_VERSION`), and bilingual public summaries (`titleBn`/`titleEn`, `summaryBn`/`summaryEn`).
