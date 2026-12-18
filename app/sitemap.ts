import type { MetadataRoute } from "next";

const baseUrl = "https://axsion-portfolio.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: baseUrl,
      lastModified: "2026-12-18",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
