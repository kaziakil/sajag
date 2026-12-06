import "server-only";

import { redirect } from "next/navigation";
import { hasAdminPermission, type AdminPermission } from "./permissions";
import { getAdminSessionContext } from "./session";

export async function requireAdminPageSession(
  nextPath: string,
  permission: AdminPermission,
) {
  const session = await getAdminSessionContext();
  if (!session) {
    redirect(`/admin/login?next=${encodeURIComponent(nextPath)}`);
  }
  if (!hasAdminPermission(session.role, permission)) {
    redirect("/admin/login?error=forbidden");
  }
  return session;
}
