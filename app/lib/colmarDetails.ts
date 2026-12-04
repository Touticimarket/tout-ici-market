import {colmarReference} from "./colmarStock";
import seat from "./colmarDetails-seat.json";
import skoda from "./colmarDetails-skoda.json";
import cupra from "./colmarDetails-cupra.json";

type ColmarDetail = {specs: Record<string, string>; equipment: string[]; photoIds: number[]; warranty: string};
const details: Record<string, ColmarDetail> = {...seat, ...skoda, ...cupra};

export function colmarDetail(id: string) {
  const vehicle = colmarReference(id);
  const detail = details[id];
  if (!vehicle || !detail) return null;
  const slug = vehicle.source.split("/").at(-1)?.replace(/^\d+-/, "").replace(/\.html$/, "");
  const photos = detail.photoIds.map(photo => `https://www.passionautomobiles.fr/${photo}-large_default/${slug}.jpg`);
  if (photos[0] !== vehicle.cover) photos[0] = vehicle.cover;
  return {...vehicle, ...detail, photos};
}
