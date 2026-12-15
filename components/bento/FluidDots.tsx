"use client";

import { useEffect, useRef } from "react";

const SPACING = 20; // px between dots

/** One dot, drawn once and then stamped: far cheaper than thousands of circles a frame. */
function stamp(color: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 16;
  const g = c.getContext("2d");
  if (g) {
    g.fillStyle = color;
    g.arc(8, 8, 8, 0, 6.2832);
    g.fill();
  }
  return c;
}

/**
 * A grid of dots behind the page that moves like water: it drifts slowly on
 * its own, and scrolling reshapes it and makes it swell. Crests take the
 * accent colour. Decoration only; a still picture when motion is reduced.
 *
 * @param column half the width, in px, of the text column to keep quiet
 * @param strength how visible dots are inside that column, 0 to 1
 */
export default function FluidDots({ column = 0, strength = 1 }: { column?: number; strength?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let ink = stamp("#fff");
    let crest = ink;
    let peak = 0.5;
    let time = 0;
    let scroll = window.scrollY; // trails the real position, which gives the fluid its weight
    let swell = 0;
    let frame = 0;
    let rest = 0; // timer between slow frames
    let last = 0;

    const readColors = () => {
      const s = getComputedStyle(canvas);
      ink = stamp(s.getPropertyValue("--bn-fg").trim() || "#fff");
      crest = stamp(s.getPropertyValue("--bn-accent").trim() || "#0050ef");
      peak = document.documentElement.dataset.theme === "light" ? 0.38 : 0.5;
    };

    const measure = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    /** 1 in the margins, fading to `strength` over the text column. */
    const visible = (x: number) => {
      if (!column) return 1;
      const t = Math.min(1, Math.max(0, (Math.abs(x - width / 2) - column) / 70));
      return strength + (1 - strength) * t;
    };

    const paint = () => {
      ctx.clearRect(0, 0, width, height);
      const shift = scroll * 0.25; // the grid lags behind the page, so it feels deeper
      const morph = scroll * 0.0024;
      const top = -(shift % SPACING) - SPACING;
      const push = 6 + swell * 12;

      for (let gx = SPACING / 2; gx < width + SPACING; gx += SPACING) {
        const v = visible(gx);
        if (v < 0.02) continue;
        const u = gx * 0.0052;
        for (let gy = top; gy < height + SPACING; gy += SPACING) {
          const w = (gy + shift) * 0.0058;
          // Two waves that bend each other: cheap, and it never looks repeated.
          const a = Math.sin(u * 1.3 + time + 1.8 * Math.sin(w * 0.9 - time * 0.6 + morph));
          const b = Math.cos(w * 1.1 - time * 0.8 + 1.6 * Math.sin(u * 0.8 + time * 0.5 - morph * 1.3));
          const h = (a + b + 2) / 4; // 0 trough, 1 crest
          const rise = h * h * (3 - 2 * h);
          const r = 0.7 + rise * (1.7 + swell * 0.9);
          const alpha = (0.14 + 0.86 * rise) * v * peak;
          const high = rise > 0.72;
          ctx.globalAlpha = high ? Math.min(1, alpha * 1.9) : alpha;
          ctx.drawImage(high ? crest : ink, gx + a * push - r, gy + b * push - r, r * 2, r * 2);
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      const gap = window.scrollY - scroll;
      const dt = Math.min(80, now - (last || now));
      last = now;
      scroll += gap * (1 - Math.exp(-dt / 160));
      const force = Math.min(1, Math.abs(gap) / 260);
      swell += (force - swell) * (1 - Math.exp(-dt / (force > swell ? 90 : 420)));
      time += (dt / 1000) * (0.16 + swell * 0.9);
      paint();
      // The resting drift is so slow that 15 frames a second look the same.
      if (Math.abs(gap) < 0.5 && swell < 0.01) rest = window.setTimeout(next, 66);
      else next();
    };
    const next = () => {
      rest = 0;
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(rest);
      rest = 0;
    };
    /** Scrolling ends the slow drift at once. */
    const wake = () => {
      if (!rest) return;
      window.clearTimeout(rest);
      next();
    };

    const start = () => {
      stop();
      last = 0;
      paint();
      if (!still.matches) next();
    };

    readColors();
    measure();
    start();

    const resized = new ResizeObserver(() => {
      measure();
      paint();
    });
    resized.observe(canvas);
    const restyled = new MutationObserver(() => {
      readColors();
      paint();
    });
    restyled.observe(document.documentElement, { attributes: true, attributeFilter: ["data-skin", "data-theme", "style"] });
    still.addEventListener("change", start);
    window.addEventListener("scroll", wake, { passive: true });
    return () => {
      stop();
      window.removeEventListener("scroll", wake);
      resized.disconnect();
      restyled.disconnect();
      still.removeEventListener("change", start);
    };
  }, [column, strength]);

  return <canvas ref={ref} aria-hidden className="bn-fluid pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}
