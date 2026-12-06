# Four-Category Classification Policy

## Approved Public Verdicts (`verdictEnum`)
1. **`likely_scam` (`Likely scam` / `সম্ভাব্য প্রতারণা`)**: Strong, high-reliability scam indicators (e.g., OTP/PIN disclosure request or MFS impersonation + pressure).
2. **`suspicious` (`Suspicious` / `সন্দেহজনক`)**: Meaningful warning signs exist without conclusive proof.
3. **`no_red_flags_found` (`No red flags found` / `বড় কোনো সতর্কতা সংকেত পাওয়া যায়নি`)**: Completed check with zero actionable warning signs; never displays "Safe" or guarantees legitimacy.
4. **`cant_tell` (`Can't tell` / `নিশ্চিত হওয়া যায়নি`)**: Insufficient context, contradictory evidence, or incomplete/failed analysis.

## Retired Labels Prohibited
`Safe`, `Review`, and `Refer` are strictly excluded from all backend contracts and UI components.
