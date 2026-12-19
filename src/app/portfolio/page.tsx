import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PortfolioBrowser } from "@/components/PortfolioBrowser";
import { CategoryChips } from "@/components/CategoryChips";
import { PRODUCTS, byCode } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Every piece we make — modular sofas, upholstered beds and accent chairs, all built in our own workshop.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Our *work*"
        intro="Sofas, beds and chairs from our workshop. Browse by type, or filter by the wall you have."
        image={byCode("S130")?.images[0]}
      >
        <CategoryChips />
      </PageHero>
      <PortfolioBrowser products={PRODUCTS} />
    </>
  );
}
