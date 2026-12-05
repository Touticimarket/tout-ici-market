import {colmarStock} from "./colmarStock";

import referenceSpecimens from "./referenceSpecimens.json";
export const autoSpecimens = [...referenceSpecimens, ...colmarStock.map(vehicle => ({
  g: "Passion Automobiles", city: "Horbourg-Wihr", shop: "SEAT / Škoda / CUPRA Colmar", url: vehicle.source,
  title: vehicle.title, price: vehicle.price, details: vehicle.summary, id: vehicle.id,
  marque: vehicle.brand, modele: vehicle.model, finition: vehicle.trim,
  annee: vehicle.year, kilometrage: vehicle.km, carburant: vehicle.fuel, boite: vehicle.gearbox,
}))];
export const specimenPrefix="specimen-";
export const specimenHref=(id:string)=>"/demonstration/alsace/groupes-auto/"+id;

export const specimenGroups=[{slug:"passion-automobiles",name:"Passion Automobiles",website:"https://www.passionautomobiles.fr/",label:"Passion Automobiles · réseau Alliance 68"},{slug:"grand-est-automobiles",name:"Grand Est Automobiles",website:"https://grand-est-automobiles.fr/",label:"Grand Est Automobiles"},{slug:"hess-automobile",name:"HESS Automobile",website:"https://www.hessautomobile.com/",label:"HESS Automobile"},{slug:"espace-3000",name:"Espace 3000",website:"https://www.espace3000.fr/",label:"Espace 3000"},{slug:"theobald",name:"Théobald",website:"https://theobald-groupe.com/",label:"Groupe Théobald"},{slug:"kroely",name:"Kroely",website:"https://www.mercedes-kroely.fr/",label:"Groupe Kroely"}] as const;
export const specimenGroupHref=(name:string)=>"/demonstration/concessionnaires/"+(specimenGroups.find(g=>g.name===name)?.slug||"");
export type AutoSpecimen=(typeof autoSpecimens)[number];
