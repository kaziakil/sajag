# 22 — Known Limitations

**Work Package:** `ST06-PH21-WP01`

1. Only synthetic corpus (`ml/data/synthetic_scam_corpus.jsonl`) is available in the repository; no real-world consented training dataset has been ingested yet.
2. No ML model is approved for production (`getActiveProductionModel() === null`).
3. Multilingual transformer fine-tuning is deferred until sufficient human-annotated Bangla/Banglish data exists.
