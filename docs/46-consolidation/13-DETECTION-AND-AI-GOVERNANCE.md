# 13 — Detection and AI Governance

- Rules (`rules-1.0.0`), verified intelligence (`intel-1.0.0`), and fail-safe ML feed `fusion-1.0.0` to produce one of the 4 approved verdicts.
- Provenance required on all evidence; severity != reliability; duplicate signals are not double-counted; failures degrade to `Can't tell` (never clean verdicts); ML updates require regression testing and >1,000 consented real samples (`DEC-008`).
