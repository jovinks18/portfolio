/* eslint-disable @next/next/no-img-element */

/**
 * Equal-size school badges, drawn like app icons: the school's brand colour
 * edge to edge with its emblem in reverse (white) on top. The marks in
 * /public/schools/*-mark.png are knocked out from the school logos; SKKU keeps
 * its green leaf, as in its reverse logo. LPU is the sun disc from the seal in
 * its official logo (lpu.in/images/logo/lpu-logo.svg), kept in orange on
 * LPU's black. Berkeley shows the white UC Berkeley wordmark from
 * brand.berkeley.edu on Berkeley Blue, with Haas on the back. Schools without a mark file get a lettermark.
 */
const marks: Record<string, { bg: string; short: string; src?: string; text?: string; width?: number }> = {
  "UC Berkeley Haas": { bg: "#002676", short: "Haas", src: "/schools/berkeley-mark.svg", width: 0.82 },
  "EDHEC Business School": { bg: "#5C1836", short: "EDHEC", src: "/schools/edhec-mark.png", width: 0.72 },
  "SKKU GSB": { bg: "#004483", short: "SKKU", src: "/schools/skku-mark.png", width: 0.7 },
  "Lovely Professional University": { bg: "#231F20", short: "LPU", src: "/schools/lpu-mark.png", width: 0.74 },
};

export function schoolShortName(school: string) {
  return marks[school]?.short ?? school;
}

/**
 * In the Lumia look the badge flips now and then to show the school's short
 * name on the back (the .bn-live flip in globals.css); `flipDelay` staggers
 * the badges so they turn one after another.
 */
export default function SchoolBadge({ school, flipDelay = 0 }: { school: string; flipDelay?: number }) {
  const mark = marks[school] ?? { bg: "#3f3f46", short: school, text: school.slice(0, 3).toUpperCase() };

  return (
    <span aria-hidden className="relative block aspect-square w-full overflow-hidden rounded-xl">
      <span className="bn-live" style={{ animationDelay: `${flipDelay}s` }}>
        <span
          className="absolute inset-0 grid place-items-center"
          style={{ background: mark.bg }}
        >
      {mark.src ? (
        <img
          src={mark.src}
          alt=""
          className="max-h-[78%] object-contain"
          style={{ width: `${(mark.width ?? 0.72) * 100}%` }}
        />
      ) : (
        <span className="font-display text-[15px] font-bold tracking-tight text-white">{mark.text}</span>
      )}
        </span>
        <span
          className="bn-live-back text-[11px] font-semibold tracking-tight text-white"
          style={{ background: mark.bg }}
        >
          {mark.short}
        </span>
      </span>
    </span>
  );
}
