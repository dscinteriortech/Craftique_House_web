"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ProductCard } from "./ProductCard";
import type { CategorySlug, Product } from "@/lib/types";
import { CATEGORIES, COLLECTIONS } from "@/lib/catalogue";
import { waLink } from "@/lib/site";

type Sort = "featured" | "size-asc" | "size-desc";

const SORTS: { id: Sort; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "size-asc", label: "Width: narrow to wide" },
  { id: "size-desc", label: "Width: wide to narrow" },
];

const SEAT_BANDS = [
  { id: "2", label: "2 seater", test: (p: Product) => p.seats === 2 },
  { id: "3", label: "3 seater", test: (p: Product) => p.seats === 3 },
  { id: "4", label: "4 seater", test: (p: Product) => p.seats === 4 },
  { id: "5+", label: "5+ seater", test: (p: Product) => (p.seats ?? 0) >= 5 },
];

const FEATURES = [
  { id: "chaise", label: "With chaise", test: (p: Product) => /chaise/i.test(p.config) },
  { id: "ottoman", label: "With ottoman", test: (p: Product) => /ottoman/i.test(p.config) },
  { id: "bestseller", label: "Featured", test: (p: Product) => p.bestseller },
];

export function ShopBrowser({
  products,
  category,
  title,
  intro,
}: {
  products: Product[];
  category?: CategorySlug;
  title: string;
  intro: string;
}) {
  const [sort, setSort] = useState<Sort>("featured");
  const [seats, setSeats] = useState<string[]>([]);
  const [feats, setFeats] = useState<string[]>([]);
  const [collection, setCollection] = useState<string>("All");
  const [maxWidth, setMaxWidth] = useState<number | "">("");
  const [openFilters, setOpenFilters] = useState(false);

  const showSeatFilter = !category || category === "sofas";

  const filtered = useMemo(() => {
    let out = products;

    if (seats.length)
      out = out.filter((p) => SEAT_BANDS.some((b) => seats.includes(b.id) && b.test(p)));
    if (feats.length)
      out = out.filter((p) => FEATURES.every((f) => !feats.includes(f.id) || f.test(p)));
    if (collection !== "All") out = out.filter((p) => p.collection === collection);
    if (typeof maxWidth === "number" && maxWidth > 0)
      out = out.filter((p) => p.width === null || p.width <= maxWidth);

    const s = [...out];
    switch (sort) {
      case "size-asc": s.sort((a, b) => (a.width ?? 1e9) - (b.width ?? 1e9)); break;
      case "size-desc": s.sort((a, b) => (b.width ?? 0) - (a.width ?? 0)); break;
      default:
        s.sort((a, b) => Number(b.bestseller) - Number(a.bestseller) || a.rank - b.rank);
    }
    return s;
  }, [products, seats, feats, collection, maxWidth, sort]);

  const activeCount =
    seats.length + feats.length +
    (collection !== "All" ? 1 : 0) + (maxWidth ? 1 : 0);

  function clearAll() {
    setSeats([]); setFeats([]);
    setCollection("All"); setMaxWidth("");
  }

  const toggle = (list: string[], set: (v: string[]) => void, id: string) =>
    set(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

  const filterPanel = (
    <div className="space-y-7">
      {/* the room-fit filter — the most useful one for furniture */}
      <div>
        <h3 className="text-[0.72rem] tracking-[0.14em] uppercase text-ink">
          Fits my wall
        </h3>
        <p className="mt-1.5 text-xs text-ink-muted">
          Enter a wall width and we&apos;ll hide anything wider.
        </p>
        <div className="mt-3 flex items-center gap-2">
          <input
            type="number"
            inputMode="numeric"
            min={100}
            max={600}
            value={maxWidth}
            onChange={(e) =>
              setMaxWidth(e.target.value === "" ? "" : Number(e.target.value))
            }
            placeholder="e.g. 320"
            className="w-28 border border-line bg-bone px-3 py-2 text-sm outline-none focus:border-emerald-800"
          />
          <span className="text-sm text-ink-muted">cm wide</span>
        </div>
      </div>

      {showSeatFilter && (
        <FilterGroup
          title="Seats"
          items={SEAT_BANDS}
          active={seats}
          onToggle={(id) => toggle(seats, setSeats, id)}
        />
      )}

      <FilterGroup
        title="Features"
        items={FEATURES}
        active={feats}
        onToggle={(id) => toggle(feats, setFeats, id)}
      />

      <div>
        <h3 className="text-[0.72rem] tracking-[0.14em] uppercase text-ink">
          Collection
        </h3>
        <select
          value={collection}
          onChange={(e) => setCollection(e.target.value)}
          className="mt-3 w-full border border-line bg-bone px-3 py-2 text-sm outline-none focus:border-emerald-800"
        >
          <option value="All">All collections</option>
          {COLLECTIONS.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {activeCount > 0 && (
        <button
          onClick={clearAll}
          className="text-[0.72rem] tracking-[0.1em] uppercase text-emerald-800 underline underline-offset-4"
        >
          Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <>
      {/* page head */}
      <header className="border-b border-line bg-bone-dark">
        <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <p className="eyebrow rule-gold text-ink-muted">
            {products.length} pieces from our workshop
          </p>
          <h1 className="font-display mt-4 text-4xl text-ink sm:text-5xl">{title}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">{intro}</p>

          <nav className="mt-7 flex flex-wrap gap-2">
            <CatChip href="/shop" active={!category}>All</CatChip>
            {CATEGORIES.map((c) => (
              <CatChip key={c.slug} href={`/shop/${c.slug}`} active={category === c.slug}>
                {c.plural}
              </CatChip>
            ))}
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[15rem_1fr]">
          {/* desktop filters */}
          <aside className="hidden lg:block">
            <div className="sticky top-28">{filterPanel}</div>
          </aside>

          <div>
            {/* toolbar */}
            <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-ink-soft">
                {filtered.length}{" "}
                {filtered.length === 1 ? "piece" : "pieces"}
                {activeCount > 0 && (
                  <span className="text-ink-muted"> · {activeCount} filter{activeCount > 1 ? "s" : ""} on</span>
                )}
              </p>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setOpenFilters(true)}
                  className="border border-line px-4 py-2 text-[0.72rem] tracking-[0.1em] uppercase text-ink-soft lg:hidden"
                >
                  Filters{activeCount > 0 ? ` (${activeCount})` : ""}
                </button>
                <label className="sr-only" htmlFor="sort">Sort by</label>
                <select
                  id="sort"
                  value={sort}
                  onChange={(e) => setSort(e.target.value as Sort)}
                  className="border border-line bg-bone px-3 py-2 text-sm outline-none focus:border-emerald-800"
                >
                  {SORTS.map((s) => (
                    <option key={s.id} value={s.id}>{s.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="border border-dashed border-line py-20 text-center">
                <p className="font-display text-2xl text-ink">Nothing matches that</p>
                <p className="mx-auto mt-2 max-w-sm text-sm text-ink-soft">
                  We build to custom sizes, so what you have in mind may still be
                  possible — it just isn&apos;t one of the pieces shown here.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    onClick={clearAll}
                    className="border border-ink/20 px-6 py-3 text-[0.72rem] tracking-[0.12em] uppercase text-ink"
                  >
                    Clear filters
                  </button>
                  <a
                    href={waLink("Hi, I couldn't find what I had in mind on your site. Can you help?")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-800 px-6 py-3 text-[0.72rem] tracking-[0.12em] uppercase text-bone"
                  >
                    Ask us on WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((p, i) => (
                  <ProductCard
                    key={p.code}
                    product={p}
                    priority={i < 3}
                    sizes="(max-width:640px) 100vw, (max-width:1280px) 50vw, 33vw"
                  />
                ))}
              </div>
            )}

            {/* custom-build prompt */}
            <div className="mt-16 border border-line bg-bone-dark px-6 py-10 text-center">
              <p className="eyebrow text-ink-muted">Not quite right?</p>
              <h2 className="font-display mt-3 text-3xl text-ink">
                Have something specific in mind?
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-ink-soft">
                Because we manufacture in-house, any piece here can be resized,
                reconfigured or re-upholstered. Tell us about the project and we&apos;ll
                talk it through.
              </p>
              <Link
                href="/tell-us-about-your-room"
                className="mt-6 inline-block bg-emerald-800 px-7 py-3.5 text-[0.72rem] tracking-[0.14em] uppercase text-bone transition-colors hover:bg-emerald-700"
              >
                Start a project enquiry
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* mobile filter drawer */}
      {openFilters && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            aria-label="Close filters"
            onClick={() => setOpenFilters(false)}
            className="absolute inset-0 bg-ink/40"
          />
          <div className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto bg-bone px-5 pb-6 pt-5">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-2xl text-ink">Filters</h2>
              <button
                onClick={() => setOpenFilters(false)}
                aria-label="Close filters"
                className="p-2 text-ink-soft"
              >
                ✕
              </button>
            </div>
            {filterPanel}
            <button
              onClick={() => setOpenFilters(false)}
              className="mt-7 w-full bg-emerald-800 py-3.5 text-[0.72rem] tracking-[0.14em] uppercase text-bone"
            >
              Show {filtered.length} results
            </button>
          </div>
        </div>
      )}
    </>
  );
}

function FilterGroup({
  title,
  items,
  active,
  onToggle,
}: {
  title: string;
  items: { id: string; label: string }[];
  active: string[];
  onToggle: (id: string) => void;
}) {
  return (
    <div>
      <h3 className="text-[0.72rem] tracking-[0.14em] uppercase text-ink">{title}</h3>
      <ul className="mt-3 space-y-2">
        {items.map((it) => (
          <li key={it.id}>
            <label className="flex cursor-pointer items-center gap-2.5 text-sm text-ink-soft">
              <input
                type="checkbox"
                checked={active.includes(it.id)}
                onChange={() => onToggle(it.id)}
                className="h-4 w-4 accent-[#0B4A3F]"
              />
              {it.label}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CatChip({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`px-4 py-2 text-[0.72rem] tracking-[0.1em] uppercase transition-colors ${
        active
          ? "bg-emerald-800 text-bone"
          : "border border-line text-ink-soft hover:border-emerald-800 hover:text-emerald-800"
      }`}
    >
      {children}
    </Link>
  );
}

