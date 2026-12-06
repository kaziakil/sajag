# SAJAG (সজাগ) — High-Level System Architecture

**Date:** 2026-12-06

---

## Five-Layer Architecture

```mermaid
flowchart TB
    subgraph LayerA["Layer A: Client Applications"]
        Web["Responsive Next.js PWA (Bangla / English, WCAG 2.2 AA)"]
        FutureClient["Future: Android Share Target / Institutional Portals"]
    end

    subgraph LayerB["Layer B: Application & API Layer (Vercel)"]
        Routes["Next.js App Router & /api/v1/ Route Handlers"]
        Guard["Zod Validation + Upstash Rate Limiter + Better Auth RBAC"]
    end

    subgraph LayerC["Layer C: Core Business Services (Modular Monolith)"]
        Anl["Analysis & Normalisation"]
        Det["Detection & Verdict Engine"]
        Exp["Explanation & Guidance"]
        RepMod["Reporting, Moderation & Threat Intel"]
    end

    subgraph LayerD["Layer D: Managed Data Layer"]
        DB["Neon PostgreSQL (Drizzle ORM)"]
        Redis["Upstash Redis"]
    end

    subgraph LayerE["Layer E: External & Intelligence Services"]
        Intel["PhishTank / Allowlists"]
        ML["Stage B+: External FastAPI ML / Isolated URL Worker"]
        Obs["Sentry (PII-Scrubbed) / Resend / Analytics"]
    end

    LayerA --> LayerB --> LayerC --> LayerD
    LayerC --> LayerE
```
