"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { places } from "@/data/portfolioData";
import LocalTime from "./LocalTime";
import LookPicker from "./LookPicker";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/", label: "All" },
  { href: "/work", label: "Work" },
  { href: "/projects", label: "Projects" },
  { href: "/workflows", label: "Workflows" },
  { href: "/blog", label: "Blog" },
];

/** Floating pill navigation, fixed to the top of the bento pages. */
export default function PillNav() {
  const pathname = usePathname();

  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-3">
      <div className="pointer-events-auto flex items-center gap-1.5 max-[370px]:gap-1 sm:gap-2">
        <nav
          aria-label="Primary"
          className="flex items-center gap-0.5 rounded-full border border-bn-line bg-bn-tile p-1 text-[13px] shadow-lg sm:text-sm"
        >
          {links.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-2 py-1.5 font-medium max-[370px]:px-1 max-[370px]:text-[12px] transition-colors sm:px-4 ${
                  active
                    ? "bg-bn-raised text-bn-fg shadow-[inset_0_0_0_1px_var(--bn-line)]"
                    : "text-bn-muted hover:text-bn-fg"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <span className="mx-1 hidden h-5 w-px bg-bn-line sm:block" aria-hidden />
          <span
            className="hidden px-2 text-xs text-bn-muted sm:inline"
            title={`Local time in ${places.home.city}`}
          >
            <span className="sr-only">Local time in {places.home.city}: </span>
            <LocalTime timeZone={places.home.timeZone} />
          </span>
        </nav>
        <ThemeToggle />
        <LookPicker />
      </div>
    </div>
  );
}
