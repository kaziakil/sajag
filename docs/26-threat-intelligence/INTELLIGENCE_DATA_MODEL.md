# Intelligence Data Model

## Schema Alignment (`src/db/schema/intelligence.ts`)
Aligns with `intel_sources`, `threat_indicators` (`indicatorStatusEnum`, unique `(indicatorType, normalisedValue)`, `expiresAt` index), and `InternalIndicatorRecord` / `PublicIntelligenceItem` domain projections.
