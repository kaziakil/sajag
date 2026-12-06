import { describe, expect, it } from "vitest";
import { defangDisplayUrl, isSafePublicHttpUrl } from "@/lib/security/sanitize";
import {
  messageInputSchema,
  reportFormSchema,
  urlInputSchema,
} from "@/lib/validation/forms";

describe("Frontend validation schemas & security helpers", () => {
  it("validates messageInputSchema length bounds (10..2000)", () => {
    expect(messageInputSchema.safeParse({ text: "short" }).success).toBe(false);
    expect(
      messageInputSchema.safeParse({
        text: "আপনার বিকাশ একাউন্ট যাচাই করতে এই বার্তাটি দেখুন।",
      }).success,
    ).toBe(true);
  });

  it("blocks unsupported schemes and private/local IPs in urlInputSchema", () => {
    expect(urlInputSchema.safeParse("javascript:alert(1)").success).toBe(false);
    expect(urlInputSchema.safeParse("http://127.0.0.1/test").success).toBe(
      false,
    );
    expect(urlInputSchema.safeParse("http://192.168.1.10").success).toBe(false);

    const valid = urlInputSchema.safeParse("example.com/help");
    expect(valid.success).toBe(true);
    if (valid.success) {
      expect(valid.data).toBe("https://example.com/help");
    }
  });

  it("requires moderation consent in reportFormSchema", () => {
    const missingConsent = reportFormSchema.safeParse({
      category: "mfs_impersonation",
      channel: "sms",
      content: "Sample suspicious SMS text for validation test",
      alreadyAffected: false,
      consentModeration: false,
      consentResearch: false,
    });
    expect(missingConsent.success).toBe(false);
  });

  it("defangs URLs and checks public http/https safety", () => {
    expect(defangDisplayUrl("https://example.com/login")).toBe(
      "example[.]com/login",
    );
    expect(isSafePublicHttpUrl("https://example.com")).toBe(true);
    expect(isSafePublicHttpUrl("http://localhost:3000")).toBe(false);
  });
});
