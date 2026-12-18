import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Configurator } from "@/components/Configurator";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS, getProduct, relatedTo } from "@/lib/catalogue";
import { SITE } from "@/lib/site";

/** Pre-render every product at build time — fast pages, good for SEO. */
export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return { title: "Product not found" };

  const title = `${p.name} — ${p.config}`;
  const description = `${p.blurb} Made in our own workshop, in 40+ upholsteries and custom sizes.`;

  return {
    title,
    description,
    alternates: { canonical: `/product/${p.slug}` },
    openGraph: {
      title,
      description,
      url: `${SITE.url}/product/${p.slug}`,
      images: [{ url: p.images[0], width: 1400, height: 860, alt: p.name }],
      type: "website",
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = relatedTo(product);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.code,
    description: product.blurb,
    image: product.images.map((i) => `${SITE.url}${i}`),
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
      { "@type": "ListItem", position: 1, name: "Portfolio", item: `${SITE.url}/shop` },
      {
        "@type": "ListItem",
        position: 2,
        name: product.category,
        item: `${SITE.url}/shop/${product.category}`,
      },
      { "@type": "ListItem", position: 3, name: product.name },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <Configurator product={product} />

      {related.length > 0 && (
        <section className="mx-auto max-w-[1400px] border-t border-line px-4 py-16 sm:px-6 lg:px-8">
          <p className="eyebrow rule-gold text-ink-muted">Related work</p>
          <h2 className="font-display mt-4 text-3xl text-ink sm:text-4xl">
            More from {product.collection}
          </h2>
          <div className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.code} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
