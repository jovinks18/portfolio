"use client";

import { useTheme } from "next-themes";
import { useIsDark } from "./useIsDark";

function Moon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
    </svg>
  );
}
function Sun() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

/** Round icon button (nav) or large switch (tile). */
export default function ThemeToggle({ variant = "icon" }: { variant?: "icon" | "switch" }) {
  const { setTheme } = useTheme();
  const isDark = useIsDark();
  const toggle = () => setTheme(isDark ? "light" : "dark");
  const label = isDark ? "Switch to light theme" : "Switch to dark theme";

  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={toggle}
        aria-label={label}
        className="grid h-10 w-10 place-items-center rounded-full border border-bn-line bg-bn-tile text-bn-fg shadow-lg backdrop-blur-md transition-colors hover:bg-bn-raised"
      >
        {isDark ? <Moon /> : <Sun />}
      </button>
    );
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark theme"
      onClick={toggle}
      className="relative h-14 w-32 rounded-full border border-bn-line bg-bn-raised p-1.5 shadow-inner"
    >
      <span
        className={`grid h-full w-1/2 place-items-center rounded-full bg-bn-tile text-bn-fg shadow-md transition-transform duration-300 ease-out ${
          isDark ? "translate-x-full" : "translate-x-0"
        }`}
      >
        {isDark ? <Moon /> : <Sun />}
      </span>
    </button>
  );
}
