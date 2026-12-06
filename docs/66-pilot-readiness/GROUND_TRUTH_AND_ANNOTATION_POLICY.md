# Ground Truth and Annotation Policy — SAJAG

## 1. Reference Label Taxonomy
1. `confirmed_scam` — Authoritative evidence or verified threat-intelligence match.
2. `strongly_supported_suspicious` — Clear deceptive patterns/impersonation signals without single-source confirmation.
3. `legitimate` — Verified legitimate institutional/personal communication.
4. `insufficient_evidence` — Ambiguous cases that must **not** be forced into binary scam/safe labels.

## 2. Ethical Dataset Rules
- Never use unconsented private user messages as evaluation fixtures.
- Resolve annotator disagreements via two-reviewer adjudication + documented rationale.
- Keep synthetic holdout sets (`tests/unit/release-candidate-benchmark.test.ts`) isolated from rule-tuning development sets.
