// @vitest-environment node
import { NextRequest } from "next/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({
  headers: async () => new Headers(),
}));

import { POST as deleteAccountPost } from "@/app/api/v1/dashboard/data/delete/route";
import { GET as exportDataGet } from "@/app/api/v1/dashboard/data/export/route";
import { GET as notificationsGet } from "@/app/api/v1/dashboard/notifications/route";
import { GET as overviewGet } from "@/app/api/v1/dashboard/overview/route";
import { GET as savedGet } from "@/app/api/v1/dashboard/saved/route";
import { GET as settingsGet } from "@/app/api/v1/dashboard/settings/route";
import {
  _seedDashboardTestRecords,
  generateUserDataExport,
  getUserHistoryById,
  getUserReportById,
  listSavedResources,
  markUserNotificationRead,
  removeSavedResource,
  requestAccountDeletion,
  saveEducationalResource,
} from "@/server/dashboard/service";

describe("User Dashboard, Ownership Security & Privacy Controls (Prompt 40)", () => {
  it("enforces strict cross-user IDOR protection across history, reports, saved items, and notifications", () => {
    const userA = "user-a-101";
    const userB = "user-b-202";

    _seedDashboardTestRecords({
      history: {
        analysisId: "hist-a-1",
        ownerUserId: userA,
        inputType: "message",
        verdict: "suspicious",
        analysisStatus: "completed",
        summaryBn: "সারাংশ",
        summaryEn: "Summary",
        policyVersion: "policy-1.0.0",
        createdAt: "2026-12-06T00:00:00Z",
      },
      report: {
        reportId: "rep-a-1",
        ownerUserId: userA,
        category: "mfs_impersonation",
        status: "user_reported",
        redactedSummary: "Redacted",
        createdAt: "2026-12-06T00:00:00Z",
        updatedAt: "2026-12-06T00:00:00Z",
      },
      notification: {
        id: "notif-a-1",
        ownerUserId: userA,
        category: "report_update",
        titleBn: "আপডেট",
        titleEn: "Update",
        href: "/dashboard/reports/rep-a-1",
        read: false,
        createdAt: "2026-12-06T00:00:00Z",
      },
    });

    const savedA = saveEducationalResource({
      userId: userA,
      resourceType: "awareness_article",
      slugOrId: "mfs-account-suspension-scam",
    });

    expect(() => getUserHistoryById(userB, "hist-a-1")).toThrow(
      /Access denied/,
    );
    expect(() => getUserReportById(userB, "rep-a-1")).toThrow(/Access denied/);
    expect(() => removeSavedResource(userB, savedA.id)).toThrow(
      /Access denied/,
    );
    expect(() => markUserNotificationRead(userB, "notif-a-1")).toThrow(
      /Access denied/,
    );
  });

  it("blocks saving unpublished draft articles and prevents duplicate saved items", () => {
    expect(() =>
      saveEducationalResource({
        userId: "user-saved-1",
        resourceType: "awareness_article",
        slugOrId: "internal-unpublished-draft-guide",
      }),
    ).toThrow(/Only published awareness articles/);

    const first = saveEducationalResource({
      userId: "user-saved-1",
      resourceType: "awareness_article",
      slugOrId: "otp-pin-protection-guide",
    });
    const second = saveEducationalResource({
      userId: "user-saved-1",
      resourceType: "awareness_article",
      slugOrId: "otp-pin-protection-guide",
    });
    expect(first.id).toBe(second.id);
    expect(listSavedResources("user-saved-1")).toHaveLength(1);
  });

  it("supports data export and account deletion clearing user-scoped mutable items", () => {
    const session = {
      userId: "user-del-1",
      email: "user@example.com",
      name: "Test User",
      mfaVerified: false,
    };
    saveEducationalResource({
      userId: session.userId,
      resourceType: "awareness_article",
      slugOrId: "otp-pin-protection-guide",
    });

    const exported = generateUserDataExport(session);
    expect(exported.profile.email).toBe("user@example.com");
    expect(exported.savedResources).toHaveLength(1);

    const deletion = requestAccountDeletion(session);
    expect(deletion.status).toBe("completed");
    expect(listSavedResources(session.userId)).toHaveLength(0);
  });

  it("rejects unauthenticated requests on all /api/v1/dashboard/* endpoints with 401", async () => {
    expect((await overviewGet()).status).toBe(401);
    expect((await savedGet()).status).toBe(401);
    expect((await notificationsGet()).status).toBe(401);
    expect((await settingsGet()).status).toBe(401);
    expect((await exportDataGet()).status).toBe(401);
    expect(
      (
        await deleteAccountPost(
          new NextRequest(
            "http://localhost:3000/api/v1/dashboard/data/delete",
            {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({ confirmDeletion: true }),
            },
          ),
        )
      ).status,
    ).toBe(401);
  });
});
