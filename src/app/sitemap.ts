import type { MetadataRoute } from "next";
import shopData from "@/data/shop.json";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://shop.kinfinds.com";
  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    ...shopData.playbooks.map((b) => ({
      url: `${base}/l/${b.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
  ];
}
