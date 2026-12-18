import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShopBrowser } from "@/components/ShopBrowser";
import { CATEGORIES, byCategory } from "@/lib/catalogue";
import type { CategorySlug } from "@/lib/types";
import { SITE } from "@/lib/site";

const COPY: Record<CategorySlug, { title: string; intro: string }> = {
  sofas: {
    title: "Modular sofas",
    intro:
      "Seats, chaises and ottomans on kiln-dried hardwood frames. Every layout can be mirrored, extended or built to your exact wall width — and every one is upholstered in our own workshop.",
  },
  beds: {
    title: "Upholstered beds",
    intro:
      "King and queen frames with deep, softly tapered headboards. Add a hydraulic storage base and the whole footprint of the bed becomes usable storage.",
  },
  chairs: {
    title: "Accent chairs",
    intro:
      "Compact seating that holds its own beside a large sofa. Same upholstery library, same frame construction, smaller footprint.",
  },
  tables: {
    title: "Coffee tables",
    intro:
      "Cut and finished in our workshop, sized to sit correctly against the seat heights across the Craftique range.",
  },
};

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const copy = COPY[category as CategorySlug];
  if (!copy) return { title: "Not found" };

  const count = byCategory(category as CategorySlug).length;
  return {
    title: copy.title,
    description: `${copy.intro} ${count} pieces, made by ${SITE.name}.`,
    alternates: { canonical: `/shop/${category}` },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const slug = category as CategorySlug;
  const copy = COPY[slug];
  if (!copy) notFound();

  const products = byCategory(slug);
  if (!products.length) notFound();

  return (
    <ShopBrowser
      products={products}
      category={slug}
      title={copy.title}
      intro={copy.intro}
    />
  );
}
