# File Upload Security Review — SAJAG (`v1.0.0-rc.1`)

## 1. Current MVP Posture: Disabled by Design
- **Status:** **Implemented and verified (Disabled)**.
- File attachments and screenshot uploads are **not enabled** in `v1.0.0-rc.1` public message checking, URL checking, or scam reporting routes.
- Disabling arbitrary binary/image uploads in RC1 eliminates stored malware distribution, polyglot file upload, EXIF GPS/PII leakage, and image-parser RCE attack surfaces prior to external staging (`DEC-012`).

## 2. Pre-Requisites Before Enabling Uploads in Future Releases (Post-RC1)
If screenshot evidence upload is introduced in Stage 7+:
1. Enforce strict server-side magic-byte verification (PNG/JPEG/WebP only; reject SVG/HTML/PDF executables).
2. Strip all EXIF/metadata on upload before object storage persistence.
3. Store files in an isolated, non-executable object bucket (`Content-Disposition: attachment`, separate origin) with signed short-lived URLs.
4. Enforce malware scanning and strict per-user/per-IP upload quotas.
