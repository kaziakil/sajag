# 15 — Robustness and Security

**Work Package:** `ST06-PH21-WP01`

Protects against data poisoning by requiring provenance-tracked, human-reviewed data before training, enforcing bearer/admin auth on `POST /api/internal/ml/classify` (`401` on unauthenticated calls), and omitting raw message bodies from logs.
