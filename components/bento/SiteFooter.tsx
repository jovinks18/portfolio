import Link from "next/link";
import { profile } from "@/data/portfolioData";
import JourneySketch from "./JourneySketch";

const links = [
  { label: "Email", href: profile.links.email },
  { label: "LinkedIn", href: profile.links.linkedin },
  { label: "GitHub", href: profile.links.github },
  { label: "Substack", href: profile.links.substack },
  { label: "Blog", href: "/blog" },
];

const linkClass = "inline-block py-1 underline-offset-4 hover:underline";

/** The last tile on every bento page. */
export default function SiteFooter() {
  return (
    <footer className="bn-tile bn-footer">
      <div className="flex flex-col gap-4 px-5 pb-8 pt-6 sm:flex-row sm:items-end sm:justify-between">
        <p className="font-display text-3xl tracking-tight text-bn-fg sm:text-4xl">Let&apos;s build something.</p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-bn-fg">
            {links.map((l) => (
              <li key={l.label}>
                {l.href.startsWith("/") ? (
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                ) : (
                  <a
                    href={l.href}
                    className={linkClass}
                    {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {l.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <JourneySketch />
    </footer>
  );
}
