export function acceptsPropertyTour(category: string, subcategory: string): boolean {
 return category === "immobilier" || (category === "loisirs-voyages" && ["Location saisonnière", "Vacances & Locations"].includes(subcategory));
}

export function propertyTourUrl(value: unknown): string | null {
 if (typeof value !== "string" || value.length > 2000) return null;
 try {
  const url = new URL(value.trim());
  return url.protocol === "https:" && !url.username && !url.password ? url.href : null;
 } catch {
  return null;
 }
}
