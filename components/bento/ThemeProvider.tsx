"use client";

import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";

/** Light/dark theme for the bento pages. Dark by default; choice is saved. */
export default function BentoThemeProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false}>
      {children}
    </ThemeProvider>
  );
}
