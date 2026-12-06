# Explainability and Evidence Integration

## Boundary
ML outputs (`MlClassificationResponse`) provide `model_id`, `model_version`, `feature_version`, `predicted_class`, `predicted_category`, and `status` only. They never invent user-facing explanations or bypass `assessVerdict`.
