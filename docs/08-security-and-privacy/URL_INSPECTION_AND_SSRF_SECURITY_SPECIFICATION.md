# SAJAG (সজাগ) — URL Inspection & SSRF Security Specification

**Date:** 2026-12-06

---

## 1. MVP Mode: Non-Fetching Reputation-First
- **Zero Server-Side Browsing in MVP:** Parse URLs safely, convert IDNs to Punycode, block non-`http(s)` schemes and private/loopback/link-local IP literals (`127.0.0.0/8`, `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `169.254.0.0/16`, `::1`, `fc00::/7`), and check BD allowlists + cached PhishTank.

## 2. Mandatory Controls If Live Fetching Is Approved Later
Any future live URL inspection **must** run in an isolated external worker (`Boundary 4`) with:
- Zero access to Neon DB, Upstash, or Vercel secrets.
- DNS resolution check + **re-validation on every HTTP redirect** (max 3 redirects) to defeat DNS rebinding.
- Hard 3s connect timeout, 5s total timeout, 512 KB response-size cap, and **zero** JS/file execution.
- Fallback to `Can't tell` whenever the isolated worker or reputation feed is unavailable.
