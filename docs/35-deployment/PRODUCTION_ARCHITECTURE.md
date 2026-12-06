# Production Architecture

```text
[Web Browser / Android App (Expo RN)]
                 │ HTTPS (TLS 1.3)
                 ▼
       [Vercel Edge & Serverless (sin1 - Singapore)]
       ├── Next.js App Router & APIs (/api/v1/*)
       ├── Detection + Rule + Fusion + Intel Engines
       └── Auth Boundary (Better Auth)
          │                    │
          ▼                    ▼
  [Neon PostgreSQL]     [Upstash Redis]
  (Drizzle ORM, PITR)   (Rate Limit & Ephemeral Cache)
```

## Design Principles
- Modular monolith on Vercel (`sin1` Singapore region for low latency to Bangladesh) avoiding premature microservices.
- Stateless serverless functions (`maxDuration: 15s`), zero local filesystem reliance for durable data, and strict `Cache-Control: no-store` on private/API routes.
