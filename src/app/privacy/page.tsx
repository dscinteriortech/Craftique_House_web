import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { LegalNotice, LegalBody } from "@/components/Legal";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE.name} collects, uses and protects your personal information.`,
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy Policy" />
      <LegalBody>
        <LegalNotice />

        <p className="text-sm text-ink-muted">Last updated: 18 December 2026</p>

        <h2>What we collect</h2>
        <p>
          When you enquire or message us, we collect the details you give us:
          your name, phone number, email address, city, room dimensions and any
          notes about your requirements. We also collect basic analytics about
          how the site is used.
        </p>

        <h2>Why we collect it</h2>
        <p>
          To reply to your enquiry, to discuss and plan a project with you, and to
          improve the site. Enquiries sent by WhatsApp or email reach us only when
          you press send.
        </p>

        <h2>Who we share it with</h2>
        <p>
          We do not sell your data. We share it only with the people in our team who
          need it to reply to you, and where required by law.
        </p>

        <h2>How long we keep it</h2>
        <p>
          Enquiry records are kept for two years unless you ask us to delete them
          sooner. Records of any work we go on to do together are kept for as long
          as needed for statutory accounting purposes.
        </p>

        <h2>Your rights</h2>
        <p>
          You can ask us for a copy of the data we hold about you, ask us to correct
          it, or ask us to delete it. Write to{" "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>

        <h2>Cookies</h2>
        <p>
          We use analytics cookies, if enabled, to understand how the site is
          used. You can clear these from your browser at any time.
        </p>

        <h2>Contact</h2>
        <p>
          {SITE.name}, {SITE.address.street}, {SITE.address.city},{" "}
          {SITE.address.region} {SITE.address.postal}.{" "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </p>
      </LegalBody>
    </>
  );
}
