import iffland from "./ifflandUtilitaires.json";
import data from "./regionalVehicles.json";

export const regionalCategories = {
  motos: "Motos, scooters et quads",
  utilitaires: "Utilitaires",
  camions: "Camions",
  velos: "Vélos et trottinettes",
} as const;

type Category = keyof typeof regionalCategories;
export type RegionalVehicle = {
  id: string;
  category: Category;
  title: string;
  brand: string;
  model: string;
  price: number | null;
  year: number | null;
  km: number | null;
  city: string;
  postalCode: string;
  seller: string;
  address: string;
  phone?: string;
  source: string;
  sellerHref: string;
  photos: string[];
  specs: Record<string, string>;
  equipment: string[];
};

export const regionalCheckedOn = data.checkedOn;
export const regionalVehicles = [...iffland,...data.vehicles] as RegionalVehicle[];
export const regionalVehicleHref = (id: string) => `/demonstration/est/vehicules/${id}`;
export const isRegionalVehicle = (id: string) => id.startsWith("regional-");
