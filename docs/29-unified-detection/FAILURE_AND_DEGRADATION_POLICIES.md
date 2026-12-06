# Failure and Degradation Policies

## Component Isolation
- Rule engine failure -> `componentStatus.rules = "failed"`, `analysisStatus = "failed"` -> `cant_tell` (never `no_red_flags_found`).
- ML disabled/unavailable -> `componentStatus.ml = "disabled" | "unavailable"`, rule + intel evidence still evaluated cleanly.
- Intel lookup error -> `componentStatus.intelligence = "unavailable"`.
