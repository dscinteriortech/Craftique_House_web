import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { PortfolioBrowser } from "@/components/PortfolioBrowser";
import { CategoryChips } from "@/components/CategoryChips";
import { CATEGORIES, byCategory } from "@/lib/catalogue";
import type { CategorySlug } from "@/lib/types";

const COPY: Record<CategorySlug, { title: string; intro: string }> = {
  sofas: {
    title: "Modular *sofas*",
    intro: "Seats, chaises and ottomans on solid hardwood frames. Every layout can be mirrored, extended or built to the width of your wall.",
  },
  beds: {
    title: "Upholstered *beds*",
    intro: "Deep, softly tapered headboards on strong frames — with an optional storage base that uses the whole footprint.",
  },
  chairs: {
    title: "Accent *chairs*",
    intro: "Compact seating that sits well beside a large sofa, in the same fabrics and the same construction.",
  },
  tables: {
    title: "Coffee *tables*",
    intro: "Cut and finished in our workshop to suit the seating heights across the range.",
  },
};

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const copy = COPY[category as CategorySlug];
  if (!copy) return { title: "Not found" };
  return {
    title: copy.title.replace(/\*/g, ""),
    description: copy.intro,
    alternates: { canonical: `/portfolio/${category}` },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const slug = category as CategorySlug;
  const copy = COPY[slug];
  const products = byCategory(slug);
  if (!copy || !products.length) notFound();

  return (
    <>
      <PageHero eyebrow="Portfolio" title={copy.title} intro={copy.intro} image={products[Math.min(3, products.length - 1)].images[0]}>
        <CategoryChips active={slug} />
      </PageHero>
      <PortfolioBrowser products={products} />
    </>
  );
}
