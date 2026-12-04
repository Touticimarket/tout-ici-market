const illustratedSpecimens = new Set([
  "specimen-1", "specimen-2", "specimen-3",
  "specimen-4", "specimen-5", "specimen-6",
  "specimen-7", "specimen-8", "specimen-9",
]);

export const specimenViews = [
  "Vue de trois quarts avant", "Vue de trois quarts arrière", "Vue de profil",
  "Poste de conduite", "Sièges avant",
];

export function specimenVisual(id: string) {
  return illustratedSpecimens.has(id) ? `/specimen-auto/${id}.webp` : null;
}
