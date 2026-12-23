import type { Metadata } from "next";
import BentoShell, { SectionIntro } from "@/components/bento/BentoShell";
import ProjectCard from "@/components/bento/ProjectCard";
import { fallbackIcon, toolIcons } from "@/components/bento/icons";
import { projects, tools } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "Projects | Jovin Sivakumar",
  description: "Things I've built, and the tools I reach for.",
};

export default function ProjectsPage() {
  return (
    <BentoShell>
      <SectionIntro
        as="h1"
        kicker={projects.kicker}
        title={projects.title}
        lead="Pick one to read what it is, why I built it, and how it works."
      />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {projects.items.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>

      <section aria-labelledby="toolbox-heading" className="mt-16">
        <SectionIntro kicker={tools.kicker} id="toolbox-heading" title={tools.title} lead={tools.blurb} />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {tools.groups.map((g) => {
            const Icon = toolIcons[g.label] ?? fallbackIcon;
            return (
              <div key={g.label} className="bn-tile p-5">
                <h3 className="flex items-center gap-2 text-sm font-medium text-bn-fg">
                  <Icon aria-hidden size={17} strokeWidth={1.75} className="shrink-0" />
                  {g.label}
                </h3>
                <p className="mt-3 flex flex-wrap gap-1.5">
                  {g.items.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-bn-line bg-bn-raised px-2 py-1 text-xs text-bn-muted"
                    >
                      {t}
                    </span>
                  ))}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </BentoShell>
  );
}
