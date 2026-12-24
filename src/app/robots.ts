import type { MetadataRoute } from "next";
import { SITE_LAUNCHED, SITE_URL } from "@/lib/env";

export default function robots(): MetadataRoute.Robots {
  return SITE_LAUNCHED
    ? { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${SITE_URL}/sitemap.xml` }
    : { rules: { userAgent: "*", disallow: "/" } };
}
