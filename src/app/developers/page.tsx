import type { Metadata } from "next";
import { DevelopersPortalClient } from "@/components/public/DevelopersPortalClient";

export const metadata: Metadata = {
  title: "SAJAG Partner Sandbox & Developer Portal",
  description:
    "Developer documentation for SAJAG institutional sandbox APIs (/api/partner/v1/*), verdict contracts, quotas, and privacy boundaries.",
};

export default function DevelopersPage() {
  return <DevelopersPortalClient />;
}
