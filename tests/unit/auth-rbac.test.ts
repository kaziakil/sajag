// @vitest-environment node
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { isAuthConfigured, isSafeRelativeRedirect } from "@/server/auth";
import { hasPermission } from "@/server/security/rbac";

describe("Authentication, RBAC & Redirect Security", () => {
  it("enforces least-privilege RBAC permission matrix", () => {
    expect(hasPermission("public", "public:check")).toBe(true);
    expect(hasPermission("public", "reports:review")).toBe(false);
    expect(hasPermission("authenticated_user", "indicators:verify")).toBe(
      false,
    );

    expect(hasPermission("moderator", "reports:review")).toBe(true);
    expect(hasPermission("moderator", "indicators:publish")).toBe(false);
    expect(hasPermission("moderator", "users:manage")).toBe(false);

    expect(hasPermission("admin", "indicators:publish")).toBe(true);
    expect(hasPermission("admin", "system:configure")).toBe(false);

    expect(hasPermission("system_operator", "system:configure")).toBe(true);
    expect(hasPermission("system_operator", "reports:review")).toBe(false);
  });

  it("blocks open redirects in isSafeRelativeRedirect", () => {
    expect(isSafeRelativeRedirect("https://evil.example.com")).toBe("/admin");
    expect(isSafeRelativeRedirect("//evil.example.com")).toBe("/admin");
    expect(isSafeRelativeRedirect(null)).toBe("/admin");
    expect(isSafeRelativeRedirect("/admin")).toBe("/admin");
  });

  it("reports auth unconfigured cleanly when DATABASE_URL/BETTER_AUTH_SECRET are absent", () => {
    expect(isAuthConfigured()).toBe(false);
  });
});
