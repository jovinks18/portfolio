import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BentoShell from "@/components/bento/BentoShell";
import Monogram from "@/components/bento/Monogram";
import { Arrow } from "@/components/bento/Tile";
import { experience, profile } from "@/data/portfolioData";

type WorkDetailProps = { params: { slug: string } };

export function generateStaticParams() {
  return experience.items.map((item) => ({ slug: item.slug }));
}

export function generateMetadata({ params }: WorkDetailProps): Metadata {
  const item = experience.items.find((entry) => entry.slug === params.slug);

  if (!item) {
    return { title: "Experience | Jovin Sivakumar" };
  }

  return {
    title: `${item.role} at ${item.company} | Jovin Sivakumar`,
    description: item.about,
  };
}

/** Numbered list inside a tile ("What I owned" / "Selected impact"). */
function ListTile({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="bn-tile p-6">
      <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-bn-faint">
        {title}
      </h2>
      <ol className="mt-4 space-y-3">
        {items.map((line, i) => (
          <li key={line} className="flex gap-3 text-sm leading-relaxed text-bn-fg">
            <span className="mt-0.5 w-5 shrink-0 text-xs tabular-nums text-bn-faint" aria-hidden>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span>{line}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function WorkDetail({ params }: WorkDetailProps) {
  const index = experience.items.findIndex((i) => i.slug === params.slug);
  if (index === -1) notFound();
  const item = experience.items[index];
  // Items are newest first: "newer" is the previous entry, "older" the next.
  const newer = experience.items[index - 1];
  const older = experience.items[index + 1];

  return (
    <BentoShell className="max-w-[880px]">
      <Link
        href="/work"
        className="inline-flex items-center gap-1 text-xs text-bn-muted transition-colors hover:text-bn-fg"
      >
        ← All work
      </Link>

      <header className="bn-tile mt-4 p-6 sm:p-8">
        <div className="bn-grid absolute inset-0" aria-hidden />
        <div className="relative flex flex-wrap items-start gap-4">
          <Monogram name={item.company} logo={item.logo} size={56} />
          <div className="min-w-0 flex-1">
            <p className="work-kicker text-xs text-bn-muted">{item.period}</p>
            <h1 className="mt-1 font-display text-3xl tracking-tight text-bn-fg sm:text-4xl">
              {item.company}
            </h1>
            <p className="work-role mt-1 text-[15px] text-bn-fg">{item.role}</p>
          </div>
        </div>
        <p className="relative mt-6 max-w-2xl text-sm leading-relaxed text-bn-muted">
          {item.about}
        </p>
        <p className="relative mt-5 flex flex-wrap gap-2">
          {item.summary.split(" · ").map((stat) => (
            <span
              key={stat}
              className="inline-flex items-center gap-1.5 rounded-full border border-bn-line bg-bn-raised px-3 py-1 text-xs text-bn-fg"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-bn-accent" aria-hidden />
              {stat}
            </span>
          ))}
        </p>
      </header>

      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <ListTile title="What I owned" items={item.details} />
        <ListTile title="Selected impact" items={item.impact} />
      </div>

      <div className="bn-tile mt-3 flex flex-wrap gap-1.5 p-5">
        <span className="sr-only">Skills: </span>
        {item.tags.map((t) => (
          <span
            key={t}
            className="rounded-md border border-bn-line bg-bn-raised px-2 py-1 text-xs text-bn-muted"
          >
            {t}
          </span>
        ))}
      </div>

      <nav aria-label="Other roles" className="mt-3 grid gap-3 sm:grid-cols-2">
        {newer ? (
          <Link
            href={`/work/${newer.slug}`}
            className="bn-tile group p-5 transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-[color:var(--bn-faint)] motion-reduce:hover:translate-y-0"
          >
            <span className="text-[11px] text-bn-faint">← Newer</span>
            <span className="mt-1 block text-sm font-medium text-bn-fg">{newer.company}</span>
            <span className="block truncate text-xs text-bn-muted">{newer.role}</span>
          </Link>
        ) : (
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="bn-tile group p-5 transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-[color:var(--bn-faint)] motion-reduce:hover:translate-y-0"
          >
            <span className="text-[11px] text-bn-faint">Elsewhere</span>
            <span className="mt-1 flex items-center gap-1.5 text-sm font-medium text-bn-fg">
              LinkedIn <Arrow className="text-bn-muted" />
            </span>
            <span className="block text-xs text-bn-muted">Full history and recommendations</span>
          </a>
        )}
        {older && (
          <Link
            href={`/work/${older.slug}`}
            className="bn-tile group p-5 text-right transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-[color:var(--bn-faint)] motion-reduce:hover:translate-y-0"
          >
            <span className="text-[11px] text-bn-faint">Older →</span>
            <span className="mt-1 block text-sm font-medium text-bn-fg">{older.company}</span>
            <span className="block truncate text-xs text-bn-muted">{older.role}</span>
          </Link>
        )}
      </nav>
    </BentoShell>
  );
}
