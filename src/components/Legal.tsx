/**
 * Shared shell for legal pages.
 *
 * The notice is deliberate and visible: this text is a structured starting
 * point, not legal advice. It must be reviewed by a lawyer before the site
 * goes live — delete <LegalNotice /> once that review is done.
 */
export function LegalNotice() {
  return (
    <div className="not-prose mb-10 border border-gold bg-sand p-5">
      <p className="text-[0.7rem] tracking-[0.12em] uppercase text-brand">
        Template — needs legal review
      </p>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
        This page is a structured draft covering the clauses a manufacturer&apos;s
        portfolio website in India normally needs. It is not legal advice. Have your lawyer review
        and amend it before launch, then remove this notice.
      </p>
    </div>
  );
}

export function LegalBody({ children }: { children: React.ReactNode }) {
  return (
    <section className="on-light bg-ivory"><div className="mx-auto max-w-3xl px-5 py-14 pt-[calc(var(--header-h)+3rem)] sm:px-8">
      <div
        className="
          [&>h2]:font-display [&>h2]:mt-10 [&>h2]:text-2xl [&>h2]:text-brand
          [&>h3]:font-display [&>h3]:mt-7 [&>h3]:text-lg [&>h3]:text-ink
          [&>p]:mt-3 [&>p]:text-sm [&>p]:leading-relaxed [&>p]:text-ink-soft
          [&>ul]:mt-3 [&>ul]:space-y-1.5 [&>ul]:pl-5 [&>ul>li]:list-disc
          [&>ul>li]:text-sm [&>ul>li]:leading-relaxed [&>ul>li]:text-ink-soft
          [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-2
        "
      >
        {children}
      </div>
    </div></section>
  );
}
