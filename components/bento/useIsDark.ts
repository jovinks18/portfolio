"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

/** Resolved theme, safe for SSR: dark until the client has mounted. */
export function useIsDark() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return !mounted || resolvedTheme !== "light";
}
