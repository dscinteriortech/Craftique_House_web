import Link from "next/link";
import { Logo } from "./Logo";
import { CATEGORIES } from "@/lib/catalogue";
import { SITE, waLink } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-deep text-ivory">
      <div className="mx-auto max-w-[1400px] px-5 pb-10 pt-16 sm:px-8 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/60">
              Store fixtures, sofas and beds, office and school furniture — designed, built and finished in our own factories.
            </p>
            <a
              href={waLink(`Hi ${SITE.name}, I'd like to talk about a project.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold mt-7"
            >
              Chat on WhatsApp
            </a>
          </div>

          <FooterCol title="Our work">
            <FooterLink href="/projects">Projects</FooterLink>
            <FooterLink href="/range">What we make</FooterLink>
            <FooterLink href="/portfolio">Home furniture</FooterLink>
            {CATEGORIES.map((c) => (
              <FooterLink key={c.slug} href={`/portfolio/${c.slug}`}>
                {c.plural}
              </FooterLink>
            ))}
            <FooterLink href="/collections">Collections</FooterLink>
          </FooterCol>

          <FooterCol title="Company">
            <FooterLink href="/factory">Factory</FooterLink>
            <FooterLink href="/about">About</FooterLink>
            <FooterLink href="/contact">Contact &amp; FAQ</FooterLink>
            <FooterLink href="/enquire">Start a project</FooterLink>
          </FooterCol>

          <FooterCol title="Visit & contact">
            <li className="text-sm leading-relaxed text-ivory/60">
              Factories in {SITE.address.city}, {SITE.address.region}
              <br />
              and Virar, Maharashtra
            </li>
            <li>
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="text-sm text-ivory/60 transition-colors hover:text-gold">
                {SITE.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="text-sm text-ivory/60 transition-colors hover:text-gold">
                {SITE.email}
              </a>
            </li>
            <li className="text-sm text-ivory/40">{SITE.hours}</li>
          </FooterCol>
        </div>

        {/* oversized wordmark — decorative */}
        <p
          aria-hidden="true"
          className="font-display outline-text pointer-events-none mt-16 select-none text-center text-[17vw] leading-[0.8] tracking-[0.04em] uppercase lg:mt-24"
          style={{ WebkitTextStrokeColor: "rgb(233 167 73 / 0.22)" }}
        >
          Craftique
        </p>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-ivory/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacy" className="hover:text-ivory">Privacy</Link>
            <Link href="/terms" className="hover:text-ivory">Terms</Link>
            <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-ivory">Instagram</a>
            <a href={SITE.social.pinterest} target="_blank" rel="noopener noreferrer" className="hover:text-ivory">Pinterest</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="eyebrow text-gold">{title}</p>
      <ul className="mt-5 space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-sm text-ivory/60 transition-colors hover:text-gold">
        {children}
      </Link>
    </li>
  );
}
