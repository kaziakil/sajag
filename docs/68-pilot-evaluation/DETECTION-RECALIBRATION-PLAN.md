# Detection Recalibration Plan — SAJAG

## 1. Baseline Preservation
- **Preserved Baseline:** `rules-1.0.0`, `fusion-1.0.0` (`31/31` detection/verdict tests passing).
- **ML Retraining Decision:** **DEFERRED.** No consented real-world pilot corpus exists yet; training on synthetic data alone or unconsented inputs is prohibited.

## 2. Controlled Recalibration Trigger (Post-Stage B)
Once Stage B generates annotated field errors:
1. Capture failing/ambiguous case into an isolated holdout regression test (redacted of all PII).
2. Propose rule/fusion/lexicon update in an isolated branch.
3. Run before-and-after stratified comparison (`BN`, `Banglish`, `EN`, `Mixed`) ensuring zero regression on legitimate MFS/bank notifications.
4. Obtain owner/lead approval before bumping `ruleEngineVersion` or `fusionPolicyVersion`.
