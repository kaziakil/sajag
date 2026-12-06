// @vitest-environment node
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { GET as statusGet } from "@/app/api/v1/status/route";

describe("Deployment & Release Readiness (Prompt 44)", () => {
  it("configures vercel.json with Singapore region (sin1), Next.js preset, and bounded API duration", () => {
    const raw = fs.readFileSync(
      path.resolve(process.cwd(), "vercel.json"),
      "utf8",
    );
    const parsed = JSON.parse(raw) as {
      framework: string;
      regions: string[];
      functions: Record<string, { maxDuration: number }>;
    };
    expect(parsed.framework).toBe("nextjs");
    expect(parsed.regions).toContain("sin1");
    expect(parsed.functions["src/app/api/**/*.ts"]?.maxDuration).toBeLessThanOrEqual(
      15,
    );
  });

  it("exposes /api/v1/status with no-store caching and zero secret leakage", async () => {
    const res = await statusGet();
    expect(res.status).toBe(200);
    expect(res.headers.get("Cache-Control")).toBe("no-store");
    const json = await res.json();
    expect(json.ok).toBe(true);
    expect(json.data.service).toBe("sajag-web");
    expect(JSON.stringify(json)).not.toContain("postgresql://");
  });

  it("keeps .env.example free of live credentials", () => {
    const envExample = fs.readFileSync(
      path.resolve(process.cwd(), ".env.example"),
      "utf8",
    );
    expect(envExample).toContain("DATABASE_URL");
    expect(envExample).not.toMatch(/sk_live_|ghp_|AKIA[0-9A-Z]{16}/);
  });
});
