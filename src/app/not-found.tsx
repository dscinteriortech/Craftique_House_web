import Link from "next/link";
import { Mark } from "@/components/Logo";
import { SITE, waLink } from "@/lib/site";

export default function NotFound() {
  return (
    <section data-hero className="grain relative flex min-h-[100svh] items-center justify-center bg-brand-deep px-5 text-center text-ivory">
      <div className="max-w-xl">
        <Mark className="mx-auto h-16 w-auto text-gold" />
        <p className="eyebrow mt-8 text-gold">404</p>
        <h1 className="font-display t-1 mt-4">This page <em>wandered off</em></h1>
        <p className="mt-5 text-base leading-relaxed text-ivory/65">
          The page you were looking for has moved or never existed. If you were after a specific piece, we can find it — or build it.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/portfolio" className="btn btn-gold">Browse the portfolio</Link>
          <a href={waLink(`Hi ${SITE.name}, I couldn't find a page on your site.`)} target="_blank" rel="noopener noreferrer" className="btn btn-line text-ivory">
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
