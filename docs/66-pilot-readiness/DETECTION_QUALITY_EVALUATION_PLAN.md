# Detection Quality Evaluation Plan — SAJAG

## 1. Stratified Evaluation Dimensions
Detection quality during pilot stages must **never** be collapsed into a single blended score that masks poor Bangla or Banglish recall. Results must be stratified by:
- **Language:** Bangla, Banglish, English, Mixed-script.
- **Input Type:** Message vs. URL.
- **Category:** MFS/OTP phishing, fake job offers, prize/lottery, investment scams, lookalike domains, URL shorteners, legitimate bank/MFS/delivery/job notices.
- **Metrics:** Precision, Recall, F1, Macro F1, Confusion Matrix, False-Positive Rate (on legitimate MFS/bank messages), False-Negative Rate, Abstention (`cant_tell`) Rate, and p95 latency.

## 2. User Comprehension Dimension
Technical accuracy alone is insufficient. Pilot evaluation pairs verdict accuracy with user comprehension checks: whether participants understand *why* a verdict was shown, *what its limitations are*, and *what to do next*.
