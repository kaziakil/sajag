# 05 — Typography and Bangla Rendering

**Work Package:** `ST06-PH15-WP01`  
**Implementation:** [src/app/layout.tsx](../../src/app/layout.tsx) & [src/app/globals.css](../../src/app/globals.css)

---

## 1. Font Stack

- **Bangla:** `Noto_Sans_Bengali` (`subsets: ["bengali"]`, weights `400`, `500`, `600`, `700`, `display: "swap"`).
- **Latin:** `Inter` (`subsets: ["latin"]`, `display: "swap"`).
- **Code / Technical:** `Geist_Mono` (`subsets: ["latin"]`, `display: "swap"`).

---

## 2. Bangla Rendering Verification

Representative mixed Bangla/English strings (`"সন্দেহজনক বার্তা যাচাই করুন"`, `"আপনার PIN বা OTP কারও সঙ্গে শেয়ার করবেন না।"`, `"No red flags found — এই ফলাফলটি নিরাপত্তার নিশ্চয়তা নয়।"`) are verified in `/dev/design-system` and `tests/unit/design-system-showcase.test.tsx` with `line-height: 1.65` and `16px` root font size.
