import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { PRODUCTS } from "@/lib/catalogue";
import { FABRICS, OPTION_GROUPS } from "@/lib/options";

export const metadata: Metadata = {
  title: "Customisation",
  description:
    "Size, configuration, fabric, leg finish, storage, recline, USB-C charging. What can be changed on Craftique furniture and how we work.",
  alternates: { canonical: "/customisation" },
};

export default function CustomisationPage() {
  const demo = PRODUCTS.find((p) => p.bestseller && p.category === "sofas") ?? PRODUCTS[0];

  return (
    <>
      <PageHeader
        eyebrow="Made to your specification"
        title="Everything here can be changed"
        intro="Not 'choose from three colours'. Actual manufacturing changes — a different width, a deeper seat, a chaise on the other side, storage where there wasn't any. Here is the full list of what we can change."
      />

      {/* the four axes */}
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="reveal grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <p className="eyebrow rule-gold text-ink-muted">Four things you control</p>
            <h2 className="font-display mt-4 text-3xl text-ink sm:text-4xl">
              Size, shape, surface, function
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Every product page lets you explore these four. Try them out, then send
              us your choices and we&apos;ll talk through what&apos;s possible.
            </p>
            <Link
              href={`/product/${demo.slug}`}
              className="mt-7 inline-block bg-emerald-800 px-7 py-3.5 text-[0.72rem] tracking-[0.14em] uppercase text-bone"
            >
              Explore the {demo.name}
            </Link>
          </div>

          <div className="space-y-6">
            {[
              ["Size", "Standard, compact, or built to your exact wall width. Give us the number in centimetres and that is what gets cut."],
              ["Configuration", "Mirror the chaise, add a seat, add an ottoman, split a long run into modules that fit through your stairwell."],
              ["Upholstery", "Forty-plus options across five families — performance weave, Belgian linen, bouclé, velvet and full-grain Italian leather."],
              ["Function", "Hydraulic storage, motorised recline, pull-out bed, USB-C charging, adjustable headrests, stain-guard treatment."],
            ].map(([h, b]) => (
              <div key={h} className="border-t border-line pt-5">
                <h3 className="font-display text-xl text-emerald-800">{h}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* fabric wall */}
      <section className="bg-bone-dark">
        <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="reveal max-w-2xl">
            <p className="eyebrow rule-gold text-ink-muted">Upholstery</p>
            <h2 className="font-display mt-4 text-3xl text-ink sm:text-4xl">
              The colourways in our library
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              These run across the whole range. Beyond them we can source almost any
              commercial upholstery fabric — send us a reference and we&apos;ll see what&apos;s possible.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-4 sm:grid-cols-5 lg:grid-cols-9">
            {FABRICS.map((f, i) => (
              <div
                key={f.id}
                className="reveal text-center"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                <div
                  className="aspect-square w-full ring-1 ring-line"
                  style={{ backgroundColor: f.hex }}
                />
                <p className="mt-2.5 text-xs text-ink">{f.name}</p>
                <p className="text-[0.65rem] text-ink-muted">{f.material}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* full options table */}
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="reveal max-w-2xl">
          <p className="eyebrow rule-gold text-ink-muted">Full list</p>
          <h2 className="font-display mt-4 text-3xl text-ink sm:text-4xl">
            Every option we offer
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            The same options appear on each product page.
          </p>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {OPTION_GROUPS.map((g, i) => (
            <div
              key={g.id}
              className="reveal border-t border-line pt-5"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <h3 className="font-display text-xl text-ink">{g.label}</h3>
              <p className="mt-0.5 text-[0.68rem] tracking-[0.1em] uppercase text-ink-muted">
                {g.categories.join(" · ")}
              </p>
              <dl className="mt-4 divide-y divide-line">
                {g.options.map((o) => (
                  <div key={o.id} className="py-2.5">
                    <dt className="text-sm text-ink">{o.label}</dt>
                    {o.detail && (
                      <p className="mt-0.5 text-xs text-ink-muted">{o.detail}</p>
                    )}
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </section>

      {/* bespoke */}
      <section className="bg-emerald-900 text-bone">
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div className="reveal">
            <p className="eyebrow rule-gold text-gold-400">Beyond the options</p>
            <h2 className="font-display mt-4 text-3xl sm:text-4xl">
              Fully bespoke, from a drawing or a photograph
            </h2>
            <p className="mt-5 text-base leading-relaxed text-bone/70">
              If none of our models is the right starting point, we build from
              scratch. Send a sketch, a photo of something you saw, or just the
              dimensions and a description. Our team draws it and builds it once
              you approve.
            </p>
            <ul className="mt-7 space-y-2.5">
              {[
                "CAD drawing before anything is committed",
                "Physical fabric swatches on request",
                "Built in the same workshop as everything else here",
              ].map((t) => (
                <li key={t} className="flex gap-3 text-sm text-bone/70">
                  <span className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-gold-400" />
                  {t}
                </li>
              ))}
            </ul>
            <Link
              href="/tell-us-about-your-room"
              className="mt-8 inline-block bg-gold-500 px-7 py-3.5 text-[0.72rem] tracking-[0.14em] uppercase text-emerald-900"
            >
              Start a bespoke enquiry
            </Link>
          </div>

          <div className="reveal grid grid-cols-2 gap-4">
            {PRODUCTS.filter((p) => p.images.length > 2)
              .slice(30, 34)
              .map((p) => (
                <div key={p.code} className="relative aspect-square overflow-hidden">
                  <Image
                    src={p.images[0]}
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

      {/* coming soon — sets expectation for the configurator roadmap */}
      <section className="mx-auto max-w-[1400px] px-4 py-16 text-center sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-2xl border border-dashed border-line p-9">
          <p className="eyebrow text-gold-500">In development</p>
          <h2 className="font-display mt-3 text-3xl text-ink">
            The room planner is coming
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            We are building a tool that lets you enter your room dimensions, drag
            sofa modules into place and see the layout to scale before you commit.
            Until it launches, our team does exactly that for you by hand — send us
            your measurements and we&apos;ll draw it up.
          </p>
          <Link
            href="/tell-us-about-your-room"
            className="mt-6 inline-block border border-emerald-800 px-7 py-3.5 text-[0.72rem] tracking-[0.14em] uppercase text-emerald-800"
          >
            Have us plan it for you
          </Link>
        </div>
      </section>
    </>
  );
}
