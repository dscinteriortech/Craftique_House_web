import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Words } from "@/components/Words";
import { SITE, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Talk to ${SITE.name} — WhatsApp, phone or email. Ask a question, request samples, arrange a factory visit or start a project.`,
  alternates: { canonical: "/contact" },
};

const FAQ: [string, string][] = [
  ["What do you make?", "Store fixtures, home furniture (sofas, beds, chairs), office furniture, school and institutional furniture, and custom metalwork. If it can be drawn, we can build it."],
  ["Can you handle many stores or sites?", "Yes. We make repeat fixtures to one standard and send them to each site, with fitting support where needed."],
  ["Can you build to an exact size?", "Yes. Give us the dimensions or a drawing and we build to it. It is the main advantage of working with a manufacturer."],
  ["Can a layout be changed?", "Yes. Mirror the chaise, add a seat or an ottoman, or split a long run into modules that fit through your stairwell."],
  ["What if I want something that isn't in the portfolio?", "We build bespoke from a sketch, a photograph, or just dimensions and a description. Our team draws it, and nothing is built until you approve."],
  ["Can I see the fabric first?", "Yes. We can post physical swatches anywhere in India. No screen shows fabric accurately, so we'd rather you saw the real cloth in your own light."],
  ["How long does a piece take?", "Typically four to six weeks, longer for fully bespoke work. Everything is made to order."],
  ["Do you deliver across India?", "Yes. Our own team delivers and assembles, then takes the packaging away."],
  ["What if it won't fit through the door?", "Tell us early and we build it in modules that will. It's the most common problem with large sofas, and entirely avoidable if we know in advance."],
  ["How do I clean the upholstery?", "Covers are removable and dry-cleanable. Blot spills straight away rather than rubbing, which pushes the stain into the weave."],
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function ContactPage() {
  const ways = [
    { t: "WhatsApp", d: "The fastest way. Send a drawing or a photo and we'll reply with ideas.", a: "Open WhatsApp", h: waLink(`Hi ${SITE.name}, I have a question.`), ext: true },
    { t: "Phone", d: SITE.hours, a: SITE.phone, h: `tel:${SITE.phone.replace(/\s/g, "")}` },
    { t: "Email", d: "For drawings, details and contract work.", a: SITE.email, h: `mailto:${SITE.email}` },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <PageHero
        eyebrow="Contact"
        title="Let's *talk*"
        intro="Messages reach the team in the factory, so we can usually answer a question about construction on the spot."
        image="/work/fac-5.jpg"
      />

      <section className="on-light bg-ivory">
        <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:py-24">
          <div className="grid gap-4 md:grid-cols-3">
            {ways.map((w, i) => (
              <a
                key={w.t}
                href={w.h}
                {...(w.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                data-reveal
                style={{ "--d": i } as React.CSSProperties}
                className="group flex min-h-56 flex-col justify-between border border-ink/12 p-7 transition-colors hover:border-brand hover:bg-brand hover:text-ivory"
              >
                <div>
                  <p className="font-display text-4xl">{w.t}</p>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed opacity-70">{w.d}</p>
                </div>
                <span className="mt-8 flex items-center justify-between text-sm font-semibold">
                  {w.a}
                  <span aria-hidden="true" className="text-gold-ink transition-transform duration-500 group-hover:translate-x-1 group-hover:text-gold">→</span>
                </span>
              </a>
            ))}
          </div>

          <div className="mt-16 grid gap-10 border-t border-line pt-14 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
            <div>
              <p data-reveal="fade" className="eyebrow text-gold-ink">Visit</p>
              <h2 data-reveal className="font-display t-2 mt-4 text-ink">The factory</h2>
              <address data-reveal className="mt-5 text-base not-italic leading-relaxed text-ink-soft">
                {SITE.address.street}, {SITE.address.city}
                <br />
                {SITE.address.region} {SITE.address.postal}
                <br />
                Second factory: Virar, Maharashtra
                <br />
                <span className="text-ink-muted">{SITE.hours}</span>
              </address>
              <div data-reveal className="mt-7">
                <Link href="/enquire" className="btn btn-dark">Start a project</Link>
              </div>
            </div>

            <div>
              <p data-reveal="fade" className="eyebrow text-gold-ink">Questions</p>
              <Words text="Good to *know*" className="t-2 mt-4 text-ink" />
              <div className="mt-8 divide-y divide-line border-y border-line">
                {FAQ.map(([q, a]) => (
                  <details key={q} className="group py-1">
                    <summary className="flex cursor-pointer items-start justify-between gap-6 py-5">
                      <span className="text-base font-semibold text-ink">{q}</span>
                      <span className="plus mt-0.5 shrink-0 text-2xl leading-none text-gold-ink transition-transform duration-300">+</span>
                    </summary>
                    <p className="max-w-xl pb-6 pr-8 text-sm leading-relaxed text-ink-soft">{a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
