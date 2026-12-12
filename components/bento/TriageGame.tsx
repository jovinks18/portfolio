"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { siGmail, siGooglecalendar, siJira, siNotion, type SimpleIcon } from "simple-icons";
import { textOn } from "@/lib/lumia";

/**
 * Intro visual: a 15-second "chief of staff simulator". Messages pile into an
 * inbox; the visitor swipes (or uses buttons / arrow keys) to Ship it,
 * Delegate it or Kill it. Each item has a best call, so the end screen scores
 * the run. Plain DOM + pointer events, so it works with touch, mouse and
 * keyboard. Right calls in a row build a combo; the tile flashes green or red
 * on each call, a wrong call shakes the stack, and a "Hired" run ends in
 * confetti (all motion is skipped under prefers-reduced-motion).
 */

type Action = "kill" | "delegate" | "ship";
type Source = "slack" | "email" | "jira" | "calendar" | "notion";
type Item = { id: number; src: Source; from: string; text: string; best: Action };

/* Fixed colours, the same in every look, so the three calls always read as
   stop / pass on / go. Text on each is black or white, whichever is readable. */
const ACTIONS: { key: Action; label: string; hint: string; color: string; kbd: string }[] = [
  { key: "kill", label: "Kill", hint: "←", color: "#E5484D", kbd: "ArrowLeft" },
  { key: "delegate", label: "Delegate", hint: "↓", color: "#F5A524", kbd: "ArrowDown" },
  { key: "ship", label: "Ship", hint: "→", color: "#30A46C", kbd: "ArrowRight" },
];
const GOOD = "#30A46C";
const BAD = "#E5484D";

/* Real app logos: Simple Icons in brand colour, Slack from its media kit. */
const SOURCES: Record<Source, { name: string; icon?: SimpleIcon; file?: string }> = {
  slack: { name: "Slack", file: "/logos/slack.svg" },
  email: { name: "Gmail", icon: siGmail },
  jira: { name: "Jira", icon: siJira },
  calendar: { name: "Google Calendar", icon: siGooglecalendar },
  notion: { name: "Notion", icon: siNotion },
};

const POOL: Omit<Item, "id">[] = [
  { src: "email", from: "Enterprise customer", text: "We're blocked on SSO. Renewal is Friday.", best: "ship" },
  { src: "slack", from: "#partners", text: "Partner rollout slipping 2 weeks, need a call", best: "ship" },
  { src: "notion", from: "CEO", text: "Board update due tomorrow, numbers?", best: "ship" },
  { src: "jira", from: "Support", text: "Onboarding drop-off doubled since last release", best: "ship" },
  { src: "slack", from: "#feedback", text: "6 customers asked for the same export fix", best: "ship" },
  { src: "email", from: "Finance", text: "Can you reformat this invoice template?", best: "delegate" },
  { src: "jira", from: "Marketing", text: "Typo on the pricing page", best: "delegate" },
  { src: "calendar", from: "Team", text: "Book a venue for the offsite dinner", best: "delegate" },
  { src: "notion", from: "Hiring", text: "Update the candidate tracker", best: "delegate" },
  { src: "slack", from: "#ops", text: "Who can pull last week's usage export?", best: "delegate" },
  { src: "calendar", from: "Someone", text: "Meeting to plan the planning meeting", best: "kill" },
  { src: "email", from: "Reply-all", text: "\"Thanks!\" (×14)", best: "kill" },
  { src: "slack", from: "#random", text: "New channel for the other #random?", best: "kill" },
  { src: "notion", from: "Design", text: "Rebrand the logo. Again?", best: "kill" },
  { src: "calendar", from: "Weekly sync", text: "No agenda. 45 minutes. 11 people.", best: "kill" },
];

const DURATION = 15_000;
const SWIPE = 70;

function shuffle<T>(a: T[]) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

function actionOf(dx: number, dy: number): Action | null {
  if (dy > SWIPE && dy > Math.abs(dx)) return "delegate";
  if (dx > SWIPE) return "ship";
  if (dx < -SWIPE) return "kill";
  return null;
}

const INTRO: Item = {
  id: -1,
  src: "slack",
  from: "Jovin",
  text: "Can you do my job? 15 seconds of my inbox. Swipe each message.",
  best: "ship",
};

export default function TriageGame() {
  const [phase, setPhase] = useState<"idle" | "playing" | "done">("idle");
  const [inbox, setInboxState] = useState<Item[]>([]);
  const inboxRef = useRef<Item[]>([]);
  const setInbox = useCallback((next: Item[] | ((q: Item[]) => Item[])) => {
    inboxRef.current = typeof next === "function" ? next(inboxRef.current) : next;
    setInboxState(inboxRef.current);
  }, []);
  const [left, setLeft] = useState(DURATION);
  const [stats, setStats] = useState({ done: 0, right: 0, streak: 0, best: 0 });
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string; n: number } | null>(null);
  const [fly, setFly] = useState<{ item: Item; action: Action; n: number } | null>(null);
  const [drag, setDrag] = useState({ x: 0, y: 0, active: false });
  const deck = useRef<Omit<Item, "id">[]>([]);
  const nextId = useRef(0);
  const dragStart = useRef<{ x: number; y: number; id: number } | null>(null);
  const reduce = useRef(false);
  const rootRef = useRef<HTMLElement>(null);
  const streakRef = useRef(0);
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const draw = useCallback((): Item => {
    if (deck.current.length === 0) deck.current = shuffle(POOL);
    const next = deck.current.pop()!;
    return { ...next, id: nextId.current++ };
  }, []);

  const start = () => {
    deck.current = shuffle(POOL);
    setInbox([draw(), draw(), draw()]);
    setStats({ done: 0, right: 0, streak: 0, best: 0 });
    streakRef.current = 0;
    setFeedback(null);
    setFly(null);
    setLeft(DURATION);
    setPhase("playing");
  };

  // Clock + incoming messages, faster as the clock runs down.
  useEffect(() => {
    if (phase !== "playing") return;
    const t0 = performance.now();
    let lastSpawn = t0;
    const id = window.setInterval(() => {
      const now = performance.now();
      const remaining = Math.max(0, DURATION - (now - t0));
      setLeft(remaining);
      const gap = 1500 - 800 * (1 - remaining / DURATION);
      if (now - lastSpawn > gap) {
        lastSpawn = now;
        setInbox((q) => [...q, draw()]);
      }
      if (remaining === 0) setPhase("done");
    }, 100);
    return () => window.clearInterval(id);
  }, [phase, draw, setInbox]);

  const decide = useCallback(
    (action: Action) => {
      if (phase !== "playing") return;
      const [top, ...rest] = inboxRef.current;
      setDrag({ x: 0, y: 0, active: false });
      if (!top) return;
      const ok = top.best === action;
      const label = ACTIONS.find((a) => a.key === top.best)!.label;
      setInbox(rest);
      const streak = ok ? streakRef.current + 1 : 0;
      streakRef.current = streak;
      setStats((s) => ({
        done: s.done + 1,
        right: s.right + (ok ? 1 : 0),
        streak,
        best: Math.max(s.best, streak),
      }));
      setFeedback({
        ok,
        text: ok ? (streak >= 3 ? `Combo ×${streak}!` : "Good call") : `Better: ${label}`,
        n: top.id,
      });
      setFly({ item: top, action, n: top.id });
      if (!reduce.current) {
        rootRef.current?.animate(
          [{ boxShadow: `inset 0 0 0 3px ${ok ? GOOD : BAD}, inset 0 0 40px ${ok ? GOOD : BAD}66` }, { boxShadow: "inset 0 0 0 0 transparent" }],
          { duration: 450, easing: "ease-out" },
        );
        if (!ok) {
          stackRef.current?.animate(
            [
              { transform: "translateX(0)" },
              { transform: "translateX(-8px) rotate(-1.5deg)" },
              { transform: "translateX(7px) rotate(1.2deg)" },
              { transform: "translateX(-4px)" },
              { transform: "translateX(0)" },
            ],
            { duration: 360, easing: "ease-out" },
          );
        }
      }
    },
    [phase, setInbox],
  );

  // Arrow keys while a round is running.
  useEffect(() => {
    if (phase !== "playing") return;
    const onKey = (e: KeyboardEvent) => {
      const a = ACTIONS.find((x) => x.kbd === e.key);
      if (!a) return;
      e.preventDefault();
      decide(a.key);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, decide]);

  // Clear the fly-out card after its animation.
  useEffect(() => {
    if (!fly) return;
    const id = window.setTimeout(() => setFly(null), reduce.current ? 0 : 320);
    return () => window.clearTimeout(id);
  }, [fly]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (phase !== "playing") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStart.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
    setDrag({ x: 0, y: 0, active: true });
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const s = dragStart.current;
    if (!s || s.id !== e.pointerId) return;
    setDrag({ x: e.clientX - s.x, y: Math.max(-20, e.clientY - s.y), active: true });
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const s = dragStart.current;
    if (!s || s.id !== e.pointerId) return;
    dragStart.current = null;
    const a = actionOf(e.clientX - s.x, e.clientY - s.y);
    if (a) decide(a);
    else setDrag({ x: 0, y: 0, active: false });
  };

  const pending = drag.active ? actionOf(drag.x, drag.y) : null;
  const shown = phase === "idle" ? [INTRO] : inbox.slice(0, 3);
  const secs = Math.ceil(left / 1000);

  return (
    <section
      ref={rootRef}
      aria-label="Chief of staff simulator, a small game"
      className="relative flex h-full flex-col border-t border-bn-line px-6 pb-5 pt-4"
    >
      {/* HUD */}
      <div className="flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.14em] text-bn-faint">
        <span>Chief of staff simulator</span>
        {phase === "playing" ? (
          <span className="flex items-center gap-3 normal-case tracking-normal text-bn-muted">
            {stats.streak >= 2 && (
              <span
                key={stats.streak}
                className="animate-[bn-pop-in_260ms_ease-out] rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums"
                style={{ background: GOOD, color: textOn(GOOD) }}
                aria-label={`Combo ${stats.streak}`}
              >
                🔥 ×{stats.streak}
              </span>
            )}
            <span>
              Inbox <b className="font-semibold text-bn-fg tabular-nums">{inbox.length}</b>
            </span>
            <span className="tabular-nums text-bn-fg">0:{String(secs).padStart(2, "0")}</span>
          </span>
        ) : (
          <span className="normal-case tracking-normal">15 seconds</span>
        )}
      </div>
      <div className="mt-2 h-[3px] overflow-hidden rounded-full bg-bn-raised">
        <div
          className="h-full rounded-full bg-bn-accent transition-[width] duration-100 ease-linear"
          style={{ width: phase === "playing" ? `${(left / DURATION) * 100}%` : phase === "done" ? "0%" : "100%" }}
        />
      </div>

      {/* Stage */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center py-3">
        {phase === "done" ? (
          <Result stats={stats} waiting={inbox.length} onAgain={start} />
        ) : (
          <div ref={stackRef} className="relative h-[80px] w-full max-w-[320px]">
            {shown
              .map((item, i) => {
                const top = i === 0;
                const t = top
                  ? `translate(${drag.x}px, ${drag.y}px) rotate(${drag.x / 18}deg)`
                  : `translateY(${i * 9}px) scale(${1 - i * 0.05})`;
                return (
                  <div
                    key={item.id}
                    onPointerDown={top ? onPointerDown : undefined}
                    onPointerMove={top ? onPointerMove : undefined}
                    onPointerUp={top ? onPointerUp : undefined}
                    onPointerCancel={top ? onPointerUp : undefined}
                    className={`absolute inset-0 select-none ${
                      top && phase === "playing" ? "cursor-grab touch-none active:cursor-grabbing" : ""
                    } ${drag.active && top ? "" : "transition-transform duration-200 ease-out"}`}
                    style={{ transform: t, zIndex: 10 - i, opacity: top ? 1 : 1 - i * 0.25 }}
                    aria-hidden={!top}
                  >
                    <Card item={item} stamp={top ? pending : null} streak={stats.streak} />
                  </div>
                );
              })
              .reverse()}
            {fly && (
              <div
                key={`fly-${fly.n}`}
                className="pointer-events-none absolute inset-0 z-20 animate-[bn-fly-var_300ms_ease-in_forwards]"
                style={
                  {
                    "--fx": fly.action === "ship" ? "140%" : fly.action === "kill" ? "-140%" : "0%",
                    "--fy": fly.action === "delegate" ? "120%" : "-10%",
                    "--fr": fly.action === "ship" ? "14deg" : fly.action === "kill" ? "-14deg" : "0deg",
                  } as React.CSSProperties
                }
              >
                <Card item={fly.item} stamp={fly.action} streak={stats.streak} />
              </div>
            )}
            {phase === "playing" && inbox.length === 0 && !fly && (
              <p className="absolute inset-0 grid place-items-center text-sm text-bn-muted">Inbox zero. Enjoy it.</p>
            )}
          </div>
        )}
        <p className="sr-only" aria-live="polite">
          {feedback?.text ?? ""}
        </p>
        {phase === "playing" && feedback && (
          <span
            key={feedback.n}
            className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 animate-[bn-pop_700ms_ease-out_forwards] whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold"
            style={{ background: feedback.ok ? GOOD : BAD, color: textOn(feedback.ok ? GOOD : BAD) }}
            aria-hidden
          >
            {feedback.text}
          </span>
        )}
      </div>

      {/* Controls */}
      {phase === "idle" ? (
        <button
          type="button"
          onClick={start}
          className="mx-auto rounded-full bg-bn-invert px-5 py-2 text-sm font-medium text-bn-invert-fg transition-transform hover:scale-[1.03] active:scale-95"
        >
          Try my job
        </button>
      ) : phase === "playing" ? (
        <div className="grid grid-cols-3 gap-2">
          {ACTIONS.map((a) => (
            <button
              key={a.key}
              type="button"
              onClick={() => decide(a.key)}
              className="flex items-center justify-center gap-1.5 rounded-full border border-bn-line py-2 text-xs font-semibold transition-transform hover:scale-[1.03] active:scale-95"
              style={{ background: a.color, color: textOn(a.color) }}
              aria-keyshortcuts={a.kbd}
            >
              {a.label}
              <span className="hidden opacity-70 sm:inline" aria-hidden>
                {a.hint}
              </span>
            </button>
          ))}
        </div>
      ) : null}
    </section>
  );
}

function SourceLogo({ src }: { src: Source }) {
  const S = SOURCES[src];
  return (
    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-black/5 bg-white shadow-sm">
      {S.file ? (
        // eslint-disable-next-line @next/next/no-img-element -- tiny static logo
        <img src={S.file} alt={`${S.name} logo`} width={16} height={16} className="h-4 w-4 object-contain" />
      ) : (
        <svg role="img" aria-label={`${S.name} logo`} viewBox="0 0 24 24" width={16} height={16}>
          <path d={S.icon!.path} fill={`#${S.icon!.hex}`} />
        </svg>
      )}
    </span>
  );
}

function Card({ item, stamp, streak }: { item: Item; stamp: Action | null; streak: number }) {
  const S = SOURCES[item.src];
  const a = stamp ? ACTIONS.find((x) => x.key === stamp)! : null;
  const grow = 1 + Math.min(streak, 6) * 0.08;
  return (
    <div className="relative flex h-full gap-3 overflow-hidden rounded-2xl border border-bn-line bg-bn-raised p-3.5 shadow-[0_6px_20px_rgba(0,0,0,0.18)]">
      <SourceLogo src={item.src} />
      <div className="min-w-0">
        <p className="text-[11px] text-bn-faint">
          {S.name} · {item.from}
        </p>
        <p className="mt-0.5 line-clamp-2 text-[13px] font-medium leading-snug text-bn-fg">{item.text}</p>
      </div>
      {a && (
        <span
          className="absolute right-3 top-2.5 origin-top-right rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-widest shadow"
          style={{ background: a.color, color: textOn(a.color), transform: `rotate(-8deg) scale(${grow})` }}
        >
          {a.label}
        </span>
      )}
    </div>
  );
}

function Result({
  stats,
  waiting,
  onAgain,
}: {
  stats: { done: number; right: number; best: number };
  waiting: number;
  onAgain: () => void;
}) {
  const ratio = stats.done ? stats.right / stats.done : 0;
  const hired = stats.done >= 8 && ratio >= 0.75;
  const verdict = hired
      ? "Hired. When can you start?"
      : stats.done >= 4 && ratio >= 0.5
        ? "Not bad. The inbox wins some days too."
        : "Rough Tuesday. That's why I'm here.";
  return (
    <div className="text-center">
      {hired && <Confetti />}
      <p className="text-base font-semibold tracking-tight text-bn-fg">{verdict}</p>
      <p className="mt-1 text-xs text-bn-muted">
        <b className="text-bn-fg tabular-nums">{stats.done}</b> triaged ·{" "}
        <b className="text-bn-fg tabular-nums">{stats.right}</b> right calls ·{" "}
        <b className="text-bn-fg tabular-nums">{waiting}</b> still waiting
        {stats.best >= 2 && (
          <>
            {" "}
            · best combo <b className="text-bn-fg tabular-nums">×{stats.best}</b>
          </>
        )}
      </p>
      <p className="mt-1 text-xs text-bn-faint">That was 15 seconds. I do this all day.</p>
      <button
        type="button"
        onClick={onAgain}
        className="mt-3 rounded-full border border-bn-line bg-bn-raised px-4 py-1.5 text-xs font-medium text-bn-fg transition-colors hover:border-bn-faint"
      >
        Play again
      </button>
    </div>
  );
}

const CONFETTI_COLORS = ["#E5484D", "#F5A524", "#30A46C", "#0A66C2", "#8E4EC6", "#F76B15"];

/* A one-off burst of CSS confetti from the middle of the stage. Hidden from
   assistive tech, and not drawn at all under prefers-reduced-motion. */
function Confetti() {
  const [bits] = useState(() =>
    Array.from({ length: 36 }, (_, i) => ({
      x: Math.round((Math.random() - 0.5) * 340),
      y: Math.round(-60 - Math.random() * 110),
      r: Math.round((Math.random() - 0.5) * 720),
      d: Math.round(Math.random() * 120),
      c: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    })),
  );
  return (
    <span className="bn-confetti pointer-events-none absolute left-1/2 top-1/2 z-30" aria-hidden>
      {bits.map((b, i) => (
        <span
          key={i}
          className="absolute h-2 w-1.5 rounded-[1px]"
          style={
            {
              background: b.c,
              "--cx": `${b.x}px`,
              "--cy": `${b.y}px`,
              "--cr": `${b.r}deg`,
              animation: `bn-confetti 1100ms cubic-bezier(.2,.7,.4,1) ${b.d}ms forwards`,
            } as React.CSSProperties
          }
        />
      ))}
    </span>
  );
}
