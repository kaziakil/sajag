import { apiSuccess } from "@/lib/validation/api";
import { listAdminNotificationsForRole } from "@/server/admin/notifications";
import { getAdminOverviewMetrics } from "@/server/admin/operations";
import { assertAdminPermission } from "@/server/admin/permissions";
import { getAdminSessionContext } from "@/server/admin/session";
import { toSafeErrorResponse } from "@/server/errors/app-error";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await getAdminSessionContext();
    const verified = assertAdminPermission(session, "dashboard:view");
    const metrics = getAdminOverviewMetrics(verified);
    const notifications = listAdminNotificationsForRole(verified.role);
    return apiSuccess({ metrics, notifications });
  } catch (err) {
    return toSafeErrorResponse(err);
  }
}
