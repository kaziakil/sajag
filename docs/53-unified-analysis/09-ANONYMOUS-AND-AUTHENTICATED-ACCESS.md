# 09 — Anonymous and Authenticated Access

**Work Package:** `ST06-PH19-WP01`

Anonymous citizens can run message and URL checks without login. Result retrieval (`/api/v1/results/{id}`) and status (`/api/v1/analysis/{id}/status`) require unguessable UUIDv4 identifiers (`uuidSchema`) and expose only minimal non-PII verdict metadata (`inputType`, `detectedLang`, `verdict`, `latencyMs`, `createdAt`). Authenticated user dashboard routes enforce Better Auth session ownership.
