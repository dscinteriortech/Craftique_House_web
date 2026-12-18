import Image from "next/image";

export function PageHeader({
  eyebrow,
  title,
  intro,
  image,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  image?: string;
}) {
  if (image) {
    return (
      <header className="relative flex min-h-[48vh] items-end overflow-hidden">
        <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
        {/* Two layers: a flat scrim guarantees contrast on pale photography,
            the gradient then keeps the top of the image visible. */}
        <div className="absolute inset-0 bg-ink/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/45 to-transparent" />
        <div className="relative mx-auto w-full max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <p className="eyebrow text-gold-300">{eyebrow}</p>
          <h1 className="font-display mt-4 max-w-3xl text-4xl leading-tight text-bone sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {intro && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-bone/80">
              {intro}
            </p>
          )}
        </div>
      </header>
    );
  }

  return (
    <header className="border-b border-line bg-bone-dark">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <p className="eyebrow rule-gold text-ink-muted">{eyebrow}</p>
        <h1 className="font-display mt-4 max-w-3xl text-4xl leading-tight text-ink sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {intro && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-soft">{intro}</p>
        )}
      </div>
    </header>
  );
}
