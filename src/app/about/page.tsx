import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Words } from "@/components/Words";
import { byCode } from "@/lib/catalogue";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `${SITE.name} is a furniture manufacturer. We design and build sofas, beds and chairs in our own workshop, to the size of the room they're made for.`,
  alternates: { canonical: "/about" },
};

const VALUES = [
  ["We say when something won't work.", "If a fabric won't suit your home, or a sofa won't clear your stairwell, you hear it before anything is built."],
  ["We are honest about trade-offs.", "Every material has a downside. We would rather you know it and choose with your eyes open."],
  ["We build to the room.", "A custom width is a normal request here, not an exception we grudgingly allow."],
  ["We make it all ourselves.", "Frame, foam, upholstery and finish happen in one building, so we know exactly what went into each piece."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A workshop with its *own name*"
        intro="For years we built furniture for other people's brands. Now it carries ours."
        image={byCode("S130")?.images[0]}
      />

      <section className="on-light bg-ivory">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-24 lg:py-28">
          <Words text="We are a factory that became a *brand*" className="t-2 text-ink" />
          <div className="space-y-6 text-base leading-relaxed text-ink-soft">
            <p data-reveal>
              The workshop came first. For most of its life it built frames, upholstery and finishes for retailers whose names went on the label. We learned how furniture is really made — and we wanted the work to carry our own name.
            </p>
            <p data-reveal>
              Being the manufacturer changes what is possible. The person taking your brief works in the same building as the person cutting the frame, so &ldquo;can you make it 18 centimetres narrower?&rdquo; is a production note, not a reason to say no.
            </p>
            <p data-reveal>
              You are welcome to visit. Sit on a bare frame, feel the difference between foams, and watch a piece being upholstered.
            </p>
            <div data-reveal className="pt-2">
              <Link href="/workshop" className="link-arrow text-brand">See how it&apos;s made <span aria-hidden="true">→</span></Link>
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
            {SITE.address.street}, {SITE.address.city}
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
