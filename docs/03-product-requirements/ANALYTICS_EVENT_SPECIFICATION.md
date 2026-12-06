# SAJAG (সজাগ) — Analytics Event Specification

**Date:** 2026-12-06  
**Strict Rule:** Never include raw message text, URLs with query tokens, OTPs, PINs, or personal identifiers in any analytics event.

| Event Name | Trigger | Allowed Properties (No PII) | Sensitivity & Consent |
| :--- | :--- | :--- | :--- |
| `homepage_viewed` | `/` loads | `ui_lang` (`bn`\|`en`), `device_class` | Low (first-party aggregate) |
| `message_check_started` | User submits message | `char_bucket` (`10-100`\|`101-500`\|`500+`), `ui_lang` | Low |
| `message_check_completed` | Result rendered | `verdict`, `detected_lang`, `latency_ms`, `reason_codes[]` | Low |
| `url_check_started` / `completed` | URL check run | `verdict`, `intel_status`, `latency_ms` *(no raw URL)* | Low |
| `analysis_failed` | `400`/`429`/`500` | `error_code`, `endpoint` | Low |
| `feedback_submitted` | Feedback sent | `verdict`, `decision_outcome`, `helpful` | Low (supports North-Star) |
| `report_started` / `submitted` | Report flow | `category`, `consent_research` (`bool`) | Low |
| `intelligence_search_performed` | Directory search | `has_results` (`bool`) *(no raw query if PII risk)* | Low |
| `guidance_opened` | Recovery/learn opened | `topic_slug` | Low |
