import type { MetadataRoute } from "next";
import { pillars } from "@/content/pillars";
import { resources } from "@/content/resources";
import { navigation } from "@/content/site";
import { visibleStories } from "@/content/stories";
import { SITE_URL } from "@/lib/env";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...navigation.map((n) => n.href),
    "/privacy",
    ...pillars.map((p) => `/pillars/${p.slug}`),
    "/did-you-know",
    ...resources.map((r) => `/resources/${r.slug}`),
    ...visibleStories(false).map((s) => `/youth-voices/${s.slug}`),
  ];
  return paths.map((p) => ({ url: `${SITE_URL}${p === "/" ? "" : p}` }));
}
