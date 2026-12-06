# Calibration and Uncertainty

## Brier Scores & Probability Policy
Measured Brier scores on 16 eval samples: `0.1577` (LR), `0.1951` (Linear SVM), `0.2880` (Naive Bayes). Internal scores are never exposed publicly as scam probabilities, and unavailable/failed ML inference returns `disabled`/`unavailable` rather than `no_red_flags_found`.
