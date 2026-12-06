# ML Model Refinement

## 1. Decision: Retain Fail-Safe Rule Baseline for RC
Per Section 8 (*"If data is insufficient, retain the existing rule-based baseline and document the limitations"*):
- Current ML dataset (`ds-0.1.0-synthetic`, `20` train / `16` eval) is too small for promoting a production ML classifier (`tfidf_linear_svm` F1 `0.75`).
- No unapproved ML model was promoted; ML remains fail-safe and advisory until >1,000 consented, independently annotated real-world samples are available (`DEC-008`).
