import Link from "next/link";
import { SITE, waLink } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <p className="eyebrow text-gold-500">404</p>
      <h1 className="font-display mt-4 text-4xl text-ink sm:text-5xl">
        This page isn&apos;t in the portfolio
      </h1>
      <p className="mt-4 text-base leading-relaxed text-ink-soft">
        The page you were looking for has moved or never existed. If you were after a
        specific piece, our team can find it — or build it.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/shop"
          className="bg-emerald-800 px-7 py-3.5 text-[0.72rem] tracking-[0.14em] uppercase text-bone"
        >
          Browse the portfolio
        </Link>
        <a
          href={waLink(`Hi ${SITE.name}, I couldn't find a page on your site.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="border border-ink/20 px-7 py-3.5 text-[0.72rem] tracking-[0.14em] uppercase text-ink"
        >
          Ask us on WhatsApp
        </a>
      </div>
    </section>
  );
}
