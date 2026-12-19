import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/types";

export function ProductCard({
  product,
  priority = false,
  sizes = "(max-width:640px) 50vw, (max-width:1024px) 33vw, 25vw",
}: {
  product: Product;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <Link href={`/piece/${product.slug}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        <Image
          src={product.images[0]}
          alt={`${product.name} — ${product.config}`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
        />
        {product.bestseller && (
          <span className="absolute left-0 top-3 bg-gold px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-brand-deep">
            Featured
          </span>
        )}
      </div>
      <div className="mt-3.5 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-display truncate text-[1.35rem] leading-tight text-ink transition-colors group-hover:text-gold-ink">
            {product.name}
          </h3>
          <p className="mt-1 truncate text-[0.8rem] text-ink-muted">
            {product.config}
            {product.width ? ` · ${Math.round(product.width)} cm` : ""}
          </p>
        </div>
        <span
          aria-hidden="true"
          className="mt-1 shrink-0 text-lg text-gold-ink transition-transform duration-500 ease-out group-hover:translate-x-1"
        >
          →
        </span>
      </div>
    </Link>
  );
}
