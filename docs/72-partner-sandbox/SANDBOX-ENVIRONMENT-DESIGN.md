# Sandbox Environment Design — SAJAG

- **Environment Lock:** `registerSandboxPartner()` rejects any organization where `environment !== "sandbox"`.
- **Unmistakable Labeling:** All analysis responses (`/api/partner/v1/analyze/*`) and feed responses (`/api/partner/v1/intelligence/feed`) explicitly return `environment: "sandbox"` and `sandbox: true` / `synthetic: true`.
- **Non-Interference Guarantees:** Zero writes to production reports, zero real notifications, and zero rule/model mutations.
