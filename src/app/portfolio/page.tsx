import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PortfolioBrowser } from "@/components/PortfolioBrowser";
import { CategoryChips } from "@/components/CategoryChips";
import { PRODUCTS, byCode } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Home furniture",
  description:
    "Our home furniture range — modular sofas, upholstered beds and accent chairs, all built in our own factories.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Home furniture"
        title="Sofas, beds & *chairs*"
        intro="Our home furniture range. Browse by type, or filter by the wall you have."
        image={byCode("S130")?.images[0]}
      >
        <CategoryChips />
      </PageHero>
      <PortfolioBrowser products={PRODUCTS} />
    </>
  );
}
