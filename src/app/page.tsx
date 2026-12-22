import Link from "next/link";
import Image from "next/image";
import { ProductCard } from "@/components/ProductCard";
import { ProjectCard } from "@/components/ProjectCard";
import { ClientWall } from "@/components/ClientWall";
import { Marquee } from "@/components/Marquee";
import { Rail } from "@/components/Rail";
import { ScrollStory } from "@/components/ScrollStory";
import { MaterialsPicker } from "@/components/MaterialsPicker";
import { SofaDraw } from "@/components/SofaDraw";
import { Words } from "@/components/Words";
import { PRODUCTS, byCode } from "@/lib/catalogue";
import { MATERIALS } from "@/lib/options";
import { CLIENT_LOGOS, FACTORY, PROJECTS, RANGE, WOOD_MACHINES, METAL_MACHINES } from "@/data/work";
import { SITE, waLink } from "@/lib/site";
import type { Product } from "@/lib/types";

const pick = (codes: string[]) => codes.map(byCode).filter(Boolean) as Product[];

const HERO = ["/work/sn_5.jpg", byCode("S109")!.images[0], "/work/pa_1.jpg", "/work/fac-4.jpg"];
const FEATURED = pick(["S109", "S130", "S112", "S132", "S149", "S158", "S184", "S171"]);
const MACHINES = WOOD_MACHINES.length + METAL_MACHINES.length;

const STORY = [
  {
    n: "01",
    title: "Drawings & samples",
    body: "Your layout or sketch becomes fixture drawings and shop-floor detail sheets. Veneers, laminates, metals and fabrics are approved on real samples first.",
    image: "/work/bt_2.jpg",
  },
  {
    n: "02",
    title: "Fabrication",
    body: "Panels are cut, edge-banded and routed on our wood line. Steel is laser-cut, bent and welded on our metal line. Nothing is outsourced.",
    image: "/work/fac-4.jpg",
  },
  {
    n: "03",
    title: "Finishing & assembly",
    body: "Surface finish, hardware, upholstery and lighting all go in before a piece leaves the building.",
    image: "/work/cp_6.jpg",
  },
  {
    n: "04",
    title: "Checked & dispatched",
    body: "Every unit is inspected and pre-assembled against the drawing, then packed, labelled and sent to site.",
    image: "/work/pa_2.jpg",
  },
];

const STATEMENT =
  "We design and build every piece ourselves — sofas for homes, fixtures for stores, desks for offices and schools — in factories we run ourselves.";

export default function Home() {
  return (
    <>
      {/* ───────── hero ───────── */}
      <section data-hero className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-brand-deep text-ivory">
        <div className="absolute inset-0 -z-10">
          {HERO.map((src, i) => (
            <div key={src} className="hero-slide absolute inset-0">
              <div className="absolute inset-0">
                <Image
                  src={src}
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
            Furniture &amp; fixture manufacturers
          </p>
          <Words as="h1" text="Built for the spaces *people remember.*" className="h-hero mt-5 max-w-5xl" delay={150} />
          <p
            data-reveal
            style={{ "--d": 5 } as React.CSSProperties}
            className="mt-7 max-w-lg text-base leading-relaxed text-ivory/75 sm:text-lg"
          >
            Sofas and beds, store fixtures, office and school furniture, metalwork. Built in wood, metal and fabric, from a single piece to a full store rollout.
          </p>
          <div data-reveal style={{ "--d": 7 } as React.CSSProperties} className="mt-9 flex flex-wrap gap-3">
            <Link href="/projects" className="btn btn-gold">
              See our projects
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
              {FACTORY.totalSqFt.toLocaleString("en-IN")} sq ft · {MACHINES} machines · 2 factories
            </span>
          </div>
        </div>
      </section>

      {/* ───────── ticker ───────── */}
      <Marquee
        className="border-y border-white/10 bg-brand py-5 text-ivory"
        itemClass="font-display text-3xl italic sm:text-4xl"
        items={["Store fixtures", "Sofas & beds", "Office furniture", "School furniture", "Metalwork", "Built in-house"]}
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
            <Link data-reveal href="/range" className="link-arrow text-brand">
              Everything we make <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {RANGE.map((r, i) => (
              <Link
                key={r.slug}
                href={`/range#${r.slug}`}
                data-reveal="clip"
                style={{ "--d": i % 3 } as React.CSSProperties}
                className="group relative block aspect-[4/3] overflow-hidden bg-brand sm:aspect-[4/5]"
              >
                <Image
                  src={r.image}
                  alt=""
                  fill
                  sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/90 via-brand-deep/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-ivory sm:p-7">
                  <p className="eyebrow text-gold">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="font-display mt-2 text-3xl sm:text-4xl">{r.title}</h3>
                  <p className="mt-2 max-w-[18rem] text-sm text-ivory/70">{r.items.slice(0, 3).join(" · ")}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── projects rail ───────── */}
      <section className="on-light bg-sand py-20 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <Words text="Selected *projects*" className="t-1 text-ink" />
            <Link data-reveal href="/projects" className="link-arrow text-brand">
              All projects <span aria-hidden="true">→</span>
            </Link>
          </div>
          <Rail>
            {PROJECTS.map((p, i) => (
              <div key={p.slug} className="w-[80vw] sm:w-[24rem] lg:w-[28rem]">
                <ProjectCard project={p} index={i} sizes="(max-width:640px) 80vw, 450px" />
              </div>
            ))}
          </Rail>
        </div>
      </section>

      {/* ───────── factory ───────── */}
      <section className="bg-brand-deep text-ivory">
        <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:items-center lg:gap-20">
            <div>
              <p data-reveal="fade" className="eyebrow text-gold">
                The factory
              </p>
              <Words text="Everything in-house. *Under one roof.*" className="t-1 mt-5" />
              <p data-reveal className="mt-6 max-w-md text-base leading-relaxed text-ivory/65">
                Our own wood line and metal line, in two factories — so quality, lead time and cost stay in our hands.
              </p>
              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-white/12 pt-8">
                {[
                  [FACTORY.totalSqFt, "", "sq ft of space"],
                  [MACHINES, "", "machines"],
                  [2, "", "factories"],
                ].map(([n, suffix, label], i) => (
                  <div key={String(label)} data-reveal style={{ "--d": i } as React.CSSProperties}>
                    <p data-count={n} data-suffix={suffix} className="font-display text-4xl text-gold sm:text-5xl">
                      {(n as number).toLocaleString("en-IN")}
                    </p>
                    <p className="mt-2 text-[0.68rem] uppercase tracking-[0.16em] text-ivory/55">{label}</p>
                  </div>
                ))}
              </div>
              <div data-reveal className="mt-10">
                <Link href="/factory" className="link-arrow text-gold">
                  Inside the factory <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 lg:gap-4">
              <div data-reveal="clip" className="relative col-span-2 aspect-[16/9] overflow-hidden bg-brand">
                <Image src={FACTORY.photos[1].src} alt="Inside the factory" fill sizes="(max-width:1024px) 100vw, 55vw" className="parallax object-cover" />
              </div>
              <div data-reveal="clip" style={{ "--d": 1 } as React.CSSProperties} className="relative aspect-[4/3] overflow-hidden bg-brand">
                <Image src={FACTORY.photos[0].src} alt="The factory building" fill sizes="(max-width:1024px) 50vw, 27vw" className="object-cover" />
              </div>
              <div data-reveal="clip" style={{ "--d": 2 } as React.CSSProperties} className="relative aspect-[4/3] overflow-hidden bg-brand">
                <Image src={FACTORY.photos[3].src} alt="Machines on the factory floor" fill sizes="(max-width:1024px) 50vw, 27vw" className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── how it's made ───────── */}
      <section className="bg-brand text-ivory">
        <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:py-32">
          <div className="mb-14 max-w-2xl lg:mb-20">
            <p data-reveal="fade" className="eyebrow text-gold">
              How we work
            </p>
            <Words text="From drawing to *dispatch*" className="t-1 mt-5" />
          </div>
          <ScrollStory steps={STORY} />
        </div>
      </section>

      {/* ───────── clients ───────── */}
      <section className="bg-brand-deep text-ivory">
        <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:py-28">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <Words text="Brands we've made *for*" className="t-1" />
            <p data-reveal className="max-w-xs text-sm text-ivory/55">
              {Math.floor(CLIENT_LOGOS.length / 10) * 10}+ brands, mostly in retail.
            </p>
          </div>
          <ClientWall />
        </div>
      </section>

      {/* ───────── home furniture ───────── */}
      <section className="on-light bg-sand py-20 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p data-reveal="fade" className="eyebrow text-gold-ink">
                Home furniture
              </p>
              <Words text="Furniture for *the home*" className="t-1 mt-5 text-ink" />
            </div>
            <Link data-reveal href="/portfolio" className="link-arrow text-brand">
              Browse all {PRODUCTS.length} pieces <span aria-hidden="true">→</span>
            </Link>
          </div>
          <Rail>
            {FEATURED.map((p) => (
              <div key={p.code} className="w-[80vw] sm:w-[22rem] lg:w-[25rem]">
                <ProductCard product={p} sizes="(max-width:640px) 80vw, 400px" />
              </div>
            ))}
          </Rail>
        </div>
      </section>

      {/* ───────── fabrics ───────── */}
      <section className="on-light bg-ivory py-20 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="mb-12 max-w-2xl lg:mb-16">
            <p data-reveal="fade" className="eyebrow text-gold-ink">
              Upholstery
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

      {/* ───────── call to action ───────── */}
      <section className="grain relative isolate overflow-hidden bg-brand text-ivory">
        <div className="absolute inset-0 -z-10">
          <Image src="/work/sn_2.jpg" alt="" fill sizes="100vw" className="parallax object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-brand via-brand/70 to-brand" />
        </div>
        <div className="mx-auto max-w-[1400px] px-5 py-24 text-center sm:px-8 lg:py-40">
          <p data-reveal="fade" className="eyebrow text-gold">
            Start a project
          </p>
          <Words text="Bring us the drawing. *We'll build it.*" className="t-1 mx-auto mt-6 max-w-4xl" />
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
