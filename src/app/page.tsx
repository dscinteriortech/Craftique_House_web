import Link from "next/link";
import Image from "next/image";
import { ProductCard } from "@/components/ProductCard";
import { Marquee } from "@/components/Marquee";
import { Rail } from "@/components/Rail";
import { ScrollStory } from "@/components/ScrollStory";
import { MaterialsPicker } from "@/components/MaterialsPicker";
import { SofaDraw } from "@/components/SofaDraw";
import { Words } from "@/components/Words";
import { PRODUCTS, CATEGORIES, COLLECTIONS, byCategory, byCode } from "@/lib/catalogue";
import { MATERIALS } from "@/lib/options";
import { SITE, waLink } from "@/lib/site";
import type { Product } from "@/lib/types";

const pick = (codes: string[]) => codes.map(byCode).filter(Boolean) as Product[];

const HERO = pick(["S109", "S130", "S112", "S106"]);
const FEATURED = pick(["S109", "S130", "S112", "S132", "S149", "S158", "S184", "S171"]);
const COVER: Record<string, string> = { sofas: "S112", beds: "S184", chairs: "S171", tables: "S203" };

const STORY = [
  {
    n: "01",
    title: "The frame",
    body: "Solid hardwood, kiln-dried and joined by hand. Every frame is corner-blocked, glued and screwed — never stapled together.",
    image: byCode("S112")!.images[0],
  },
  {
    n: "02",
    title: "The comfort",
    body: "We cut our own foam to shape — firmer under the seat, softer at the back — so a sofa keeps its form for years.",
    image: byCode("S132")!.images[0],
  },
  {
    n: "03",
    title: "The upholstery",
    body: "Cut, sewn and fitted on our own benches, in woven fabric, linen, bouclé, velvet or leather.",
    image: byCode("S149")!.images[0],
  },
  {
    n: "04",
    title: "The finish",
    body: "Seams, zips and legs are checked one by one. Then it's wrapped and sent to the room it was made for.",
    image: byCode("S158")!.images[0],
  },
];

const STATEMENT =
  "We design and build every piece ourselves — from the first frame to the final stitch — so each one fits the room it is made for.";

export default function Home() {
  return (
    <>
      {/* ───────── hero ───────── */}
      <section data-hero className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-brand-deep text-ivory">
        <div className="absolute inset-0 -z-10">
          {HERO.map((p, i) => (
            <div key={p.code} className="hero-slide absolute inset-0">
              <div className="absolute inset-0">
                <Image
                  src={p.images[0]}
                  alt=""
                  fill
                  priority={i === 0}
                  loading={i === 0 ? "eager" : "lazy"}
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-deep via-brand-deep/55 to-brand-deep/45" />
        </div>

        <div className="mx-auto w-full max-w-[1400px] px-5 pb-14 pt-40 sm:px-8 lg:pb-20">
          <p data-reveal="fade" className="eyebrow text-gold">
            Furniture manufacturers
          </p>
          <Words as="h1" text="Furniture, made *properly.*" className="h-hero mt-5 max-w-5xl" delay={150} />
          <p
            data-reveal
            style={{ "--d": 5 } as React.CSSProperties}
            className="mt-7 max-w-md text-base leading-relaxed text-ivory/75 sm:text-lg"
          >
            Sofas, beds and chairs — designed, built and finished in our own workshop.
          </p>
          <div data-reveal style={{ "--d": 7 } as React.CSSProperties} className="mt-9 flex flex-wrap gap-3">
            <Link href="/portfolio" className="btn btn-gold">
              View our work
            </Link>
            <Link href="/enquire" className="btn btn-line text-ivory">
              Start a project
            </Link>
          </div>

          <div className="mt-14 flex items-end justify-between border-t border-white/15 pt-5 text-[0.7rem] uppercase tracking-[0.18em] text-ivory/55">
            <span className="flex items-center gap-3">
              <span className="relative block h-9 w-px overflow-hidden bg-white/20">
                <span className="absolute inset-x-0 top-0 t-3 animate-[menu-link_1.8s_ease-in-out_infinite] bg-gold" />
              </span>
              Scroll
            </span>
            <span>
              {PRODUCTS.length} pieces · {COLLECTIONS.length} collections
            </span>
          </div>
        </div>
      </section>

      {/* ───────── ticker ───────── */}
      <Marquee
        className="border-y border-white/10 bg-brand py-5 text-ivory"
        itemClass="font-display text-3xl italic sm:text-4xl"
        items={["Sofas", "Beds", "Chairs", "Made to measure", "Fine fabrics", "Built in-house"]}
      />

      {/* ───────── statement ───────── */}
      <section className="on-light bg-ivory">
        <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:py-36">
          <div>
            <p data-reveal="fade" className="eyebrow text-gold-ink">
              Who we are
            </p>
            <p className="scrub-words font-display t-2 mt-7 !leading-[1.15] text-ink">
              {STATEMENT.split(" ").map((w, i) => (
                <span key={i} className="sw">
                  {w}{" "}
                </span>
              ))}
            </p>
            <div data-reveal className="mt-10">
              <Link href="/about" className="link-arrow text-brand">
                Our story <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <SofaDraw />
        </div>
      </section>

      {/* ───────── what we make ───────── */}
      <section className="on-light bg-ivory pb-20 lg:pb-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Words text="What we *make*" className="t-1 text-ink" />
            <Link data-reveal href="/portfolio" className="link-arrow text-brand">
              See everything <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-3 lg:gap-6">
            {CATEGORIES.filter((c) => c.slug !== "tables").map((c, i) => {
              const cover = byCode(COVER[c.slug]) ?? byCategory(c.slug)[0];
              return (
                <Link
                  key={c.slug}
                  href={`/portfolio/${c.slug}`}
                  data-reveal="clip"
                  style={{ "--d": i } as React.CSSProperties}
                  className="group relative block aspect-[4/5] overflow-hidden bg-brand sm:aspect-[3/4]"
                >
                  <Image
                    src={cover.images[0]}
                    alt=""
                    fill
                    sizes="(max-width:640px) 100vw, 33vw"
                    className="parallax object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/90 via-brand-deep/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-ivory sm:p-7">
                    <p className="eyebrow text-gold">{byCategory(c.slug).length} pieces</p>
                    <h3 className="font-display mt-2 text-4xl">{c.plural}</h3>
                    <p className="mt-2 max-w-[16rem] text-sm text-ivory/70">{c.blurb}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────── featured rail ───────── */}
      <section className="on-light bg-sand py-20 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <Words text="Featured *work*" className="t-1 text-ink" />
            <Link data-reveal href="/portfolio" className="link-arrow text-brand">
              View portfolio <span aria-hidden="true">→</span>
            </Link>
          </div>
          <Rail>
            {FEATURED.map((p, i) => (
              <div key={p.code} className="w-[80vw] sm:w-[22rem] lg:w-[25rem]">
                <ProductCard product={p} sizes="(max-width:640px) 80vw, 400px" priority={i < 2 && false} />
              </div>
            ))}
          </Rail>
        </div>
      </section>

      {/* ───────── workshop story ───────── */}
      <section className="bg-brand-deep text-ivory">
        <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:py-32">
          <div className="mb-14 max-w-2xl lg:mb-20">
            <p data-reveal="fade" className="eyebrow text-gold">
              The workshop
            </p>
            <Words text="How a piece is *made*" className="t-1 mt-5" />
            <p data-reveal className="mt-6 text-base leading-relaxed text-ivory/65">
              Frame, foam, upholstery and finish all happen under one roof — so we can answer for every part of it.
            </p>
          </div>
          <ScrollStory steps={STORY} />
          <div data-reveal className="mt-14">
            <Link href="/workshop" className="link-arrow text-gold">
              Inside the workshop <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ───────── fabrics ───────── */}
      <section className="on-light bg-ivory py-20 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="mb-12 max-w-2xl lg:mb-16">
            <p data-reveal="fade" className="eyebrow text-gold-ink">
              Fabrics
            </p>
            <Words text="Pick a fabric. *Feel the difference.*" className="t-1 mt-5 text-ink" />
          </div>
          <MaterialsPicker />
          <ul data-reveal className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-8 text-sm text-ink-soft">
            {MATERIALS.map((m) => (
              <li key={m} className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
                {m}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── numbers ───────── */}
      <section className="bg-brand text-ivory">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-y-12 px-5 py-16 sm:px-8 lg:grid-cols-4 lg:py-24">
          {[
            [PRODUCTS.length, "", "Pieces in our portfolio"],
            [COLLECTIONS.length, "", "Collections"],
            [MATERIALS.length, "", "Material families"],
            [100, "%", "Made in our workshop"],
          ].map(([n, suffix, label], i) => (
            <div key={String(label)} data-reveal style={{ "--d": i } as React.CSSProperties} className="lg:border-l lg:border-white/15 lg:pl-8 lg:first:border-0 lg:first:pl-0">
              <p
                data-count={n}
                data-suffix={suffix}
                className="font-display text-6xl text-gold sm:text-7xl"
              >
                {String(n)}
                {suffix}
              </p>
              <p className="mt-3 text-[0.72rem] uppercase tracking-[0.18em] text-ivory/60">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ───────── collections ───────── */}
      <section className="bg-brand-deep text-ivory">
        <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Words text="Our *collections*" className="t-1" />
            <Link data-reveal href="/collections" className="link-arrow text-gold">
              All collections <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className="mt-12 grid gap-x-16 lg:grid-cols-2">
            {COLLECTIONS.map((c, i) => {
              const n = PRODUCTS.filter((p) => p.collection === c).length;
              return (
                <li key={c} data-reveal style={{ "--d": i % 4 } as React.CSSProperties}>
                  <Link
                    href={`/collections/${c.toLowerCase()}`}
                    className="group flex items-baseline justify-between gap-4 border-b border-white/12 py-5 transition-colors hover:border-gold"
                  >
                    <span className="flex items-baseline gap-5">
                      <span className="w-6 text-xs text-gold/70">{String(i + 1).padStart(2, "0")}</span>
                      <span className="font-display text-4xl transition-all duration-500 group-hover:translate-x-2 group-hover:text-gold sm:text-5xl">
                        {c}
                      </span>
                    </span>
                    <span className="text-xs uppercase tracking-[0.16em] text-ivory/45">{n} pieces</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ───────── call to action ───────── */}
      <section className="grain relative isolate overflow-hidden bg-brand text-ivory">
        <div className="absolute inset-0 -z-10">
          <Image
            src={byCode("S109")!.images[0]}
            alt=""
            fill
            sizes="100vw"
            className="parallax object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand via-brand/70 to-brand" />
        </div>
        <div className="mx-auto max-w-[1400px] px-5 py-24 text-center sm:px-8 lg:py-40">
          <p data-reveal="fade" className="eyebrow text-gold">
            Start a project
          </p>
          <Words text="Have a space in mind? *Let's make something for it.*" className="t-1 mx-auto mt-6 max-w-4xl" />
          <div data-reveal style={{ "--d": 5 } as React.CSSProperties} className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/enquire" className="btn btn-gold">
              Tell us about it
            </Link>
            <a
              href={waLink(`Hi ${SITE.name}, I'd like to talk about a project.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-line text-ivory"
            >
              WhatsApp us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
