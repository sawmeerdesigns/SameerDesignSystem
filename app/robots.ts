import type { MetadataRoute } from "next";
import { SITE } from "@/app/site/nav";

// Allow all crawlers (the same as before this file existed); the AI crawler policy is an open owner decision (D-Q5).
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE}/sitemap.xml` };
}
