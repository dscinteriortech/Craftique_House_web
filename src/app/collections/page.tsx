import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { COLLECTIONS, byCollection } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore Craftique by collection — curated ranges of sofas, beds, chairs and tables that share a design language, proportion and detailing.",
  alternates: { canonical: "/collections" },
};

export default function CollectionsPage() {
  const groups = COLLECTIONS.map((name) => ({
    name,
    items: byCollection(name),
  })).filter((g) => g.items.length > 0);

  return (
    <>
      <PageHeader
        eyebrow="Curated ranges"
        title="Collections"
        intro="Pieces grouped by the design language they share — proportion, stance, seam detail and leg profile. Mixing across collections works; staying within one is the shortcut."
      />

      <section className="mx-auto max-w-[1400px] space-y-20 px-4 py-14 sm:px-6 lg:px-8">
        {groups.map((g, gi) => {
          const cover = g.items[0];
          return (
            <div key={g.name} className="reveal" style={{ transitionDelay: `${(gi % 4) * 60}ms` }}>
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
                <div>
                  <p className="eyebrow text-gold-500">{g.items.length} pieces</p>
                  <h2 className="font-display mt-2 text-3xl text-ink sm:text-4xl">
                    {g.name}
                  </h2>
                </div>
                <Link
                  href={`/collections/${g.name.toLowerCase()}`}
                  className="border-b border-gold-500 pb-1 text-[0.72rem] tracking-[0.12em] uppercase text-emerald-800"
                >
                  View collection →
                </Link>
              </div>

              <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {g.items.slice(0, 4).map((p) => (
                  <Link key={p.code} href={`/product/${p.slug}`} className="group">
                    <div className="relative aspect-[4/3] overflow-hidden bg-bone-dark">
                      <Image
                        src={p.images[0]}
                        alt={p.name}
                        fill
                        sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-3 text-sm text-ink group-hover:text-emerald-800">
                      {p.name}
                    </p>
                  </Link>
                ))}
              </div>
              {cover && g.items.length > 4 && (
                <p className="mt-4 text-xs text-ink-muted">
                  +{g.items.length - 4} more in {g.name}
                </p>
              )}
            </div>
          );
        })}
      </section>
    </>
  );
}
