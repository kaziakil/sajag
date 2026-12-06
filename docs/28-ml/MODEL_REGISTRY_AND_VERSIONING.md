# Model Registry and Versioning

## Registry (`src/server/ml/registry.ts`)
Tracks `sajag-tfidf-svm`, `sajag-tfidf-lr`, and `sajag-tfidf-nb` (`0.1.0-exp`, `approvalStatus: "pending_review"`, `deploymentStatus: "evaluated"`). `promoteMlModel` blocks promoting unapproved models into `staging` or `production` (`403`).
