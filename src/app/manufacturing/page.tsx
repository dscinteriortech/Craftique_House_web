import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { PRODUCTS } from "@/lib/catalogue";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our manufacturing",
  description:
    "We are a furniture manufacturer, not a reseller. Inside our workshop: frame shop, foam and fibre, cutting room, upholstery benches and final inspection — and what each stage means for the finished piece.",
  alternates: { canonical: "/manufacturing" },
};

const STAGES = [
  {
    n: "01",
    title: "Timber intake & frame shop",
    body: "Hardwood arrives kiln-dried to 10–12% moisture and is stored in our conditioned shed before it is cut. Every frame is jointed, corner-blocked, glued and screwed — never stapled together from particle board. A frame that moves is a sofa that squeaks in year two, so this is where we spend the most time.",
    proof: "Kiln-dried to 10–12% moisture",
  },
  {
    n: "02",
    title: "Suspension & seat platform",
    body: "Serpentine steel springs or elasticated webbing, depending on the model and the comfort you choose. Each platform is tension-tested across the span before it leaves the bench, because the seat platform — not the foam — is what decides whether a sofa still sits level after a decade.",
    proof: "Every platform tension-tested",
  },
  {
    n: "03",
    title: "Foam & fibre",
    body: "We cut our own high-resilience foam to profile rather than buying pre-cut blocks. Density is specified per zone: firmer under the seat, softer in the back, feather-blend wrap where you've asked for it. This is why our medium actually feels different from our firm.",
    proof: "Profiled in-house, zone by zone",
  },
  {
    n: "04",
    title: "Cutting room",
    body: "Fabric is inspected roll by roll, then pattern-matched and cut. On a large sectional the pattern has to run continuously across modules that were sewn on different benches — that alignment is planned here, before a single panel is cut.",
    proof: "Pattern matched across modules",
  },
  {
    n: "05",
    title: "Upholstery benches",
    body: "One upholsterer takes a piece from bare frame to finished product. Not a line, not a station — one person, one signature. It is slower, and it is the single clearest difference between furniture that is made and furniture that is assembled.",
    proof: "One upholsterer per piece",
  },
  {
    n: "06",
    title: "Inspection & dispatch",
    body: "Seams, symmetry, zip alignment, leg level, cushion fill weights. Anything that fails goes back to the bench it came from. Then it is wrapped, and our own delivery team — not a courier — takes it to your home and assembles it there.",
    proof: "Delivered and installed by our team",
  },
];

export default function ManufacturingPage() {
  const shots = PRODUCTS.filter((p) => p.images.length > 2);

  return (
    <>
      <PageHeader
        eyebrow="Inside the workshop"
        title="A reseller ships boxes. We run a factory."
        intro="Most furniture sold online in India is imported, warehoused and rebadged. Ours is cut, framed, foamed, upholstered and finished under one roof — which is why we can change a dimension instead of explaining why we can't."
        image={PRODUCTS.find((p) => p.code === "S118")?.images[0]}
      />

      {/* the claim, made concrete */}
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="reveal grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow rule-gold text-ink-muted">The difference</p>
            <h2 className="font-display mt-4 text-3xl text-ink sm:text-4xl">
              What owning the factory actually changes
            </h2>
          </div>
          <div className="space-y-6">
            {[
              ["You can change the size.", "A reseller sells what is in the container. We can move a dimension because the jig is ours and the cutting table is downstairs."],
              ["You can see it being made.", "Visitors are welcome. That is not a marketing tour — it is the actual production floor, and you can watch a piece being built."],
              ["We know what is inside.", "We can describe exactly what went into every frame, because we cut, jointed and glued it ourselves. A reseller is relying on someone else's word."],
              ["Nothing is outsourced.", "Frame, foam, upholstery and finish happen under one roof, so quality is decided in one place, by people who can be asked about it."],
            ].map(([h, b]) => (
              <div key={h} className="border-t border-line pt-5">
                <h3 className="font-display text-xl text-emerald-800">{h}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* stages */}
      <section className="bg-emerald-900 text-bone">
        <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="reveal max-w-2xl">
            <p className="eyebrow rule-gold text-gold-400">Six stages</p>
            <h2 className="font-display mt-4 text-3xl sm:text-4xl">
              From timber to your living room
            </h2>
          </div>

          <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {STAGES.map((s, i) => (
              <article
                key={s.n}
                className="reveal border-t border-bone/15 pt-5"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <p className="font-display text-4xl text-gold-400/70">{s.n}</p>
                <h3 className="font-display mt-2 text-xl text-bone">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-bone/65">{s.body}</p>
                <p className="mt-4 inline-block border border-gold-400/40 px-3 py-1.5 text-[0.65rem] tracking-[0.1em] uppercase text-gold-400">
                  {s.proof}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* gallery */}
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="reveal">
          <p className="eyebrow rule-gold text-ink-muted">Work in progress</p>
          <h2 className="font-display mt-4 text-3xl text-ink sm:text-4xl">
            Pieces finished this month
          </h2>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {shots.slice(20, 28).map((p, i) => (
            <Link
              key={p.code}
              href={`/product/${p.slug}`}
              className="reveal group relative aspect-square overflow-hidden bg-bone-dark"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <Image
                src={p.images[1] ?? p.images[0]}
                alt={p.name}
                fill
                sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
                <p className="text-sm text-bone">{p.name}</p>
                <p className="text-xs text-bone/70">{p.code}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* visit */}
      <section className="border-y border-line bg-bone-dark">
        <div className="mx-auto max-w-[1400px] px-4 py-16 text-center sm:px-6 lg:px-8">
          <div className="reveal mx-auto max-w-2xl">
            <p className="eyebrow text-ink-muted">Open door</p>
            <h2 className="font-display mt-4 text-3xl text-ink sm:text-4xl">
              Come and see it for yourself
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              We have a workshop, and you are welcome in it. Sit on the frames, feel
              the foam densities, watch a piece being upholstered.
            </p>
            <p className="mt-4 text-sm text-ink-muted">
              {SITE.address.street}, {SITE.address.city} · {SITE.hours}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                href="/contact"
                className="bg-emerald-800 px-7 py-3.5 text-[0.72rem] tracking-[0.14em] uppercase text-bone"
              >
                Arrange a visit
              </Link>
              <Link
                href="/craftsmanship"
                className="border border-ink/20 px-7 py-3.5 text-[0.72rem] tracking-[0.14em] uppercase text-ink"
              >
                Materials we use
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
