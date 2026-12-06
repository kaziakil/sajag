# Confidence and Uncertainty Framework

## Qualitative Confidence (`QualitativeConfidence`)
Instead of uncalibrated probabilities, `VerdictAssessment` reports:
- `strong_warning_signs` (`likely_scam`)
- `some_warning_signs` (`suspicious`)
- `no_major_warning_signs` (`no_red_flags_found`)
- `insufficient_information` (`cant_tell`)

## Future ML Calibration Readiness
Platt scaling, isotonic regression, ECE, and Brier score calibration are deferred until a labelled real-world dataset is available.
