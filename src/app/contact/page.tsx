import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SITE, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact us",
  description: `Talk to ${SITE.name} — WhatsApp, phone or email. Request fabric swatches, arrange a workshop visit, or tell us about a project.`,
  alternates: { canonical: "/contact" },
};

const ROUTES = [
  {
    title: "WhatsApp",
    body: "Fastest way to reach us. Send a photo of the room and we'll reply with suggestions.",
    action: "Open WhatsApp",
    href: waLink(`Hi ${SITE.name}, I have a question.`),
    external: true,
    primary: true,
  },
  {
    title: "Phone",
    body: SITE.hours,
    action: SITE.phone,
    href: `tel:${SITE.phone.replace(/\s/g, "")}`,
  },
  {
    title: "Email",
    body: "For detailed enquiries, drawings and contract work.",
    action: SITE.email,
    href: `mailto:${SITE.email}`,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get in touch"
        title="Talk to the people who build it"
        intro="No call centre and no chatbot. Messages reach the team in the workshop, which is why we can usually answer a question about construction on the spot."
      />

      <section className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {ROUTES.map((r, i) => (
            <div
              key={r.title}
              className={`reveal border p-7 ${
                r.primary ? "border-emerald-800 bg-emerald-50" : "border-line"
              }`}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <h2 className="font-display text-2xl text-ink">{r.title}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{r.body}</p>
              <a
                href={r.href}
                {...(r.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className={`mt-5 inline-block px-6 py-3 text-[0.7rem] tracking-[0.12em] uppercase transition-colors ${
                  r.primary
                    ? "bg-emerald-800 text-bone hover:bg-emerald-700"
                    : "border border-emerald-800 text-emerald-800 hover:bg-emerald-50"
                }`}
              >
                {r.action}
              </a>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="reveal">
            <p className="eyebrow rule-gold text-ink-muted">The workshop</p>
            <h2 className="font-display mt-4 text-3xl text-ink">Visit us</h2>
            <address className="mt-5 space-y-1.5 not-italic text-sm text-ink-soft">
              <p>{SITE.address.street}</p>
              <p>
                {SITE.address.city}, {SITE.address.region} {SITE.address.postal}
              </p>
              <p className="pt-2 text-ink-muted">{SITE.hours}</p>
            </address>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-ink-soft">
              We don&apos;t run a showroom — you would be visiting the production floor.
              Message us first so someone is free to walk you round properly.
            </p>
            <a
              href={waLink(`Hi ${SITE.name}, I'd like to visit the workshop.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block bg-emerald-800 px-7 py-3.5 text-[0.72rem] tracking-[0.14em] uppercase text-bone"
            >
              Arrange a visit
            </a>
          </div>

          <div className="reveal space-y-5">
            <p className="eyebrow rule-gold text-ink-muted">Common requests</p>
            {[
              ["Fabric swatches", "We can post the actual cloth anywhere in India.", waLink("Hi, please send me fabric swatches.")],
              ["Start a project", "Send dimensions and a photo — we'll draw up a layout.", "/tell-us-about-your-room"],
              ["Bulk & contract", "Hotels, offices and developers — we work at volume.", `mailto:${SITE.email}?subject=Contract enquiry`],
            ].map(([title, body, href]) => {
              const ext = href.startsWith("http") || href.startsWith("mailto");
              const cls =
                "flex items-center justify-between gap-4 border-t border-line pt-4 text-left transition-colors hover:text-emerald-800";
              const inner = (
                <>
                  <span>
                    <span className="block font-display text-lg text-ink">{title}</span>
                    <span className="mt-0.5 block text-sm text-ink-soft">{body}</span>
                  </span>
                  <span className="shrink-0 text-emerald-800">→</span>
                </>
              );
              return ext ? (
                <a
                  key={title}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cls}
                >
                  {inner}
                </a>
              ) : (
                <Link key={title} href={href} className={cls}>
                  {inner}
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
