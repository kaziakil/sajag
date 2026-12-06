import { sql } from "drizzle-orm";
import {
  index,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

export const indicatorStatusEnum = pgEnum("indicator_status", [
  "user_reported",
  "under_review",
  "corroborated",
  "verified",
  "disputed",
  "expired",
  "removed",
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
    index("idx_verified_indicators")
      .on(t.indicatorType, t.lastReviewedAt)
      .where(sql`status = 'verified'`),
  ],
);
