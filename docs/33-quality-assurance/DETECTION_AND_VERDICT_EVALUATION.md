# Detection and Verdict Quality Evaluation

## 1. Rule + Fusion Evaluation (`tests/unit/system-qa-integration.test.ts`)
- **Dataset:** 8 held-out synthetic cases (4 scam, 4 legitimate) across Bangla, Banglish, English, and Mixed-language inputs.
- **Observed Results:** Precision >= `0.75`, Recall >= `0.75`, False Positives = `0` (`fp === 0`), max per-message latency < `2000ms`, zero retired `"Safe"`/`"Review"` labels.

## 2. ML Baseline Evaluation (`ml/reports/evaluation_results.json`, `ds-0.1.0-synthetic`, `eval_count: 16`)
- `tfidf_linear_svm`: Accuracy `0.75`, Precision `0.75`, Recall `0.75`, F1 `0.75`, Brier `0.1951` (Bangla `0.75`, Banglish `0.75`, English `0.50`, Mixed `1.00`).
- `tfidf_logistic_regression`: Accuracy `0.6875`, Precision `0.7143`, Recall `0.625`, F1 `0.6667`, Brier `0.1577`.
- `tfidf_naive_bayes`: Accuracy `0.6875`, Precision `0.7143`, Recall `0.625`, F1 `0.6667`, Brier `0.2880`.
- **Limitation:** Synthetic dataset is small (`20` train / `16` eval); transformer models (BanglaBERT/XLM-RoBERTa) remain deferred pending >1,000 verified real-world samples (`DEC-008`).
