import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/learn", "/about", "/privacy", "/report"],
        disallow: ["/admin", "/api/"],
      },
    ],
  };
}
