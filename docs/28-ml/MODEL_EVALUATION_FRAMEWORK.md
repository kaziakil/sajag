# Model Evaluation Framework

## Metrics & False-Positive Control
Tracks Accuracy, Precision, Recall, F1, Confusion Matrix (`TP`, `FP`, `TN`, `FN`), Brier score, per-language accuracy, and inference latency (`avg_infer_ms`). All 3 baselines produced `FP = 2` on 8 legitimate eval controls, proving they are NOT ready to override SAJAG's conservative rule engine.
