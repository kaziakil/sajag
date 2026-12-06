# SAJAG (সজাগ) — Drizzle ORM Schema Implementation Specification

**Date:** 2026-12-06  
**Status:** Specification Only (Do **not** generate or run production migrations yet)

---

## 1. Planned `src/db/schema/` Layout
`identity.ts`, `analysis.ts`, `evidence.ts`, `reports.ts`, `intelligence.ts`, `moderation.ts`, `feedback.ts`, `consent.ts`, `models.ts`, `audit.ts`, and barrel `index.ts`.

## 2. Representative Drizzle Schema Examples (PostgreSQL)

```ts
// Representative specification — src/db/schema/analysis.ts
import { integer, pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const verdictEnum = pgEnum("verdict_type", [
  "likely_scam",
  "suspicious",
  "no_red_flags_found",
  "cant_tell",
]);

export const analysisRecords = pgTable("analysis_records", {
  id: uuid("id").defaultRandom().primaryKey(),
  inputType: text("input_type").notNull(), // 'message' | 'url'
  detectedLang: text("detected_lang").notNull(),
  verdict: verdictEnum("verdict").notNull(),
  latencyMs: integer("latency_ms").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});
```

```ts
// Representative specification — src/db/schema/intelligence.ts
import { index, pgEnum, pgTable, text, timestamp, uniqueIndex, uuid } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const indicatorStatusEnum = pgEnum("indicator_status", [
  "user_reported", "under_review", "corroborated", "verified", "disputed", "expired", "removed",
]);

export const threatIndicators = pgTable(
  "threat_indicators",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    indicatorType: text("indicator_type").notNull(), // 'url' | 'domain' | 'pattern'
    normalisedValue: text("normalised_value").notNull(),
    status: indicatorStatusEnum("status").default("user_reported").notNull(),
    lastReviewedAt: timestamp("last_reviewed_at", { withTimezone: true }),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [
    uniqueIndex("uq_indicator_type_val").on(t.indicatorType, t.normalisedValue),
    index("idx_verified_indicators").on(t.indicatorType, t.lastReviewedAt).where(sql`status = 'verified'`),
  ],
);
```
