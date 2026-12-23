import Link from "next/link";
import type { Project, Tone } from "@/data/portfolioData";
import { fallbackIcon, projectIcons } from "./icons";
import { Arrow } from "./Tile";

/** Accent colour per tone, used for project icon squares. */
export const toneHex: Record<Tone, string> = {
  clay: "#C96F4A",
  sage: "#7A8B6F",
  butter: "#D9A441",
  dusk: "#6B7FA3",
  blush: "#C2766B",
  neutral: "#8A8479",
};

export function ProjectIcon({ slug, tone, size = 44 }: { slug: string; tone: Tone; size?: number }) {
  const Icon = projectIcons[slug] ?? fallbackIcon;
  return (
    <span
      aria-hidden
      className="bn-project-icon grid shrink-0 place-items-center rounded-xl border border-bn-line text-bn-fg"
      style={{ width: size, height: size, backgroundColor: `${toneHex[tone]}33` }}
    >
      <Icon size={size * 0.48} strokeWidth={1.75} />
    </span>
  );
}


/**
 * Project card: icon, name, and description only. The whole card links to
 * the project's detail page (/projects/<slug>), which answers what, why, how.
 */
export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="bn-tile group flex gap-3.5 p-4 transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-[color:var(--bn-faint)] motion-reduce:hover:translate-y-0"
    >
      <ProjectIcon slug={project.slug} tone={project.tone} />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="flex items-center gap-1.5 text-[15px] font-medium text-bn-fg">
          {project.name}
          <Arrow className="text-bn-faint opacity-0 transition-opacity group-hover:opacity-100" />
        </span>
        <span className="mt-1 block text-[13px] leading-snug text-bn-muted">{project.description}</span>
        <span className="mt-auto block pt-3 text-xs font-medium text-bn-fg">
          Read more <span aria-hidden>→</span>
        </span>
      </span>
    </Link>
  );
}
