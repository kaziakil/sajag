# SAJAG (সজাগ) — Technology Stack & Architecture Baseline

This document records the approved baseline technology stack for SAJAG, the purpose of each component, mandatory Vercel architectural principles, and open technical decisions. **Do not substitute approved technologies without a concrete technical reason and Project Owner approval.**

---

## 1. Approved Baseline Stack

### Frontend
| Technology | Purpose |
| :--- | :--- |
| **Next.js (App Router)** | Primary full-stack React framework optimised for Vercel, supporting Server Components, Route Handlers, and edge/serverless deployment. |
| **React** | UI component model. |
| **TypeScript (strict mode)** | End-to-end type safety across UI, API contracts, validation, and database queries. |
| **Tailwind CSS** | Utility-first styling for consistent, mobile-first responsive layouts. |
| **shadcn/ui & Radix UI** | Accessible, composable UI primitives (WCAG 2.2 AA foundation). |
| **Motion for React** | Purposeful, restrained animations and state transitions. |
| **Lucide React** | Consistent, lightweight icon set. |

### Backend (Modular Monolith)
| Technology | Purpose |
| :--- | :--- |
| **Next.js Route Handlers** | REST-style API endpoints with documented contracts. |
| **Server Components & Server Actions** | Server-first data fetching and secure form/action mutations where appropriate. |
| **TypeScript Service Layer** | Domain logic (detection orchestration, reporting, moderation) cleanly separated from HTTP/UI layers. |
| **Zod** | Runtime schema validation for all API inputs, environment variables, and external payloads. |

> **Architectural Rule:** Start as a **modular monolith**. Avoid premature microservices.

### Database & Caching
| Technology | Purpose |
| :--- | :--- |
| **Neon PostgreSQL** | Serverless managed relational database for threat intelligence, moderated reports, audit logs, and auth/admin data. |
| **Drizzle ORM** | Type-safe SQL schema, queries, and version-controlled migrations. |
| **Upstash Redis** | Serverless Redis for rate limiting, abuse protection, short-lived state, and safe non-personalised caching. |

### Authentication & Email
| Technology | Purpose |
| :--- | :--- |
| **Better Auth** | Authentication and Role-Based Access Control (RBAC) for moderators/admins and optional user accounts *(subject to Stage 2 compatibility verification)*. |
| **Resend** | Transactional email delivery where required (e.g., admin alerts, verification, appeals). |

> **Access Rule:** Do **not** require an account merely to perform a basic scam check unless a validated product requirement justifies it.

### AI & Machine Learning
| Technology | Purpose |
| :--- | :--- |
| **Python** | Core ML experimentation, evaluation, and inference runtime. |
| **scikit-learn** | Initial measurable baseline ML classifiers (e.g., TF-IDF + linear/tree baselines). |
| **Hugging Face Transformers** | Evaluation of multilingual / Bangla-capable transformer models. |
| **FastAPI** | Dedicated external inference service for heavy ML workloads (and/or isolated URL inspection) outside Vercel Functions. |
| **Vercel AI SDK** | Optional language-model integration *only* for auxiliary tasks (e.g., grounded explanation formatting), never for verdict generation. |

#### Initial Detection Strategy Priority
1. **Deterministic detection rules** (patterns, known MFS/OTP lures, structural heuristics)
2. **Evidence-based threat-intelligence matching** (moderated domains, phones, signatures)
3. **Measurable baseline ML classifier**
4. **Carefully evaluated multilingual models**

> **Strict AI Guardrails:** Do not train an LLM from scratch. Never allow an LLM to independently determine scam verdicts or invent supporting evidence.

### Testing & Quality Assurance
| Technology | Purpose |
| :--- | :--- |
| **Vitest** | Fast unit and integration testing for TypeScript services and rules. |
| **React Testing Library** | Component and UI interaction testing. |
| **Playwright** | End-to-end browser testing across desktop and mobile viewports. |
| **axe-core** | Automated WCAG 2.2 AA accessibility checks. |
| **Lighthouse CI** | Automated performance, accessibility, and Core Web Vitals regression gates. |

### Monitoring & Analytics
| Technology | Purpose |
| :--- | :--- |
| **Sentry** | Error tracking and performance monitoring (with strict PII scrubbing). |
| **Vercel Analytics & Speed Insights** | Privacy-friendly traffic and real-user Core Web Vitals monitoring. |
| **PostHog** | Product analytics *(subject to privacy review, consent, and configuration)*. |

### Deployment, Storage & Background Processing
| Technology | Purpose |
| :--- | :--- |
| **Vercel + GitHub + GitHub Actions** | Version control, CI checks, and Development / Preview / Production deployments. |
| **Vercel Cron** | Lightweight scheduled maintenance tasks. |
| **Vercel Blob or Cloudflare R2** | Object storage *only if* required in later stages. |
| **Inngest or Trigger.dev** | Reliable background workflows, retries, and long-running jobs *only when* request-response execution is insufficient. |

### Typography
- **Latin:** `Geist Sans` or `Inter`
- **Bengali:** `Noto Sans Bengali` or `Hind Siliguri`
- **Monospace:** `Geist Mono`
- **Requirement:** Verify Bengali conjunct rendering, mixed-script (Bangla + Latin) line-height/alignment, and readability across mobile and desktop devices.

---

## 2. Mandatory Vercel & Security Architecture Principles

1. Use Next.js as the primary application framework.
2. Prefer Server Components by default; use Client Components only where interactivity requires them.
3. Keep server-only secrets and privileged operations strictly outside client bundles.
4. Design application functions to be stateless.
5. Do not rely on persistent local filesystem storage.
6. Use managed databases and storage services.
7. Keep database connections and application functions geographically close where practical.
8. Never cache personalised or submission-specific analysis results publicly.
9. Apply strict cache-control policies to sensitive or user-specific content.
10. Offload tasks exceeding ordinary request-response limits to asynchronous workflows.
11. **Isolate URL inspection** from internal application infrastructure: enforce SSRF protection, DNS/IP validation (blocking private/loopback/link-local ranges), strict redirect limits, response-size limits, and strict timeouts.
12. Implement rate limiting and abuse protection (Upstash Redis).
13. Separate environment variables and configurations across Development, Preview, and Production.
14. Ensure database migrations are version-controlled, reviewed, and safe.
15. Maintain documented rollback and recovery procedures.
16. Verify provider compatibility, pricing, and limits before adopting any service feature.

---

## 3. Unresolved Technical Decisions (Tracked in `DECISION_LOG.md`)

- **DEC-006:** Better Auth compatibility with Next.js App Router, Drizzle ORM, and Neon PostgreSQL.
- **DEC-007:** Final typography pairing (`Geist Sans` vs `Inter`; `Noto Sans Bengali` vs `Hind Siliguri`).
- **DEC-008:** Managed hosting platform for external FastAPI ML inference & isolated URL inspection.
- **DEC-009:** PostHog privacy review and consent configuration.
- **DEC-010:** Vercel Blob vs Cloudflare R2; Inngest vs Trigger.dev (when needed).
- **DEC-011:** Optimal Vercel + Neon cloud region pairing for Bangladesh latency.
