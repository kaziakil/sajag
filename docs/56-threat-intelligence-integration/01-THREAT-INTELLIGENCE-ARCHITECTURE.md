# 01 — Threat Intelligence Architecture

**Work Package:** `ST06-PH22-WP01`  
**Location:** `src/server/intelligence/` & `src/app/api/v1/intelligence/`

Separates internal indicator storage/lifecycle (`catalog.ts`, `lifecycle.ts`, `service.ts`), privacy-preserving normalisation (`normalisation.ts`), public directory queries (`searchPublicIntelligence`, `getPublicIndicatorById`), correction workflows (`/api/v1/intelligence/correction`), and detection-time matching inside `runUnifiedDetectionFusion()`.
