import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Words } from "@/components/Words";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `${SITE.name} is a furniture and fixture manufacturer. We design and build store fixtures, sofas, beds, office and school furniture in our own factories, to your drawings and your size.`,
  alternates: { canonical: "/about" },
};

const VALUES = [
  ["We say when something won't work.", "If a fabric won't suit your home, or a sofa won't clear your stairwell, you hear it before anything is built."],
  ["We are honest about trade-offs.", "Every material has a downside. We would rather you know it and choose with your eyes open."],
  ["We build to your brief.", "A custom size, finish or quantity is a normal request here, not an exception we grudgingly allow."],
  ["We make it all ourselves.", "Cutting, fabrication, upholstery and finish happen in our own buildings, so we know exactly what went into each piece."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Made by the people who *build it*"
        intro="A manufacturer with its own factories, its own wood line and its own metal line."
        image="/work/fac-4.jpg"
      />

      <section className="on-light bg-ivory">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-24 lg:py-28">
          <Words text="We are the *factory*" className="t-2 text-ink" />
          <div className="space-y-6 text-base leading-relaxed text-ink-soft">
            <p data-reveal>
              We run two factories — 50,000 sq ft in Gorakhpur and 25,000 sq ft in Virar — with a full wood line and a full metal line. Panels, frames, upholstery and finishing all happen in our own buildings, on our own machines.
            </p>
            <p data-reveal>
              Being the manufacturer changes what is possible. The person taking your brief works in the same building as the person cutting the frame, so &ldquo;can you make it 18 centimetres narrower?&rdquo; is a production note, not a reason to say no. That is true for one sofa and for a roll-out across many stores.
            </p>
            <p data-reveal>
              You are welcome to visit. See the machines, handle the materials and watch a piece being made.
            </p>
            <div data-reveal className="pt-2">
              <Link href="/factory" className="link-arrow text-brand">Inside the factory <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-deep text-ivory">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:py-28">
          <p data-reveal="fade" className="eyebrow text-gold">How we work</p>
          <Words text="Four *promises*" className="t-1 mt-5" />
          <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {VALUES.map(([h, b], i) => (
              <div key={h} data-reveal style={{ "--d": i % 2 } as React.CSSProperties} className="border-t border-white/15 pt-6">
                <p className="font-display text-4xl text-gold">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="font-display t-3 mt-4">{h}</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory/65">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="on-light bg-ivory">
        <div className="mx-auto max-w-[1400px] px-5 py-20 text-center sm:px-8 lg:py-32">
          <Words text="Come and *see it*" className="t-1 mx-auto text-ink" />
          <p data-reveal className="mx-auto mt-5 max-w-md text-base text-ink-soft">
            {SITE.address.street}, {SITE.address.city}, {SITE.address.region}
            <br />
            {SITE.hours}
          </p>
          <div data-reveal className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="btn btn-dark">Arrange a visit</Link>
            <Link href="/enquire" className="btn btn-line text-brand">Start a project</Link>
          </div>
        </div>
      </section>
    </>
  );
}
