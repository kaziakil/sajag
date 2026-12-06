import { describe, expect, it } from "vitest";
import { assertHttpsApiUrl } from "../src/core/config/env";
import { SajagApiClient } from "../src/core/networking/api-client";
import {
  clearSessionToken,
  getStoredSessionToken,
  saveSessionToken,
} from "../src/core/security/secure-session";
import {
  containsLikelySecretToken,
  mobileMessageSchema,
  mobileUrlSchema,
  parseIncomingShareIntent,
} from "../src/core/security/validators";
import {
  clearPublicOfflineCache,
  readPublicOfflineCache,
  writePublicOfflineCache,
} from "../src/core/storage/offline-cache";

describe("SAJAG Android App Core & Share-to-Check (Prompt 41)", () => {
  it("enforces HTTPS for remote API URLs while permitting localhost/10.0.2.2 dev", () => {
    expect(assertHttpsApiUrl("https://sajag.org.bd/")).toBe("https://sajag.org.bd");
    expect(assertHttpsApiUrl("http://10.0.2.2:3000")).toBe("http://10.0.2.2:3000");
    expect(() => assertHttpsApiUrl("http://sajag.org.bd")).toThrow(/HTTPS/i);
  });

  it("validates messages, blocks private/local/dangerous URLs, and detects OTP/PIN secrets", () => {
    expect(mobileMessageSchema.safeParse({ text: "hi" }).success).toBe(false);
    expect(
      mobileMessageSchema.safeParse({ text: "আপনার বিকাশ অ্যাকাউন্ট বন্ধ হয়ে যাবে" })
        .success,
    ).toBe(true);

    expect(mobileUrlSchema.safeParse("javascript:alert(1)").success).toBe(false);
    expect(mobileUrlSchema.safeParse("http://192.168.1.1/login").success).toBe(false);
    expect(mobileUrlSchema.safeParse("http://localhost:3000").success).toBe(false);
    expect(mobileUrlSchema.safeParse("https://verify-bkash.example.com").success).toBe(
      true,
    );

    expect(containsLikelySecretToken("আপনার OTP 482910 শেয়ার করুন")).toBe(true);
    expect(containsLikelySecretToken("আপনার পিন 1234 দিন")).toBe(true);
    expect(containsLikelySecretToken("সাধারণ তথ্য বার্তা")).toBe(false);
  });

  it("handles Android ACTION_SEND and ACTION_SEND_MULTIPLE with mandatory explicit confirmation", () => {
    const pureUrl = parseIncomingShareIntent({
      action: "android.intent.action.SEND",
      mimeType: "text/plain",
      text: "https://suspicious-bkash.example.com/verify",
    });
    expect(pureUrl.accepted).toBe(true);
    expect(pureUrl.detectedKind).toBe("url");
    expect(pureUrl.requiresExplicitConfirmation).toBe(true);

    const mixed = parseIncomingShareIntent({
      action: "android.intent.action.SEND",
      mimeType: "text/plain",
      text: "আপনার পুরস্কার জিততে https://prize.example.com ভিজিট করুন",
    });
    expect(mixed.accepted).toBe(true);
    expect(mixed.detectedKind).toBe("message_with_url");
    expect(mixed.extractedUrls).toEqual(["https://prize.example.com"]);
    expect(mixed.requiresExplicitConfirmation).toBe(true);

    const multi = parseIncomingShareIntent({
      action: "android.intent.action.SEND_MULTIPLE",
      mimeType: "text/plain",
      texts: ["Part one message", "Part two message"],
    });
    expect(multi.accepted).toBe(true);
    expect(multi.draftText).toContain("Part one message");

    const badMime = parseIncomingShareIntent({
      action: "android.intent.action.SEND",
      mimeType: "application/octet-stream",
      text: "binary",
    });
    expect(badMime.accepted).toBe(false);
    expect(badMime.reason).toBe("UNSUPPORTED_MIME");
  });

  it("protects session tokens and restricts offline cache to public: resources", async () => {
    await expect(saveSessionToken("bad")).rejects.toThrow();
    await saveSessionToken("sajag_valid_session_token_12345");
    expect(await getStoredSessionToken()).toBe("sajag_valid_session_token_12345");
    await clearSessionToken();
    expect(await getStoredSessionToken()).toBeNull();

    clearPublicOfflineCache();
    expect(() => writePublicOfflineCache("private:messages", ["secret"])).toThrow();
    writePublicOfflineCache("public:alerts", [{ id: "a1" }]);
    const cached = readPublicOfflineCache<Array<{ id: string }>>("public:alerts");
    expect(cached?.isCachedOfflineData).toBe(true);
    expect(cached?.data[0]?.id).toBe("a1");
  });

  it("integrates SAJAG backend APIs with Bearer auth and Idempotency-Key", async () => {
    await saveSessionToken("sajag_bearer_token_99999");

    const calls: Array<{ url: string; headers: Record<string, string> }> = [];
    const mockFetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      calls.push({
        url: String(input),
        headers: (init?.headers as Record<string, string>) ?? {},
      });
      return new Response(
        JSON.stringify({
          ok: true,
          data: {
            analysisId: "11111111-1111-4111-8111-111111111111",
            inputType: "message",
            verdict: "likely_scam",
          },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );
    }) as typeof fetch;

    const client = new SajagApiClient("https://sajag.org.bd", mockFetch);
    const res = await client.analyzeMessage("বিকাশ পিন দিন", "idem-123");
    expect(res.verdict).toBe("likely_scam");
    expect(calls[0]?.url).toBe("https://sajag.org.bd/api/v1/analyze/message");
    expect(calls[0]?.headers["Idempotency-Key"]).toBe("idem-123");

    await client.getDashboardOverview();
    expect(calls[1]?.headers.Authorization).toBe("Bearer sajag_bearer_token_99999");
    await clearSessionToken();
  });
});
