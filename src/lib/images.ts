/**
 * All site photos live in src/assets/images/*.webp and are loaded once here.
 * Usage: img("home-hero") → hashed URL; imgSize("home-hero") → intrinsic width/height.
 */
const modules = import.meta.glob<string>("../assets/images/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

const urls: Record<string, string> = {};
for (const [path, url] of Object.entries(modules)) {
  const key = path
    .split("/")
    .pop()!
    .replace(/\.webp$/, "");
  urls[key] = url;
}

/** Intrinsic dimensions, used for width/height attributes (prevents layout shift). */
const sizes = {
  "exp-breakfast": [1250, 835],
  "exp-excursions": [1250, 835],
  "exp-transfer": [1250, 835],
  "fes-alley": [918, 1142],
  "fes-attarine": [895, 1124],
  "fes-boujloud": [894, 1124],
  "fes-hero": [2400, 1018],
  "fes-nejjarine": [917, 1141],
  "fes-seffarine": [894, 1123],
  "fes-tanneries": [895, 1123],
  "home-booking-cta": [2400, 1340],
  "home-exp-cooking": [912, 1135],
  "home-exp-hammam": [912, 1135],
  "home-exp-medina": [912, 1135],
  "home-exp-table": [912, 1135],
  "home-hero": [2400, 1340],
  "home-intro-arch": [917, 1141],
  "home-library": [2400, 1340],
  "home-rooftop-sunset": [2400, 1018],
  "riad-craft-cedar": [1007, 1007],
  "riad-craft-gebs": [1007, 1008],
  "riad-craft-tadelakt": [1008, 1008],
  "riad-craft-zellige": [1008, 1007],
  "riad-hero": [2400, 1340],
  "riad-quaraouiyine": [917, 1141],
  "riad-restoration": [917, 1141],
  "room-andalous-1": [1258, 840],
  "room-andalous-2": [915, 1138],
  "room-andalous-3": [917, 1140],
  "room-arz-1": [1239, 823],
  "room-arz-2": [915, 1138],
  "room-arz-3": [919, 1142],
  "room-fatima-1": [1258, 841],
  "room-fatima-2": [1239, 822],
  "room-fatima-3": [917, 1141],
  "room-mariam-1": [1256, 841],
  "room-mariam-2": [915, 1138],
  "room-mariam-3": [916, 1141],
  "room-nour-1": [1256, 840],
  "room-nour-2": [1250, 835],
  "room-nour-3": [916, 1140],
  "room-yaqout-1": [1239, 822],
  "room-yaqout-2": [1856, 2304],
  "room-yaqout-3": [919, 1142],
  "room-zellige-1": [1239, 823],
  "room-zellige-2": [915, 1138],
  "room-zellige-3": [918, 1142],
} as const satisfies Record<string, readonly [number, number]>;

export type ImageKey = keyof typeof sizes;

export function img(key: ImageKey): string {
  return urls[key] ?? "";
}

export function imgSize(key: ImageKey): { width: number; height: number } {
  const [width, height] = sizes[key];
  return { width, height };
}

export function roomImage(slug: string, n: 1 | 2 | 3): ImageKey {
  return `room-${slug}-${n}` as ImageKey;
}
