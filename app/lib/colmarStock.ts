import colmarCatalog from "./colmarCatalog.json";

export const colmarStock = colmarCatalog;
export const colmarShowroomHref = "/demonstration/concessionnaires/seat-skoda-cupra-colmar";
export const colmarSource = "https://www.passionautomobiles.fr/fr/4/1346/alliance-68-colmar";
export const colmarPhone = "+33389219970";
export const colmarAddress = "9 rue de Vienne, 68180 Horbourg-Wihr";

export const colmarReference = (id: string) => colmarStock.find(vehicle => vehicle.id === id);
