"use client";

import Link from "next/link";
import { useState } from "react";
import { experience } from "@/data/portfolioData";
import Monogram from "./Monogram";
import { Arrow } from "./Tile";

/**
 * Row of equal-size role tabs, most recent on the left. Selecting one shows
 * that role underneath. In the Lumia look the tabs become a Windows Phone
 * style pivot (big lowercase names, the others dimmed) and the panel slides
 * in on each switch; see .bn-pivot in globals.css.
 */
export default function CareerTimeline() {
  const roles = experience.items; // newest first
  const [active, setActive] = useState(0);
  const role = roles[active];

  return (
    <div>
      <div className="-mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
        <div
          role="tablist"
          aria-label="Roles"
          className="bn-pivot grid min-w-[560px] gap-1.5"
          style={{ gridTemplateColumns: `repeat(${roles.length}, minmax(0, 1fr))` }}
        >
          {roles.map((r, i) => {
            const selected = i === active;
            return (
              <button
                key={r.slug}
                type="button"
                role="tab"
                id={`role-tab-${r.slug}`}
                aria-selected={selected}
                aria-controls="role-panel"
                onClick={() => setActive(i)}
                className={`bn-pivot-tab flex min-w-0 flex-col gap-2 rounded-xl border p-1.5 text-left transition-colors ${
                  selected
                    ? "border-[color:var(--bn-accent)] bg-[color:var(--bn-raised)]"
                    : "border-bn-line bg-bn-tile hover:bg-bn-raised"
                }`}
              >
                <span className="flex items-center gap-2 px-1 pt-0.5">
                  <span className="bn-pivot-hide">
                    <Monogram name={r.company} logo={r.logo} size={22} />
                  </span>
                  <span className="bn-pivot-name truncate text-[13px] font-medium text-bn-fg">{r.company}</span>
                </span>
                <span
                  aria-hidden
                  className={`bn-pivot-hide h-1 rounded-full ${selected ? "bg-bn-accent" : "bg-bn-line"}`}
                />
                <span className="bn-pivot-date truncate px-1 pb-0.5 text-[11px] text-bn-faint">
                  {r.dates.split(/[–-]/)[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        key={role.slug}
        id="role-panel"
        role="tabpanel"
        aria-labelledby={`role-tab-${role.slug}`}
        className="bn-tile bn-pivot-panel mt-4 p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-medium text-bn-fg">{role.role}</h3>
            <p className="mt-0.5 text-sm text-bn-muted">{role.period}</p>
          </div>
          <Link
            href={`/work/${role.slug}`}
            className="inline-flex items-center gap-1 rounded-full border border-bn-line px-3 py-1.5 text-xs text-bn-fg hover:bg-bn-raised"
          >
            Full story <Arrow />
          </Link>
        </div>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-bn-muted">{role.about}</p>
        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
          {role.impact.slice(0, 4).map((line) => (
            <li
              key={line}
              className="rounded-xl border border-bn-line bg-bn-raised p-3 text-[13px] leading-snug text-bn-fg"
            >
              {line}
            </li>
          ))}
        </ul>
        <p className="mt-5 flex flex-wrap gap-1.5">
          {role.tags.map((t) => (
            <span key={t} className="rounded-md border border-bn-line px-2 py-0.5 text-[11px] text-bn-muted">
              {t}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
