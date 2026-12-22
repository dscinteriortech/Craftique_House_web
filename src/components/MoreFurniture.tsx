import Image from "next/image";
import Link from "next/link";
import { Words } from "@/components/Words";
import { MORE_FURNITURE } from "@/data/work";

/** "Also made to order" grid for the furniture page. Photos are illustrative examples. */
export function MoreFurniture() {
  return (
    <section className="on-light bg-sand">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:py-28">
        <p data-reveal="fade" className="eyebrow text-gold-ink">
          Also made to order
        </p>
        <Words text="Every room, *furnished*" className="t-1 mt-5 max-w-3xl text-ink" />
        <p data-reveal className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft">
          Beyond the sofas and beds above, we build dining, storage, TV and study furniture to your size, wood and finish.
          Photos here are examples of the type of piece.
        </p>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {MORE_FURNITURE.map((m, i) => (
            <Link
              key={m.title}
              href="/enquire"
              data-reveal
              style={{ "--d": i % 4 } as React.CSSProperties}
              className="group relative block aspect-[4/5] overflow-hidden bg-brand-deep"
            >
              <Image
                src={m.photo.src}
                alt={`Example of ${m.title.toLowerCase()}`}
                fill
                sizes="(max-width:1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/90 via-brand-deep/10 to-transparent" />
              <span className="absolute right-2 top-2 bg-brand-deep/70 px-2 py-1 text-[0.58rem] uppercase tracking-[0.16em] text-ivory">
                Example photo
              </span>
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <h3 className="font-display text-xl leading-tight text-ivory sm:text-2xl">{m.title}</h3>
                <p className="mt-1 hidden text-xs text-ivory/70 sm:block">{m.note}</p>
              </div>
            </Link>
          ))}
        </div>

        <div data-reveal className="mt-10">
          <Link href="/enquire" className="btn btn-dark">
            Tell us what you need
          </Link>
        </div>
      </div>
    </section>
  );
}
