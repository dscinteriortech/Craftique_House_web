"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Product } from "@/lib/types";
import { defaultSelections, describeSelections, groupsFor } from "@/lib/catalogue";
import { FABRICS, MATERIALS } from "@/lib/options";
import { SITE, mailLink, waLink } from "@/lib/site";

/**
 * One piece, shown properly: a swipeable gallery with full-screen zoom, the
 * options it can be made in, and an enquiry bar that stays within thumb reach.
 * Nothing is priced — what the visitor picks is simply sent with their enquiry.
 */
export function PieceView({ product }: { product: Product }) {
  const groups = useMemo(() => groupsFor(product.category), [product.category]);
  const [fabricId, setFabricId] = useState(FABRICS[0].id);
  const [selections, setSelections] = useState(() => defaultSelections(product.category));
  const [material, setMaterial] = useState<string>("All");
  const [shot, setShot] = useState(0);
  const [zoom, setZoom] = useState(false);
  const strip = useRef<HTMLDivElement>(null);

  const fabric = FABRICS.find((f) => f.id === fabricId) ?? FABRICS[0];
  const fabrics = material === "All" ? FABRICS : FABRICS.filter((f) => f.material === material);
  const imgs = product.images;

  function pick(groupId: string, optionId: string, type: "single" | "multi") {
    setSelections((prev) => {
      if (type === "single") return { ...prev, [groupId]: optionId };
      const cur = (prev[groupId] as string[]) ?? [];
      return { ...prev, [groupId]: cur.includes(optionId) ? cur.filter((x) => x !== optionId) : [...cur, optionId] };
    });
  }
  const isPicked = (g: string, o: string) => {
    const v = selections[g];
    return Array.isArray(v) ? v.includes(o) : v === o;
  };

  const width = useMemo(() => {
    if (!product.width) return null;
    let w = product.width;
    for (const g of groups) {
      const v = selections[g.id];
      for (const id of Array.isArray(v) ? v : v ? [v] : []) {
        const f = g.options.find((o) => o.id === id)?.widthFactor;
        if (f) w *= f;
      }
    }
    return Math.round(w);
  }, [product.width, groups, selections]);

  const message = [
    `Hi ${SITE.name}, I saw the ${product.name} (${product.code}) on your site and I'd like to talk about something like it.`,
    "",
    `Fabric: ${fabric.name} — ${fabric.material}`,
    ...describeSelections(product.category, selections),
    width ? `Approx width: ${width} cm` : "",
    "",
    `${SITE.url}/piece/${product.slug}`,
  ]
    .filter(Boolean)
    .join("\n");

  // gallery: keep the active dot in sync with swiping
  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        setShot(Math.round(el.scrollLeft / el.clientWidth));
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (i: number) => {
    const el = strip.current;
    if (el) el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  // full-screen viewer: Esc closes, arrows browse, page doesn't scroll behind it
  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoom(false);
      if (e.key === "ArrowRight") setShot((s) => (s + 1) % imgs.length);
      if (e.key === "ArrowLeft") setShot((s) => (s - 1 + imgs.length) % imgs.length);
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [zoom, imgs.length]);

  const specs: [string, string][] = [
    ["Code", product.code],
    ["Collection", product.collection],
    ["Configuration", product.config],
    ...(product.width && product.depth
      ? ([["Size", `${Math.round(product.width)} × ${Math.round(product.depth)} cm`]] as [string, string][])
      : product.dims
        ? ([["Size", product.dims]] as [string, string][])
        : []),
    ...(product.height ? ([["Height", `${product.height} cm`]] as [string, string][]) : []),
    ["Frame", "Kiln-dried solid hardwood"],
    ["Seat core", "High-resilience foam"],
    ["Made", "In our own workshop, to order"],
  ];

  return (
    <div className="on-light bg-ivory pb-28 pt-[var(--header-h)] lg:pb-0">
      <div className="mx-auto grid max-w-[1400px] gap-8 px-0 sm:px-8 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:py-14">
        {/* ───────── gallery ───────── */}
        <div className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:self-start">
          <div className="relative">
            <div ref={strip} className="rail !gap-0">
              {imgs.map((src, i) => (
                <button
                  key={src}
                  onClick={() => {
                    setShot(i);
                    setZoom(true);
                  }}
                  aria-label={`Open image ${i + 1} full screen`}
                  className="relative aspect-[4/3] w-full cursor-zoom-in bg-sand"
                >
                  <Image
                    src={src}
                    alt={`${product.name} — view ${i + 1}`}
                    fill
                    priority={i === 0}
                    sizes="(max-width:1024px) 100vw, 56vw"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
            {imgs.length > 1 && (
              <div className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2 sm:hidden">
                {imgs.map((_, i) => (
                  <span key={i} className={`h-1.5 rounded-full transition-all ${i === shot ? "w-5 bg-gold" : "w-1.5 bg-white/70"}`} />
                ))}
              </div>
            )}
            <span className="pointer-events-none absolute right-3 top-3 hidden bg-brand-deep/70 px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.16em] text-ivory sm:block">
              Click to enlarge
            </span>
          </div>

          {imgs.length > 1 && (
            <div className="mt-3 hidden gap-3 sm:flex">
              {imgs.map((src, i) => (
                <button
                  key={src}
                  onClick={() => goTo(i)}
                  aria-label={`Show image ${i + 1}`}
                  className={`relative aspect-[4/3] w-24 overflow-hidden bg-sand ring-1 transition-all ${
                    i === shot ? "ring-2 ring-gold" : "ring-line opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image src={src} alt="" fill sizes="96px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ───────── details ───────── */}
        <div className="px-5 sm:px-0">
          <nav className="flex flex-wrap items-center gap-2 text-[0.68rem] uppercase tracking-[0.14em] text-ink-muted">
            <Link href="/portfolio" className="hover:text-brand">Portfolio</Link>
            <span>/</span>
            <Link href={`/portfolio/${product.category}`} className="capitalize hover:text-brand">{product.category}</Link>
          </nav>

          <p className="eyebrow mt-5 text-gold-ink">{product.collection} collection</p>
          <h1 className="font-display t-1 mt-2 text-ink">{product.name}</h1>
          <p className="mt-3 text-sm text-ink-soft">
            {product.config}
            {product.width && product.depth ? ` · ${Math.round(product.width)} × ${Math.round(product.depth)} cm` : product.dims ? ` · ${product.dims}` : ""}
          </p>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-soft">{product.blurb}</p>

          {/* options */}
          <div className="mt-10 border-t border-line">
            <Acc title="Fabric" note={fabric.name} open>
              <div className="flex flex-wrap gap-1.5">
                {["All", ...MATERIALS].map((m) => (
                  <button
                    key={m}
                    onClick={() => setMaterial(m)}
                    className={`px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] transition-colors ${
                      material === m ? "bg-brand text-ivory" : "border border-ink/15 text-ink-soft hover:border-brand"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                {fabrics.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFabricId(f.id)}
                    aria-label={`${f.name}, ${f.material}`}
                    aria-pressed={f.id === fabricId}
                    title={`${f.name} · ${f.material}`}
                    className={`h-11 w-11 rounded-full transition-all ${
                      f.id === fabricId ? "scale-110 ring-2 ring-brand ring-offset-[3px] ring-offset-ivory" : "ring-1 ring-ink/15"
                    }`}
                    style={{ backgroundColor: f.hex }}
                  />
                ))}
              </div>
              <p className="mt-4 text-sm text-ink-muted">
                {fabric.material} — {fabric.note}
              </p>
            </Acc>

            {groups.map((g) => (
              <Acc
                key={g.id}
                title={g.label}
                note={g.type === "multi" ? "pick any" : g.options.find((o) => isPicked(g.id, o.id))?.label}
              >
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {g.options.map((o) => {
                    const on = isPicked(g.id, o.id);
                    return (
                      <button
                        key={o.id}
                        onClick={() => pick(g.id, o.id, g.type)}
                        aria-pressed={on}
                        className={`flex flex-col items-start border p-4 text-left transition-colors ${
                          on ? "border-brand bg-brand-mist/50" : "border-ink/15 hover:border-ink/40"
                        }`}
                      >
                        <span className="flex w-full items-center justify-between gap-2 text-sm font-semibold text-ink">
                          {o.label}
                          <span className={`h-2 w-2 shrink-0 rotate-45 transition-colors ${on ? "bg-gold" : "bg-transparent ring-1 ring-ink/25"}`} />
                        </span>
                        {o.detail && <span className="mt-1.5 text-xs leading-relaxed text-ink-muted">{o.detail}</span>}
                      </button>
                    );
                  })}
                </div>
              </Acc>
            ))}
          </div>

          {width && (
            <div className="mt-6 flex items-center justify-between gap-4 bg-sand px-5 py-4">
              <div>
                <p className="eyebrow text-[0.62rem] text-ink-muted">This setup needs</p>
                <p className="font-display mt-1 text-2xl text-ink">
                  {width} cm of wall{product.depth ? ` · ${Math.round(product.depth)} cm deep` : ""}
                </p>
              </div>
            </div>
          )}

          {/* enquire (desktop) */}
          <div className="mt-10 hidden gap-3 lg:flex">
            <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-dark flex-1">
              Enquire on WhatsApp
            </a>
            <a href={mailLink(`Enquiry: ${product.name} (${product.code})`, message)} className="btn btn-line flex-1 text-brand">
              Enquire by email
            </a>
          </div>

          <Acc title="Specification" open>
            <dl className="divide-y divide-line text-sm">
              {specs.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[8.5rem_1fr] gap-3 py-2.5">
                  <dt className="text-ink-muted">{k}</dt>
                  <dd className="text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {product.features.map((f) => (
                <li key={f} className="flex gap-3 text-sm text-ink-soft">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
                  {f}
                </li>
              ))}
            </ul>
          </Acc>
        </div>
      </div>

      {/* enquiry bar — stays under the thumb on phones */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-white/10 bg-brand-deep px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 lg:hidden">
        <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-gold flex-1 !px-3">
          WhatsApp
        </a>
        <a href={mailLink(`Enquiry: ${product.name} (${product.code})`, message)} className="btn btn-line flex-1 !px-3 text-ivory">
          Email
        </a>
      </div>

      {/* full-screen viewer */}
      {zoom && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-brand-deep/97" role="dialog" aria-modal="true" aria-label="Image viewer">
          <button aria-label="Close" onClick={() => setZoom(false)} className="absolute right-3 top-3 z-10 flex h-12 w-12 items-center justify-center text-3xl text-ivory">
            ×
          </button>
          <div className="relative h-[78vh] w-full max-w-[1400px]">
            <Image src={imgs[shot]} alt={product.name} fill sizes="100vw" className="object-contain" />
          </div>
          {imgs.length > 1 && (
            <>
              <button aria-label="Previous image" onClick={() => setShot((s) => (s - 1 + imgs.length) % imgs.length)} className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-2xl text-ivory">
                ←
              </button>
              <button aria-label="Next image" onClick={() => setShot((s) => (s + 1) % imgs.length)} className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-2xl text-ivory">
                →
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

/** A collapsible section using the browser's own <details> — no extra JavaScript. */
function Acc({ title, note, open = false, children }: { title: string; note?: string; open?: boolean; children: React.ReactNode }) {
  return (
    <details open={open} className="group border-b border-line">
      <summary className="flex cursor-pointer items-center justify-between gap-4 py-5">
        <span className="eyebrow text-ink">{title}</span>
        <span className="flex items-center gap-4 text-sm text-ink-muted">
          {note}
          <span className="plus text-xl leading-none text-gold-ink transition-transform duration-300">+</span>
        </span>
      </summary>
      <div className="pb-7">{children}</div>
    </details>
  );
}
