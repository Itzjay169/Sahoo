import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/env";

// Publishes robots.txt allowing indexing of public pages while keeping /api out of crawlers.
export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteUrl();
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
