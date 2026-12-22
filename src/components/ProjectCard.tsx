import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/data/work";

/** A project tile: big photo with the name and scope underneath. */
export function ProjectCard({
  project,
  index,
  sizes = "(max-width:640px) 80vw, (max-width:1024px) 45vw, 33vw",
  tall = false,
}: {
  project: Project;
  index?: number;
  sizes?: string;
  tall?: boolean;
}) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <div className={`relative overflow-hidden bg-sand ${tall ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
        <Image
          src={project.cover.src}
          alt={`${project.name} — ${project.category}`}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
        />
        {index !== undefined && (
          <span className="font-display absolute bottom-3 left-4 text-5xl leading-none text-white/90 drop-shadow">
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
      </div>
      <div className="mt-3.5 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-display text-[1.4rem] leading-tight text-ink transition-colors group-hover:text-gold-ink">
            {project.name}
          </h3>
          <p className="mt-1 text-[0.8rem] text-ink-muted">
            {project.category} · {project.scope}
          </p>
        </div>
        <span aria-hidden="true" className="mt-1 shrink-0 text-lg text-gold-ink transition-transform duration-500 ease-out group-hover:translate-x-1">
          →
        </span>
      </div>
    </Link>
  );
}
