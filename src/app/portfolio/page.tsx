import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PortfolioBrowser } from "@/components/PortfolioBrowser";
import { CategoryChips } from "@/components/CategoryChips";
import { MoreFurniture } from "@/components/MoreFurniture";
import { PRODUCTS, byCode } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Home furniture",
  description:
    "Our home furniture — modular sofas, upholstered beds, armchairs, dining, wardrobes and TV units, all built in our own factories.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Home furniture"
        title="Furniture for *every room*"
        intro="Sofas, beds and chairs from our catalogue, plus dining, storage and study furniture built to order."
        image={byCode("S130")?.images[0]}
      >
        <CategoryChips />
      </PageHero>
      <PortfolioBrowser products={PRODUCTS} />
      <MoreFurniture />
    </>
  );
}
