import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { COLLECTIONS, byCollection, byCode } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Collections",
  description: "Our furniture grouped by design language — the same proportions, seams and legs across every piece in a collection.",
  alternates: { canonical: "/collections" },
};

export default function CollectionsPage() {
  const groups = COLLECTIONS.map((name) => ({ name, items: byCollection(name) })).filter((g) => g.items.length);
  return (
    <>
      <PageHero
        eyebrow="Collections"
        title="Ten ways to *furnish a room*"
        intro="Each collection shares one design language — proportion, stance, seams and legs — so pieces sit well together."
        image={byCode("S112")?.images[0]}
      />
      <section className="on-light bg-ivory">
        <div className="mx-auto grid max-w-[1400px] gap-x-6 gap-y-12 px-5 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-3 lg:py-24">
          {groups.map((g, i) => {
            const cover = g.items.find((p) => p.category === "sofas") ?? g.items[0];
            return (
              <Link
                key={g.name}
                href={`/collections/${g.name.toLowerCase()}`}
                data-reveal
                style={{ "--d": i % 3 } as React.CSSProperties}
                className="group block"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                  <Image
                    src={cover.images[0]}
                    alt=""
                    fill
                    sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-3">
                  <h2 className="font-display text-4xl text-ink transition-colors group-hover:text-gold-ink">{g.name}</h2>
                  <span className="text-xs uppercase tracking-[0.16em] text-ink-muted">{g.items.length} pieces</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
