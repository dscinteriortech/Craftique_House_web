import type { MetadataRoute } from "next";
import { PRODUCTS, CATEGORIES, COLLECTIONS } from "@/lib/catalogue";
import { PROJECTS } from "@/data/work";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: [string, number, "weekly" | "monthly" | "yearly"][] = [
    ["/", 1, "weekly"],
    ["/projects", 0.9, "weekly"],
    ["/range", 0.9, "monthly"],
    ["/portfolio", 0.85, "weekly"],
    ["/collections", 0.6, "monthly"],
    ["/factory", 0.8, "monthly"],
    ["/enquire", 0.8, "monthly"],
    ["/about", 0.6, "yearly"],
    ["/contact", 0.7, "yearly"],
  ];
  const entry = (url: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly") => ({
    url: `${SITE.url}${url}`,
    lastModified: now,
    changeFrequency,
    priority,
  });
  return [
    ...pages.map(([u, p, c]) => entry(u, p, c)),
    ...CATEGORIES.map((c) => entry(`/portfolio/${c.slug}`, 0.85, "weekly")),
    ...COLLECTIONS.map((c) => entry(`/collections/${c.toLowerCase()}`, 0.6, "monthly")),
    ...PROJECTS.map((p) => entry(`/projects/${p.slug}`, 0.8, "monthly")),
    ...PRODUCTS.map((p) => entry(`/piece/${p.slug}`, 0.75, "monthly")),
  ];
}
