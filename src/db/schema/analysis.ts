import { integer, pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const verdictEnum = pgEnum("verdict_type", [
  "likely_scam",
  "suspicious",
  "no_red_flags_found",
  "cant_tell",
]);

/**
 * Ephemeral metadata record for checks. Never stores raw submitted text or PII.
 */
export const analysisRecords = pgTable("analysis_records", {
  id: uuid("id").defaultRandom().primaryKey(),
  inputType: text("input_type").notNull(), // 'message' | 'url'
  detectedLang: text("detected_lang").notNull(),
  verdict: verdictEnum("verdict").notNull(),
  modelVersion: text("model_version").notNull(),
  latencyMs: integer("latency_ms").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});
