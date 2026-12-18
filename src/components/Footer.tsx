import Link from "next/link";
import { Logo } from "./Logo";
import { CATEGORIES } from "@/lib/catalogue";
import { SITE, waLink } from "@/lib/site";

const COLUMNS = [
  {
    title: "Portfolio",
    links: [
      { href: "/shop", label: "All work" },
      ...CATEGORIES.map((c) => ({ href: `/shop/${c.slug}`, label: c.plural })),
      { href: "/collections", label: "Collections" },
    ],
  },
  {
    title: "The workshop",
    links: [
      { href: "/manufacturing", label: "Our manufacturing" },
      { href: "/craftsmanship", label: "Craftsmanship & materials" },
      { href: "/customisation", label: "Customisation" },
      { href: "/about", label: "About us" },
    ],
  },
  {
    title: "Get in touch",
    links: [
      { href: "/contact", label: "Contact us" },
      { href: "/tell-us-about-your-room", label: "Start a project enquiry" },
      { href: "/faq", label: "FAQ" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 bg-emerald-900 text-bone">
      {/* newsletter / consultation strip */}
      <div className="border-b border-bone/10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="eyebrow text-gold-400">Have a project in mind?</p>
            <h2 className="font-display mt-2 text-3xl sm:text-4xl">
              Let&apos;s talk about it.
            </h2>
            <p className="mt-2 max-w-xl text-sm text-bone/70">
              Tell us about the space and what you need. We&apos;ll come back with ideas,
              fabric suggestions and what&apos;s possible in our workshop.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/tell-us-about-your-room"
              className="bg-gold-500 px-6 py-3.5 text-[0.72rem] tracking-[0.14em] uppercase text-emerald-900 transition-colors hover:bg-gold-400"
            >
              Start an enquiry
            </Link>
            <a
              href={waLink(`Hi ${SITE.name}, I'd like to talk about a project.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-bone/30 px-6 py-3.5 text-[0.72rem] tracking-[0.14em] uppercase transition-colors hover:border-gold-400 hover:text-gold-400"
            >
              WhatsApp us
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1400px] gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.4fr_repeat(3,1fr)] lg:px-8">
        <div>
          <Logo tone="bone" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-bone/65">
            We are a furniture manufacturer, not a reseller. Every piece in this
            portfolio was cut, framed, upholstered and finished in our own workshop.
          </p>
          <div className="mt-6 space-y-1.5 text-sm text-bone/65">
            <p>{SITE.address.street}</p>
            <p>
              {SITE.address.city}, {SITE.address.region} {SITE.address.postal}
            </p>
            <p className="pt-2">
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="hover:text-gold-400">
                {SITE.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${SITE.email}`} className="hover:text-gold-400">
                {SITE.email}
              </a>
            </p>
            <p className="pt-2 text-bone/45">{SITE.hours}</p>
          </div>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <p className="eyebrow text-gold-400">{col.title}</p>
            <ul className="mt-5 space-y-2.5">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-bone/65 transition-colors hover:text-bone"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-bone/10">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-4 py-6 text-xs text-bone/50 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-5">
            <Link href="/privacy" className="hover:text-bone">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-bone">
              Terms of Use
            </Link>
            <a
              href={SITE.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-bone"
            >
              Instagram
            </a>
            <a
              href={SITE.social.pinterest}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-bone"
            >
              Pinterest
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
