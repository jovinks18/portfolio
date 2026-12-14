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
        <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-bn-line bg-bn-raised">
          <img
            src={songCover(m.song)}
            alt=""
            className="h-full w-full object-cover"
          />
        </span>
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
