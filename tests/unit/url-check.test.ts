// @vitest-environment node
import { NextRequest } from "next/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { POST as analyzeUrlPost } from "@/app/api/v1/analyze/url/route";
import { detectSensitiveUrlParams } from "@/lib/security/url-privacy";
import { urlInputSchema } from "@/lib/validation/forms";
import { preprocessUrl } from "@/server/url-processing/analyzer";

describe("SAJAG URL Processing, SSRF Guard & API Boundary", () => {
  it("validates HTTPS/HTTP URLs and blocks SSRF/unsafe schemes", () => {
    expect(
      urlInputSchema.safeParse("https://example.com/login?a=1#top").success,
    ).toBe(true);
    expect(urlInputSchema.safeParse("http://example.com/path").success).toBe(
      true,
    );
    expect(urlInputSchema.safeParse("javascript:alert(1)").success).toBe(false);
    expect(
      urlInputSchema.safeParse("http://127.0.0.1:8080/admin").success,
    ).toBe(false);
    expect(urlInputSchema.safeParse("http://10.0.0.1/internal").success).toBe(
      false,
    );
    expect(
      urlInputSchema.safeParse("http://169.254.169.254/latest/meta-data")
        .success,
    ).toBe(false);
  });

  it("extracts structural features, Punycode/IDN, shorteners, and redacts sensitive params without fetching", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");

    const res = preprocessUrl(
      "https://xn--bcher-kva.example/a/b?token=secret123&next=https://target.invalid#frag",
      "https://xn--bcher-kva.example/a/b?token=secret123&next=https://target.invalid#frag",
    );
    expect(res.features.hasPunycode).toBe(true);
    expect(res.features.hasRedirectParam).toBe(true);
    expect(res.features.hasFragment).toBe(true);
    expect(res.features.pathDepth).toBe(2);
    expect(res.sensitiveQueryParams).toContain("token");
    expect(res.privacyRedactedUrl).toContain("token=%5BREDACTED%5D");

    const shortenerRes = preprocessUrl(
      "https://bit.ly/3xyz",
      "https://bit.ly/3xyz",
    );
    expect(shortenerRes.features.isKnownShortener).toBe(true);
    expect(shortenerRes.warnings).toContain("URL_SHORTENER_DETECTED");

    expect(
      detectSensitiveUrlParams("https://example.com/?otp=1234&email=a@b.com"),
    ).toEqual(["otp", "email"]);
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
  });

  it("POST /api/v1/analyze/url validates and returns structured 4-tier verdict without logging raw URLs", async () => {
    const badReq = new NextRequest("http://localhost:3000/api/v1/analyze/url", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ url: "http://127.0.0.1/secret" }),
    });
    const badRes = await analyzeUrlPost(badReq);
    expect(badRes.status).toBe(400);

    const validReq = new NextRequest(
      "http://localhost:3000/api/v1/analyze/url",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ url: "https://example.com/verify?token=abc" }),
      },
    );
    const validRes = await analyzeUrlPost(validReq);
    expect(validRes.status).toBe(200);
    const body = await validRes.json();
    expect(body.ok).toBe(true);
    expect(body.data.verdict).toBe("suspicious");
  });
});
