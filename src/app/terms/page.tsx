import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { LegalNotice, LegalBody } from "@/components/Legal";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of use for the ${SITE.name} website — content, enquiries, accuracy and liability.`,
  alternates: { canonical: "/terms" },
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Terms of Use" />
      <LegalBody>
        <LegalNotice />

        <p className="text-sm text-ink-muted">Last updated: 18 December 2026</p>

        <h2>1. About these terms</h2>
        <p>
          These terms govern your use of the {SITE.name} website. By using the site
          you accept them. This website is a portfolio of our work; it is not an
          online shop and does not take orders or payments.
        </p>

        <h2>2. Our work and content</h2>
        <p>
          The photographs, designs, product names and text on this site belong to{" "}
          {SITE.name} and may not be copied, republished or used commercially
          without our written permission. You may share links to the site freely.
        </p>

        <h2>3. Enquiries are not offers</h2>
        <p>
          Nothing on this site is an offer to sell. When you send an enquiry we reply
          with what is possible; any piece is made only after a specification has been
          agreed with you in writing.
        </p>

        <h2>4. Accuracy</h2>
        <p>
          We take care to keep dimensions, descriptions and options accurate, but
          they may change as the range develops. Timber grain, leather markings and
          fabric weave vary naturally, and colour on a screen is never exact — please
          ask for physical swatches before you decide on a fabric.
        </p>

        <h2>5. Liability</h2>
        <p>
          The site is provided as it is. To the extent the law allows, we are not
          liable for loss arising from your use of, or reliance on, the information
          shown here. Nothing in these terms limits liability that cannot be limited
          by law.
        </p>

        <h2>6. Governing law</h2>
        <p>
          These terms are governed by the laws of India, and the courts of{" "}
          {SITE.address.city}, {SITE.address.region} have exclusive jurisdiction.
        </p>

        <h2>7. Contact</h2>
        <p>
          {SITE.name}, {SITE.address.street}, {SITE.address.city},{" "}
          {SITE.address.region} {SITE.address.postal}.{" "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a> · {SITE.phone}
        </p>
      </LegalBody>
    </>
  );
}
