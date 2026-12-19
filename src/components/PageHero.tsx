import Image from "next/image";
import { Words } from "./Words";

/** Dark opening band used at the top of every inner page. */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  image?: string;
  children?: React.ReactNode;
}) {
  return (
    <section data-hero className="grain relative isolate overflow-hidden bg-brand-deep text-ivory">
      {image && (
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <Image
            src={image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="parallax-exit object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-deep via-brand-deep/60 to-brand-deep/30" />
        </div>
      )}
      <div className="mx-auto max-w-[1400px] px-5 pb-14 pt-[calc(var(--header-h)+3.5rem)] sm:px-8 lg:pb-24 lg:pt-[calc(var(--header-h)+7rem)]">
        <p data-reveal="fade" className="eyebrow text-gold">
          {eyebrow}
        </p>
        <Words as="h1" text={title} className="t-1 mt-5 max-w-4xl" delay={120} />
        {intro && (
          <p data-reveal style={{ "--d": 4 } as React.CSSProperties} className="mt-6 max-w-xl text-base leading-relaxed text-ivory/70 sm:text-lg">
            {intro}
          </p>
        )}
        {children && <div className="mt-9">{children}</div>}
      </div>
    </section>
  );
}
