# 08 — Provider Adapter Architecture

**Work Package:** `ST06-PH22-WP01`

Detection fusion (`src/server/fusion/engine.ts`) isolates threat-intelligence lookup behind `ThreatIntelligenceService`, distinguishing `matched`, `no_match`, and `unavailable` states so future approved external adapters can plug in with timeouts, rate limits, and graceful degradation without breaking analysis.
