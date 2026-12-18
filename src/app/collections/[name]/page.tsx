import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShopBrowser } from "@/components/ShopBrowser";
import { COLLECTIONS, byCollection } from "@/lib/catalogue";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ name: c.toLowerCase() }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ name: string }>;
}): Promise<Metadata> {
  const { name } = await params;
  const items = byCollection(name);
  if (!items.length) return { title: "Collection not found" };
  const title = items[0].collection;
  return {
    title: `${title} collection`,
    description: `The ${title} collection — ${items.length} pieces sharing the same proportion, stance and detailing. Made in our own workshop.`,
    alternates: { canonical: `/collections/${name.toLowerCase()}` },
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;
  const items = byCollection(name);
  if (!items.length) notFound();

  const title = items[0].collection;

  return (
    <ShopBrowser
      products={items}
      title={`${title} collection`}
      intro={`${items.length} pieces that share a design language — the same proportion, seam detail and leg profile. Every one can still be resized or re-upholstered for a different room.`}
    />
  );
}
