import type { MetadataRoute } from "next";
import { COMPANY, SITE_URL } from "@/data/company";
import { SOLUTIONS } from "@/data/solutions";

export const dynamic = "force-static";

const STATIC_PATHS = [
  { path: "", priority: 1.0, changeFrequency: "monthly" as const },
  { path: "/about", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/solutions", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/projects", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(COMPANY.privacyLastUpdated);
  const entries: MetadataRoute.Sitemap = [];

  for (const item of STATIC_PATHS) {
    const koUrl = `${SITE_URL}${item.path || "/"}`;
    const enUrl = `${SITE_URL}/en${item.path}`;

    entries.push({
      url: koUrl,
      lastModified,
      changeFrequency: item.changeFrequency,
      priority: item.priority,
      alternates: { languages: { ko: koUrl, en: enUrl } },
    });
    entries.push({
      url: enUrl,
      lastModified,
      changeFrequency: item.changeFrequency,
      priority: Math.max(0.2, item.priority - 0.1),
      alternates: { languages: { ko: koUrl, en: enUrl } },
    });
  }

  for (const sol of SOLUTIONS) {
    const koUrl = `${SITE_URL}/solutions/${sol.slug}`;
    const enUrl = `${SITE_URL}/en/solutions/${sol.slug}`;
    entries.push({
      url: koUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: { languages: { ko: koUrl, en: enUrl } },
    });
    entries.push({
      url: enUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: { languages: { ko: koUrl, en: enUrl } },
    });
  }

  return entries;
}
