import type { MetadataRoute } from "next";
import { PRODUCTS, CATEGORIES, COLLECTIONS } from "@/lib/catalogue";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const pages: [string, number, "weekly" | "monthly" | "yearly"][] = [
    ["/", 1, "weekly"],
    ["/shop", 0.9, "weekly"],
    ["/collections", 0.7, "monthly"],
    ["/customisation", 0.8, "monthly"],
    ["/tell-us-about-your-room", 0.9, "monthly"],
    ["/manufacturing", 0.8, "monthly"],
    ["/craftsmanship", 0.8, "monthly"],
    ["/about", 0.6, "yearly"],
    ["/contact", 0.7, "yearly"],
    ["/faq", 0.6, "monthly"],
  ];

  const staticPages: MetadataRoute.Sitemap = pages.map(
    ([url, priority, changeFrequency]) => ({
      url: `${SITE.url}${url}`,
      lastModified: now,
      changeFrequency,
      priority,
    }),
  );

  const categories: MetadataRoute.Sitemap = CATEGORIES.map((c) => ({
    url: `${SITE.url}/shop/${c.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const collections: MetadataRoute.Sitemap = COLLECTIONS.map((c) => ({
    url: `${SITE.url}/collections/${c.toLowerCase()}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const products: MetadataRoute.Sitemap = PRODUCTS.map((p) => ({
    url: `${SITE.url}/product/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticPages, ...categories, ...collections, ...products];
}
