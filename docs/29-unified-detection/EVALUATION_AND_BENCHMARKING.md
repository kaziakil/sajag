# Evaluation and Benchmarking

## Comparative Findings
- **Rules Only / Rules + Verified Intel:** `18/18` suspicious synthetic samples flagged, `11/11` negative controls clean (`0` false reassurance), with `ThreatIntelligenceService` matching `bkash-verify.example.com` while ignoring expired/revoked entries.
- **ML Baselines (`ds-0.1.0-synthetic`):** `tfidf_linear_svm` achieved `F1 = 0.7500` (`FP = 2`) and remains disabled in production (`DEC-054`).
