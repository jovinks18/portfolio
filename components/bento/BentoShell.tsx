import type { ReactNode } from "react";
import PillNav from "./PillNav";

/** Page frame for the bento pages: pill nav + centered main column. */
export default function BentoShell({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className="bento-root min-h-screen bg-bn-bg font-body text-bn-fg antialiased">
      <PillNav />
      <main
        id="main-content"
        className={`mx-auto w-full max-w-[1040px] px-4 pb-24 pt-24 sm:px-6 ${className}`}
      >
        {children}
      </main>
    </div>
  );
}

/** Uppercase kicker + lead line used at the top of sub-pages and sections. */
export function SectionIntro({
  kicker,
  title,
  lead,
  id,
  as: Heading = "h2",
}: {
  kicker: string;
  title?: string;
  lead?: string;
  id?: string;
  as?: "h1" | "h2";
}) {
  return (
    <header className="bn-intro mb-6">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-bn-faint">
        {kicker}
      </p>
      {title && (
        <Heading
          id={id}
          className={`mt-2 font-display tracking-tight text-bn-fg ${
            Heading === "h1" ? "bn-page-title text-4xl sm:text-5xl" : "bn-section-title text-2xl"
          }`}
        >
          {title}
        </Heading>
      )}
      {lead && <p className="mt-2 max-w-xl text-sm leading-relaxed text-bn-muted">{lead}</p>}
    </header>
  );
}
