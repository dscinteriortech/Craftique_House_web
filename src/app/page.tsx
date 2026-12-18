import Link from "next/link";
import Image from "next/image";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS, CATEGORIES, byCategory } from "@/lib/catalogue";
import { FABRICS, FEATURE_BADGES } from "@/lib/options";
import { SITE } from "@/lib/site";

const hero = PRODUCTS.find((p) => p.code === "S106") ?? PRODUCTS[0];
const bestsellers = PRODUCTS.filter((p) => p.bestseller && p.category === "sofas").slice(0, 4);
const editorial = PRODUCTS.filter((p) => p.images.length > 2).slice(8, 11);

export default function Home() {
  return (
    <>
      {/* ---------------- hero ---------------- */}
      {/* Pulled up behind the transparent header only — the announcement bar
          above it stays visible, so nothing is hidden on small screens. */}
      <section className="relative -mt-[4.1rem] flex min-h-[88vh] items-end overflow-hidden">
        <Image
          src={hero.images[0]}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/40 to-ink/30" />

        <div className="relative mx-auto w-full max-w-[1400px] px-4 pb-16 pt-32 sm:px-6 lg:px-8 lg:pb-24">
          <p className="eyebrow text-gold-400">Manufacturer · Since 2009</p>
          <h1 className="font-display mt-4 max-w-4xl text-[2.6rem] leading-[1.05] text-bone sm:text-6xl lg:text-7xl">
            We don&apos;t sell furniture.
            <br />
            We make it.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-bone/80 sm:text-lg">
            Every sofa, bed and chair here is cut, framed, upholstered and finished
            in our own workshop. This is a look at what we build — the pieces, the
            materials and the people behind them.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="bg-bone px-8 py-4 text-[0.72rem] tracking-[0.14em] uppercase text-emerald-900 transition-colors hover:bg-gold-300"
            >
              View the portfolio
            </Link>
            <Link
              href="/tell-us-about-your-room"
              className="border border-bone/40 px-8 py-4 text-[0.72rem] tracking-[0.14em] uppercase text-bone backdrop-blur-sm transition-colors hover:border-gold-400 hover:text-gold-400"
            >
              Start a project enquiry
            </Link>
          </div>

          <dl className="mt-14 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-6 border-t border-bone/20 pt-8 sm:grid-cols-4">
            {[
              ["104", "Pieces in the portfolio"],
              ["40+", "Upholstery options"],
              ["10", "Collections"],
              ["2009", "Workshop founded"],
            ].map(([n, label]) => (
              <div key={label}>
                <dt className="font-display text-3xl text-gold-400">{n}</dt>
                <dd className="mt-1 text-[0.7rem] tracking-[0.1em] uppercase text-bone/60">
                  {label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------------- categories ---------------- */}
      <section className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="reveal flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow rule-gold text-ink-muted">The work</p>
            <h2 className="font-display mt-4 text-4xl text-ink sm:text-5xl">
              Four families of furniture, one workshop
            </h2>
          </div>
          <Link
            href="/shop"
            className="border-b border-gold-500 pb-1 text-[0.72rem] tracking-[0.12em] uppercase text-emerald-800"
          >
            See all {PRODUCTS.length} pieces →
          </Link>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c, i) => {
            const items = byCategory(c.slug);
            const cover = items[i === 0 ? 3 : 0];
            if (!cover) return null;
            return (
              <Link
                key={c.slug}
                href={`/shop/${c.slug}`}
                className="reveal group relative block aspect-[3/4] overflow-hidden bg-bone-dark"
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <Image
                  src={cover.images[0]}
                  alt={c.plural}
                  fill
                  sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-display text-2xl text-bone">{c.plural}</h3>
                  <p className="mt-1 text-xs text-bone/70">{items.length} pieces</p>
                  <p className="mt-3 max-w-[16rem] text-[0.78rem] leading-relaxed text-bone/0 transition-colors duration-300 group-hover:text-bone/80">
                    {c.blurb}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ---------------- manufacturing proof ---------------- */}
      <section className="bg-emerald-900 text-bone">
        <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="reveal max-w-2xl">
            <p className="eyebrow rule-gold text-gold-400">Why it matters</p>
            <h2 className="font-display mt-4 text-4xl sm:text-5xl">
              A reseller can only sell you what arrived in the container.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-bone/70">
              We hold the frame jigs, the foam profiles and the cutting tables. When
              you ask for a sofa 18 cm narrower, a deeper seat or a chaise on the
              other side, it is a production instruction — not a special order we
              have to decline.
            </p>
          </div>

          <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {FEATURE_BADGES.map((f, i) => (
              <div
                key={f.title}
                className="reveal border-t border-bone/15 pt-5"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <p className="font-display text-lg text-gold-400">{f.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-bone/60">{f.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            <Link
              href="/manufacturing"
              className="bg-gold-500 px-7 py-3.5 text-[0.72rem] tracking-[0.14em] uppercase text-emerald-900 transition-colors hover:bg-gold-400"
            >
              Inside our workshop
            </Link>
            <Link
              href="/craftsmanship"
              className="border border-bone/30 px-7 py-3.5 text-[0.72rem] tracking-[0.14em] uppercase transition-colors hover:border-gold-400 hover:text-gold-400"
            >
              Materials we use
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- bestsellers ---------------- */}
      <section className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="reveal">
          <p className="eyebrow rule-gold text-ink-muted">Featured</p>
          <h2 className="font-display mt-4 text-4xl text-ink sm:text-5xl">
            Pieces we&apos;re proudest of
          </h2>
        </div>
        <div className="mt-12 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {bestsellers.map((p, i) => (
            <div key={p.code} className="reveal" style={{ transitionDelay: `${i * 70}ms` }}>
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- customisation teaser ---------------- */}
      <section className="bg-bone-dark">
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">
          <div className="reveal">
            <p className="eyebrow rule-gold text-ink-muted">Customisation</p>
            <h2 className="font-display mt-4 text-4xl text-ink sm:text-5xl">
              Choose the fabric. Then choose everything else.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-soft">
              Every piece can be built in more than forty upholsteries, with different
              leg finishes, and with storage, recline or USB-C charging added. Explore
              the options on any product page.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {FABRICS.map((f) => (
                <span
                  key={f.id}
                  title={`${f.name} · ${f.material}`}
                  className="h-9 w-9 rounded-full ring-1 ring-line transition-transform hover:scale-110"
                  style={{ backgroundColor: f.hex }}
                />
              ))}
            </div>

            <ul className="mt-8 space-y-2.5">
              {[
                "Any width — we build to your wall, not to a size chart",
                "Storage, motorised recline, pull-out bed, USB-C charging",
                "Medium, firm or feather-wrapped seat comfort",
                "Matte black, brushed brass, oak or walnut legs",
              ].map((t) => (
                <li key={t} className="flex gap-3 text-sm text-ink-soft">
                  <span className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-gold-500" />
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href={`/product/${bestsellers[0]?.slug ?? PRODUCTS[0].slug}`}
                className="bg-emerald-800 px-7 py-3.5 text-[0.72rem] tracking-[0.14em] uppercase text-bone transition-colors hover:bg-emerald-700"
              >
                Explore the options
              </Link>
              <Link
                href="/customisation"
                className="border border-ink/20 px-7 py-3.5 text-[0.72rem] tracking-[0.14em] uppercase text-ink transition-colors hover:border-emerald-800 hover:text-emerald-800"
              >
                See everything we offer
              </Link>
            </div>
          </div>

          <div className="reveal grid grid-cols-2 gap-4">
            {editorial.slice(0, 1).map((p) => (
              <div key={p.code} className="relative col-span-2 aspect-[16/10] overflow-hidden">
                <Image
                  src={p.images[0]}
                  alt=""
                  fill
                  sizes="(max-width:1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
            {editorial.slice(1, 3).map((p) => (
              <div key={p.code} className="relative aspect-square overflow-hidden">
                <Image
                  src={p.images[1] ?? p.images[0]}
                  alt=""
                  fill
                  sizes="(max-width:1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- process ---------------- */}
      <section className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="reveal max-w-2xl">
          <p className="eyebrow rule-gold text-ink-muted">How we work</p>
          <h2 className="font-display mt-4 text-4xl text-ink sm:text-5xl">
            From a brief to a finished piece
          </h2>
        </div>

        <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["01", "The brief", "Share the room, the dimensions and what the space needs to do — or point us at a piece you like."],
            ["02", "The design", "We settle layout, fabric, legs and features together, and confirm what fits."],
            ["03", "The build", "The piece is made in our workshop: frame, foam, upholstery and finish, all under one roof."],
            ["04", "The finish", "Final inspection, then it leaves our floor to be placed in the room it was made for."],
          ].map(([n, title, body], i) => (
            <li key={n} className="reveal" style={{ transitionDelay: `${i * 70}ms` }}>
              <p className="font-display text-5xl text-gold-300">{n}</p>
              <h3 className="font-display mt-3 text-xl text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------------- reviews ---------------- */}
      <section className="border-y border-line bg-bone-dark">
        <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-3">
            {[
              ["Our wall was 3.4 m and nothing standard fitted. They built the run to size and it looks like it was always meant to be there.", "Ananya R.", "Bengaluru"],
              ["I went to the workshop before ordering. Seeing the frames being built is what sold me — you can tell it isn't imported and rebadged.", "Vikram S.", "Jaipur"],
              ["Six weeks exactly, installed by their own team. The bouclé is even nicer than the swatch we were sent.", "Meera & Joshua T.", "Mumbai"],
            ].map(([quote, name, city], i) => (
              <figure key={name} className="reveal" style={{ transitionDelay: `${i * 70}ms` }}>
                <div className="flex gap-0.5 text-gold-500">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <svg key={s} viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
                      <path d="M10 1.6l2.4 5.2 5.6.7-4.1 3.9 1 5.6L10 14.3l-4.9 2.7 1-5.6L2 7.5l5.6-.7z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="font-display mt-4 text-xl leading-snug text-ink">
                  “{quote}”
                </blockquote>
                <figcaption className="mt-4 text-xs tracking-[0.1em] uppercase text-ink-muted">
                  {name} · {city}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- closing ---------------- */}
      <section className="mx-auto max-w-[1400px] px-4 py-20 text-center sm:px-6 lg:px-8 lg:py-28">
        <div className="reveal mx-auto max-w-2xl">
          <p className="eyebrow text-ink-muted">Work with us</p>
          <h2 className="font-display mt-4 text-4xl text-ink sm:text-5xl">
            Have a project in mind?
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink-soft">
            Tell us about the space and what it needs to do. Our team replies with
            ideas and what&apos;s possible in our workshop.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link
              href="/tell-us-about-your-room"
              className="bg-emerald-800 px-8 py-4 text-[0.72rem] tracking-[0.14em] uppercase text-bone transition-colors hover:bg-emerald-700"
            >
              Start a project enquiry
            </Link>
            <Link
              href="/contact"
              className="border border-ink/20 px-8 py-4 text-[0.72rem] tracking-[0.14em] uppercase text-ink transition-colors hover:border-emerald-800 hover:text-emerald-800"
            >
              Contact {SITE.shortName}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
