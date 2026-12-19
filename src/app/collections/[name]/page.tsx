import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { PortfolioBrowser } from "@/components/PortfolioBrowser";
import { COLLECTIONS, byCollection } from "@/lib/catalogue";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ name: c.toLowerCase() }));
}

export async function generateMetadata({ params }: { params: Promise<{ name: string }> }): Promise<Metadata> {
  const { name } = await params;
  const items = byCollection(name);
  if (!items.length) return { title: "Collection not found" };
  const title = items[0].collection;
  return {
    title: `${title} collection`,
    description: `The ${title} collection — ${items.length} pieces sharing the same proportions and detailing, made in our own workshop.`,
    alternates: { canonical: `/collections/${name.toLowerCase()}` },
  };
}

export default async function CollectionPage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const items = byCollection(name);
  if (!items.length) notFound();
  const title = items[0].collection;
  const cover = items.find((p) => p.category === "sofas") ?? items[0];

  return (
    <>
      <PageHero
        eyebrow="Collection"
        title={`The *${title}* collection`}
        intro={`${items.length} pieces that share one design language — the same proportions, seams and legs.`}
        image={cover.images[0]}
      />
      <PortfolioBrowser products={items} showCollections={false} />
    </>
  );
}
