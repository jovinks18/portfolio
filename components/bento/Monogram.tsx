/* eslint-disable @next/next/no-img-element */

/** Company logo on a light chip, or a letter monogram if no logo. */
export default function Monogram({
  name,
  logo,
  size = 40,
}: {
  name: string;
  logo?: string;
  size?: number;
}) {
  return (
    <span
      className="grid shrink-0 place-items-center overflow-hidden rounded-xl border border-bn-line bg-white"
      style={{ width: size, height: size }}
    >
      {logo ? (
        // Vector marks sit inset on white; raster logos (app icons) fill the square.
        <img
          src={logo}
          alt=""
          className={
            logo.endsWith(".svg") ? "h-[70%] w-[70%] object-contain" : "h-full w-full object-cover"
          }
        />
      ) : (
        <span className="font-display text-[0.95em] font-semibold text-zinc-900" aria-hidden>
          {name.charAt(0)}
        </span>
      )}
    </span>
  );
}
