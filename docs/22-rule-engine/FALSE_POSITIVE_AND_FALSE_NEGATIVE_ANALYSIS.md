# False-Positive and False-Negative Analysis

## False-Positive Controls Tested
- Educational OTP warnings in Bangla (`"কখনো শেয়ার করবেন না"`), Banglish (`"kokhono share korben na"`), and English (`"Never share your bank OTP"`) -> **0 rules triggered**.
- Legitimate bKash cash-in receipt & utility bill messages -> **0 rules triggered**.
- Official domains (`www.bkash.com`, `nagad.com.bd`, `www.bangladesh.gov.bd`) -> **0 rules triggered**.

## Known False-Negative Risks
- Novel slang, heavy phonetic spelling variations not in synonym lists, or context-free scam messages ("Call this number immediately").
- Newly registered phishing domains without brand labels, Punycode, or credential paths (requires future external threat-intel feeds).
