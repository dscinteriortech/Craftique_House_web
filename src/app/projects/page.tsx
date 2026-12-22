import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { ClientWall } from "@/components/ClientWall";
import { Words } from "@/components/Words";
import { PROJECTS } from "@/data/work";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description: `Store fixtures and furniture made by ${SITE.name} for retail brands across India — wall units, gondolas, rails, counters, vitrines and feature walls, built in our own factories.`,
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Work we've *built*"
        intro="Fixtures and furniture made for retail brands — each one drawn, fabricated, finished and fitted by us."
        image="/work/pa_1.jpg"
      />

      <section className="on-light bg-ivory">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:py-28">
          <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
            {PROJECTS.map((p, i) => (
              <div key={p.slug} data-reveal style={{ "--d": i % 3 } as React.CSSProperties}>
                <ProjectCard project={p} index={i} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-deep text-ivory">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:py-28">
          <div className="mb-12 max-w-2xl">
            <p data-reveal="fade" className="eyebrow text-gold">Clients</p>
            <Words text="Brands we've made *for*" className="t-1 mt-5" />
          </div>
          <ClientWall />
          <div data-reveal className="mt-14">
            <Link href="/enquire" className="btn btn-gold">Start a project</Link>
          </div>
        </div>
      </section>
    </>
  );
}
