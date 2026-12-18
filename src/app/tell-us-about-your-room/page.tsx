import type { Metadata } from "next";
import { RoomEnquiryForm } from "@/components/RoomEnquiryForm";

export const metadata: Metadata = {
  title: "Start a project enquiry",
  description:
    "Send us your room dimensions and what the space needs to do. We'll come back with a layout, pieces that fit and fabric suggestions — usually within one working day.",
  alternates: { canonical: "/tell-us-about-your-room" },
};

export default function TellUsPage() {
  return (
    <>
      <header className="border-b border-line bg-bone-dark">
        <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <p className="eyebrow rule-gold text-ink-muted">Project enquiry</p>
          <h1 className="font-display mt-4 max-w-3xl text-4xl leading-tight text-ink sm:text-5xl lg:text-6xl">
            Tell us about the space. We&apos;ll tell you what fits.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-soft">
            Most projects start with a wall that can&apos;t be filled and a shape that
            isn&apos;t standard. Because we manufacture in-house, that is a normal
            Tuesday for us. Answer a few questions — it takes about two minutes.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <RoomEnquiryForm />
      </div>
    </>
  );
}
