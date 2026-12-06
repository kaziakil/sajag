import type { MetadataRoute } from "next";
import { parseClientEnv } from "@/config/env";

export default function sitemap(): MetadataRoute.Sitemap {
  const { NEXT_PUBLIC_APP_URL } = parseClientEnv();
  const base = NEXT_PUBLIC_APP_URL.replace(/\/$/, "");

  return ["", "/learn", "/about", "/privacy", "/report"].map((route) => ({
    url: `${base}${route}`,
    changeFrequency: "weekly",
    priority: route === "" ? 1.0 : 0.7,
  }));
}
