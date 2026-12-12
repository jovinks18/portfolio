"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import type { Place } from "@/data/portfolioData";

type MapData = {
  width: number;
  height: number;
  path: string;
  pins: { name: string; left: number; top: number }[];
};

/**
 * "Across the world" tile: dotted world map with a pin per city.
 * Clicking a pin opens a dialog with that city's photos.
 */
export default function CityMap({ map, places }: { map: MapData; places: Place[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open !== null && !dialog.open) dialog.showModal();
    if (open === null && dialog.open) dialog.close();
  }, [open]);

  const place = open !== null ? places[open] : null;

  return (
    <div className="flex h-full flex-col p-5">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-[15px] font-medium text-bn-fg">Across the world</h2>
        <p className="text-xs text-bn-muted">{places.length} cities · tap one</p>
      </div>

      <div className="relative mt-3 flex-1">
        {/* Fit the map inside the available box whichever side is tighter. */}
        <div className="absolute inset-0 grid place-items-center [container-type:size]">
          <div
            className="relative"
            style={{
              aspectRatio: `${map.width} / ${map.height}`,
              width: `min(100cqw, ${(map.width / map.height).toFixed(4)} * 100cqh)`,
            }}
          >
            <svg
              viewBox={`0 0 ${map.width} ${map.height}`}
              className="bn-map absolute inset-0 h-full w-full text-bn-faint"
              aria-hidden
            >
              <path
                d={map.path}
                stroke="currentColor"
                strokeWidth={0.42}
                strokeLinecap="round"
                fill="none"
              />
            </svg>
            {map.pins.map((pin, i) => (
              <button
                key={pin.name}
                type="button"
                onClick={() => setOpen(i)}
                // Pins can overlap on small screens; the city chips below are
                // the keyboard / screen-reader path to the same dialogs.
                tabIndex={-1}
                aria-hidden
                className="group absolute -translate-x-1/2 -translate-y-1/2 p-1.5"
                style={{ left: `${pin.left}%`, top: `${pin.top}%` }}
              >
                <span className="relative block h-2.5 w-2.5">
                  <span
                    className="absolute inset-0 animate-ping rounded-full bg-bn-accent opacity-40 motion-reduce:animate-none"
                    style={{ animationDelay: `${i * 0.4}s`, animationDuration: "2.4s" }}
                  />
                  <span className="absolute inset-0 rounded-full border-2 border-bn-tile bg-bn-accent transition-transform group-hover:scale-125" />
                </span>
                <span className="pointer-events-none absolute bottom-full left-1/2 mb-0.5 -translate-x-1/2 whitespace-nowrap rounded-md border border-bn-line bg-bn-raised px-1.5 py-0.5 text-[10px] text-bn-fg opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  {pin.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <ul className="relative z-10 -mx-1 mt-2 flex gap-1.5 overflow-x-auto px-1 pb-0.5 [scrollbar-width:none]">
        {places.map((p, i) => (
          <li key={p.name} className="shrink-0">
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-haspopup="dialog"
              className="rounded-full border border-bn-line bg-bn-raised px-2.5 py-1 text-[11px] text-bn-muted transition-colors hover:text-bn-fg"
            >
              {p.name}
            </button>
          </li>
        ))}
      </ul>

      {/* Clicking the backdrop closes the dialog; Escape is handled natively. */}
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions */}
      <dialog
        ref={dialogRef}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && setOpen(null)}
        aria-labelledby="city-dialog-title"
        className="bn-matte m-auto w-[min(640px,calc(100vw-2rem))] max-w-none rounded-[1.25rem] border border-bn-line bg-bn-tile p-0 text-bn-fg shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
      >
        {place && (
          <div className="p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-bn-muted">{place.country}</p>
                <h3 id="city-dialog-title" className="font-display text-2xl tracking-tight">
                  {place.name}
                </h3>
                <p className="mt-1 text-sm text-bn-muted">{place.note}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(null)}
                aria-label="Close"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-bn-line text-bn-muted hover:text-bn-fg"
              >
                ✕
              </button>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {place.photos.length > 0
                ? place.photos.map((photo) => (
                    <img
                      key={photo.src}
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="aspect-[4/5] w-full rounded-xl border border-bn-line object-cover"
                    />
                  ))
                : [0, 1, 2].map((n) => (
                    <div
                      key={n}
                      className="bn-dots grid aspect-[4/5] place-items-center rounded-xl border border-dashed border-bn-line text-[11px] text-bn-faint"
                    >
                      {n === 1 ? "Photos soon" : ""}
                    </div>
                  ))}
            </div>

            <div className="mt-4 flex items-center justify-between text-xs text-bn-muted">
              <button
                type="button"
                onClick={() => setOpen((open! - 1 + places.length) % places.length)}
                className="rounded-full border border-bn-line px-3 py-1.5 hover:text-bn-fg"
              >
                ← {places[(open! - 1 + places.length) % places.length].name}
              </button>
              <button
                type="button"
                onClick={() => setOpen((open! + 1) % places.length)}
                className="rounded-full border border-bn-line px-3 py-1.5 hover:text-bn-fg"
              >
                {places[(open! + 1) % places.length].name} →
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
