import raw from "@/data/products.json";
import type { CategorySlug, Product } from "./types";
import { OPTION_GROUPS } from "./options";

/** Everything shown on the site. Pieces flagged `hidden` in products.json are left out. */
export const PRODUCTS = (raw as Product[]).filter((p) => !p.hidden);

const ALL_CATEGORIES: {
  slug: CategorySlug;
  label: string;
  plural: string;
  blurb: string;
}[] = [
  {
    slug: "sofas",
    label: "Sofa",
    plural: "Sofas",
    blurb: "Modular seating, built to fit the room.",
  },
  {
    slug: "beds",
    label: "Bed",
    plural: "Beds",
    blurb: "Upholstered frames, with optional storage.",
  },
  {
    slug: "chairs",
    label: "Accent Chair",
    plural: "Chairs",
    blurb: "Compact seating in the same fabrics as our sofas.",
  },
  {
    slug: "tables",
    label: "Coffee Table",
    plural: "Tables",
    blurb: "Cut and finished in our workshop.",
  },
];

/** Only categories that currently have visible pieces. */
export const CATEGORIES = ALL_CATEGORIES.filter((c) =>
  PRODUCTS.some((p) => p.category === c.slug),
);

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function byCategory(cat: CategorySlug): Product[] {
  return PRODUCTS.filter((p) => p.category === cat);
}

export const COLLECTIONS = [...new Set(PRODUCTS.map((p) => p.collection))].sort();

export function byCollection(name: string): Product[] {
  return PRODUCTS.filter((p) => p.collection.toLowerCase() === name.toLowerCase());
}

/** Products sharing a collection or category — used under the product page. */
export function relatedTo(p: Product, limit = 4): Product[] {
  const pool = PRODUCTS.filter((q) => q.code !== p.code);
  const sameCollection = pool.filter((q) => q.collection === p.collection);
  const sameCategory = pool.filter(
    (q) => q.category === p.category && q.collection !== p.collection,
  );
  return [...sameCollection, ...sameCategory].slice(0, limit);
}

/** Groups that apply to a given product's category. */
export function groupsFor(cat: CategorySlug) {
  return OPTION_GROUPS.filter((g) => g.categories.includes(cat));
}

/** Sensible starting configuration: first option of each single-select group. */
export function defaultSelections(cat: CategorySlug): Record<string, string | string[]> {
  const out: Record<string, string | string[]> = {};
  for (const g of groupsFor(cat)) {
    out[g.id] = g.type === "single" ? g.options[0].id : [];
  }
  return out;
}

/** Human-readable summary of a configuration, for WhatsApp and email enquiries. */
export function describeSelections(
  cat: CategorySlug,
  selections: Record<string, string | string[]>,
): string[] {
  const lines: string[] = [];
  for (const g of groupsFor(cat)) {
    const picked = selections[g.id];
    if (!picked) continue;
    const ids = Array.isArray(picked) ? picked : [picked];
    if (!ids.length) continue;
    const labels = ids
      .map((id) => g.options.find((o) => o.id === id)?.label)
      .filter(Boolean);
    if (labels.length) lines.push(`${g.label}: ${labels.join(", ")}`);
  }
  return lines;
}

export function byCode(code: string): Product | undefined {
  return PRODUCTS.find((p) => p.code === code);
}
