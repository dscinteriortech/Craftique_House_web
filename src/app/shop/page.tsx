import type { Metadata } from "next";
import { ShopBrowser } from "@/components/ShopBrowser";
import { PRODUCTS } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Portfolio — all our work",
  description:
    "Browse every piece we manufacture — modular sofas, upholstered beds, accent chairs and coffee tables. Filter by size and seats, then explore fabrics, legs and features.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <ShopBrowser
      products={PRODUCTS}
      title="Everything we make"
      intro="Every piece in this portfolio was built in our own workshop, which means any of them can be resized or reconfigured. Filter by the space you have in mind — that's usually the fastest way to narrow things down."
    />
  );
}
