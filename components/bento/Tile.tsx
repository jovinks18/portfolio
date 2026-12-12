import Link from "next/link";
import type { ReactNode } from "react";

type TileProps = {
  children: ReactNode;
  className?: string;
  /** Makes the whole tile a link. External URLs open in a new tab. */
  href?: string;
  label?: string;
};

const base =
  "bn-tile block transition-[transform,border-color] duration-300 ease-out";
const interactive =
  "hover:-translate-y-0.5 hover:border-[color:var(--bn-faint)] motion-reduce:hover:translate-y-0";

/** A single bento tile. Pass `href` to make it clickable. */
export default function Tile({ children, className = "", href, label }: TileProps) {
  if (!href) return <div className={`${base} ${className}`}>{children}</div>;

  const external = /^(https?:|mailto:)/.test(href) || href.endsWith(".pdf");
  const classes = `${base} ${interactive} ${className}`;

  return external ? (
    <a
      href={href}
      aria-label={label}
      className={classes}
      {...(href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
    >
      {children}
    </a>
  ) : (
    <Link href={href} aria-label={label} className={classes}>
      {children}
    </Link>
  );
}

/** Small "● Label" pill used at the top of tiles. */
export function TileBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-bn-line bg-bn-raised px-2.5 py-1 text-[11px] font-medium text-bn-muted">
      <span className="h-1.5 w-1.5 rounded-full bg-bn-accent" aria-hidden />
      {children}
    </span>
  );
}

/** ↗ arrow used next to link titles. */
export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="12"
      height="12"
      aria-hidden
      className={`inline-block shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  );
}
