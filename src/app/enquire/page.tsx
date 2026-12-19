import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { EnquiryForm } from "@/components/EnquiryForm";
import { byCode } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Start a project",
  description:
    "Tell us about your space and what it needs to do. We'll come back with a layout, pieces that fit and fabric suggestions — usually within one working day.",
  alternates: { canonical: "/enquire" },
};

export default function EnquirePage() {
  return (
    <>
      <PageHero
        eyebrow="Start a project"
        title="Tell us about the *space*"
        intro="A few quick questions — about two minutes. We reply with ideas, usually within a working day."
        image={byCode("S112")?.images[0]}
      />
      <div className="on-light bg-ivory">
        <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 lg:py-20">
          <EnquiryForm />
        </div>
      </div>
    </>
  );
}
