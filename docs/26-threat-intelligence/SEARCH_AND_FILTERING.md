# Search and Filtering

## `GET /api/v1/intelligence`
Server-side filtering by `q`, `category`, `type`, and `page`. Strictly filters `status === "published"` and `isIndicatorActive(rec, now)` so internal candidates, expired indicators, and revoked indicators never appear.
