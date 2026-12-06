import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { AdminQueueClient } from "@/components/admin/admin-queue-client";
import { getAuth, isAuthConfigured } from "@/server/auth";

export const dynamic = "force-dynamic";

/**
 * Server-enforced administrative route guard.
 * Unauthenticated visitors are redirected to /admin/login regardless of client state.
 */
export default async function AdminProtectedPage() {
  if (!isAuthConfigured()) {
    redirect("/admin/login?next=/admin");
  }

  const session = await getAuth().api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/admin/login?next=/admin");
  }

  return <AdminQueueClient staffEmail={session.user.email} />;
}
