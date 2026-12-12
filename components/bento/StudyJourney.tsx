"use client";

import { useEffect, useRef } from "react";
import type { StudyStop } from "@/data/portfolioData";
import type { StudyMapData } from "@/lib/studyMap";
import SchoolBadge from "./SchoolBadge";

/**
 * /education: a timeline of study stops over a full-screen dotted map. As the
 * visitor scrolls, the map flies from stop to stop, the stop's countries light
 * up, and a route draws from city to city with a dot travelling along it.
 *
 * Scroll position becomes a progress value p (-1 at the top of the page, 0 at
 * the first stop, 1 at the second, ...). Each frame the camera eases toward
 * the camera for p. Everything is written straight to the SVG through refs,
 * so scrolling never re-renders React. Under prefers-reduced-motion the
 * camera jumps instead of easing.
 */

/** Camera: centre (x, y), width w, and the span of cities it must keep in view. */
type Cam = { x: number; y: number; w: number; s: number };

const ease = (t: number) => t * t * (3 - 2 * t);
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export default function StudyJourney({ stops, map: raw }: { stops: StudyStop[]; map: StudyMapData }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const countryRefs = useRef<(SVGPathElement | null)[]>([]);
  const segRefs = useRef<(SVGPathElement | null)[]>([]);
  const pinRefs = useRef<(SVGGElement | null)[]>([]);
  const dotRef = useRef<SVGCircleElement>(null);

  // The map is drawn twice side by side. When the next city is far to the
  // west (Seoul to Berkeley), use its copy on the right instead, so the route
  // flies east across the Pacific.
  let wrap = 0;
  let prevX = -Infinity;
  const wraps: number[] = [];
  const map = {
    ...raw,
    stops: raw.stops.map((s) => {
      if (s.cities[0].x + wrap < prevX - raw.width / 2) wrap += raw.width;
      wraps.push(wrap);
      const cities = s.cities.map((c) => ({ ...c, x: c.x + wrap }));
      prevX = cities[cities.length - 1].x;
      return { ...s, cities };
    }),
  };

  // Route: every city in order; each segment a gentle arc that bows upward.
  const points = map.stops.flatMap((s) => s.cities);
  const segments = points.slice(1).map((b, i) => {
    const a = points[i];
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    const c = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 - len * 0.22 };
    return { a, b, c, d: `M${a.x} ${a.y}Q${c.x} ${c.y} ${b.x} ${b.y}` };
  });
  // Where along the route (in segments) each stop sits: at its last city.
  const routeAt: number[] = [];
  let seen = 0;
  for (const s of map.stops) {
    seen += s.cities.length;
    routeAt.push(seen - 1);
  }
  // Camera per stop: centred on its cities, wide enough to hold them all.
  const cams: Cam[] = map.stops.map((s) => {
    const xs = s.cities.map((c) => c.x);
    const ys = s.cities.map((c) => c.y);
    const span = Math.max(...xs) - Math.min(...xs);
    return {
      x: (Math.max(...xs) + Math.min(...xs)) / 2,
      y: (Math.max(...ys) + Math.min(...ys)) / 2,
      w: Math.max(42, span * 1.45),
      s: span,
    };
  });
  const worldCam: Cam = { x: map.width / 2, y: map.height / 2, w: map.width, s: 0 };

  useEffect(() => {
    const svg = svgRef.current;
    const list = listRef.current;
    if (!svg || !list) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = Array.from(list.children) as HTMLElement[];
    let cam: Cam | null = null;
    let frame = 0;
    let last = 0;

    const progress = () => {
      const mid = window.scrollY + window.innerHeight / 2;
      const centres = items.map((el) => {
        const r = el.getBoundingClientRect();
        return r.top + window.scrollY + r.height / 2;
      });
      if (mid <= centres[0]) {
        const start = window.innerHeight / 2;
        return -1 + clamp((mid - start) / Math.max(1, centres[0] - start), 0, 1);
      }
      for (let i = 0; i < centres.length - 1; i++) {
        if (mid <= centres[i + 1]) return i + (mid - centres[i]) / (centres[i + 1] - centres[i]);
      }
      return centres.length - 1;
    };

    const target = (p: number) => {
      const i = Math.floor(p);
      const t = ease(p - i);
      const from = i < 0 ? worldCam : cams[i];
      const to = cams[Math.min(i + 1, cams.length - 1)];
      // Zoom on a log scale so flying out and back in feels even.
      const w = Math.exp(Math.log(from.w) + (Math.log(to.w) - Math.log(from.w)) * t);
      return { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t, w, s: from.s + (to.s - from.s) * t };
    };

    const draw = (p: number, c: Cam) => {
      const aspect = window.innerHeight / Math.max(1, window.innerWidth);
      // On wide screens the cards cover the left half, so the cities are fitted
      // into the right half and centred at 72% across (eased in from the top).
      const wide = window.innerWidth >= 768;
      const w = wide ? Math.max(c.w, c.s / 0.38) : c.w;
      const anchor = wide ? 0.5 + 0.22 * clamp(p + 1, 0, 1) : 0.5;
      const h = w * aspect;
      svg.setAttribute("viewBox", `${c.x - w * anchor} ${c.y - h / 2} ${w} ${h}`);
      const unit = w / Math.max(1, window.innerWidth); // map units per CSS pixel

      // Countries of the stop in view glow; neighbours fade.
      countryRefs.current.forEach((el, i) => {
        if (el) el.style.opacity = String(clamp(1 - Math.abs(p - i), 0, 1));
      });

      // Route drawn up to the current point.
      const i = Math.floor(p);
      const t = ease(clamp(p - i, 0, 1));
      const from = i < 0 ? 0 : routeAt[i];
      const to = routeAt[Math.min(i + 1, routeAt.length - 1)];
      const r = p < 0 ? 0 : from + (to - from) * t;
      segRefs.current.forEach((el, k) => {
        if (!el) return;
        el.style.strokeDashoffset = String(1 - clamp(r - k, 0, 1));
        // Width set in map units (not vector-effect, which breaks pathLength dashes in Chrome).
        el.setAttribute("stroke-width", String(unit * 2));
      });

      // Travelling dot at the head of the route.
      const k = Math.min(Math.floor(r), segments.length - 1);
      const f = clamp(r - k, 0, 1);
      const s = segments[k];
      const dot = dotRef.current;
      if (dot && s) {
        const u = 1 - f;
        dot.setAttribute("cx", String(u * u * s.a.x + 2 * u * f * s.c.x + f * f * s.b.x));
        dot.setAttribute("cy", String(u * u * s.a.y + 2 * u * f * s.c.y + f * f * s.b.y));
        dot.setAttribute("r", String(unit * 6));
      }

      // Pins appear once the route reaches them; labels stay the same size.
      let n = 0;
      map.stops.forEach((stop) =>
        stop.cities.forEach(() => {
          const pin = pinRefs.current[n];
          if (pin) {
            pin.style.opacity = r >= n - 0.02 ? "1" : "0";
            const [ring, label] = pin.children as unknown as [SVGCircleElement, SVGTextElement];
            ring.setAttribute("r", String(unit * 7));
            label.setAttribute("font-size", String(unit * 13));
            label.setAttribute("dx", String(unit * 12));
            label.setAttribute("dy", String(unit * 4.5));
          }
          n++;
        }),
      );
    };

    const tick = (now = performance.now()) => {
      const p = progress();
      const goal = target(p);
      // Ease by elapsed time, not frame count, so slow frames still keep up.
      const k = 1 - Math.exp(-Math.min(200, now - (last || now)) / 110);
      last = now;
      if (!cam || reduce) cam = goal;
      else {
        cam = {
          x: cam.x + (goal.x - cam.x) * k,
          y: cam.y + (goal.y - cam.y) * k,
          w: cam.w + (goal.w - cam.w) * k,
          s: cam.s + (goal.s - cam.s) * k,
        };
      }
      draw(p, cam);
      const settled =
        Math.abs(cam.x - goal.x) < 0.01 && Math.abs(cam.y - goal.y) < 0.01 && Math.abs(cam.w - goal.w) < 0.01;
      frame = settled ? 0 : requestAnimationFrame(tick);
      if (settled) last = 0;
    };
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
    };
    // Map data is static for the page's life.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  let pinIndex = 0;
  return (
    <>
      {/* The map: fixed behind the page, decorative only. */}
      <svg
        ref={svgRef}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
        viewBox={`0 0 ${map.width} ${map.height}`}
        preserveAspectRatio="xMidYMid slice"
      >
        {[0, map.width].map((dx) => (
          <path
            key={dx}
            d={map.path}
            transform={`translate(${dx} 0)`}
            stroke="var(--bn-faint)"
            strokeOpacity={0.35}
            strokeWidth={0.42}
            strokeLinecap="round"
          />
        ))}
        {map.stops.map((s, i) => (
          <path
            key={i}
            ref={(el) => {
              countryRefs.current[i] = el;
            }}
            d={s.countries}
            transform={`translate(${wraps[i]} 0)`}
            stroke="var(--bn-accent)"
            strokeWidth={0.5}
            strokeLinecap="round"
            style={{ opacity: 0, transition: "opacity 0.3s" }}
          />
        ))}
        {segments.map((s, i) => (
          <path
            key={i}
            ref={(el) => {
              segRefs.current[i] = el;
            }}
            d={s.d}
            fill="none"
            stroke="var(--bn-fg)"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1 1"
            style={{ strokeDashoffset: 1 }}
          />
        ))}
        {map.stops.map((s) =>
          s.cities.map((c) => {
            const n = pinIndex++;
            return (
              <g
                key={c.name}
                ref={(el) => {
                  pinRefs.current[n] = el;
                }}
                style={{ opacity: 0, transition: "opacity 0.3s" }}
              >
                <circle cx={c.x} cy={c.y} r={1} fill="var(--bn-bg)" stroke="var(--bn-fg)" strokeWidth={2} vectorEffect="non-scaling-stroke" />
                <text x={c.x} y={c.y} fill="var(--bn-fg)" fontWeight={600}>
                  {c.name}
                </text>
              </g>
            );
          }),
        )}
        <circle ref={dotRef} r={1} fill="var(--bn-accent)" stroke="var(--bn-fg)" strokeWidth={2} vectorEffect="non-scaling-stroke" />
      </svg>

      {/* The timeline. Each stop takes most of a screen so there is room to travel. */}
      <ol ref={listRef} className="relative z-10 mt-[30svh]">
        {stops.map((stop) => (
          <li key={stop.years} className="flex min-h-[90svh] items-center py-10">
            <article className="bn-tile w-full max-w-md p-6 sm:p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-bn-faint">{stop.place}</p>
              <h2 className="mt-1 font-display text-4xl tracking-tight text-bn-fg sm:text-5xl">{stop.years}</h2>
              <p className="mt-3 text-sm leading-relaxed text-bn-muted">{stop.summary}</p>
              <ul className="mt-5 space-y-3">
                {stop.schools.map((s) => (
                  <li key={s.school} className="flex items-center gap-3">
                    <span className="w-11 shrink-0">
                      <SchoolBadge school={s.school} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[15px] font-medium leading-snug text-bn-fg">{s.school}</span>
                      <span className="block text-xs leading-snug text-bn-muted">
                        {s.program} · {s.city}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </>
  );
}
