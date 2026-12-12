import DottedMap from "dotted-map";
import type { Place } from "@/data/portfolioData";

/**
 * Builds a dotted world map at build time (server only) and returns:
 *  - `path`: every land dot as one compact SVG path (round-capped zero-length
 *    segments), so the page ships a few KB instead of thousands of <circle>s.
 *  - `pins`: each place's position as a percentage of the map's width/height.
 */
export function buildWorldMap(places: Place[]) {
  const map = new DottedMap({
    height: 64,
    grid: "diagonal",
    region: { lat: { min: -38, max: 66 }, lng: { min: -135, max: 152 } },
  });

  const { width, height } = map.image;
  const path = map
    .getPoints()
    .map((p) => `M${+p.x.toFixed(2)} ${+p.y.toFixed(2)}h0`)
    .join("");

  const pins = places.map((place) => {
    const [lat, lng] = place.location;
    const pin = map.getPin({ lat, lng });
    return {
      name: place.name,
      left: ((pin?.x ?? 0) / width) * 100,
      top: ((pin?.y ?? 0) / height) * 100,
    };
  });

  return { width, height, path, pins };
}
