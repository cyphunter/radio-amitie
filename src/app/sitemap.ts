import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { articles } from "@/data/articles";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/+$/, "");
  const now = new Date();

  const pages: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/-La-radio-`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/-Programme-`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/-Rubrique-2-`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/-Blog-`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/-Contact-`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${base}/-Mentions-legales-`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/-Politique-de-confidentialite-`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];

  const articleEntries: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${base}/${a.slug}`,
    lastModified: a.date ? new Date(a.date) : now,
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  return [...pages, ...articleEntries];
}
