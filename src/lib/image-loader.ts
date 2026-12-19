/**
 * Serves the pre-built WebP files in /public/img/p (see scripts/optimize-images.mjs).
 * Product data still lists "/products/S101-1.jpg"; this maps it to the right file.
 * Phones and small cards get the -480 file, everything else the full one.
 */
export default function imageLoader({ src, width }: { src: string; width: number }): string {
  if (!src.startsWith("/products/")) return src;
  const base = src.replace(/^\/products\//, "/img/p/").replace(/\.[^.]+$/, "");
  return width <= 480 ? `${base}-480.webp` : `${base}.webp`;
}
