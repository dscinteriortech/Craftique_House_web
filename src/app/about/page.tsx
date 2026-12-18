import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { PRODUCTS } from "@/lib/catalogue";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About us",
  description: `${SITE.name} is a furniture manufacturer. A workshop, a portfolio of 100+ pieces, and furniture built to the dimensions of the room it is made for.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Who we are"
        title="A workshop that became a brand"
        intro="For years we manufactured furniture for other people's brands. Craftique is what happened when we put our own name on the work."
        image={PRODUCTS.find((p) => p.code === "S130")?.images[0]}
      />

      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="reveal mx-auto max-w-3xl">
          <div className="space-y-6 text-base leading-relaxed text-ink-soft">
            <p className="font-display text-2xl leading-snug text-ink">
              We are not a furniture brand that found a factory. We are a factory
              that became a brand.
            </p>
            <p>
              The workshop came first. For most of its life it did contract
              manufacturing — frames, upholstery and finishing for retailers whose
              names went on the label. We learned how furniture is really built, and
              we wanted the work to carry our own name.
            </p>
            <p>
              Being the manufacturer changes what is possible. Because the person
              taking a brief works in the same building as the person cutting the
              frame, &quot;can you make it 18 centimetres narrower?&quot; is a
              production note rather than a reason to say no.
            </p>
            <p>
              What we have is a workshop you are welcome to visit and a portfolio of
              over a hundred pieces, each of which can be resized, re-upholstered or
              reconfigured for a new room.
            </p>
          </div>

          <dl className="mt-14 grid grid-cols-2 gap-8 border-t border-line pt-10 sm:grid-cols-4">
            {[
              ["2009", "Workshop founded"],
              ["104", "Pieces in the portfolio"],
              ["40+", "Upholstery options"],
              ["100%", "Built in-house"],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="font-display text-4xl text-gold-500">{n}</dt>
                <dd className="mt-1.5 text-[0.7rem] tracking-[0.1em] uppercase text-ink-muted">
                  {l}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-bone-dark">
        <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="reveal max-w-2xl">
            <p className="eyebrow rule-gold text-ink-muted">How we work</p>
            <h2 className="font-display mt-4 text-3xl text-ink sm:text-4xl">
              Four commitments
            </h2>
          </div>
          <div className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2">
            {[
              ["We tell you when something won't work.", "If the bouclé will not survive your cats, or the sectional will not clear your stairwell, you hear it before anything is built — not after."],
              ["We are honest about trade-offs.", "Every material has a downside. We would rather you know it up front, and choose with your eyes open."],
              ["We build to the room, not to a size chart.", "Custom width is a standard service here, not an exception we grudgingly allow."],
              ["We make everything ourselves.", "Frame, foam, upholstery and finish all happen in one building, so we know exactly what went into every piece."],
            ].map(([h, b], i) => (
              <div
                key={h}
                className="reveal border-t border-line pt-5"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <h3 className="font-display text-xl text-emerald-800">{h}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-16 text-center sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-2xl">
          <h2 className="font-display text-3xl text-ink sm:text-4xl">
            Come and see the workshop
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            The best way to understand what we do is to stand in it. Sit on a bare
            frame, feel the difference between our foam densities, and watch a piece
            being upholstered by the person who will build yours.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="bg-emerald-800 px-7 py-3.5 text-[0.72rem] tracking-[0.14em] uppercase text-bone"
            >
              Arrange a visit
            </Link>
            <Link
              href="/manufacturing"
              className="border border-ink/20 px-7 py-3.5 text-[0.72rem] tracking-[0.14em] uppercase text-ink"
            >
              Inside our manufacturing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
