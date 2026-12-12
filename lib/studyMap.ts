import DottedMap from "dotted-map";
import type { StudyStop } from "@/data/portfolioData";

/**
 * Builds the dotted map behind /education at build time (server only).
 * The region is cropped to the latitude band that holds every stop (India,
 * Europe, Korea, California) so the path stays small. Returns the land dots as one
 * SVG path, a path per stop with only that stop's countries (same grid, so
 * the dots line up), and each city's position in map units.
 */
export function buildStudyMap(stops: StudyStop[]) {
  const options = {
    height: 60,
    grid: "diagonal" as const,
    // Full longitude range, so the map can be tiled side by side and the
    // route can cross the Pacific.
    region: { lat: { min: 2, max: 62 }, lng: { min: -180, max: 180 } },
  };
  const toPath = (map: DottedMap) =>
    map
      .getPoints()
      .map((p) => `M${+p.x.toFixed(2)} ${+p.y.toFixed(2)}h0`)
      .join("");

  const world = new DottedMap(options);
  const { width, height } = world.image;

  return {
    width,
    height,
    path: toPath(world),
    stops: stops.map((stop) => ({
      countries: toPath(new DottedMap({ ...options, countries: stop.countries })),
      cities: stop.cities.map((city) => {
        const pin = world.getPin({ lat: city.location[0], lng: city.location[1] });
        return { name: city.name, x: pin?.x ?? 0, y: pin?.y ?? 0 };
      }),
    })),
  };
}

export type StudyMapData = ReturnType<typeof buildStudyMap>;
