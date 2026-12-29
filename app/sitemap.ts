import type { MetadataRoute } from "next";

import { getActivitySlugs } from "@/lib/activities";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const staticRoutes = [
    { path: "", priority: 1 },
    { path: "/actividades", priority: 0.9 },
    { path: "/progreso", priority: 0.7 },
    { path: "/componentes", priority: 0.8 },
    { path: "/guia", priority: 0.7 },
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route.path}`,
      changeFrequency: "weekly" as const,
      priority: route.priority,
    })),
    ...getActivitySlugs().map((slug) => ({
      url: `${baseUrl}/actividades/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
