import { NextResponse } from "next/server";
import { music } from "@/data/portfolioData";

export const revalidate = 30;

type LastfmTrack = {
  name: string;
  url: string;
  artist: { "#text": string };
  album: { "#text": string };
  image: { "#text": string; size: string }[];
  "@attr"?: { nowplaying?: string };
  date?: { uts: string };
};

export type NowPlaying =
  | { configured: false }
  | {
      configured: true;
      track: {
        title: string;
        artist: string;
        album: string;
        art: string | null;
        nowPlaying: boolean;
        playedAt: number | null;
      } | null;
    };

/** Latest track from Last.fm (fed by Apple Music via a scrobbler). */
export async function GET() {
  const key = process.env.LASTFM_API_KEY;
  if (!key || !music.lastfmUser) {
    return NextResponse.json<NowPlaying>({ configured: false });
  }

  const url = new URL("https://ws.audioscrobbler.com/2.0/");
  url.search = new URLSearchParams({
    method: "user.getrecenttracks",
    user: music.lastfmUser,
    api_key: key,
    format: "json",
    limit: "1",
  }).toString();

  try {
    const res = await fetch(url, { next: { revalidate: 30 } });
    if (!res.ok) throw new Error(`Last.fm ${res.status}`);
    const json = (await res.json()) as { recenttracks?: { track?: LastfmTrack[] } };
    const t = json.recenttracks?.track?.[0];

    return NextResponse.json<NowPlaying>({
      configured: true,
      track: t
        ? {
            title: t.name,
            artist: t.artist["#text"],
            album: t.album["#text"],
            art: t.image.at(-1)?.["#text"] || null,
            nowPlaying: t["@attr"]?.nowplaying === "true",
            playedAt: t.date ? Number(t.date.uts) * 1000 : null,
          }
        : null,
    });
  } catch {
    return NextResponse.json<NowPlaying>({ configured: true, track: null });
  }
}
