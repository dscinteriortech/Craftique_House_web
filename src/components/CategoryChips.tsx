import Link from "next/link";
import { CATEGORIES } from "@/lib/catalogue";

export function CategoryChips({ active }: { active?: string }) {
  const chip = (on: boolean) =>
    `px-5 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-colors ${
      on ? "bg-gold text-brand-deep" : "border border-white/25 text-ivory/85 hover:border-gold hover:text-gold"
    }`;
  return (
    <nav aria-label="Categories" className="flex flex-wrap gap-2.5">
      <Link href="/portfolio" className={chip(!active)}>
        All
      </Link>
      {CATEGORIES.map((c) => (
        <Link key={c.slug} href={`/portfolio/${c.slug}`} className={chip(active === c.slug)}>
          {c.plural}
        </Link>
      ))}
    </nav>
  );
}
