// @vitest-environment node
import fs from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { getDb, isLocalPostgresUrl } from "@/db";
import { sendSafeNotificationEmail } from "@/server/notifications/service";

describe("Local Development Environment Setup & Safety Guards", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("identifies local TCP PostgreSQL URLs vs remote Neon URLs", () => {
    expect(
      isLocalPostgresUrl(
        "postgresql://sajag:sajag_local_dev@localhost:5432/sajag_local?sslmode=disable",
      ),
    ).toBe(true);
    expect(
      isLocalPostgresUrl("postgresql://sajag:pass@127.0.0.1:5432/sajag_local"),
    ).toBe(true);
    expect(
      isLocalPostgresUrl(
        "postgresql://user:pass@ep-cool-host.ap-southeast-1.aws.neon.tech/sajag?sslmode=require",
      ),
    ).toBe(false);
  });

  it("blocks APP_ENV=local from connecting to remote Neon or production databases", () => {
    vi.stubEnv("APP_ENV", "local");
    vi.stubEnv(
      "DATABASE_URL",
      "postgresql://user:pass@ep-prod.aws.neon.tech/sajag?sslmode=require",
    );

    expect(() => getDb()).toThrow(/must not connect to remote Neon/i);
  });

  it("blocks outbound Resend emails in APP_ENV=local even if RESEND_API_KEY is set", async () => {
    vi.stubEnv("APP_ENV", "local");
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("RESEND_API_KEY", "re_fake_local_key");

    const res = await sendSafeNotificationEmail({
      toEmail: "test@example.com",
      template: "report_received",
      referenceId: "rep-local-1",
      userOptedIn: true,
    });
    expect(res.delivered).toBe(false);
    expect(res.mode).toBe("unconfigured_skipped");
  });

  it("provides docker-compose.yml and .env.example matching local Postgres defaults", () => {
    const compose = fs.readFileSync(
      path.join(process.cwd(), "docker-compose.yml"),
      "utf8",
    );
    expect(compose).toContain("postgres:16-alpine");
    expect(compose).toContain("sajag_local");
    expect(compose).toContain("5432:5432");

    const envExample = fs.readFileSync(
      path.join(process.cwd(), ".env.example"),
      "utf8",
    );
    expect(envExample).toContain("APP_ENV=local");
    expect(envExample).toContain("localhost:5432/sajag_local");
  });
});
