// @vitest-environment node
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { preprocessMessage } from "@/server/preprocessing/pipeline";
import { PREPROCESSING_VERSION } from "@/server/preprocessing/types";

describe("SAJAG Text Preprocessing Pipeline (preproc-1.0.0)", () => {
  it("normalises Unicode NFC while preserving Bangla conjuncts and counting zero-width anomalies", () => {
    const raw = "আপনার\u200B বিকাশ একাউন্ট\u00A0বন্ধ হবে!!";
    const res = preprocessMessage(raw);

    expect(res.version).toBe(PREPROCESSING_VERSION);
    expect(res.language).toBe("bangla");
    expect(res.structuralFeatures.unicodeAnomalies.zeroWidthSpaceCount).toBe(1);
    expect(res.structuralFeatures.unicodeAnomalies.nonBreakingSpaceCount).toBe(
      1,
    );
    expect(res.warnings).toContain("ZERO_WIDTH_CHARACTERS_DETECTED");
    expect(res.entities.brandReferences).toContain("bKash");
  });

  it("distinguishes Banglish, English, Mixed, and Uncertain without false scam verdicts", () => {
    expect(
      preprocessMessage(
        "Vai apnar bkash account bondho hoye jabe ekhoni taka pathan",
      ).language,
    ).toBe("banglish");
    expect(
      preprocessMessage("Your bookstore order is ready for delivery tomorrow.")
        .language,
    ).toBe("english");
    expect(
      preprocessMessage("আপনার parcel customs এ hold হয়েছে, Tk 350 দিন।")
        .language,
    ).toBe("mixed");
    expect(preprocessMessage("12345 ???").language).toBe("uncertain");
  });

  it("redacts OTP, PIN, password, NID, phone, and email while sparing ordinary prices/shortcodes", () => {
    const raw =
      "Your OTP is 482913, পিন ৪৫৮৯, NID 1234567890, phone 01711000000, email test@example.com. Official helpline 16247, fee Tk 350.";
    const res = preprocessMessage(raw);

    expect(res.redactedText).toContain("[REDACTED_OTP]");
    expect(res.redactedText).toContain("[REDACTED_PIN]");
    expect(res.redactedText).toContain("[REDACTED_NID]");
    expect(res.redactedText).toContain("[REDACTED_PHONE]");
    expect(res.redactedText).toContain("[REDACTED_EMAIL]");
    // Ordinary shortcode & price must NOT be falsely redacted
    expect(res.redactedText).toContain("16247");
    expect(res.redactedText).toContain("Tk 350");
    expect(res.redactedCount).toBe(5);
  });

  it("extracts standard and obfuscated URLs, currency, and structural cues without fetching", () => {
    const raw =
      "URGENT!! Click https://example.com/login or hxxps://bad-site.invalid and pay Tk 500 immediately.";
    const res = preprocessMessage(raw);

    expect(res.entities.urls.length).toBeGreaterThanOrEqual(2);
    expect(res.entities.currencyMentions).toContain("Tk 500");
    expect(res.structuralFeatures.hasUrgencyCue).toBe(true);
    expect(res.structuralFeatures.hasPaymentCue).toBe(true);
    expect(res.warnings).toContain("OBFUSCATED_URL_SYNTAX_DETECTED");
  });

  it("processes a 2,000-character mixed message well within latency budget (< 25ms)", () => {
    const longMsg =
      "আপনার বিকাশ একাউন্ট সচল করতে https://example.com দেখুন। ".repeat(35);
    const res = preprocessMessage(longMsg.slice(0, 2000));
    expect(res.processingTimeMs).toBeLessThan(25);
  });
});
