import generatedGalleries from "./specimenGalleries.json";

type Gallery = {src: string; columns: number; rows: number; row: number; aspectRatio?: string};
const generated: Record<string, Gallery> = generatedGalleries;
const originalIllustrations = new Set([
  "specimen-1", "specimen-2", "specimen-3",
  "specimen-4", "specimen-5", "specimen-6",
  "specimen-7", "specimen-8", "specimen-9",
]);

export const specimenViews = [
  "Vue de trois quarts avant", "Vue de trois quarts arrière", "Vue de profil",
  "Poste de conduite", "Sièges avant",
];

export function specimenIllustration(id: string): Gallery | null {
  if (originalIllustrations.has(id)) {
    return {src: `/specimen-auto/${id}.webp`, columns: 3, rows: 2, row: 0};
  }
  return generated[id] ?? null;
}

export function specimenVisual(id: string) {
  return specimenIllustration(id)?.src ?? null;
}

export function specimenIllustrationStyle(id: string, index: number) {
  const gallery = specimenIllustration(id);
  if (!gallery) return {};
  const column = index % gallery.columns;
  const row = gallery.row + Math.floor(index / gallery.columns);
  const x = gallery.columns > 1 ? 100 * column / (gallery.columns - 1) : 0;
  const y = gallery.rows > 1 ? 100 * row / (gallery.rows - 1) : 0;
  return {
    aspectRatio: gallery.aspectRatio ?? "4 / 3",
    backgroundImage: `url("${gallery.src}")`,
    backgroundSize: `${gallery.columns * 100}% ${gallery.rows * 100}%`,
    backgroundPosition: `${x}% ${y}%`,
  };
}
