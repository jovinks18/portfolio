import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
} from "react-icons/fa6";
import Link from "next/link";
import { SiSubstack } from "react-icons/si";
import BentoShell from "@/components/bento/BentoShell";
import CityMap from "@/components/bento/CityMap";
import ContactTile from "@/components/bento/ContactTile";
import SchoolBadge from "@/components/bento/SchoolBadge";
import LocalTime from "@/components/bento/LocalTime";
import Monogram from "@/components/bento/Monogram";
import MusicTile from "@/components/bento/MusicTile";
import { ProjectIcon } from "@/components/bento/ProjectCard";
import TriageGame from "@/components/bento/TriageGame";
import Tile, { Arrow, TileBadge } from "@/components/bento/Tile";
import { formatPostDate, getAllPosts } from "@/lib/blog";
import { textOn } from "@/lib/lumia";
import { buildWorldMap } from "@/lib/worldMap";
import {
  contact,
  experience,
  education,
  places,
  profile,
  projects,
  tools,
} from "@/data/portfolioData";

/* Each social tile's icon, plus the app's own brand colour, which the Lumia
   look shows on the back of the tile when it flips. Email has no single
   brand, so it borrows Gmail red. */
const socialIcon: Record<string, React.ReactNode> = {
  GitHub: <FaGithub />,
  LinkedIn: <FaLinkedinIn />,
  Email: <FaEnvelope />,
  Substack: <SiSubstack />,
};
const socialBrand: Record<string, string> = {
  GitHub: "#181717",
  LinkedIn: "#0A66C2",
  Email: "#EA4335",
  Substack: "#FF6719",
};

/**
 * Home: a bento grid of tiles. On large screens tiles are placed on a
 * 4-column grid of fixed-height rows; below that they stack.
 */
export default async function Home() {
  // Newest case studies for the home tile (falls back to any post).
  const posts = await getAllPosts();
  const caseStudies = posts.filter((p) => p.tags.includes("case-study"));
  const latestPosts = (caseStudies.length ? caseStudies : posts).slice(0, 2);

  const role = experience.items[0];
  const project = projects.items[0];
  const socials = contact.links.filter((l) => l.label in socialIcon);
  const toolList = tools.groups.flatMap((g) => g.items);
  const status = profile.statusChips[profile.statusChips.length - 1];
  const worldMap = buildWorldMap(places.markers);

  return (
    <BentoShell>
      <div className="grid grid-cols-1 gap-3 sm:grid-flow-row-dense sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[repeat(9,150px)]">
        {/* Intro + chief-of-staff triage game */}
        <Tile className="flex min-h-[460px] flex-col p-6 sm:col-span-2 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:min-h-0">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-lg font-semibold tracking-tight text-bn-fg">{profile.name}</h1>
              <p className="text-sm text-bn-muted">Chief of Staff · Product & Ops</p>
            </div>
            <div className="text-right text-xs text-bn-muted">
              <p className="flex items-center justify-end gap-1.5 text-bn-fg">
                <span className="h-1.5 w-1.5 rounded-full bg-bn-accent" aria-hidden />
                <LocalTime timeZone={places.home.timeZone} />
              </p>
              <p>{places.home.city}, CA</p>
            </div>
          </div>
          <p className="mt-6 max-w-md text-[15px] font-medium leading-relaxed text-bn-fg">
            {profile.headline}
          </p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-bn-muted">
            {profile.subheadline}
          </p>
          <div className="relative -mx-6 -mb-6 mt-auto h-[50%] min-h-[220px]">
            <TriageGame />
          </div>
        </Tile>

        {/* Current role */}
        <Tile
          href={`/work/${role.slug}`}
          label={`Current role: ${role.role} at ${role.company}`}
          className="group flex flex-col p-5 lg:col-start-1 lg:row-span-2 lg:row-start-1"
        >
          <TileBadge>Current role</TileBadge>
          <div className="mt-5 flex items-center gap-3">
            <Monogram name={role.company} logo={role.logo} />
            <div className="min-w-0">
              <p className="truncate text-[15px] font-medium text-bn-fg">{role.company}</p>
              <p className="text-xs text-bn-muted">{role.dates}</p>
            </div>
          </div>
          <p className="mt-auto pt-4 text-[15px] font-medium leading-snug text-bn-fg">
            {role.role}{" "}
            <Arrow className="text-bn-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-bn-muted">{role.summary}</p>
        </Tile>

        {/* Socials (2×2) */}
        <div className="grid grid-cols-4 gap-3 sm:col-span-2 lg:col-span-1 lg:col-start-4 lg:row-span-2 lg:row-start-1 lg:grid-cols-2">
          {socials.map((s) => (
            <Tile
              key={s.label}
              href={s.href}
              label={s.label}
              className="grid aspect-square place-items-center text-2xl text-bn-fg lg:aspect-auto"
            >
              <span className="bn-live" aria-hidden>
                <span>{socialIcon[s.label]}</span>
                <span
                  className="bn-live-back"
                  style={{ background: socialBrand[s.label], color: textOn(socialBrand[s.label]) }}
                >
                  <span className="flex flex-col items-center gap-1.5">
                    {socialIcon[s.label]}
                    <span className="text-xs font-medium sm:text-sm">{s.label}</span>
                  </span>
                </span>
              </span>
            </Tile>
          ))}
        </div>

        {/* Case studies */}
        <Tile className="flex flex-col p-5 lg:col-start-4 lg:row-start-3">
          <Link
            href="/blog"
            className="group flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-bn-faint"
          >
            Case studies
            <Arrow className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          {latestPosts.length === 0 ? (
            <p className="mt-auto pt-3 text-[13px] text-bn-muted">First one coming soon.</p>
          ) : (
            <ul className="mt-auto grid gap-3 pt-3">
              {latestPosts.map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`} className="group block">
                    <span className="line-clamp-2 text-[14px] font-medium leading-snug text-bn-fg group-hover:underline group-hover:decoration-[color:var(--bn-faint)] group-hover:underline-offset-[3px]">
                      {post.title}
                    </span>
                    <span className="mt-1 block text-[11px] text-bn-muted">
                      <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time> ·{" "}
                      {post.readingMinutes} min read
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Tile>

        {/* Education */}
        <Tile
          href="/education"
          label="Education: four schools in four countries"
          className="group flex flex-col justify-between p-5 lg:col-start-1 lg:row-start-3"
        >
          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-bn-faint">
            Education
            <Arrow className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </p>
          <ul className="mt-3 grid grid-cols-4 gap-2">
            {education.items.map((e, i) => (
              <li key={e.school} title={`${e.school} — ${e.location}`}>
                <SchoolBadge school={e.school} flipDelay={1.5 + i * 0.4} />
                <span className="sr-only">
                  {e.school}, {e.location}
                </span>
              </li>
            ))}
          </ul>
          <p className="bn-classic-only mt-3 text-[13px] font-medium text-bn-fg">Haas · EDHEC · SKKU · LPU</p>
        </Tile>

        {/* Latest project */}
        <Tile
          href={`/projects/${project.slug}`}
          label={`Latest project: ${project.name}`}
          className="group flex min-h-[300px] flex-col p-5 lg:col-start-1 lg:row-span-2 lg:row-start-4 lg:min-h-0"
        >
          <div className="bn-grid absolute inset-0" aria-hidden />
          <div className="relative">
            <TileBadge>Latest project</TileBadge>
          </div>
          <div className="relative flex flex-1 items-center justify-center py-3">
            <span className="absolute left-2 top-[28%] -rotate-6 rounded-md border border-bn-line bg-bn-raised px-2 py-0.5 text-[11px] text-bn-muted">
              {project.tools[0]}
            </span>
            <span className="absolute bottom-[26%] right-2 rotate-6 rounded-md border border-bn-line bg-bn-raised px-2 py-0.5 text-[11px] text-bn-muted">
              {project.tools[1]}
            </span>
            <span className="transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3 motion-reduce:transform-none">
              <ProjectIcon emoji={project.emoji} tone={project.tone} size={60} />
            </span>
          </div>
          <p className="relative flex items-center gap-1.5 text-[15px] font-medium text-bn-fg">
            {project.name} <Arrow className="text-bn-muted" />
          </p>
          <p className="relative mt-1 line-clamp-2 text-xs leading-relaxed text-bn-muted">
            {project.description}
          </p>
        </Tile>

        {/* Contact */}
        <Tile className="min-h-[300px] sm:col-span-2 lg:col-span-2 lg:col-start-2 lg:row-span-2 lg:row-start-4 lg:min-h-0">
          <ContactTile />
        </Tile>

        {/* Music */}
        <Tile className="min-h-[150px] lg:col-start-4 lg:row-start-4 lg:min-h-0">
          <MusicTile />
        </Tile>

        {/* Status */}
        <Tile className="flex flex-col justify-center p-5 lg:col-start-4 lg:row-start-5">
          <p className="flex items-center gap-1.5 text-xs text-bn-muted">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-bn-accent opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-bn-accent" />
            </span>
            Status
          </p>
          <p className="mt-1.5 text-[15px] font-medium text-bn-fg">{status.label}</p>
          <p className="mt-0.5 text-xs text-bn-muted">CS · Product Ops · AI workflows</p>
        </Tile>

        {/* Toolbox */}
        <Tile
          href="/projects"
          label="Projects and toolbox"
          className="group flex min-h-[150px] flex-col sm:col-span-2 lg:col-span-4 lg:col-start-1 lg:row-start-6 lg:min-h-0"
        >
          <div className="bn-dots absolute inset-0" aria-hidden />
          <div className="relative flex flex-1 flex-col justify-center gap-2.5 overflow-hidden py-4 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
            {[toolList, [...toolList].reverse()].map((row, r) => (
              <div
                key={r}
                className="bn-marquee flex w-max gap-2"
                style={r ? { animationDirection: "reverse" } : undefined}
                aria-hidden={r === 1 || undefined}
              >
                {[...row, ...row].map((t, i) => (
                  <span
                    key={`${t}-${i}`}
                    aria-hidden={i >= row.length || undefined}
                    className="whitespace-nowrap rounded-lg border border-bn-line bg-bn-raised px-3 py-1.5 text-xs text-bn-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
            ))}
          </div>
          <p className="relative flex items-center gap-1.5 px-5 pb-4 text-[15px] font-medium text-bn-fg">
            Projects & toolbox <Arrow className="text-bn-muted" />
          </p>
        </Tile>

        {/* Across the world */}
        <Tile className="min-h-[280px] sm:col-span-2 sm:min-h-[380px] lg:col-span-4 lg:col-start-1 lg:row-span-3 lg:row-start-7 lg:min-h-0">
          <CityMap map={worldMap} places={places.markers} />
        </Tile>
      </div>
    </BentoShell>
  );
}
