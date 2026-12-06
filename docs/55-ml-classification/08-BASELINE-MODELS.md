# 08 — Baseline Models

**Work Package:** `ST06-PH21-WP01`  
**Implementation:** `ml/scripts/train_and_evaluate.py` & `src/server/ml/registry.ts`

Evaluates lightweight, interpretable baselines (TF-IDF + Logistic Regression, Linear SVM `sajag-tfidf-svm`, Multinomial Naive Bayes) on identical splits. Raw decision scores are never treated as calibrated probabilities or exposed to end users.
