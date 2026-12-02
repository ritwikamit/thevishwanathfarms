import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.APP_URL || "https://thevishwanathfarms.com").replace(/\/$/, "");
  const lastModified = new Date("2026-11-29");
  return [
    { url: `${base}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/about`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/ambience`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/decorations`, lastModified, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/celebs`, lastModified, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/gallery`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/review`, lastModified, changeFrequency: "monthly", priority: 0.8 },
  ];
}
