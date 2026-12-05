import {autoSpecimens, specimenGroups} from "./autoSpecimens";
import {colmarAddress, colmarPhone, colmarSource} from "./colmarStock";

export const showroomIndexHref = "/demonstration/concessionnaires";

const contacts = {
  "passion-automobiles": {
    name: "Passion Occasions Sausheim", address: "3 rue de l’Europe, 68390 Sausheim",
    phone: "03 89 31 23 11", source: "https://www.passionautomobiles.fr/fr/concessions",
    hours: "Lun.–ven. 9 h–12 h et 14 h–19 h · sam. 9 h–12 h et 14 h–18 h",
  },
  "grand-est-automobiles": {
    name: "Volkswagen Strasbourg Nord", address: "7 rue Émile Mathis, 67800 Bischheim",
    phone: "03 90 20 85 50", source: "https://volkswagen-strasbourg-nord.fr/contactez-nous/",
  },
  "hess-automobile": {
    name: "Hyundai Mulhouse", address: "21 rue de Thann, 68200 Mulhouse",
    phone: "03 68 30 99 28", source: "https://www.hessautomobile.com/nos-concessions/94-concession-hyundai-a-mulhouse-vehicules-neufs-et-d-occasion",
  },
  "espace-3000": {
    name: "Espace 3000 Colmar", address: "1 rue Jean-Michel Haussmann, 68000 Colmar",
    phone: "03 89 24 76 00", source: "https://www.espace3000.fr/concession/espace-3000-colmar/",
    hours: "Lun.–ven. 8 h 30–12 h et 14 h–19 h · sam. 9 h–12 h et 14 h–18 h",
  },
  theobald: {
    name: "Hyundai Nancy à Laxou", address: "6 rue du Saintois, 54520 Laxou",
    phone: "03 83 98 32 32", source: "https://theobald-groupe.com/index.php/contact-hyundai/nous-contacter-hyundai",
    hours: "Lun.–ven. 9 h–12 h et 14 h–19 h · sam. 9 h–12 h et 14 h–18 h",
  },
  kroely: {
    name: "Mercedes-Benz Kroely Metz", address: "94A boulevard Solidarité, 57070 Metz",
    phone: "03 87 31 85 85", source: "https://www.mercedes-kroely.fr/concessions/metz",
    hours: "Lun.–ven. 8 h–19 h · sam. 9 h–18 h",
  },
  "seat-skoda-cupra-colmar": {
    name: "SEAT, Škoda et CUPRA Colmar", address: colmarAddress,
    phone: "03 89 21 99 70", dial: colmarPhone, source: colmarSource,
    hours: "Lun.–ven. 8 h–12 h et 14 h–19 h · sam. 9 h–12 h et 14 h–18 h",
  },
} satisfies Record<string, ShowroomContact>;

export type ShowroomContact = {
  name: string;
  address: string;
  phone: string;
  dial?: string;
  source: string;
  hours?: string;
};

type ShowroomDefinition = {
  slug: keyof typeof contacts;
  group: string;
  title: string;
  website: string;
  dealership?: string;
};

export const showrooms: ShowroomDefinition[] = [
  ...specimenGroups.map(group => ({slug: group.slug, group: group.name, title: group.label, website: group.website})),
  {slug: "seat-skoda-cupra-colmar", group: "Passion Automobiles", title: "SEAT, Škoda et CUPRA Colmar", website: colmarSource, dealership: "SEAT / Škoda / CUPRA Colmar"},
];

export function showroomDetails(showroom: ShowroomDefinition) {
  const contact: ShowroomContact = contacts[showroom.slug];
  const records = autoSpecimens.filter(record => record.g === showroom.group && (!showroom.dealership || record.shop === showroom.dealership));
  return {contact, records};
}
