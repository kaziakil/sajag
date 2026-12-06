# SAJAG (সজাগ) — Security Architecture & Trust Boundaries

**Date:** 2026-12-06  
*(Complements `SAJAG_SECURITY_THREAT_MODEL.md` and `APPLICATION_SECURITY_REQUIREMENTS.md`.)*

---

## Security Trust-Boundary Diagram

```mermaid
flowchart LR
    subgraph TB1["Boundary 1: Untrusted Client"]
        Browser["User Browser / Untrusted Text & URLs"]
    end
    subgraph TB2["Boundary 2: Vercel Edge & Next.js API"]
        API["Zod Validation + Upstash Rate Limit + CSP"]
        Redactor["In-Memory OTP/PIN Redactor"]
    end
    subgraph TB3["Boundary 3: Privileged Data & Admin"]
        Admin["/admin (Better Auth + Mandatory MFA + RBAC)"]
        Neon[("Neon PostgreSQL (TLS + Least Privilege)")]
    end
    subgraph TB4["Boundary 4: Isolated External Compute (Stage B+ / Optional)"]
        Worker["Isolated Python ML / URL Worker (No DB/Secret Access)"]
    end

    TB1 -->|HTTPS| TB2
    TB2 -->|Redacted Features| TB4
    TB2 -->|Parameterised Drizzle| TB3
    Admin -->|MFA + Audit Log| TB3
```

- **SSRF Isolation Rule:** MVP uses reputation-first static URL checks; any future live URL fetching executes strictly inside `Boundary 4` with zero access to Neon DB, Vercel secrets, private/loopback/metadata IPs (`169.254.169.254`), and re-validates DNS on every redirect.
