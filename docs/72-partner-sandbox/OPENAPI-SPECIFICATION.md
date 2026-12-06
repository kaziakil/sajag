# OpenAPI Specification (Implemented Sandbox v1) — SAJAG

```yaml
openapi: 3.1.0
info:
  title: SAJAG Partner Sandbox API
  version: 1.0.0-sandbox
paths:
  /api/partner/v1/analyze/message:
    post:
      summary: Analyze suspicious message (Sandbox)
      security: [{ BearerAuth: [] }]
      responses:
        "200": { description: Sandbox assessment returned }
        "400": { description: VALIDATION_ERROR }
        "401": { description: AUTHENTICATION_ERROR }
        "403": { description: AUTHORISATION_ERROR }
        "429": { description: RATE_LIMITED }
  /api/partner/v1/analyze/url:
    post:
      summary: Analyze suspicious URL (Sandbox)
      security: [{ BearerAuth: [] }]
  /api/partner/v1/results/{id}:
    get:
      summary: Retrieve partner-owned sandbox result
      security: [{ BearerAuth: [] }]
  /api/partner/v1/usage:
    get:
      summary: Retrieve partner sandbox usage & quota
      security: [{ BearerAuth: [] }]
  /api/partner/v1/intelligence/feed:
    get:
      summary: Retrieve synthetic sandbox threat-intelligence feed
      security: [{ BearerAuth: [] }]
```
