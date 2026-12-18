import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SITE, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Custom sizes, fabric swatches, how long a piece takes to make, delivery and care — answered plainly.",
  alternates: { canonical: "/faq" },
};

const SECTIONS: { title: string; qa: [string, string][] }[] = [
  {
    title: "Custom work",
    qa: [
      ["Can you build to exact dimensions?", "Yes — that is the main advantage of working with a manufacturer. Give us the width in centimetres and we build to it."],
      ["Can the configuration of a piece be changed?", "Yes. Mirror the chaise, add a seat, add an ottoman, or split a long run into modules that fit through a stairwell. The options are shown on every product page."],
      ["What if I want something that isn't in the portfolio?", "We build fully bespoke from a sketch, a photograph or just dimensions and a description. Our team draws it, and nothing is built until you approve."],
      ["Can I see the fabric first?", "We can post physical swatches anywhere in India. No screen shows fabric accurately, so we would rather you had the real cloth in your own light before deciding."],
    ],
  },
  {
    title: "Making & delivery",
    qa: [
      ["How long does a piece take to make?", "Typically four to six weeks for pieces in the portfolio, longer for fully bespoke work. Everything is made to order — nothing sits in a warehouse."],
      ["Do you work across India?", "Yes. Our own team delivers and assembles in the home, then takes the packaging away, rather than handing it to a courier."],
      ["What if it won't fit through the door?", "Tell us early and we build it in modules that will. This is the single most common problem with large sectionals, and it is entirely avoidable if we know in advance."],
    ],
  },
  {
    title: "Care",
    qa: [
      ["How do I clean the upholstery?", "Covers are removable and dry-cleanable on every upholstered piece. Blot spills immediately rather than rubbing — rubbing pushes the stain into the weave."],
      ["Will the cushions flatten?", "High-resilience foam recovers rather than compressing. Feather-wrapped cushions need regular plumping by design — we say so before you choose them, not after."],
      ["Is any fabric safe with pets?", "Performance weave. Avoid bouclé entirely if you have cats — the looped texture is exactly what a claw catches, and no warranty covers that."],
    ],
  },
];

export default function FAQPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: SECTIONS.flatMap((s) =>
      s.qa.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    ),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <PageHeader
        eyebrow="Questions"
        title="Answered plainly"
        intro="Including the answers that don't flatter us. If something here isn't covered, message us — a real person in the workshop will reply."
      />

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        {SECTIONS.map((s, si) => (
          <div key={s.title} className="reveal mb-14" style={{ transitionDelay: `${si * 60}ms` }}>
            <h2 className="font-display text-2xl text-emerald-800">{s.title}</h2>
            <div className="mt-5 divide-y divide-line border-y border-line">
              {s.qa.map(([q, a]) => (
                <details key={q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
                    <span className="text-base text-ink">{q}</span>
                    <span className="mt-1 shrink-0 text-gold-500 transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 pr-8 text-sm leading-relaxed text-ink-soft">{a}</p>
                </details>
              ))}
            </div>
          </div>
        ))}

        <div className="reveal border border-line bg-bone-dark p-8 text-center">
          <p className="font-display text-2xl text-ink">Still not sure?</p>
          <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-ink-soft">
            Send us a photo of the space on WhatsApp. It is usually faster than
            reading any of this.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={waLink(`Hi ${SITE.name}, I have a question.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-800 px-7 py-3.5 text-[0.72rem] tracking-[0.14em] uppercase text-bone"
            >
              Ask on WhatsApp
            </a>
            <Link
              href="/tell-us-about-your-room"
              className="border border-ink/20 px-7 py-3.5 text-[0.72rem] tracking-[0.14em] uppercase text-ink"
            >
              Start a project enquiry
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
