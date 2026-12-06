# Baseline Model Implementation

## Reproducible Baselines (`ml/scripts/train_and_evaluate.py`, `seed=42`)
Implemented three pure-Python baselines over word + character (3–4 gram) TF-IDF features (`vocab_size = 2,233`):
1. `tfidf_linear_svm`: `Accuracy = 0.7500`, `Precision = 0.7500`, `Recall = 0.7500`, `F1 = 0.7500`, `Brier = 0.1951` (`TP=6, FP=2, TN=6, FN=2`).
2. `tfidf_logistic_regression`: `Accuracy = 0.6875`, `Precision = 0.7143`, `Recall = 0.6250`, `F1 = 0.6667`, `Brier = 0.1577`.
3. `tfidf_naive_bayes`: `Accuracy = 0.6875`, `Precision = 0.7143`, `Recall = 0.6250`, `F1 = 0.6667`, `Brier = 0.2880`.
