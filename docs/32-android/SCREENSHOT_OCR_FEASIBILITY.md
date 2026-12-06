# Screenshot and Image Input — Feasibility Evaluation

## 1. Technical & Linguistic Assessment
- **Bangla & Mixed-Script OCR:** Standard on-device ML Kit Latin OCR fails on Bengali (`Noto Sans Bengali` / complex conjuncts). Reliable Bangla+English mixed OCR requires either bundled Tesseract `ben+eng` traineddata (~15–25 MB APK bloat) or server-side vision/OCR APIs.
- **Screenshot Quality Risks:** WhatsApp/Messenger compression, dark-mode crops, and overlapping chat bubbles frequently corrupt phone numbers, URLs, and MFS transaction IDs.
- **Privacy & Cost Risks:** Uploading full screenshots risks exposing bystanders' profile photos, phone numbers, and chat history.

## 2. Recommendation (Deferred Post-MVP)
Screenshot OCR is **not included in MVP** and is not an MVP release blocker. If pursued later, it must:
1. Require explicit user confirmation after image preview.
2. Require user review and editing of extracted OCR text before analysis.
3. Never retain uploaded screenshots after text extraction.
