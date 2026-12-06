# Offline and Network Reliability

## 1. Public-Only Offline Cache (`src/core/storage/offline-cache.ts`)
`writePublicOfflineCache` strictly enforces `public:` namespaced keys (`public:alerts`, `public:awareness`) with `cachedAt` and `isCachedOfflineData: true` flags. Raw message checks and sensitive user inputs are never cached offline.

## 2. Online-Only Operations & Safe Retries
New checks, URL scans, report submissions, and account syncs require connectivity, use `Idempotency-Key` headers to prevent duplicate submissions, and surface clear Bangla/English offline or timeout errors.
