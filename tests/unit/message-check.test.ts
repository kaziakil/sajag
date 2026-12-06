// @vitest-environment node
import { NextRequest } from "next/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { POST as analyzeMessagePost } from "@/app/api/v1/analyze/message/route";
import {
  hasLikelySensitiveSecret,
  normaliseMessagePreserveSignals,
  redactSensitiveTokens,
} from "@/lib/security/pii-redactor";
import { messageInputSchema } from "@/lib/validation/forms";

describe("Message Checker input processing, privacy & API boundary", () => {
  it("supports Bangla, Banglish, English, mixed-script, emojis & embedded URLs", () => {
    const samples = [
      "আপনার বিকাশ একাউন্ট সচল করতে এখানে যান https://example.com 🙏",
      "Vai apnar nagad account verify korte ei link e click korun!",
      "Your parcel #442 is held at Dhaka customs. Pay Tk 350.",
      "   Line 1\nLine 2 with Bangla বাংলা   ",
    ];
    for (const s of samples) {
      expect(messageInputSchema.safeParse({ text: s }).success).toBe(true);
    }
    expect(messageInputSchema.safeParse({ text: "   \n\t   " }).success).toBe(
      false,
    );
    expect(normaliseMessagePreserveSignals("  hello\nবাংলা  ")).toBe(
      "hello\nবাংলা",
    );
  });

  it("detects and redacts PIN, OTP, and NID patterns safely", () => {
    expect(hasLikelySensitiveSecret("আমার পিন 4589 এবং ওটিপি 123456")).toBe(
      true,
    );
    expect(
      hasLikelySensitiveSecret("Hello, please check this courier SMS"),
    ).toBe(false);

    const redacted = redactSensitiveTokens("My PIN: 4589, NID 1234567890");
    expect(redacted.redactedText).toContain("[SECRET_REDACTED]");
    expect(redacted.redactedText).toContain("[NID_REDACTED]");
    expect(redacted.redactedCount).toBe(2);
  });

  it("POST /api/v1/analyze/message validates payloads and returns structured 4-tier verdict", async () => {
    const badReq = new NextRequest(
      "http://localhost:3000/api/v1/analyze/message",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ text: "short" }),
      },
    );
    const badRes = await analyzeMessagePost(badReq);
    expect(badRes.status).toBe(400);

    const validReq = new NextRequest(
      "http://localhost:3000/api/v1/analyze/message",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          text: "আপনার বিকাশ একাউন্ট বন্ধ হবে, এই লিংকে ক্লিক করুন।",
        }),
      },
    );
    const validRes = await analyzeMessagePost(validReq);
    expect(validRes.status).toBe(200);
    const body = await validRes.json();
    expect(body.ok).toBe(true);
    expect([
      "likely_scam",
      "suspicious",
      "no_red_flags_found",
      "cant_tell",
    ]).toContain(body.data.verdict);
  });
});
