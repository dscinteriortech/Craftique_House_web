"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { CATEGORIES, PRODUCTS } from "@/lib/catalogue";
import { SITE, waLink } from "@/lib/site";

const NAV = [
  { href: "/shop", label: "Portfolio", mega: true },
  { href: "/collections", label: "Collections" },
  { href: "/customisation", label: "Customisation" },
  { href: "/manufacturing", label: "Our Manufacturing" },
  { href: "/craftsmanship", label: "Craftsmanship" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);

  // Home has a full-bleed hero, so the bar starts transparent there only.
  const overHero = path === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close every overlay when the route changes. Deriving from `path` during
  // render (rather than in an effect) avoids an extra render pass and the
  // brief flash of a still-open menu on the new page.
  const [lastPath, setLastPath] = useState(path);
  if (lastPath !== path) {
    setLastPath(path);
    if (menu) setMenu(false);
    if (mega) setMega(false);
    if (search) setSearch(false);
  }

  useEffect(() => {
    document.body.style.overflow = menu || search ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menu, search]);

  const solid = scrolled || !overHero || mega;

  return (
    <>
      {/* announcement strip */}
      <div className="bg-emerald-900 text-bone text-[0.7rem] tracking-[0.14em] uppercase">
        <div className="mx-auto flex max-w-[1400px] items-center justify-center gap-2 px-4 py-2 text-center">
          <span className="hidden sm:inline">Designed &amp; made in our own workshop</span>
          <span className="hidden sm:inline text-gold-500">·</span>
          <span>Custom sizes &amp; upholstery</span>
        </div>
      </div>

      <header
        onMouseLeave={() => setMega(false)}
        className={`sticky top-0 z-50 transition-colors duration-300 ${
          solid
            ? "bg-bone/95 backdrop-blur-md border-b border-line"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          {/* mobile menu button */}
          <button
            onClick={() => setMenu(true)}
            aria-label="Open menu"
            className="lg:hidden -ml-1 p-2"
          >
            <Bars tone={solid ? "ink" : "bone"} />
          </button>

          <Link href="/" aria-label={SITE.name} className="shrink-0">
            <Logo tone={solid ? "emerald" : "bone"} />
          </Link>

          {/* desktop nav */}
          <nav className="ml-8 hidden items-center gap-6 lg:flex">
            {NAV.map((item) => {
              const active = path === item.href || path.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => setMega(Boolean(item.mega))}
                  className={`relative text-[0.78rem] tracking-[0.1em] uppercase transition-colors ${
                    solid
                      ? active
                        ? "text-emerald-800"
                        : "text-ink-soft hover:text-emerald-800"
                      : "text-bone/90 hover:text-bone"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute -bottom-1.5 left-0 h-px w-full bg-gold-500" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setSearch(true)}
              aria-label="Search"
              className={`p-2 transition-colors ${solid ? "text-ink-soft hover:text-emerald-800" : "text-bone"}`}
            >
              <IconSearch />
            </button>

            <a
              href={waLink(`Hi ${SITE.name}, I'd like to talk about a project.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 hidden items-center gap-2 bg-emerald-800 px-4 py-2.5 text-[0.72rem] tracking-[0.12em] uppercase text-bone transition-colors hover:bg-emerald-700 sm:inline-flex"
            >
              <IconWhatsApp />
              Enquire
            </a>
          </div>
        </div>

        {/* portfolio mega-menu */}
        {mega && <MegaMenu />}
      </header>

      {menu && <MobileMenu onClose={() => setMenu(false)} />}
      {search && <SearchOverlay onClose={() => setSearch(false)} />}
    </>
  );
}

/* ---------------- mega menu ---------------- */

function MegaMenu() {
  return (
    <div className="hidden border-t border-line bg-bone lg:block">
      <div className="mx-auto grid max-w-[1400px] grid-cols-[1.1fr_2fr] gap-10 px-8 py-9">
        <div>
          <p className="eyebrow rule-gold text-ink-muted">Browse by type</p>
          <ul className="mt-6 space-y-3">
            <li>
              <Link
                href="/shop"
                className="font-display text-2xl text-emerald-800 hover:text-gold-500"
              >
                All furniture
              </Link>
            </li>
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/shop/${c.slug}`}
                  className="font-display text-2xl text-ink transition-colors hover:text-gold-500"
                >
                  {c.plural}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/tell-us-about-your-room"
            className="mt-8 inline-flex items-center gap-2 border-b border-gold-500 pb-1 text-[0.75rem] tracking-[0.12em] uppercase text-emerald-800"
          >
            Start a project enquiry →
          </Link>
        </div>

        <div>
          <p className="eyebrow rule-gold text-ink-muted">Featured work</p>
          <div className="mt-6 grid grid-cols-3 gap-5">
            {PRODUCTS.filter((p) => p.bestseller)
              .slice(0, 3)
              .map((p) => (
                <Link key={p.code} href={`/product/${p.slug}`} className="group">
                  <div className="relative aspect-[4/3] overflow-hidden bg-bone-dark">
                    <Image
                      src={p.images[0]}
                      alt={p.name}
                      fill
                      sizes="220px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-3 text-sm text-ink">{p.name}</p>
                  <p className="text-xs text-ink-muted">{p.config}</p>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- mobile menu ---------------- */

function MobileMenu({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[60] lg:hidden">
      <button
        aria-label="Close menu"
        onClick={onClose}
        className="absolute inset-0 bg-ink/40"
      />
      <div className="absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col overflow-y-auto bg-bone">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <Logo tone="emerald" />
          <button onClick={onClose} aria-label="Close menu" className="p-2">
            <IconClose />
          </button>
        </div>

        <nav className="flex-1 px-5 py-6">
          <p className="eyebrow text-ink-muted">Portfolio</p>
          <ul className="mt-3 space-y-1">
            <li>
              <Link href="/shop" className="block py-2 font-display text-2xl text-emerald-800">
                All furniture
              </Link>
            </li>
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/shop/${c.slug}`}
                  className="block py-2 font-display text-2xl text-ink"
                >
                  {c.plural}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 border-t border-line pt-6">
            <ul className="space-y-1">
              {NAV.filter((n) => !n.mega).map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className="block py-2 text-sm tracking-[0.08em] uppercase text-ink-soft"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/tell-us-about-your-room"
                  className="block py-2 text-sm tracking-[0.08em] uppercase text-emerald-800"
                >
                  Start a project enquiry
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        <a
          href={waLink(`Hi ${SITE.name}, I'd like to talk about a project.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-emerald-800 py-4 text-[0.75rem] tracking-[0.14em] uppercase text-bone"
        >
          <IconWhatsApp /> Chat on WhatsApp
        </a>
      </div>
    </div>
  );
}

/* ---------------- search ---------------- */

function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => ref.current?.focus(), []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const term = q.trim().toLowerCase();
  const hits = term
    ? PRODUCTS.filter((p) =>
        [p.name, p.code, p.collection, p.config, p.category].some((f) =>
          f.toLowerCase().includes(term),
        ),
      ).slice(0, 8)
    : [];

  return (
    <div className="fixed inset-0 z-[70]">
      <button aria-label="Close search" onClick={onClose} className="absolute inset-0 bg-ink/50" />
      <div className="relative mx-auto max-w-3xl bg-bone px-5 pb-6 pt-5 sm:px-8">
        <div className="flex items-center gap-3 border-b border-emerald-800 pb-3">
          <IconSearch />
          <input
            ref={ref}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search sofas, beds, a product code…"
            className="w-full bg-transparent text-lg outline-none placeholder:text-ink-muted"
          />
          <button onClick={onClose} aria-label="Close search" className="p-1">
            <IconClose />
          </button>
        </div>

        {term && !hits.length && (
          <p className="py-8 text-center text-sm text-ink-muted">
            Nothing matched “{q}”. Try a category, or{" "}
            <a
              href={waLink(`Hi, I'm looking for: ${q}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-800 underline"
            >
              ask us on WhatsApp
            </a>
            .
          </p>
        )}

        <ul className="max-h-[60vh] overflow-y-auto">
          {hits.map((p) => (
            <li key={p.code}>
              <Link
                href={`/product/${p.slug}`}
                onClick={onClose}
                className="flex items-center gap-4 border-b border-line py-3 hover:bg-bone-dark"
              >
                <div className="relative h-14 w-20 shrink-0 overflow-hidden bg-bone-dark">
                  <Image src={p.images[0]} alt="" fill sizes="80px" className="object-cover" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm text-ink">{p.name}</p>
                  <p className="text-xs text-ink-muted">
                    {p.code} · {p.config}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        {!term && (
          <div className="pt-5">
            <p className="eyebrow text-ink-muted">Popular</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {["Modular sofa", "Storage bed", "Bouclé", "Chaise", "Accent chair"].map((s) => (
                <button
                  key={s}
                  onClick={() => setQ(s)}
                  className="border border-line px-3 py-1.5 text-xs text-ink-soft hover:border-emerald-800 hover:text-emerald-800"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- bits ---------------- */

const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.4 } as const;

function Bars({ tone }: { tone: "ink" | "bone" }) {
  return (
    <svg viewBox="0 0 20 20" className={`h-5 w-5 ${tone === "bone" ? "text-bone" : "text-ink"}`} {...S}>
      <path d="M2 5h16M2 10h16M2 15h16" strokeLinecap="round" />
    </svg>
  );
}
function IconClose() {
  return (
    <svg viewBox="0 0 20 20" className="h-5 w-5" {...S}>
      <path d="M4 4l12 12M16 4L4 16" strokeLinecap="round" />
    </svg>
  );
}
function IconSearch() {
  return (
    <svg viewBox="0 0 20 20" className="h-5 w-5" {...S}>
      <circle cx="9" cy="9" r="6" />
      <path d="M13.5 13.5L17 17" strokeLinecap="round" />
    </svg>
  );
}
function IconWhatsApp() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
      <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.74.46 3.44 1.32 4.94L2.1 22l5.35-1.4a9.8 9.8 0 0 0 4.59 1.17h.004c5.43 0 9.84-4.4 9.84-9.84 0-2.63-1.03-5.1-2.89-6.96A9.78 9.78 0 0 0 12.04 2zm0 18.02h-.003a8.17 8.17 0 0 1-4.16-1.14l-.3-.18-3.1.81.83-3.02-.2-.31a8.13 8.13 0 0 1-1.25-4.34c0-4.52 3.68-8.2 8.2-8.2a8.15 8.15 0 0 1 5.79 2.4 8.13 8.13 0 0 1 2.4 5.8c0 4.52-3.68 8.18-8.2 8.18zm4.5-6.13c-.25-.12-1.46-.72-1.68-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.79.97-.14.16-.29.18-.54.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.71-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.16 0-.43.06-.65.31-.22.25-.85.84-.85 2.03 0 1.2.87 2.35.99 2.51.12.17 1.71 2.61 4.14 3.66.58.25 1.03.4 1.38.51.58.19 1.11.16 1.53.1.47-.07 1.46-.6 1.66-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.17-.47-.29z" />
    </svg>
  );
}
