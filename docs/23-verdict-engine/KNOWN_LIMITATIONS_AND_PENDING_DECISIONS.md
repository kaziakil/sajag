# Known Limitations and Pending Decisions

## Limitations
1. **Rule-Only Evidence Input (`DEC-051`):** Verdicts currently rely on `rules-1.0.0`; ML classifiers and external URL threat-intel feeds are not yet connected.
2. **Statistical Calibration Deferred:** Qualitative confidence is used until real-world labelled data supports ECE/Brier calibration.
3. **Database Persistence Gated on `DEC-012`:** Live `analysis_records` and `user_feedback` persistence require Neon PostgreSQL provisioning.
