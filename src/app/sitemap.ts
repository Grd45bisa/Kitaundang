import type { MetadataRoute } from "next";
import { categoryData } from "@/lib/seo/categories";

const BASE = "https://kitaundang.my.id";

export default function sitemap(): MetadataRoute.Sitemap {
  const categoryPages = Object.keys(categoryData).map((slug) => ({
    url: `${BASE}/kategori/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    { url: BASE, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/templates`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    ...categoryPages,
  ];
}
