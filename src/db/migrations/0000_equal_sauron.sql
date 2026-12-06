CREATE TYPE "public"."verdict_type" AS ENUM('likely_scam', 'suspicious', 'no_red_flags_found', 'cant_tell');--> statement-breakpoint
CREATE TYPE "public"."indicator_status" AS ENUM('user_reported', 'under_review', 'corroborated', 'verified', 'disputed', 'expired', 'removed');--> statement-breakpoint
CREATE TABLE "analysis_records" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"input_type" text NOT NULL,
	"detected_lang" text NOT NULL,
	"verdict" "verdict_type" NOT NULL,
	"model_version" text NOT NULL,
	"latency_ms" integer NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "threat_indicators" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"indicator_type" text NOT NULL,
	"normalised_value" text NOT NULL,
	"status" "indicator_status" DEFAULT 'user_reported' NOT NULL,
	"last_reviewed_at" timestamp with time zone,
	"expires_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "audit_logs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"actor_id" text NOT NULL,
	"actor_role" text NOT NULL,
	"action" text NOT NULL,
	"target_type" text NOT NULL,
	"target_id" text NOT NULL,
	"reason_code" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX "uq_indicator_type_val" ON "threat_indicators" USING btree ("indicator_type","normalised_value");--> statement-breakpoint
CREATE INDEX "idx_verified_indicators" ON "threat_indicators" USING btree ("indicator_type","last_reviewed_at") WHERE status = 'verified';