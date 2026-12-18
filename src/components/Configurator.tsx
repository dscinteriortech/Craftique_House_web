"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Product } from "@/lib/types";
import {
  defaultSelections,
  describeSelections,
  groupsFor,
} from "@/lib/catalogue";
import { FABRICS, MATERIALS } from "@/lib/options";
import { SITE, mailLink, waLink } from "@/lib/site";

/**
 * The product showcase.
 *
 * Visitors can explore every upholstery, finish and feature this piece can be
 * built with. Nothing here prices or sells — the choices simply feed a
 * pre-filled WhatsApp / email enquiry, so the team knows what they liked.
 */
export function Configurator({ product }: { product: Product }) {
  const groups = useMemo(() => groupsFor(product.category), [product.category]);
  const [fabricId, setFabricId] = useState(FABRICS[0].id);
  const [selections, setSelections] = useState(() => defaultSelections(product.category));
  const [shot, setShot] = useState(0);
  const [material, setMaterial] = useState<string>("All");

  const fabric = FABRICS.find((f) => f.id === fabricId) ?? FABRICS[0];

  const shownFabrics =
    material === "All" ? FABRICS : FABRICS.filter((f) => f.material === material);

  function pick(groupId: string, optionId: string, type: "single" | "multi") {
    setSelections((prev) => {
      if (type === "single") return { ...prev, [groupId]: optionId };
      const cur = (prev[groupId] as string[]) ?? [];
      return {
        ...prev,
        [groupId]: cur.includes(optionId)
          ? cur.filter((x) => x !== optionId)
          : [...cur, optionId],
      };
    });
  }

  function isPicked(groupId: string, optionId: string) {
    const v = selections[groupId];
    return Array.isArray(v) ? v.includes(optionId) : v === optionId;
  }

  /** Effective width after any size/layout option that scales the footprint. */
  const effectiveWidth = useMemo(() => {
    if (!product.width) return null;
    let w = product.width;
    for (const g of groups) {
      const v = selections[g.id];
      const ids = Array.isArray(v) ? v : v ? [v] : [];
      for (const id of ids) {
        const f = g.options.find((o) => o.id === id)?.widthFactor;
        if (f) w *= f;
      }
    }
    return Math.round(w);
  }, [product.width, groups, selections]);

  const summary = describeSelections(product.category, selections);

  const enquiryMessage = [
    `Hi ${SITE.name}, I saw the ${product.name} (${product.code}) on your site and I'd like to talk about something like it.`,
    "",
    `Fabric: ${fabric.name} — ${fabric.material}`,
    ...summary,
    effectiveWidth ? `Approx width: ${effectiveWidth} cm` : "",
    "",
    `${SITE.url}/product/${product.slug}`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="mx-auto grid max-w-[1400px] gap-10 px-4 py-8 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:px-8 lg:py-12">
      {/* ---------------- gallery ---------------- */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="relative aspect-[4/3] overflow-hidden bg-bone-dark">
          <Image
            src={product.images[shot]}
            alt={`${product.name} in ${fabric.name}`}
            fill
            priority
            sizes="(max-width:1024px) 100vw, 58vw"
            className="object-cover"
          />
          {/* Large, honest swatch instead of tinting the whole photograph —
              a false room tint reads as a cheap filter and misleads on colour. */}
          <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-3 bg-bone/95 p-2.5 pr-4 backdrop-blur">
            <span
              className="h-12 w-12 shrink-0 ring-1 ring-line transition-colors duration-300"
              style={{ backgroundColor: fabric.hex }}
            />
            <span className="flex flex-col">
              <span className="text-[0.7rem] tracking-[0.1em] uppercase text-ink">
                {fabric.name}
              </span>
              <span className="text-[0.66rem] text-ink-muted">{fabric.material}</span>
            </span>
          </div>
        </div>

        {product.images.length > 1 && (
          <div className="mt-3 flex gap-3">
            {product.images.map((src, i) => (
              <button
                key={src}
                onClick={() => setShot(i)}
                aria-label={`View image ${i + 1}`}
                className={`relative aspect-[4/3] w-24 shrink-0 overflow-hidden bg-bone-dark ring-1 transition-all ${
                  i === shot ? "ring-emerald-800" : "ring-line hover:ring-ink-muted"
                }`}
              >
                <Image src={src} alt="" fill sizes="96px" className="object-cover" />
              </button>
            ))}
          </div>
        )}

        <p className="mt-4 text-xs leading-relaxed text-ink-muted">
          Photography shows our studio fabric. Screen colour is never exact — we can
          post physical swatches on request,{" "}
          <a
            href={waLink(`Hi, please send me fabric swatches for the ${product.name} (${product.code}).`)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-800 underline underline-offset-2"
          >
            request swatches
          </a>
          .
        </p>

        {/* Fabric library strip — real texture, not a colour filter. */}
        <div className="mt-6 border-t border-line pt-5">
          <p className="text-[0.7rem] tracking-[0.12em] uppercase text-ink-muted">
            In this upholstery family
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {FABRICS.filter((f) => f.material === fabric.material).map((f) => (
              <button
                key={f.id}
                onClick={() => setFabricId(f.id)}
                className={`flex items-center gap-2 border px-2.5 py-1.5 text-xs transition-colors ${
                  f.id === fabricId
                    ? "border-emerald-800 text-emerald-800"
                    : "border-line text-ink-soft hover:border-ink-muted"
                }`}
              >
                <span
                  className="h-4 w-4 rounded-full ring-1 ring-line"
                  style={{ backgroundColor: f.hex }}
                />
                {f.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ---------------- configurator ---------------- */}
      <div>
        <nav className="flex flex-wrap items-center gap-2 text-[0.7rem] tracking-[0.08em] uppercase text-ink-muted">
          <Link href="/shop" className="hover:text-emerald-800">Portfolio</Link>
          <span>/</span>
          <Link href={`/shop/${product.category}`} className="hover:text-emerald-800 capitalize">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-ink-soft">{product.code}</span>
        </nav>

        <div className="mt-4">
          <div>
            <p className="eyebrow text-gold-500">{product.collection} Collection</p>
            <h1 className="font-display mt-1.5 text-4xl leading-tight text-ink sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-2 text-sm text-ink-soft">
              {product.config}
              {product.width && product.depth
                ? ` · ${Math.round(product.width)} × ${Math.round(product.depth)} cm`
                : product.dims
                  ? ` · ${product.dims}`
                  : ""}
              {product.height ? ` · ${product.height} cm high` : ""}
            </p>
          </div>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-ink-soft">{product.blurb}</p>

        {/* fabric picker */}
        <section className="mt-9 border-t border-line pt-7">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-[0.75rem] tracking-[0.14em] uppercase text-ink">
              Upholstery
            </h2>
            <span className="text-sm text-ink-soft">{fabric.name}</span>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {["All", ...MATERIALS].map((m) => (
              <button
                key={m}
                onClick={() => setMaterial(m)}
                className={`px-2.5 py-1 text-[0.68rem] tracking-[0.06em] transition-colors ${
                  material === m
                    ? "bg-emerald-800 text-bone"
                    : "border border-line text-ink-soft hover:border-emerald-800"
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-2.5">
            {shownFabrics.map((f) => (
              <button
                key={f.id}
                onClick={() => setFabricId(f.id)}
                aria-label={`${f.name}, ${f.material}`}
                aria-pressed={f.id === fabricId}
                title={`${f.name} · ${f.material}`}
                className={`h-11 w-11 rounded-full transition-all ${
                  f.id === fabricId
                    ? "ring-2 ring-emerald-800 ring-offset-2 ring-offset-bone"
                    : "ring-1 ring-line hover:ring-ink-muted"
                }`}
                style={{ backgroundColor: f.hex }}
              />
            ))}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-ink-muted">{fabric.note}</p>
        </section>

        {/* option groups */}
        {groups.map((g) => (
          <section key={g.id} className="mt-7 border-t border-line pt-7">
            <h2 className="text-[0.75rem] tracking-[0.14em] uppercase text-ink">
              {g.label}
              {g.type === "multi" && (
                <span className="ml-2 normal-case tracking-normal text-ink-muted">
                  pick any
                </span>
              )}
            </h2>

            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {g.options.map((o) => {
                const on = isPicked(g.id, o.id);
                return (
                  <button
                    key={o.id}
                    onClick={() => pick(g.id, o.id, g.type)}
                    aria-pressed={on}
                    className={`flex flex-col items-start border p-3.5 text-left transition-colors ${
                      on
                        ? "border-emerald-800 bg-emerald-50"
                        : "border-line hover:border-ink-muted"
                    }`}
                  >
                    <span className="text-sm text-ink">{o.label}</span>
                    {o.detail && (
                      <span className="mt-1 text-xs leading-relaxed text-ink-muted">
                        {o.detail}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        ))}

        {/* footprint readout — the seed of the future room planner */}
        {effectiveWidth && (
          <div className="mt-7 flex items-center justify-between border border-dashed border-line bg-bone-dark px-4 py-3.5">
            <div>
              <p className="text-[0.7rem] tracking-[0.1em] uppercase text-ink-muted">
                This configuration needs
              </p>
              <p className="font-display mt-0.5 text-xl text-ink">
                {effectiveWidth} cm of wall
                {product.depth ? ` · ${Math.round(product.depth)} cm deep` : ""}
              </p>
            </div>
            <Link
              href="/tell-us-about-your-room"
              className="shrink-0 text-[0.7rem] tracking-[0.1em] uppercase text-emerald-800 underline underline-offset-4"
            >
              Planning a room?
            </Link>
          </div>
        )}

        {/* enquire */}
        <div className="mt-8 border-t border-line pt-7">
          <p className="text-[0.7rem] tracking-[0.1em] uppercase text-ink-muted">
            Like what you see?
          </p>
          <p className="font-display mt-1 text-2xl text-ink">
            Talk to us about something like this
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Your choices above are sent along, so we know exactly what caught your eye.
          </p>

          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
            <a
              href={waLink(enquiryMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 bg-emerald-800 px-6 py-4 text-[0.72rem] tracking-[0.14em] uppercase text-bone transition-colors hover:bg-emerald-700"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.74.46 3.44 1.32 4.94L2.1 22l5.35-1.4a9.8 9.8 0 0 0 4.59 1.17c5.43 0 9.84-4.4 9.84-9.84 0-2.63-1.03-5.1-2.89-6.96A9.78 9.78 0 0 0 12.04 2zm4.5 11.89c-.25-.12-1.46-.72-1.68-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.79.97-.14.16-.29.18-.54.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.71-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.16 0-.43.06-.65.31-.22.25-.85.84-.85 2.03 0 1.2.87 2.35.99 2.51.12.17 1.71 2.61 4.14 3.66.58.25 1.03.4 1.38.51.58.19 1.11.16 1.53.1.47-.07 1.46-.6 1.66-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.17-.47-.29z" />
              </svg>
              Enquire on WhatsApp
            </a>
            <a
              href={mailLink(`Enquiry: ${product.name} (${product.code})`, enquiryMessage)}
              className="flex flex-1 items-center justify-center border border-emerald-800 px-6 py-4 text-[0.72rem] tracking-[0.14em] uppercase text-emerald-800 transition-colors hover:bg-emerald-50"
            >
              Enquire by email
            </a>
          </div>
        </div>

        {/* specification */}
        <section className="mt-9 border-t border-line pt-7">
          <h2 className="text-[0.75rem] tracking-[0.14em] uppercase text-ink">
            Specification
          </h2>
          <dl className="mt-4 divide-y divide-line text-sm">
            {[
              ["Product code", product.code],
              ["Configuration", product.config],
              product.width && product.depth
                ? ["Overall size", `${Math.round(product.width)} × ${Math.round(product.depth)} cm`]
                : product.dims
                  ? ["Overall size", product.dims]
                  : null,
              product.height ? ["Height", `${product.height} cm`] : null,
              ["Frame", "Kiln-dried solid hardwood, corner-blocked"],
              ["Seat core", "High-resilience moulded foam"],
              ["Upholstery", `${fabric.name} — ${fabric.material}`],
              ["Made", "In our own workshop, to order"],
            ]
              .filter(Boolean)
              .map((row) => {
                const [k, v] = row as [string, string];
                return (
                  <div key={k} className="grid grid-cols-[9rem_1fr] gap-3 py-2.5">
                    <dt className="text-ink-muted">{k}</dt>
                    <dd className="text-ink">{v}</dd>
                  </div>
                );
              })}
          </dl>

          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {product.features.map((f) => (
              <li key={f} className="flex gap-2.5 text-sm text-ink-soft">
                <span className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-gold-500" />
                {f}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
