"use client";

import { useEffect, useRef, useState } from "react";
import { applyLook, DEFAULT_LOOK, LUMIA_COLORS, readLook, type Look, type Skin } from "@/lib/lumia";

const SKINS: { id: Skin; label: string }[] = [
  { id: "classic", label: "Classic" },
  { id: "lumia", label: "Lumia" },
];

/** Nav button that opens the style and tile-colour panel. */
export default function LookPicker() {
  const [open, setOpen] = useState(false);
  const [look, setLook] = useState<Look>(DEFAULT_LOOK);
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setLook(readLook()), []);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choose = (next: Look) => {
    setLook(next);
    applyLook(next);
  };
  // Colours belong to the Lumia look, so picking one switches to it.
  const pick = (accent: string) => choose({ skin: "lumia", accent });

  const lumia = look.skin === "lumia";
  const current = look.accent.toUpperCase();
  const preset = LUMIA_COLORS.find((c) => c.hex === current);

  return (
    <div ref={wrapRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="look-panel"
        aria-label="Change style and colour"
        className="grid h-10 w-10 place-items-center rounded-full border border-bn-line bg-bn-tile shadow-lg transition-colors hover:bg-bn-raised"
      >
        <span className="grid grid-cols-2 gap-[2px]" aria-hidden>
          {(lumia ? Array(4).fill(look.accent) : ["#D80073", "#1BA1E2", "#A4C400", "#AA00FF"]).map((c, i) => (
            <span key={i} className="h-[7px] w-[7px]" style={{ background: c }} />
          ))}
        </span>
      </button>

      {open && (
        <div
          id="look-panel"
          role="group"
          aria-label="Style and colour"
          className="absolute right-0 top-12 w-[248px] rounded-2xl border border-bn-line bg-bn-tile p-4 text-bn-fg shadow-2xl"
        >
          <div className="grid grid-cols-2 gap-1.5">
            {SKINS.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={look.skin === s.id}
                onClick={() => choose({ ...look, skin: s.id })}
                className={`rounded-lg border px-3 py-2 text-sm font-medium ${
                  look.skin === s.id
                    ? "border-transparent bg-bn-invert text-bn-invert-fg"
                    : "border-bn-line text-bn-muted hover:text-bn-fg"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <p className="mt-4 flex justify-between text-xs text-bn-muted">
            <span>Tile colour</span>
            {lumia && <span className="text-bn-fg">{preset?.name ?? current}</span>}
          </p>
          <div className="mt-2 grid grid-cols-5 gap-1.5">
            {LUMIA_COLORS.map((c) => {
              const selected = lumia && c.hex === current;
              return (
                <button
                  key={c.hex}
                  type="button"
                  aria-label={c.name}
                  title={c.name}
                  aria-pressed={selected}
                  onClick={() => pick(c.hex)}
                  className="aspect-square"
                  style={{
                    background: c.hex,
                    boxShadow: selected ? "0 0 0 2px var(--bn-tile), 0 0 0 4px var(--bn-fg)" : undefined,
                  }}
                />
              );
            })}
          </div>
          <label className="mt-3 flex cursor-pointer items-center justify-between text-xs text-bn-muted">
            Any other colour
            <input
              type="color"
              value={look.accent.toLowerCase()}
              onChange={(e) => pick(e.target.value)}
              className="h-8 w-14 cursor-pointer border border-bn-line bg-transparent p-0.5"
            />
          </label>
        </div>
      )}
    </div>
  );
}
