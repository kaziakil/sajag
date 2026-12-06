# Detection Baseline and Reassessment

## 1. Preserved Baseline Versions
- **Rule Engine:** `rules-1.0.0`
- **Fusion Policy:** `fusion-1.0.0`
- **Intelligence Engine:** `intel-1.0.0`
- **ML Registry:** TF-IDF baselines (`ds-0.1.0-synthetic`), fail-safe disabled unless explicitly approved.

## 2. Reassessment Findings
Across `28` total synthetic evaluation samples (`8` QA + `10` Phase A + `10` Independent Holdout):
- **False Positives:** `0` across all `14` legitimate Bangla, Banglish, English, Mixed, and URL controls.
- **False Negatives:** `<= 1` across `14` scam samples; all approved 4-verdict invariants preserved.
