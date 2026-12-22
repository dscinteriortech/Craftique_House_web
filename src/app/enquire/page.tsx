import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Start a project",
  description:
    "Tell us what you need made — store fixtures, furniture, metalwork — and how many. We'll come back with questions or ideas, usually within one working day.",
  alternates: { canonical: "/enquire" },
};

export default function EnquirePage() {
  return (
    <>
      <PageHero
        eyebrow="Start a project"
        title="Tell us what you *need*"
        intro="Three quick steps — about two minutes. We reply with ideas, usually within a working day."
        image="/work/lx_2.jpg"
      />
      <div className="on-light bg-ivory">
        <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 lg:py-20">
          <EnquiryForm />
        </div>
      </div>
    </>
  );
}
