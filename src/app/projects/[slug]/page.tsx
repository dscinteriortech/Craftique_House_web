import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { PROJECTS, projectBySlug } from "@/data/work";
import { SITE, waLink } from "@/lib/site";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) return { title: "Project not found" };
  return {
    title: p.name,
    description: `${p.name} — ${p.category.toLowerCase()} fixtures by ${SITE.name}. ${p.scope}, finished in ${p.finish.toLowerCase()}.`,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { images: [p.cover.src] },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) notFound();

  const i = PROJECTS.indexOf(p);
  const others = [PROJECTS[(i + 1) % PROJECTS.length], PROJECTS[(i + 2) % PROJECTS.length]];

  const facts: [string, string][] = [
    ...(p.brand ? ([["Brand", p.brand]] as [string, string][]) : []),
    ["Category", p.category],
    ["What we made", p.scope],
    ["Finish", p.finish],
    ...(p.detail ? ([["Detail", p.detail]] as [string, string][]) : []),
  ];

  return (
    <>
      <PageHero eyebrow={`Project ${String(i + 1).padStart(2, "0")}`} title={p.name} intro={p.intro} image={p.cover.src} />

      <section className="on-light bg-ivory">
        <div className="mx-auto max-w-[1400px] px-5 pt-12 sm:px-8 lg:pt-16">
          <dl className="grid gap-x-8 gap-y-6 border-y border-line py-8 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt className="eyebrow text-[0.64rem] text-gold-ink">{k}</dt>
                <dd className="font-display mt-2 text-2xl leading-snug text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 lg:py-20">
          <div className="gap-3 [column-fill:_balance] columns-2 lg:columns-3 lg:gap-4">
            {p.images.map((im, k) => (
              <div
                key={im.src}
                data-reveal
                style={{ "--d": k % 3 } as React.CSSProperties}
                className="mb-3 break-inside-avoid overflow-hidden bg-sand lg:mb-4"
              >
                <Image
                  src={im.src}
                  alt={`${p.name} — photo ${k + 1}`}
                  width={im.w}
                  height={im.h}
                  sizes="(max-width:1024px) 50vw, 33vw"
                  className="h-auto w-full"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand">
        <div className="on-light mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-end lg:gap-20">
            <div>
              <h2 data-reveal className="font-display t-2 text-ink">Need something like this?</h2>
              <div data-reveal className="mt-7 flex flex-wrap gap-3">
                <Link href="/enquire" className="btn btn-dark">Start a project</Link>
                <a
                  href={waLink(`Hi, I saw the ${p.name} project on your website and I'd like to talk about something similar.`)}
                  className="btn btn-line text-brand"
                >
                  WhatsApp us
                </a>
              </div>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {others.map((o) => (
                <ProjectCard key={o.slug} project={o} sizes="(max-width:640px) 100vw, 30vw" />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
