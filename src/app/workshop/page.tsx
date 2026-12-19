import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Words } from "@/components/Words";
import { Marquee } from "@/components/Marquee";
import { byCode } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Workshop",
  description:
    "How our furniture is made: frame, springs, foam, cutting, upholstery and inspection — all in our own workshop. Plus the materials we use and what can be customised.",
  alternates: { canonical: "/workshop" },
};

const STAGES = [
  ["01", "Timber & frame", "Hardwood is dried before it is cut, then every frame is jointed, corner-blocked, glued and screwed. A frame that moves is a sofa that creaks, so this is where we take the most care."],
  ["02", "Suspension", "Steel springs or elastic webbing, chosen for the model and the comfort you want. Each seat platform is tested before it leaves the bench."],
  ["03", "Foam", "We cut foam to shape ourselves — firmer under the seat, softer at the back — and add a feather wrap where you want it softer."],
  ["04", "Cutting", "Fabric is checked roll by roll, then cut so the pattern runs cleanly across every module of a large sofa."],
  ["05", "Upholstery", "One upholsterer takes a piece from bare frame to finished product. It is slower, and it is why it feels made rather than assembled."],
  ["06", "Inspection", "Seams, symmetry, zips, legs and cushions are checked one by one. Anything that isn't right goes back to the bench it came from."],
];

const MATERIALS = [
  ["Hardwood frames", "Frames", "Dried before cutting, so joints stay tight for years."],
  ["High-resilience foam", "Seats & backs", "Recovers its shape instead of flattening, so there is no dip where everyone sits."],
  ["Steel springs", "Seat platform", "A sprung platform stays level, even across a long sectional."],
  ["Feather & fibre", "Optional wrap", "A soft wrap over the foam. It needs plumping, and we say so up front."],
  ["Solid legs", "Bases", "Steel, oak or walnut, bolted through the frame rather than screwed into a panel."],
  ["Removable covers", "Upholstery", "Zipped covers that come off for cleaning, with bound seams that last."],
];

const CHOICES = [
  ["Size", "Standard, compact, or built to the exact width of your wall."],
  ["Layout", "Mirror the chaise, add a seat or an ottoman, or split a long run into modules."],
  ["Fabric", "Weave, linen, bouclé, velvet or leather — in our colours or yours."],
  ["Function", "Storage, recline, a pull-out bed, USB-C charging, adjustable headrests."],
];

const GOOD_TO_KNOW = [
  ["Bouclé and cats don't mix.", "The looped texture is exactly what a claw catches. With cats, choose a woven fabric."],
  ["Linen creases.", "That relaxed, rumpled look is part of linen. For a crisp finish, choose a woven fabric."],
  ["Leather isn't uniform.", "Real hide carries natural marks. They aren't defects — they're how you know it's real."],
  ["Velvet changes shade.", "The pile catches light differently as it's brushed. It's how every velvet behaves."],
];

export default function WorkshopPage() {
  return (
    <>
      <PageHero
        eyebrow="The workshop"
        title="Where it's *made*"
        intro="One workshop, every step — from raw timber to the finished piece."
        image={byCode("S149")?.images[0]}
      />

      {/* stages */}
      <section className="bg-brand-deep text-ivory">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:py-28">
          {STAGES.map(([n, title, body]) => (
            <div
              key={n}
              data-reveal
              className="grid gap-4 border-t border-white/12 py-9 lg:grid-cols-[7rem_1fr_1.3fr] lg:items-baseline lg:gap-10 lg:py-12"
            >
              <p className="font-display text-5xl text-gold lg:text-6xl">{n}</p>
              <h2 className="font-display t-2">{title}</h2>
              <p className="max-w-lg text-base leading-relaxed text-ivory/65">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <Marquee
        className="border-y border-line bg-sand py-5 text-brand"
        itemClass="font-display text-3xl italic sm:text-4xl"
        speed="slow"
        items={["Frame", "Springs", "Foam", "Cutting", "Upholstery", "Inspection"]}
      />

      {/* materials */}
      <section className="on-light bg-ivory">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:py-28">
          <div className="max-w-2xl">
            <p data-reveal="fade" className="eyebrow text-gold-ink">Materials</p>
            <Words text="What it's made *from*" className="t-1 mt-5 text-ink" />
          </div>
          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {MATERIALS.map(([title, where, body], i) => (
              <div key={title} data-reveal style={{ "--d": i % 3 } as React.CSSProperties} className="border-t border-ink/15 pt-6">
                <p className="eyebrow text-[0.64rem] text-gold-ink">{where}</p>
                <h3 className="font-display t-3 mt-2 text-ink">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* made to measure */}
      <section className="relative isolate overflow-hidden bg-brand text-ivory">
        <div className="absolute inset-0 -z-10">
          <Image src={byCode("S158")!.images[0]} alt="" fill sizes="100vw" className="parallax object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-brand via-brand/60 to-brand" />
        </div>
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:py-28">
          <div className="max-w-2xl">
            <p data-reveal="fade" className="eyebrow text-gold">Made to measure</p>
            <Words text="Everything can be *changed*" className="t-1 mt-5" />
            <p data-reveal className="mt-6 text-base leading-relaxed text-ivory/70">
              Because we build every piece ourselves, a change is a production note, not a special request.
            </p>
          </div>
          <div className="mt-12 grid gap-px bg-white/12 sm:grid-cols-2 lg:grid-cols-4">
            {CHOICES.map(([title, body], i) => (
              <div key={title} data-reveal style={{ "--d": i } as React.CSSProperties} className="bg-brand p-7 lg:p-9">
                <p className="font-display text-5xl text-gold">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="font-display t-3 mt-6">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/65">{body}</p>
              </div>
            ))}
          </div>
          <div data-reveal className="mt-12">
            <Link href="/enquire" className="btn btn-gold">Start a project</Link>
          </div>
        </div>
      </section>

      {/* honest notes */}
      <section className="on-light bg-ivory">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
            <div>
              <p data-reveal="fade" className="eyebrow text-gold-ink">Good to know</p>
              <Words text="Honest about *fabric*" className="t-1 mt-5 text-ink" />
            </div>
            <div className="divide-y divide-line border-y border-line">
              {GOOD_TO_KNOW.map(([h, b]) => (
                <div key={h} data-reveal className="py-6">
                  <h3 className="font-display t-3 text-ink">{h}</h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink-soft">{b}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
