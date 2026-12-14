"use client";

/* eslint-disable @next/next/no-img-element */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { music, type Song } from "@/data/portfolioData";

/* Minimal typing for the parts of the YouTube IFrame Player API we use. */
type YTPlayer = {
  playVideo(): void;
  pauseVideo(): void;
  loadVideoById(id: string): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  getCurrentTime(): number;
  getDuration(): number;
  destroy(): void;
};
type YTNamespace = {
  Player: new (
    el: HTMLElement,
    opts: {
      host?: string;
      width?: number;
      height?: number;
      videoId: string;
      playerVars?: Record<string, number | string>;
      events?: {
        onReady?: (e: { target: YTPlayer }) => void;
        onStateChange?: (e: { data: number }) => void;
        onError?: (e: { data: number }) => void;
      };
    },
  ) => YTPlayer;
};
declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<YTNamespace> | null = null;
/** Loads YouTube's player script once, on first need (not on page load). */
function loadApi(): Promise<YTNamespace> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  apiPromise ??= new Promise((resolve) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      resolve(window.YT!);
    };
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.async = true;
    document.head.appendChild(s);
  });
  return apiPromise;
}

export type PlayerStatus = "idle" | "loading" | "playing" | "paused";

type MusicCtx = {
  songs: Song[];
  index: number;
  song: Song;
  status: PlayerStatus;
  time: number;
  duration: number;
  /** Starts loading the player early (on hover/focus) so the first click plays at once. */
  warm(): void;
  toggle(): void;
  next(): void;
  prev(): void;
  seek(seconds: number): void;
  stop(): void;
};

const Ctx = createContext<MusicCtx | null>(null);

export function useMusic() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useMusic must be used inside <MusicProvider>");
  return c;
}

export function songCover(song: Song) {
  return song.cover ?? `https://i.ytimg.com/vi/${song.id}/mqdefault.jpg`;
}

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const songs = music.playlist;
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const readyRef = useRef<Promise<YTPlayer> | null>(null);
  const indexRef = useRef(0);
  const wantPlay = useRef(false);

  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState<PlayerStatus>("idle");
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const go = useCallback(
    (i: number) => {
      const n = (i + songs.length) % songs.length;
      indexRef.current = n;
      setIndex(n);
      setTime(0);
      setDuration(0);
      const p = playerRef.current;
      if (p) {
        setStatus("loading");
        p.loadVideoById(songs[n].id);
      }
    },
    [songs],
  );

  const ensure = useCallback(() => {
    readyRef.current ??= loadApi().then(
      (YT) =>
        new Promise<YTPlayer>((resolve) => {
          const el = document.createElement("div");
          hostRef.current!.appendChild(el);
          new YT.Player(el, {
            host: "https://www.youtube-nocookie.com",
            width: 200,
            height: 200,
            videoId: songs[indexRef.current].id,
            playerVars: { controls: 0, disablekb: 1, playsinline: 1, rel: 0, iv_load_policy: 3, fs: 0 },
            events: {
              onReady: (e) => {
                playerRef.current = e.target;
                if (wantPlay.current) e.target.playVideo();
                resolve(e.target);
              },
              onStateChange: (e) => {
                // 0 ended, 1 playing, 2 paused, 3 buffering
                if (e.data === 1) setStatus("playing");
                else if (e.data === 2) setStatus("paused");
                else if (e.data === 3) setStatus("loading");
                else if (e.data === 0) go(indexRef.current + 1);
              },
              // Video removed or embedding turned off: skip it.
              onError: () => (songs.length > 1 ? go(indexRef.current + 1) : setStatus("paused")),
            },
          });
        }),
    );
    return readyRef.current;
  }, [songs, go]);

  const toggle = useCallback(() => {
    const p = playerRef.current;
    if (p) {
      // Call straight from the click so browsers count it as a user gesture.
      if (status === "playing" || status === "loading") {
        wantPlay.current = false;
        p.pauseVideo();
      } else {
        wantPlay.current = true;
        p.playVideo();
      }
      return;
    }
    wantPlay.current = true;
    setStatus("loading");
    void ensure();
  }, [status, ensure]);

  const next = useCallback(() => go(indexRef.current + 1), [go]);
  const prev = useCallback(() => {
    const p = playerRef.current;
    if (p && p.getCurrentTime() > 3) p.seekTo(0, true);
    else go(indexRef.current - 1);
  }, [go]);
  const seek = useCallback((s: number) => {
    playerRef.current?.seekTo(s, true);
    setTime(s);
  }, []);
  const stop = useCallback(() => {
    wantPlay.current = false;
    playerRef.current?.pauseVideo();
    setStatus("idle");
  }, []);
  const warm = useCallback(() => void ensure(), [ensure]);

  // Progress while playing.
  useEffect(() => {
    if (status !== "playing") return;
    const tick = () => {
      const p = playerRef.current;
      if (!p) return;
      setTime(p.getCurrentTime());
      setDuration(p.getDuration());
    };
    tick();
    const id = window.setInterval(tick, 500);
    return () => window.clearInterval(id);
  }, [status]);

  // Lock-screen / media-key controls.
  useEffect(() => {
    if (!("mediaSession" in navigator) || status === "idle") return;
    const s = songs[index];
    navigator.mediaSession.metadata = new MediaMetadata({
      title: s.title,
      artist: s.artist,
      artwork: [{ src: songCover(s), sizes: "320x180", type: "image/jpeg" }],
    });
    navigator.mediaSession.setActionHandler("play", toggle);
    navigator.mediaSession.setActionHandler("pause", toggle);
    navigator.mediaSession.setActionHandler("nexttrack", songs.length > 1 ? next : null);
    navigator.mediaSession.setActionHandler("previoustrack", songs.length > 1 ? prev : null);
  }, [songs, index, status, toggle, next, prev]);

  const value = useMemo<MusicCtx>(
    () => ({ songs, index, song: songs[index], status, time, duration, warm, toggle, next, prev, seek, stop }),
    [songs, index, status, time, duration, warm, toggle, next, prev, seek, stop],
  );

  return (
    <Ctx.Provider value={value}>
      {children}
      <MiniPlayer />
      {/* The YouTube player itself: off-screen, sound only. */}
      <div
        ref={hostRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 -z-10 h-[200px] w-[200px] -translate-x-[300px] overflow-hidden opacity-0"
      />
    </Ctx.Provider>
  );
}

/* ---------- controls shared by the tile and the mini bar ---------- */

const btn =
  "bn-icon-btn grid h-8 w-8 shrink-0 place-items-center opacity-70 transition-opacity hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

export function PlayIcon({ playing }: { playing: boolean }) {
  return playing ? (
    <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden fill="currentColor">
      <rect x="3.5" y="2.5" width="3" height="11" rx="1" />
      <rect x="9.5" y="2.5" width="3" height="11" rx="1" />
    </svg>
  ) : (
    <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden fill="currentColor">
      <path d="M5.5 2.8v10.4a.8.8 0 0 0 1.2.7l7.3-5.2a.8.8 0 0 0 0-1.4L6.7 2.1a.8.8 0 0 0-1.2.7Z" />
    </svg>
  );
}

function SkipIcon({ back }: { back?: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="12"
      height="12"
      aria-hidden
      fill="currentColor"
      style={back ? { transform: "scaleX(-1)" } : undefined}
    >
      <path d="M2.5 3v10l7.5-5-7.5-5Z" />
      <rect x="11" y="3" width="2.2" height="10" rx="0.8" />
    </svg>
  );
}

export function Controls({ size = "md" }: { size?: "sm" | "md" }) {
  const m = useMusic();
  const playing = m.status === "playing" || m.status === "loading";
  const many = m.songs.length > 1;
  return (
    <div className="flex items-center gap-0.5" onPointerEnter={m.warm} onFocus={m.warm}>
      {many && (
        <button type="button" className={btn} onClick={m.prev} aria-label="Previous song">
          <SkipIcon back />
        </button>
      )}
      <button
        type="button"
        onClick={m.toggle}
        aria-label={playing ? "Pause" : "Play"}
        className={`bn-play grid shrink-0 place-items-center ${size === "md" ? "h-9 w-9" : "h-8 w-8"}`}
      >
        <PlayIcon playing={playing} />
      </button>
      {many && (
        <button type="button" className={btn} onClick={m.next} aria-label="Next song">
          <SkipIcon />
        </button>
      )}
    </div>
  );
}

function fmt(s: number) {
  const t = Math.max(0, Math.floor(s));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
}

export function Progress() {
  const m = useMusic();
  return (
    <label className="flex items-center gap-2 text-[10px] tabular-nums text-bn-muted">
      <span className="sr-only">Seek</span>
      <span aria-hidden>{fmt(m.time)}</span>
      <input
        type="range"
        min={0}
        max={m.duration || 1}
        step={1}
        value={Math.min(m.time, m.duration || 1)}
        disabled={!m.duration}
        onChange={(e) => m.seek(Number(e.target.value))}
        aria-valuetext={`${fmt(m.time)} of ${fmt(m.duration)}`}
        className="bn-seek h-1 min-w-0 flex-1 cursor-pointer disabled:cursor-default"
      />
      <span aria-hidden>{m.duration ? fmt(m.duration) : "–:––"}</span>
    </label>
  );
}

/** Small bar on other pages so the music (and a way to stop it) follows you around. */
function MiniPlayer() {
  const m = useMusic();
  const pathname = usePathname();
  if (m.status === "idle" || pathname === "/") return null;

  return (
    <div
      role="region"
      aria-label="Music player"
      className="fixed bottom-4 right-4 z-50 flex w-[min(340px,calc(100vw-2rem))] items-center gap-3 rounded-2xl border border-bn-line bg-bn-bg p-2.5 text-bn-fg shadow-lg"
    >
      <img src={songCover(m.song)} alt="" className="h-10 w-10 shrink-0 rounded-lg object-cover" />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13px] font-medium">{m.song.title}</span>
        <span className="block truncate text-[11px] text-bn-muted">{m.song.artist}</span>
      </span>
      <Controls size="sm" />
      <button type="button" className={`${btn} text-bn-muted`} onClick={m.stop} aria-label="Stop music and close player">
        <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden stroke="currentColor" strokeWidth="1.8" fill="none">
          <path d="M4 4l8 8M12 4l-8 8" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
