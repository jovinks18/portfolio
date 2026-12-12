"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { SiApplemusic } from "react-icons/si";
import type { NowPlaying } from "@/app/api/now-playing/route";
import { music } from "@/data/portfolioData";

function ago(ms: number) {
  const mins = Math.round((Date.now() - ms) / 60_000);
  if (mins < 60) return `${Math.max(mins, 1)}m ago`;
  const hrs = Math.round(mins / 60);
  return hrs < 24 ? `${hrs}h ago` : `${Math.round(hrs / 24)}d ago`;
}

/** Three bouncing bars while a track is playing. */
function Bars() {
  return (
    <span className="flex h-3 items-end gap-[2px]" aria-hidden>
      {[0, 0.2, 0.4].map((d) => (
        <span
          key={d}
          className="w-[3px] animate-[bn-eq_0.9s_ease-in-out_infinite] rounded-sm bg-[color:var(--bn-music,#fa2d48)] motion-reduce:animate-none"
          style={{ animationDelay: `${d}s`, height: "60%" }}
        />
      ))}
    </span>
  );
}

/**
 * Apple Music listening tile. Reads the latest track from /api/now-playing
 * (Last.fm) every minute while the tab is visible; shows `music.fallback`
 * when that isn't set up.
 */
export default function MusicTile() {
  const [data, setData] = useState<NowPlaying | null>(null);

  useEffect(() => {
    let alive = true;
    const load = () =>
      fetch("/api/now-playing")
        .then((r) => r.json() as Promise<NowPlaying>)
        .then((d) => alive && setData(d))
        .catch(() => alive && setData({ configured: true, track: null }));
    load();
    const id = window.setInterval(() => document.visibilityState === "visible" && load(), 60_000);
    return () => {
      alive = false;
      window.clearInterval(id);
    };
  }, []);

  const track = data && data.configured ? data.track : null;
  const search = track
    ? `https://music.apple.com/us/search?term=${encodeURIComponent(`${track.title} ${track.artist}`)}`
    : undefined;

  const label = !data
    ? "Loading…"
    : track?.nowPlaying
      ? "Now playing"
      : track?.playedAt
        ? `Last played · ${ago(track.playedAt)}`
        : "On repeat";

  const body = (
    <>
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-xs text-bn-muted">
          {track?.nowPlaying && <Bars />}
          {label}
        </span>
        <SiApplemusic className="text-lg text-[color:var(--bn-music,#fa2d48)]" aria-label="Apple Music" />
      </div>
      <div className="mt-auto flex items-center gap-3 pt-3">
        <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-lg border border-bn-line bg-bn-raised">
          {track?.art ? (
            <img src={track.art} alt="" className="h-full w-full object-cover" />
          ) : (
            <span aria-hidden className="text-lg">
              ♫
            </span>
          )}
        </span>
        <span className="min-w-0">
          <span
            className={`block text-[14px] font-medium leading-snug text-bn-fg ${track ? "truncate" : "line-clamp-2"}`}
          >
            {track ? track.title : music.fallback}
          </span>
          {track && <span className="block truncate text-xs text-bn-muted">{track.artist}</span>}
        </span>
      </div>
    </>
  );

  const classes = "flex h-full flex-col p-5";
  return search ? (
    <a
      href={search}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label}: ${track!.title} by ${track!.artist} — open in Apple Music`}
      className={`${classes} group`}
    >
      {body}
    </a>
  ) : (
    <div className={classes}>{body}</div>
  );
}
