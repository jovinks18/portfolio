import type { ReactNode } from "react";
import FluidDots from "./FluidDots";
import PillNav from "./PillNav";
import SiteFooter from "./SiteFooter";

/* How the dots behave behind each kind of page. Only home is nothing but tiles;
   elsewhere text sits straight on the background, so the column stays quieter. */
const dots = {
  full: { column: 0, strength: 1 },
  soft: { column: 500, strength: 0.4 },
  margins: { column: 370, strength: 0 },
};

/** Page frame for the bento pages: pill nav, centered main column and footer. */
export default function BentoShell({
  children,
  className = "",
  tightFooter = false,
  background = "soft",
}: {
  children: ReactNode;
  className?: string;
  /** Puts the footer one tile gap below the content, as if it were the last tile. */
  tightFooter?: boolean;
  /** "margins" keeps the text column clear; "none" is for pages with their own backdrop. */
  background?: keyof typeof dots | "none";
}) {
  return (
    <div className="bento-root isolate flex min-h-screen flex-col bg-bn-bg font-body text-bn-fg antialiased">
      {background !== "none" && <FluidDots {...dots[background]} />}
      <PillNav />
      <main
        id="main-content"
        className={`mx-auto w-full max-w-[1040px] flex-1 px-4 pt-24 sm:px-6 ${tightFooter ? "pb-3" : "pb-16"} ${className}`}
      >
        {children}
      </main>
      {/* Same width and side padding as <main>, so the footer lines up with the tiles. */}
      <div className={`relative z-10 mx-auto w-full max-w-[1040px] px-4 pb-6 sm:px-6 ${className}`}>
        <SiteFooter />
      </div>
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
