import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { PRODUCTS } from "@/lib/catalogue";
import { FABRICS } from "@/lib/options";

export const metadata: Metadata = {
  title: "Craftsmanship & materials",
  description:
    "The timber, foam, springs and upholstery we build with — and why each was chosen. Performance weave, Belgian linen, bouclé, velvet and full-grain Italian leather, explained honestly.",
  alternates: { canonical: "/craftsmanship" },
};

const MATERIALS = [
  {
    title: "Kiln-dried hardwood",
    where: "Frames",
    body: "Dried to 10–12% moisture before it is cut. Green timber shrinks as it dries in your home, which is what loosens joints and starts the creaking. Ours has already done its moving.",
    spec: "Corner-blocked, glued and screwed",
  },
  {
    title: "High-resilience foam",
    where: "Seats & backs",
    body: "Cut to profile in our workshop, at different densities for seat and back. HR foam recovers its shape rather than compressing flat — the reason a cheap sofa develops a dip where everyone sits.",
    spec: "32–40 kg/m³ depending on zone",
  },
  {
    title: "Serpentine steel springs",
    where: "Seat platform",
    body: "Sprung platforms under the foam, tension-tested across the span. Webbing alone is cheaper and fine in a chair; across a four-metre sectional it eventually sags in the middle.",
    spec: "Tension-tested before upholstery",
  },
  {
    title: "Feather & fibre blends",
    where: "Optional wrap",
    body: "A down-blend wrapped around the foam core where you want a softer, more relaxed look. It needs plumping — we tell people that up front, not after.",
    spec: "Available on all seating",
  },
  {
    title: "Solid metal & timber legs",
    where: "Bases",
    body: "Powder-coated steel or solid oak and walnut, bolted through the frame rather than screwed into a panel. Legs are the first thing to fail on flat-packed furniture.",
    spec: "Bolted through the frame",
  },
  {
    title: "YKK zips & bound seams",
    where: "Covers",
    body: "Covers are removable and dry-cleanable on every upholstered piece. Seams are bound rather than raw-overlocked, so they survive being taken off and put back on.",
    spec: "Removable, dry-cleanable",
  },
];

const FABRIC_NOTES: Record<string, { rub: string; best: string; care: string }> = {
  "Performance Weave": {
    rub: "50,000+ Martindale",
    best: "Families, pets, daily use",
    care: "Blot spills, damp-cloth clean",
  },
  "Belgian Linen": {
    rub: "30,000 Martindale",
    best: "Living rooms, a relaxed look",
    care: "Dry clean covers, expect soft creasing",
  },
  Boucle: {
    rub: "25,000 Martindale",
    best: "Low-traffic, statement pieces",
    care: "Avoid claws — loops can pull",
  },
  Velvet: {
    rub: "40,000 Martindale",
    best: "Formal rooms, rich colour",
    care: "Brush the pile in one direction",
  },
  "Italian Leather": {
    rub: "Full-grain hide",
    best: "Long-term, develops patina",
    care: "Condition twice a year",
  },
};

export default function CraftsmanshipPage() {
  const families = [...new Set(FABRICS.map((f) => f.material))];

  return (
    <>
      <PageHeader
        eyebrow="Materials"
        title="What it's made of, without the marketing"
        intro="Every furniture brand says 'premium materials'. Here is the actual specification — what we use, where we use it, and what the trade-offs are. Including the ones that don't flatter us."
        image={PRODUCTS.find((p) => p.code === "S126")?.images[0]}
      />

      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="reveal max-w-2xl">
          <p className="eyebrow rule-gold text-ink-muted">Construction</p>
          <h2 className="font-display mt-4 text-3xl text-ink sm:text-4xl">
            Six things that decide whether furniture lasts
          </h2>
        </div>

        <div className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {MATERIALS.map((m, i) => (
            <article
              key={m.title}
              className="reveal border-t border-line pt-5"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <p className="text-[0.65rem] tracking-[0.14em] uppercase text-gold-500">
                {m.where}
              </p>
              <h3 className="font-display mt-2 text-xl text-ink">{m.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{m.body}</p>
              <p className="mt-3 text-xs text-ink-muted">{m.spec}</p>
            </article>
          ))}
        </div>
      </section>

      {/* fabric library */}
      <section className="bg-bone-dark">
        <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="reveal max-w-2xl">
            <p className="eyebrow rule-gold text-ink-muted">The upholstery library</p>
            <h2 className="font-display mt-4 text-3xl text-ink sm:text-4xl">
              Five families. Pick by how you live, not by colour.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Martindale is the industry rub-test — the higher the number, the longer
              the fabric resists wear. Anything above 30,000 is fine for a family
              sofa. We will tell you if your choice is wrong for your household.
            </p>
          </div>

          <div className="mt-12 space-y-8">
            {families.map((fam, i) => {
              const swatches = FABRICS.filter((f) => f.material === fam);
              const note = FABRIC_NOTES[fam];
              return (
                <div
                  key={fam}
                  className="reveal grid gap-6 border-t border-line pt-7 lg:grid-cols-[1fr_1.4fr]"
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  <div>
                    <h3 className="font-display text-2xl text-ink">{fam}</h3>
                    <div className="mt-4 flex flex-wrap gap-2.5">
                      {swatches.map((s) => (
                        <span key={s.id} className="flex flex-col items-center gap-1.5">
                          <span
                            className="h-14 w-14 rounded-full ring-1 ring-line"
                            style={{ backgroundColor: s.hex }}
                          />
                          <span className="text-[0.62rem] text-ink-muted">{s.name}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <dl className="grid gap-4 self-start sm:grid-cols-3">
                    {note &&
                      [
                        ["Durability", note.rub],
                        ["Best for", note.best],
                        ["Care", note.care],
                      ].map(([k, v]) => (
                        <div key={k}>
                          <dt className="text-[0.65rem] tracking-[0.12em] uppercase text-ink-muted">
                            {k}
                          </dt>
                          <dd className="mt-1 text-sm text-ink">{v}</dd>
                        </div>
                      ))}
                  </dl>
                </div>
              );
            })}
          </div>

          <div className="mt-12 border border-line bg-bone p-7 text-center">
            <p className="font-display text-2xl text-ink">
              We post physical swatches free of charge
            </p>
            <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-ink-soft">
              No screen shows fabric accurately. Tell us which family interests you
              and we&apos;ll send the actual cloth — put it in your room, in your light,
              for as long as you need.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-block bg-emerald-800 px-7 py-3.5 text-[0.72rem] tracking-[0.14em] uppercase text-bone"
            >
              Request swatches
            </Link>
          </div>
        </div>
      </section>

      {/* honesty section */}
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="reveal mx-auto max-w-3xl">
          <p className="eyebrow rule-gold text-ink-muted">Straight answers</p>
          <h2 className="font-display mt-4 text-3xl text-ink sm:text-4xl">
            Things we&apos;d rather you knew before choosing
          </h2>
          <div className="mt-9 space-y-7">
            {[
              ["Bouclé and cats do not mix.", "The looped texture is exactly what a claw catches. If you have cats, we will steer you to a performance weave instead."],
              ["Linen creases. That is linen.", "Washed Belgian linen has a soft, slightly rumpled look by design. If you want a crisp, taut appearance, choose a performance weave instead."],
              ["Leather is not uniform.", "Full-grain hide carries the animal's own marks — scars, insect bites, grain variation. These are not defects. A perfectly even surface means a heavy pigment coat, which is a lesser material."],
              ["Velvet shades as you sit on it.", "Pile direction catches light differently. The 'patchy' look after someone sits down brushes out and is inherent to every velvet ever woven."],
            ].map(([h, b]) => (
              <div key={h} className="border-t border-line pt-5">
                <h3 className="font-display text-xl text-emerald-800">{h}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
