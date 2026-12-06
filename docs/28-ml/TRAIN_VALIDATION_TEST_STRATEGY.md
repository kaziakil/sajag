# Train, Validation, and Test Strategy

## Split Design
Stratified split across languages and classes (`20` train, `8` validation, `8` held-out test) with SHA-256 deduplication checks confirming `0` overlap across splits (`ml/scripts/validate_dataset.py`).
