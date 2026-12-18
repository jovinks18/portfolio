"use client";

/* eslint-disable @next/next/no-img-element */
import { SiYoutubemusic } from "react-icons/si";
import { Controls, Progress, songCover, useMusic } from "@/components/music/MusicPlayer";

/** Three bouncing bars while a song is playing. */
function Bars() {
  return (
    <span className="flex h-3 items-end gap-[2px]" aria-hidden>
      {[0, 0.2, 0.4].map((d) => (
        <span
          key={d}
          className="w-[3px] animate-[bn-eq_0.9s_ease-in-out_infinite] rounded-sm bg-[color:var(--bn-music,#ff0033)] motion-reduce:animate-none"
          style={{ animationDelay: `${d}s`, height: "60%" }}
        />
      ))}
    </span>
  );
}

/** Homepage music tile: a small player for the hand-picked playlist in `music.playlist`. */
export default function MusicTile() {
  const m = useMusic();
  const label =
    m.status === "playing"
      ? "Now playing"
      : m.status === "loading"
        ? "Loading…"
        : m.status === "paused"
          ? "Paused"
          : "On repeat";

  return (
    <div className="flex h-full flex-col p-5">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-xs text-bn-muted" aria-live="polite">
          {m.status === "playing" && <Bars />}
          {label}
          {m.songs.length > 1 && (
            <span className="tabular-nums">
              · {m.index + 1}/{m.songs.length}
            </span>
          )}
        </span>
        <a
          href={`https://music.youtube.com/watch?v=${m.song.id}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${m.song.title} on YouTube Music`}
          className="rounded-full"
        >
          <SiYoutubemusic className="text-lg text-[color:var(--bn-music,#ff0033)]" aria-hidden />
        </a>
      </div>

      <div className="mt-auto flex items-center gap-3 pt-3">
        <a
          href={`https://www.youtube.com/watch?v=${m.song.id}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Watch the ${m.song.title} video on YouTube`}
          className="group/vid relative block h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-bn-line bg-bn-raised"
        >
          <img
            src={songCover(m.song)}
            alt=""
            className="h-full w-full object-cover transition-transform duration-300 group-hover/vid:scale-105"
          />
          <span
            aria-hidden
            className="absolute bottom-0.5 right-0.5 grid h-3.5 w-5 place-items-center rounded-[4px] bg-[#ff0033] text-white opacity-90 transition-opacity group-hover/vid:opacity-100"
          >
            <svg viewBox="0 0 16 16" width="6" height="6" fill="currentColor">
              <path d="M4 2.5v11l9-5.5-9-5.5Z" />
            </svg>
          </span>
        </a>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[14px] font-medium leading-snug text-bn-fg">{m.song.title}</span>
          <span className="block truncate text-xs text-bn-muted">{m.song.artist}</span>
        </span>
        <Controls />
      </div>

      {m.status !== "idle" && (
        <div className="mt-2">
          <Progress />
        </div>
      )}
    </div>
  );
}
