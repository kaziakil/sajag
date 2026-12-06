# Verdict Orchestration

## Single Decision Point (`assessVerdict`)
Receives `fused.fusedDetection` and `fused.analysisStatus`, emitting one of the four approved public verdicts (`likely_scam`, `suspicious`, `no_red_flags_found`, `cant_tell`) with zero retired labels or scalar scam percentages.
