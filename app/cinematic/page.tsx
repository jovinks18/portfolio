import type { Metadata } from "next";
import CityPortfolio from "@/components/scroll/CityPortfolio";

export const metadata: Metadata = {
  title: "Jovin Sivakumar — cinematic",
};

/**
 * The cinematic scroll experience (the previous homepage).
 *  - Entry: the painting frame expands to fill the screen.
 *  - Then content panels rotate in and stack as you scroll.
 */
export default function CinematicPage() {
  return <CityPortfolio />;
}
