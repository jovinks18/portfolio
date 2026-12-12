import Link from "next/link";
import { lifeUpdates, type LifeUpdateTag } from "@/data/portfolioData";

/**
 * Life updates as a release-notes changelog: each entry is a "version" named
 * after its date (2026-06 → v26.06), newest first. Content lives in
 * `lifeUpdates` in data/portfolioData.ts.
 */

const TAG_COLORS: Record<LifeUpdateTag, string> = {
  Life: "#D9A441",
  Work: "var(--bn-accent)",
  Move: "#6B7FA3",
  Writing: "#C96F4A",
  Build: "#9B7BC8",
  Travel: "#7A8B6F",
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatDate(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  const month = MONTHS[(m || 1) - 1];
  return d ? `${month} ${d}, ${y}` : `${month} ${y}`;
}

function version(date: string) {
  const [y, m] = date.split("-");
  return `v${y.slice(2)}.${m ?? "01"}`;
}

export default function LifeUpdates() {
  const updates = [...lifeUpdates].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <ol className="relative grid gap-3">
      {updates.map((u, i) => {
        const color = TAG_COLORS[u.tag];
        const latest = i === 0;
        const internal = u.link?.href.startsWith("/");
        return (
          <li key={`${u.date}-${u.title}`} className="relative grid gap-3 sm:grid-cols-[110px_1fr]">
            {/* Version rail */}
            <div className="flex items-center gap-2 sm:flex-col sm:items-start sm:gap-1 sm:pt-5">
              <span className="font-mono text-sm font-semibold text-bn-fg">{version(u.date)}</span>
              <time dateTime={u.date} className="text-xs text-bn-muted">
                {formatDate(u.date)}
              </time>
            </div>

            <article className="bn-tile p-5">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border border-bn-line bg-bn-raised px-2.5 py-0.5 text-[11px] font-medium text-bn-fg"
                >
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} aria-hidden />
                  {u.tag}
                </span>
                {latest && (
                  <span className="rounded-full bg-bn-invert px-2.5 py-0.5 text-[11px] font-medium text-bn-invert-fg">
                    Latest
                  </span>
                )}
              </div>
              <h3 className="mt-3 flex items-start gap-2 text-[15px] font-medium leading-snug text-bn-fg">
                {u.emoji && (
                  <span aria-hidden className="text-base leading-snug">
                    {u.emoji}
                  </span>
                )}
                {u.title}
              </h3>
              {u.body && <p className="mt-1.5 text-sm leading-relaxed text-bn-muted">{u.body}</p>}
              {u.link &&
                (internal ? (
                  <Link
                    href={u.link.href}
                    className="mt-3 inline-block text-xs font-medium text-bn-fg underline decoration-bn-faint underline-offset-4 hover:decoration-bn-fg"
                  >
                    {u.link.label} ↗
                  </Link>
                ) : (
                  <a
                    href={u.link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-block text-xs font-medium text-bn-fg underline decoration-bn-faint underline-offset-4 hover:decoration-bn-fg"
                  >
                    {u.link.label} ↗
                  </a>
                ))}
            </article>
          </li>
        );
      })}
    </ol>
  );
}
