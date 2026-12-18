"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/lib/types";
import { FABRICS } from "@/lib/options";

/** Swatches shown on the card — the five catalogue colourways. */
const CARD_SWATCHES = FABRICS.slice(0, 5);

export function ProductCard({
  product,
  priority = false,
  sizes = "(max-width:640px) 50vw, (max-width:1024px) 33vw, 25vw",
}: {
  product: Product;
  priority?: boolean;
  sizes?: string;
}) {
  const [hover, setHover] = useState(false);

  // Second catalogue shot on hover, when the product has one.
  const alt = product.images[1] ?? product.images[0];

  return (
    <article
      className="group relative"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-bone-dark">
          <Image
            src={product.images[0]}
            alt={`${product.name} — ${product.config}`}
            fill
            sizes={sizes}
            priority={priority}
            className={`object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              hover && alt !== product.images[0] ? "opacity-0" : "opacity-100"
            } group-hover:scale-[1.04]`}
          />
          {alt !== product.images[0] && (
            <Image
              src={alt}
              alt=""
              fill
              sizes={sizes}
              className={`object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                hover ? "opacity-100" : "opacity-0"
              } group-hover:scale-[1.04]`}
            />
          )}

          {product.bestseller && (
            <span className="absolute left-3 top-3 bg-emerald-800 px-2.5 py-1 text-[0.6rem] tracking-[0.14em] uppercase text-bone">
              Featured
            </span>
          )}

          <span className="absolute bottom-3 left-3 bg-bone/90 px-2.5 py-1 text-[0.6rem] tracking-[0.12em] uppercase text-ink-soft opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            Customisable
          </span>
        </div>
      </Link>

      <div className="pt-4">
        <Link href={`/product/${product.slug}`}>
          <h3 className="font-display text-lg leading-tight text-ink transition-colors group-hover:text-emerald-800">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1 text-xs text-ink-muted">
          {product.config}
          {product.width ? ` · ${Math.round(product.width)}cm wide` : ""}
        </p>

        <div className="mt-3 flex items-center gap-1.5">
          {CARD_SWATCHES.map((f) => (
            <span
              key={f.id}
              title={f.name}
              className="h-3.5 w-3.5 rounded-full ring-1 ring-line"
              style={{ backgroundColor: f.hex }}
            />
          ))}
          <span className="ml-1 text-[0.65rem] text-ink-muted">+35 more</span>
        </div>
      </div>
    </article>
  );
}
