export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { insights, services, site } from "@/data/site";
import { slugify } from "@/lib/slug";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const priorityMap: Record<string, { changeFrequency: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never"; priority: number }> = {
    "/": { changeFrequency: "weekly", priority: 1.0 },
    "/about": { changeFrequency: "monthly", priority: 0.9 },
    "/legal-services": { changeFrequency: "monthly", priority: 0.95 },
    "/contact": { changeFrequency: "monthly", priority: 0.9 },
    "/our-team": { changeFrequency: "monthly", priority: 0.8 },
    "/faq": { changeFrequency: "monthly", priority: 0.8 },
    "/resources": { changeFrequency: "weekly", priority: 0.85 },
    "/resources/insights": { changeFrequency: "weekly", priority: 0.85 },
    "/resources/laws-and-policies": { changeFrequency: "monthly", priority: 0.75 },
    "/resources/institutions": { changeFrequency: "monthly", priority: 0.75 },
    "/resources/newsletter": { changeFrequency: "monthly", priority: 0.7 },
    "/ai-summary": { changeFrequency: "monthly", priority: 0.6 },
    "/disclaimer": { changeFrequency: "yearly", priority: 0.3 },
    "/privacy-policy": { changeFrequency: "yearly", priority: 0.4 },
  };

  const staticRoutes = Object.keys(priorityMap);

  const serviceRoutes = services.map((service) => ({
    url: `${site.domain}/legal-services/${slugify(service.title)}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.82,
  }));

  const articleRoutes = insights.map((article) => ({
    url: `${site.domain}/resources/insights/${article.slug}`,
    lastModified: new Date(article.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    ...staticRoutes.map((route) => ({
      url: `${site.domain}${route === "/" ? "" : route}`,
      lastModified: now,
      changeFrequency: priorityMap[route].changeFrequency,
      priority: priorityMap[route].priority,
    })),
    ...serviceRoutes,
    ...articleRoutes,
  ];
}
