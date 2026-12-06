# 09 — Detection Effectiveness Evaluation

- Evaluates Precision, Recall, Macro F1, FPR, FNR, and confusion matrices separately by language (`bangla`, `banglish`, `english`, `mixed`) and scam category on adjudicated, deduplicated, leak-free holdout datasets.
- Never relies on raw accuracy on imbalanced datasets or claims production-grade generalisation from small synthetic sets (`ds-0.1.0-synthetic`).
