"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "./ProductCard";
import type { Product } from "@/lib/types";
import { COLLECTIONS } from "@/lib/catalogue";
import { SITE, waLink } from "@/lib/site";

type Sort = "featured" | "narrow" | "wide";
const PAGE = 18;

const field =
  "h-11 border border-ink/15 bg-ivory px-3.5 text-sm text-ink outline-none transition-colors focus:border-brand";

export function PortfolioBrowser({
  products,
  showCollections = true,
}: {
  products: Product[];
  showCollections?: boolean;
}) {
  const [sort, setSort] = useState<Sort>("featured");
  const [collection, setCollection] = useState("All");
  const [wall, setWall] = useState("");
  const [shown, setShown] = useState(PAGE);

  const list = useMemo(() => {
    let out = products;
    if (collection !== "All") out = out.filter((p) => p.collection === collection);
    const w = Number(wall);
    if (w > 0) out = out.filter((p) => p.width === null || p.width <= w);
    const s = [...out];
    if (sort === "narrow") s.sort((a, b) => (a.width ?? 1e9) - (b.width ?? 1e9));
    else if (sort === "wide") s.sort((a, b) => (b.width ?? 0) - (a.width ?? 0));
    else s.sort((a, b) => Number(b.bestseller) - Number(a.bestseller) || a.rank - b.rank);
    return s;
  }, [products, sort, collection, wall]);

  const reset = () => {
    setCollection("All");
    setWall("");
    setShown(PAGE);
  };

  return (
    <section className="on-light bg-ivory">
      <div className="mx-auto max-w-[1400px] px-5 py-10 sm:px-8 lg:py-16">
        {/* controls */}
        <div className="flex flex-col gap-4 border-b border-line pb-6 lg:flex-row lg:items-end lg:justify-between">
          <p className="text-sm text-ink-soft">
            Showing <strong className="font-semibold text-ink">{list.length}</strong>{" "}
            {list.length === 1 ? "piece" : "pieces"}
          </p>
          <div className="grid grid-cols-2 gap-3 lg:flex lg:items-end">
            <label className="col-span-2 flex flex-col gap-1.5 lg:col-span-1">
              <span className="eyebrow text-[0.62rem] text-ink-muted">Fits a wall of (cm)</span>
              <input
                type="number"
                inputMode="numeric"
                min={100}
                max={800}
                value={wall}
                onChange={(e) => {
                  setWall(e.target.value);
                  setShown(PAGE);
                }}
                placeholder="e.g. 320"
                className={`${field} lg:w-40`}
              />
            </label>
            {showCollections && (
              <label className="flex flex-col gap-1.5">
                <span className="eyebrow text-[0.62rem] text-ink-muted">Collection</span>
                <select
                  value={collection}
                  onChange={(e) => {
                    setCollection(e.target.value);
                    setShown(PAGE);
                  }}
                  className={field}
                >
                  <option value="All">All</option>
                  {COLLECTIONS.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
            )}
            <label className={`flex flex-col gap-1.5 ${showCollections ? "" : "col-span-2 lg:col-span-1"}`}>
              <span className="eyebrow text-[0.62rem] text-ink-muted">Sort</span>
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className={field}>
                <option value="featured">Featured</option>
                <option value="narrow">Narrowest first</option>
                <option value="wide">Widest first</option>
              </select>
            </label>
          </div>
        </div>

        {/* grid */}
        {list.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-display t-3 text-ink">Nothing fits that yet</p>
            <p className="mx-auto mt-3 max-w-sm text-sm text-ink-soft">
              We build to custom sizes, so what you have in mind may still be possible.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button onClick={reset} className="btn btn-line text-ink">
                Clear filters
              </button>
              <a
                href={waLink(`Hi ${SITE.name}, I couldn't find what I had in mind. Can you help?`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-dark"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-14">
            {list.slice(0, shown).map((p, i) => (
              <div key={p.code} className="enter" style={{ animationDelay: `${(i % PAGE % 6) * 60}ms` }}>
                <ProductCard
                  product={p}
                  priority={i < 2}
                  sizes="(max-width:1024px) 50vw, 33vw"
                />
              </div>
            ))}
          </div>
        )}

        {list.length > shown && (
          <div className="mt-16 text-center">
            <button onClick={() => setShown((n) => n + PAGE)} className="btn btn-dark">
              Show more ({list.length - shown} left)
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
