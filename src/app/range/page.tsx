import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Words } from "@/components/Words";
import { RANGE } from "@/data/work";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "What we make",
  description: `${SITE.name} makes store fixtures, home furniture, office furniture, school and institutional furniture and custom metalwork — all in our own factories.`,
  alternates: { canonical: "/range" },
};

export default function RangePage() {
  return (
    <>
      <PageHero
        eyebrow="What we make"
        title="One factory, *many* kinds of furniture"
        intro="Shop fixtures, sofas, office desks, school benches, steel frames — if it can be drawn, we can build it."
        image="/work/sn_5.jpg"
      />

      <section className="on-light bg-ivory">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          {RANGE.map((r, i) => (
            <article
              key={r.slug}
              id={r.slug}
              className="grid scroll-mt-28 items-center gap-8 border-b border-line py-14 last:border-b-0 lg:grid-cols-2 lg:gap-20 lg:py-24"
            >
              <div className={i % 2 ? "lg:order-2" : ""}>
                <div data-reveal="clip" className="relative aspect-[4/3] overflow-hidden bg-sand">
                  <Image
                    src={r.image}
                    alt={r.imageKind === "example" ? `Example of ${r.title.toLowerCase()}` : r.title}
                    fill
                    sizes="(max-width:1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  {r.imageKind === "example" && (
                    <span className="absolute left-0 top-4 z-10 bg-brand-deep/85 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ivory">
                      Example photo
                    </span>
                  )}
                </div>
              </div>
              <div>
                <p data-reveal="fade" className="font-display text-5xl text-gold-ink">{String(i + 1).padStart(2, "0")}</p>
                <h2 data-reveal className="font-display t-1 mt-3 text-ink">{r.title}</h2>
                <p data-reveal className="mt-4 max-w-md text-base leading-relaxed text-ink-soft">{r.blurb}</p>
                <ul className="mt-6 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                  {r.items.map((it) => (
                    <li key={it} data-reveal className="flex items-start gap-3 text-sm text-ink">
                      <span aria-hidden="true" className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
                      {it}
                    </li>
                  ))}
                </ul>
                <div data-reveal className="mt-8">
                  <Link href={r.href ?? "/enquire"} className="link-arrow text-brand">
                    {r.href === "/projects" ? "See projects" : r.href === "/portfolio" ? "Browse the pieces" : r.href === "/factory" ? "See the factory" : "Ask us about this"}
                    <span aria-hidden="true"> →</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-brand-deep text-ivory">
        <div className="mx-auto max-w-[1400px] px-5 py-20 text-center sm:px-8 lg:py-32">
          <Words text="Don't see what you need? *Ask.*" className="t-1 mx-auto max-w-3xl" />
          <p data-reveal className="mx-auto mt-5 max-w-md text-base text-ivory/70">
            Send a drawing, a photo or just a description. We&apos;ll tell you what it takes.
          </p>
          <div data-reveal className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/enquire" className="btn btn-gold">Start a project</Link>
            <Link href="/contact" className="btn btn-line text-ivory">Contact us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
