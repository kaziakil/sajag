// @vitest-environment node
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import nextConfig from "../../next.config";
import { apiError, apiSuccess } from "@/lib/validation/api";
import { assertAdminPermission } from "@/server/admin/permissions";
import { listPublishedAwareness } from "@/server/awareness/service";
import {
  generateUserDataExport,
  getOrInitProfile,
  listSavedResources,
  requestAccountDeletion,
  saveEducationalResource,
} from "@/server/dashboard/service";
import { toSafeErrorResponse } from "@/server/errors/app-error";

describe("Security Hardening, Headers, RBAC & Recovery (Prompt 43)", () => {
  it("configures strict HTTP security headers and no-store cache directives in next.config.ts", async () => {
    expect(nextConfig.poweredByHeader).toBe(false);
    const rules = await nextConfig.headers?.();
    expect(rules).toBeDefined();

    const globalRule = rules?.find((r) => r.source === "/(.*)");
    const keys = globalRule?.headers.map((h) => h.key) ?? [];
    expect(keys).toContain("X-Content-Type-Options");
    expect(keys).toContain("X-Frame-Options");
    expect(keys).toContain("Referrer-Policy");
    expect(keys).toContain("Permissions-Policy");
    expect(keys).toContain("Strict-Transport-Security");
    expect(keys).toContain("Content-Security-Policy");

    const csp = globalRule?.headers.find(
      (h) => h.key === "Content-Security-Policy",
    )?.value;
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("object-src 'none'");

    const apiRule = rules?.find((r) => r.source === "/api/(.*)");
    expect(apiRule?.headers[0]?.value).toBe("no-store");
  });

  it("sets Cache-Control: no-store on API responses and never leaks internal stack traces", async () => {
    const okRes = apiSuccess({ status: "ok" });
    expect(okRes.headers.get("Cache-Control")).toBe("no-store");

    const errRes = apiError("VALIDATION_ERROR", "Bad input", 400);
    expect(errRes.headers.get("Cache-Control")).toBe("no-store");

    const internalErr = toSafeErrorResponse(
      new Error(
        "FATAL: password authentication failed for user postgres at 10.0.0.5",
      ),
    );
    const body = await internalErr.json();
    expect(internalErr.status).toBe(500);
    expect(JSON.stringify(body)).not.toContain("10.0.0.5");
    expect(JSON.stringify(body)).not.toContain("postgres");
  });

  it("blocks privilege escalation from moderator role to system_operator/admin actions", () => {
    expect(() =>
      assertAdminPermission(
        {
          userId: "mod-1",
          role: "moderator",
          mfaVerified: true,
        },
        "users:manage",
      ),
    ).toThrow();
  });

  it("completes controlled backup export, deletion purge, and verified restoration test", () => {
    const session = {
      userId: "recovery-test-user-01",
      email: "recovery@sajag.org.bd",
      name: "Recovery User",
      mfaVerified: true,
    };
    const publishedSlug = listPublishedAwareness()[0]!.slug;
    getOrInitProfile(session);
    saveEducationalResource({
      userId: session.userId,
      resourceType: "awareness_article",
      slugOrId: publishedSlug,
    });

    const backupSnapshot = generateUserDataExport(session);
    expect(backupSnapshot.savedResources).toHaveLength(1);

    const deletionRecord = requestAccountDeletion(session);
    expect(deletionRecord.status).toBe("completed");
    expect(listSavedResources(session.userId)).toHaveLength(0);

    // Controlled restore from verified snapshot
    for (const saved of backupSnapshot.savedResources) {
      saveEducationalResource({
        userId: session.userId,
        resourceType: saved.resourceType,
        slugOrId: saved.slugOrId,
      });
    }
    const restored = listSavedResources(session.userId);
    expect(restored).toHaveLength(1);
    expect(restored[0]?.slugOrId).toBe(publishedSlug);
  });

  it("enforces MFA verification for admin/moderator in assertAdminPermission", () => {
    expect(() =>
      assertAdminPermission(
        {
          userId: "admin-no-mfa",
          role: "admin",
          mfaVerified: false,
        },
        "dashboard:view",
      ),
    ).toThrow(/Multi-factor authentication/i);

    expect(() =>
      assertAdminPermission(
        {
          userId: "mod-no-mfa",
          role: "moderator",
          mfaVerified: false,
        },
        "reports:read",
      ),
    ).toThrow(/Multi-factor authentication/i);
  });
});
