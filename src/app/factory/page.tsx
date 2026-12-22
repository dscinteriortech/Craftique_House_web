import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Words } from "@/components/Words";
import { Marquee } from "@/components/Marquee";
import { FACTORY, WOOD_MACHINES, METAL_MACHINES, PROCESS, type Machine } from "@/data/work";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Factory",
  description: `Inside the ${SITE.name} factories: ${FACTORY.totalSqFt.toLocaleString("en-IN")} sq ft across two factories, with a full wood line and metal line under one roof.`,
  alternates: { canonical: "/factory" },
};

function MachineGrid({ items, dark = false }: { items: Machine[]; dark?: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-px bg-line/70 sm:grid-cols-3 lg:grid-cols-5">
      {items.map((m, i) => {
        return (
          <div
            key={m.name}
            data-reveal
            style={{ "--d": i % 5 } as React.CSSProperties}
            className={`flex flex-col p-5 ${dark ? "bg-brand" : "bg-ivory"}`}
          >
            <div className="relative mb-4 aspect-[4/3]">
              <Image
                src={`/work/${m.image}.png`}
                alt=""
                fill
                sizes="(max-width:640px) 45vw, 20vw"
                className="object-contain drop-shadow-[0_6px_10px_rgba(0,0,0,0.18)]"
              />
            </div>
            <h3 className={`font-display text-[1.15rem] leading-tight ${dark ? "text-ivory" : "text-ink"}`}>{m.name}</h3>
            <p className={`mt-1 text-[0.74rem] ${dark ? "text-ivory/55" : "text-ink-muted"}`}>{m.model}</p>
          </div>
        );
      })}
    </div>
  );
}

export default function FactoryPage() {
  return (
    <>
      <PageHero
        eyebrow="The factory"
        title="Everything in-house. *Under one roof.*"
        intro="From raw material to finished piece, every part is cut, built and finished in our own factories."
        image="/work/fac-4.jpg"
      />

      {/* numbers + sites */}
      <section className="bg-brand-deep text-ivory">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:py-28">
          <div className="grid gap-10 border-b border-white/12 pb-12 sm:grid-cols-3 lg:pb-16">
            {[
              [FACTORY.totalSqFt, " sq ft", "of manufacturing space"],
              [18, "", "machines — 10 wood, 8 metal"],
              [2, "", "factories, wood and metal under our control"],
            ].map(([n, suffix, label], i) => (
              <div key={String(label)} data-reveal style={{ "--d": i } as React.CSSProperties}>
                <p className="font-display text-6xl text-gold lg:text-7xl">
                  <span data-count={n as number} data-suffix={suffix as string}>
                    {(n as number).toLocaleString("en-IN")}
                    {suffix}
                  </span>
                </p>
                <p className="mt-3 max-w-[14rem] text-sm text-ivory/65">{label}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {FACTORY.sites.map((s) => (
              <div key={s.place} data-reveal className="border-l-2 border-gold pl-6">
                <p className="eyebrow text-[0.64rem] text-gold">{s.role}</p>
                <h2 className="font-display t-3 mt-2">{s.place}</h2>
                <p className="mt-1 text-sm text-ivory/60">{s.sqft}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* photos */}
      <section className="bg-ivory">
        <div className="mx-auto grid max-w-[1400px] gap-3 px-5 py-12 sm:px-8 md:grid-cols-3 lg:gap-4 lg:py-20">
          {FACTORY.photos.slice(0, 3).map((p, i) => (
            <div key={p.src} data-reveal="clip" style={{ "--d": i } as React.CSSProperties} className="relative aspect-[4/3] overflow-hidden bg-sand">
              <Image src={p.src} alt="Inside the factory" fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      <Marquee
        className="border-y border-line bg-sand py-5 text-brand"
        itemClass="font-display text-3xl italic sm:text-4xl"
        speed="slow"
        items={["Cut", "Band", "Bore", "Route", "Press", "Laser", "Bend", "Weld", "Finish"]}
      />

      {/* wood */}
      <section className="on-light bg-ivory">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:py-28">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p data-reveal="fade" className="eyebrow text-gold-ink">The wood line</p>
              <Words text="Panels, carpentry & *finish*" className="t-1 mt-5 text-ink" />
              <p data-reveal className="mt-5 text-base leading-relaxed text-ink-soft">
                Panel cutting, edge banding, drilling, CNC routing and cold pressing — all in-house, so every piece ships to one standard.
              </p>
            </div>
            <p data-reveal className="eyebrow text-gold-ink">{WOOD_MACHINES.length} machines</p>
          </div>
          <MachineGrid items={WOOD_MACHINES} />
        </div>
      </section>

      {/* metal */}
      <section className="bg-brand text-ivory">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:py-28">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p data-reveal="fade" className="eyebrow text-gold">The metal line</p>
              <Words text="Frames, rails & *structures*" className="t-1 mt-5" />
              <p data-reveal className="mt-5 text-base leading-relaxed text-ivory/65">
                Fabrication and finishing machinery for steel frames, rails and fixtures — cutting, bending, pressing and finishing.
              </p>
            </div>
            <p data-reveal className="eyebrow text-gold">{METAL_MACHINES.length} machines</p>
          </div>
          <MachineGrid items={METAL_MACHINES} dark />
        </div>
      </section>

      {/* process */}
      <section className="bg-brand-deep text-ivory">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:py-28">
          <p data-reveal="fade" className="eyebrow text-gold">How we work</p>
          <Words text="From drawing to *dispatch*" className="t-1 mt-5" />
          <div className="mt-12">
            {PROCESS.map(([n, title, body]) => (
              <div
                key={n}
                data-reveal
                className="grid gap-4 border-t border-white/12 py-8 lg:grid-cols-[7rem_1fr_1.3fr] lg:items-baseline lg:gap-10 lg:py-10"
              >
                <p className="font-display text-5xl text-gold lg:text-6xl">{n}</p>
                <h3 className="font-display t-2">{title}</h3>
                <p className="max-w-lg text-base leading-relaxed text-ivory/65">{body}</p>
              </div>
            ))}
          </div>
          <div data-reveal className="mt-12 flex flex-wrap gap-3">
            <Link href="/enquire" className="btn btn-gold">Start a project</Link>
            <Link href="/projects" className="btn btn-line text-ivory">See our projects</Link>
          </div>
        </div>
      </section>
    </>
  );
}
