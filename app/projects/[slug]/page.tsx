import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { FaGithub } from "react-icons/fa6";
import BentoShell from "@/components/bento/BentoShell";
import { ProjectIcon } from "@/components/bento/ProjectCard";
import { Arrow } from "@/components/bento/Tile";
import { projects } from "@/data/portfolioData";

type ProjectDetailProps = { params: { slug: string } };

export function generateStaticParams() {
  return projects.items.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: ProjectDetailProps): Metadata {
  const p = projects.items.find((item) => item.slug === params.slug);
  if (!p) return { title: "Projects | Jovin Sivakumar" };
  return { title: `${p.name} | Jovin Sivakumar`, description: p.description };
}

/** One question-and-answer tile. */
function Question({ q, children, className = "" }: { q: string; children: ReactNode; className?: string }) {
  return (
    <section className={`bn-tile p-6 ${className}`}>
      <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-bn-faint">{q}</h2>
      <div className="mt-3 text-sm leading-relaxed text-bn-fg">{children}</div>
    </section>
  );
}

const navLink =
  "bn-tile group p-5 transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-[color:var(--bn-faint)] motion-reduce:hover:translate-y-0";

export default function ProjectDetail({ params }: ProjectDetailProps) {
  const index = projects.items.findIndex((p) => p.slug === params.slug);
  if (index === -1) notFound();
  const p = projects.items[index];
  const prev = projects.items[index - 1];
  const next = projects.items[index + 1];
  const outcomes = [p.impact, ...(p.highlights ?? [])];

  return (
    <BentoShell className="max-w-[880px]">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1 text-xs text-bn-muted transition-colors hover:text-bn-fg"
      >
        ← All projects
      </Link>

      <header className="bn-tile mt-4 p-6 sm:p-8">
        <div className="bn-grid absolute inset-0" aria-hidden />
        <div className="relative flex flex-wrap items-center gap-4">
          <ProjectIcon emoji={p.emoji} tone={p.tone} size={56} />
          <div className="min-w-0 flex-1">
            <p className="text-xs text-bn-muted">Project</p>
            <h1 className="mt-1 font-display text-3xl tracking-tight text-bn-fg sm:text-4xl">{p.name}</h1>
          </div>
        </div>
        {(p.github || p.live) && (
          <p className="relative mt-6 flex flex-wrap gap-2">
            {p.live && (
              <a
                href={p.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-bn-invert px-4 py-1.5 text-xs font-medium text-bn-invert-fg"
              >
                Try it <Arrow />
              </a>
            )}
            {p.github && (
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-bn-line bg-bn-raised px-4 py-1.5 text-xs font-medium text-bn-fg transition-colors hover:border-bn-faint"
              >
                <FaGithub aria-hidden /> Source on GitHub
              </a>
            )}
          </p>
        )}
      </header>

      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <Question q="What is it?" className={p.why ? "" : "md:col-span-2"}>
          <p>{p.description}</p>
        </Question>
        {p.why && (
          <Question q="Why did I build it?">
            <p>{p.why}</p>
          </Question>
        )}
      </div>

      {p.how && p.how.length > 0 && (
        <Question q="How does it work?" className="mt-3">
          <ol className="space-y-3">
            {p.how.map((step, i) => (
              <li key={step} className="flex gap-3">
                <span className="mt-0.5 w-5 shrink-0 text-xs tabular-nums text-bn-faint" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </Question>
      )}

      <Question q="What came of it?" className="mt-3">
        <ul className="space-y-2.5">
          {outcomes.map((o) => (
            <li key={o} className="flex gap-3">
              <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-bn-accent" aria-hidden />
              <span>{o}</span>
            </li>
          ))}
        </ul>
      </Question>

      {p.tools.length > 0 && (
        <div className="bn-tile mt-3 flex flex-wrap gap-1.5 p-5">
          <span className="sr-only">Built with: </span>
          {p.tools.map((t) => (
            <span key={t} className="rounded-md border border-bn-line bg-bn-raised px-2 py-1 text-xs text-bn-muted">
              {t}
            </span>
          ))}
        </div>
      )}

      <nav aria-label="Other projects" className="mt-3 grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link href={`/projects/${prev.slug}`} className={navLink}>
            <span className="text-[11px] text-bn-faint">← Previous</span>
            <span className="mt-1 block text-sm font-medium text-bn-fg">{prev.name}</span>
          </Link>
        ) : (
          <span className="hidden sm:block" />
        )}
        {next && (
          <Link href={`/projects/${next.slug}`} className={`${navLink} text-right`}>
            <span className="text-[11px] text-bn-faint">Next →</span>
            <span className="mt-1 block text-sm font-medium text-bn-fg">{next.name}</span>
          </Link>
        )}
      </nav>
    </BentoShell>
  );
}
