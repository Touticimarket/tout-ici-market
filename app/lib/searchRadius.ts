/** Choix de distance communs aux rubriques de TOUT ICI ANNONCES. */
export const SEARCH_RADIUS_OPTIONS = [
  {value:"1",label:"1 km"},
  {value:"5",label:"5 km"},
  {value:"10",label:"10 km"},
  {value:"20",label:"20 km"},
  {value:"50",label:"50 km"},
  {value:"100",label:"100 km"},
  {value:"150",label:"150 km"},
  {value:"200",label:"200 km"},
  {value:"france",label:"Toute la France"},
] as const;
export type SearchRadius = typeof SEARCH_RADIUS_OPTIONS[number]["value"];
/** Distance à vol d'oiseau entre deux coordonnées en degrés (Haversine). */
export function distanceKm(lat1:number,lon1:number,lat2:number,lon2:number):number {
  const rad=Math.PI/180;
  const dLat=(lat2-lat1)*rad;
  const dLon=(lon2-lon1)*rad;
  const h=Math.sin(dLat/2)**2+Math.cos(lat1*rad)*Math.cos(lat2*rad)*Math.sin(dLon/2)**2;
  return 6371*2*Math.asin(Math.min(1,Math.sqrt(h)));
}
