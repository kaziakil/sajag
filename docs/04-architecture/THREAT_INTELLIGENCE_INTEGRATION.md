# SAJAG (সজাগ) — Threat Intelligence & URL Integration Architecture

**Date:** 2026-12-06

---

## 1. Feed Licensing & Suitability Summary

| Feed | Commercial Use | MVP Role |
| :--- | :--- | :--- |
| **Official BD Allowlists** (`bb.org.bd`, `bkash.com`, `nagad.com.bd`, `gov.bd`) | Permitted | **Active MVP** — prevents false positives on official domains |
| **PhishTank** | Permitted "as-is" (no SLA/warranty) | **MVP Secondary Signal** (cached in Redis/DB, never sole verdict if stale) |
| **URLhaus (`abuse.ch`)** | Free fair-use; commercial requires Spamhaus sub | **R&D / Non-commercial MVP only**; license upgrade before H3 |
| **OpenPhish Community** | **Strictly Non-Commercial** | **Exclude from commercial path** |
| **Google Safe Browsing vs Web Risk** | Safe Browsing **non-commercial only**; Web Risk commercial | **Exclude Safe Browsing from commercial H3**; budget **Web Risk** for H3 |

---

## 2. MVP URL Strategy: Reputation-First + Strict SSRF Isolation

- **MVP Default (Reputation-First Static Analysis):** Lexical/structural URL parsing, Punycode/homoglyph check, lookalike domain distance against BD brand allowlists, `.apk`/shortener flagging, and cached threat-intel lookup—**zero outbound HTTP fetch to untrusted targets**.
- **Isolated Live Fetcher (Optional / Stage 5+ Only):** If live redirect/title inspection is enabled, it **must** run in an isolated external worker (separate from Vercel/Neon) that:
  1. Resolves DNS and blocks RFC1918 private, loopback (`127.0.0.0/8`), link-local (`169.254.0.0/16` cloud metadata), and reserved IPv6 ranges.
  2. Re-validates resolved IPs on **every** HTTP redirect (max 3 redirects) to block DNS rebinding.
  3. Enforces 3s connect timeout, 5s total timeout, 512 KB max response size, and **never** executes HTML/JS.
