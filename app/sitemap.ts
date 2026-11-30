import type { MetadataRoute } from "next";
import { brand } from "@/config/brand";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: brand.siteUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${brand.siteUrl}/privacy`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.2 },
  ];
}
