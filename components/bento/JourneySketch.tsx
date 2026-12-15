"use client";

import { useEffect, useRef } from "react";

/* Horizontal centre of each place in the drawing, in percent. */
const places = [
  { name: "Punjab", x: 8 },
  { name: "Paris", x: 33.5 },
  { name: "Seoul", x: 63 },
  { name: "San Francisco", x: 89 },
];

const PAN_MS = 2400;

/**
 * The footer sketch: Punjab, Paris, Seoul and San Francisco in one line.
 * The picture is only a mask, so the ink takes the footer's text colour.
 * When it first comes into view it draws itself from left to right. On phones
 * it is wider than the screen, so it travels to San Francisco instead, and can
 * be swiped. Without JavaScript or with reduced motion it is simply there.
 */
export default function JourneySketch() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const stop = () => cancelAnimationFrame(frame);

    const pan = () => {
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min((now - start) / PAN_MS, 1);
        const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
        el.scrollLeft = eased * (el.scrollWidth - el.clientWidth);
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    el.dataset.draw = "waiting";
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        el.dataset.draw = "done";
        if (el.scrollWidth > el.clientWidth + 1) pan();
      },
      { threshold: 0.2 },
    );
    seen.observe(el);

    // The visitor's own swipe or scroll always wins.
    const events = ["pointerdown", "touchstart", "wheel", "keydown"] as const;
    events.forEach((e) => el.addEventListener(e, stop, { passive: true }));
    return () => {
      stop();
      seen.disconnect();
      events.forEach((e) => el.removeEventListener(e, stop));
    };
  }, []);

  return (
    <div ref={ref} className="bn-sketch">
      <div className="bn-sketch-inner">
        <div
          className="bn-sketch-ink"
          role="img"
          aria-label="Line drawing of one landscape running from the wheat fields of Punjab, past Paris and Seoul, to the Bay Bridge in San Francisco"
        />
        <div className="relative mt-2 h-5 text-[11px] text-bn-muted" aria-hidden>
          {places.map((p) => (
            <span key={p.name} className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${p.x}%` }}>
              {p.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
