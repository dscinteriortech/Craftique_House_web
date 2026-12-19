import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PieceView } from "@/components/PieceView";
import { ProductCard } from "@/components/ProductCard";
import { Rail } from "@/components/Rail";
import { PRODUCTS, getProduct, relatedTo } from "@/lib/catalogue";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return { title: "Piece not found" };
  const title = `${p.name} — ${p.config}`;
  const description = `${p.blurb} Made in our own workshop, in many fabrics and custom sizes.`;
  return {
    title,
    description,
    alternates: { canonical: `/piece/${p.slug}` },
    openGraph: {
      title,
      description,
      url: `${SITE.url}/piece/${p.slug}`,
      images: [{ url: `/img/p/${p.images[0].split("/").pop()!.replace(/\.[^.]+$/, "")}.webp`, width: 776, height: 479, alt: p.name }],
      type: "website",
    },
  };
}

export default async function PiecePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const related = relatedTo(product, 8);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.code,
    description: product.blurb,
    image: product.images.map((i) => `${SITE.url}/img/p/${i.split("/").pop()!.replace(/\.[^.]+$/, "")}.webp`),
    brand: { "@type": "Brand", name: SITE.name },
    manufacturer: { "@type": "Organization", name: SITE.name },
    category: product.category,
    ...(product.width && product.depth
      ? {
          width: { "@type": "QuantitativeValue", value: product.width, unitCode: "CMT" },
          depth: { "@type": "QuantitativeValue", value: product.depth, unitCode: "CMT" },
        }
      : {}),
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Portfolio", item: `${SITE.url}/portfolio` },
      { "@type": "ListItem", position: 2, name: product.category, item: `${SITE.url}/portfolio/${product.category}` },
      { "@type": "ListItem", position: 3, name: product.name },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <PieceView product={product} />

      {related.length > 0 && (
        <section className="on-light border-t border-line bg-sand py-16 lg:py-24">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
            <p className="eyebrow text-gold-ink">Related work</p>
            <h2 className="font-display t-2 mb-10 mt-3 text-ink">More from {product.collection}</h2>
            <Rail>
              {related.map((p) => (
                <div key={p.code} className="w-[72vw] sm:w-[20rem]">
                  <ProductCard product={p} sizes="(max-width:640px) 72vw, 320px" />
                </div>
              ))}
            </Rail>
          </div>
        </section>
      )}
      <div className="h-20 bg-sand lg:hidden" />
    </>
  );
}
