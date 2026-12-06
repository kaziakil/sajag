# 21 — Deployment and Operations

**Work Package:** `ST06-PH21-WP01`

Production deployment runs with ML safely disabled (`getActiveProductionModel() === null`) until an owner-approved, real-data-evaluated model passes Gate criteria. Zero heavy model training or unapproved external LLM inference runs inside Vercel request handlers.
