# Launch Strategy (`ST06-PH04-WP01`)

## 1. Mission & Core Promise
SAJAG (সজাগ) is a Bangladesh-focused, Bangla-first scam detection, verification, awareness, and threat-intelligence platform built around one clear promise:

> **"Before you send money or share a code, check it here."** (`"টাকা পাঠানোর বা গোপন কোড দেওয়ার আগে এখানে যাচাই করুন।"`)

## 2. Recommended Launch Model: **Web-First Gradual Rollout -> Android Staged Release**
- **Rationale:** Web deployment on Vercel (`sin1`) enables rapid iteration, instant hotfixes, and low friction via browser links across Messenger/WhatsApp/SMS, while Android Play Store distribution requires EAS `.apk`/`.aab` signing, physical-device Share-to-Check QA, and Play Console Data Safety review.
- **Gate:** No public launch occurs until `DEC-012` staging/production infrastructure, Phase B validation, external penetration test, and Bangladesh legal counsel review are signed off by the project owner.
