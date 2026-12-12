import type { MetadataRoute } from "next";
import { SERVICES } from "@/constants/services";
import { SITE_URL } from "@/constants/analytics";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    ...SERVICES.map((s) => ({
      url: `${SITE_URL}/${s.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
