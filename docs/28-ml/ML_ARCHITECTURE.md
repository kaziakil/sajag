# ML Architecture — SAJAG

## Overview
SAJAG's ML layer (`ml/`, `src/server/ml/`, `POST /api/internal/ml/classify`) complements—never replaces—the rule-based engine (`rules-1.0.0`) and 4-tier verdict engine (`policy-1.0.0`). Inference runs behind a fail-safe service boundary (`classifyWithMlService`) designed for an external FastAPI/Cloud Run container (`DEC-008`), keeping Vercel functions lightweight and stateless.
