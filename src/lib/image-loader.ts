/**
 * Serves the pre-built WebP files made by scripts/optimize-images.mjs.
 *   "/products/S101-1.jpg" -> /img/p/S101-1.webp   (catalogue pieces)
 *   "/work/sn_1.jpg"       -> /img/w/sn_1.webp     (projects, factory, stock)
 * Phones and small cards get the -480 file, everything else the full one.
 */
export default function imageLoader({ src, width }: { src: string; width: number }): string {
  let base: string;
  if (src.startsWith("/products/")) base = src.replace(/^\/products\//, "/img/p/");
  else if (src.startsWith("/work/")) base = src.replace(/^\/work\//, "/img/w/");
  else return src;
  base = base.replace(/\.[^.]+$/, "");
  return width <= 480 ? `${base}-480.webp` : `${base}.webp`;
}
