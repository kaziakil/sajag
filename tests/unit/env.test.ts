// @vitest-environment node
import { describe, expect, it } from "vitest";
import { parseClientEnv, parseServerEnv } from "@/config/env";

describe("Environment validation", () => {
  it("accepts valid client environment defaults", () => {
    const env = parseClientEnv({
      NEXT_PUBLIC_APP_URL: "https://sajag.example",
    });
    expect(env.NEXT_PUBLIC_APP_URL).toBe("https://sajag.example");
  });

  it("rejects malformed NEXT_PUBLIC_APP_URL", () => {
    expect(() =>
      parseClientEnv({ NEXT_PUBLIC_APP_URL: "not-a-valid-url" }),
    ).toThrow();
  });

  it("rejects short BETTER_AUTH_SECRET on server", () => {
    expect(() =>
      parseServerEnv({
        NODE_ENV: "test",
        BETTER_AUTH_SECRET: "too-short",
      }),
    ).toThrow();
  });

  it("accepts valid server environment configuration", () => {
    const env = parseServerEnv({
      NODE_ENV: "development",
      BETTER_AUTH_SECRET: "a-very-long-random-secret-key-at-least-32-chars",
    });
    expect(env.NODE_ENV).toBe("development");
  });
});
