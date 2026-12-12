/* The "Lumia" look, on by default: flat, square, single-colour tiles in the style
   of Windows Phone. The visitor's choice is kept in localStorage and applied
   as attributes and CSS variables on <html>; the styling itself is in
   globals.css under `html[data-skin="lumia"]`. */

export type Skin = "classic" | "lumia";
export type Look = { skin: Skin; accent: string };

export const STORAGE_KEY = "look";
export const DEFAULT_LOOK: Look = { skin: "lumia", accent: "#0050EF" };

export const LUMIA_COLORS = [
  { name: "Lime", hex: "#A4C400" },
  { name: "Green", hex: "#60A917" },
  { name: "Emerald", hex: "#008A00" },
  { name: "Teal", hex: "#00ABA9" },
  { name: "Cyan", hex: "#1BA1E2" },
  { name: "Cobalt", hex: "#0050EF" },
  { name: "Indigo", hex: "#6A00FF" },
  { name: "Violet", hex: "#AA00FF" },
  { name: "Pink", hex: "#F472D0" },
  { name: "Magenta", hex: "#D80073" },
  { name: "Crimson", hex: "#A20025" },
  { name: "Red", hex: "#E51400" },
  { name: "Orange", hex: "#FA6800" },
  { name: "Amber", hex: "#F0A30A" },
  { name: "Yellow", hex: "#E3C800" },
  { name: "Brown", hex: "#825A2C" },
  { name: "Olive", hex: "#6D8764" },
  { name: "Steel", hex: "#647687" },
  { name: "Mauve", hex: "#76608A" },
  { name: "Taupe", hex: "#87794E" },
] as const;

/** White text where it is readable (4.5:1), otherwise black. */
export function textOn(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return 1.05 / (luminance + 0.05) >= 4.5 ? "#ffffff" : "#000000";
}

export function readLook(): Look {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (saved && /^#[0-9a-f]{6}$/i.test(saved.accent)) {
      return { skin: saved.skin === "lumia" ? "lumia" : "classic", accent: saved.accent };
    }
  } catch {
    // Storage blocked or unreadable: use the default look.
  }
  return DEFAULT_LOOK;
}

export function applyLook({ skin, accent }: Look) {
  const on = textOn(accent);
  const root = document.documentElement;
  root.dataset.skin = skin;
  root.style.setProperty("--lumia-accent", accent);
  root.style.setProperty("--lumia-on", on);
  root.style.setProperty("--lumia-off", on === "#ffffff" ? "#000000" : "#ffffff");
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ skin, accent, on }));
  } catch {
    // The look still applies to this page; it just isn't remembered.
  }
}

/** Inline CSS variables for the default look, rendered on <html> by the server. */
export const DEFAULT_LOOK_STYLE = {
  "--lumia-accent": DEFAULT_LOOK.accent,
  "--lumia-on": textOn(DEFAULT_LOOK.accent),
  "--lumia-off": textOn(DEFAULT_LOOK.accent) === "#ffffff" ? "#000000" : "#ffffff",
} as Record<string, string>;

/** Runs inline before first paint so a saved look doesn't flash in late. */
export const LOOK_SCRIPT = `try{var l=JSON.parse(localStorage.getItem("${STORAGE_KEY}")),h=/^#[0-9a-f]{6}$/i,d=document.documentElement;if(l&&h.test(l.accent)&&h.test(l.on)){d.dataset.skin=l.skin==="lumia"?"lumia":"classic";d.style.setProperty("--lumia-accent",l.accent);d.style.setProperty("--lumia-on",l.on);d.style.setProperty("--lumia-off",l.on==="#ffffff"?"#000000":"#ffffff")}}catch(e){}`;
