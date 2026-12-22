"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { SITE, waLink } from "@/lib/site";

const NAV = [
  { href: "/range", label: "What we make" },
  { href: "/projects", label: "Projects" },
  { href: "/portfolio", label: "Furniture" },
  { href: "/factory", label: "Factory" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/** Pages that open on ivory instead of a dark hero, so the bar is solid from the top. */
const SOLID_FROM_TOP = ["/piece/", "/privacy", "/terms"];

export function Header() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  // Close the menu when the route changes (derived during render, no extra pass).
  const [lastPath, setLastPath] = useState(path);
  if (lastPath !== path) {
    setLastPath(path);
    setOpen(false);
  }

  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        // hide while reading downwards, return on any upward scroll
        if (y > 480 && y > last + 6) setHidden(true);
        else if (y < last - 6 || y < 480) setHidden(false);
        last = y;
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open || SOLID_FROM_TOP.some((p) => path.startsWith(p));

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color] duration-500 ease-out ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${solid ? "bg-brand-deep/95 shadow-[0_1px_0_rgb(255_255_255/0.06)]" : "bg-transparent"}`}
      >
        <div className="mx-auto flex h-[var(--header-h)] max-w-[1400px] items-center justify-between px-5 sm:px-8">
          <Link href="/" aria-label={`${SITE.name} — home`} className="relative z-[60]">
            <Logo size="sm" />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
            {NAV.map((n) => {
              const active = path === n.href || path.startsWith(n.href + "/");
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  className={`group relative py-2 text-[0.74rem] font-semibold uppercase tracking-[0.16em] transition-colors ${
                    active ? "text-gold" : "text-ivory/85 hover:text-ivory"
                  }`}
                >
                  {n.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-gold transition-transform duration-500 ease-out ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/enquire" className="btn btn-gold hidden !min-h-10 !px-5 lg:inline-flex">
              Enquire
            </Link>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="relative z-[60] -mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
            >
              <span className="relative block h-3 w-6">
                <span
                  className={`absolute left-0 h-px w-6 bg-ivory transition-all duration-300 ${
                    open ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 h-px w-6 bg-ivory transition-all duration-300 ${
                    open ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="menu-in fixed inset-0 z-[55] flex flex-col overflow-y-auto bg-brand-deep px-6 pb-8 pt-[calc(var(--header-h)+2rem)] lg:hidden">
          <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center gap-1">
            {[{ href: "/", label: "Home" }, ...NAV, { href: "/enquire", label: "Enquire" }].map((n, i) => (
              <Link
                key={n.href}
                href={n.href}
                style={{ animationDelay: `${120 + i * 55}ms` }}
                className={`menu-link font-display border-b border-white/10 py-3.5 text-[2.4rem] leading-none ${
                  path === n.href ? "text-gold" : "text-ivory"
                }`}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="menu-link mt-8 space-y-1.5 text-sm text-ivory/70" style={{ animationDelay: "560ms" }}>
            <a href={waLink(`Hi ${SITE.name}, I'd like to talk about a project.`)} className="block py-1 text-gold">
              Chat on WhatsApp
            </a>
            <a href={`mailto:${SITE.email}`} className="block py-1">
              {SITE.email}
            </a>
            <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="block py-1">
              {SITE.phone}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
