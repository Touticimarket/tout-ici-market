import {getDepotCategory} from "../deposer/categories";
import {proCategories} from "./proCatalog";
export const directoryCategories=proCategories.map(([id,label])=>({id,label,subs:id==="automobile"?["Voitures","Motos & Scooters","Utilitaires","Camions","Camping-cars","Caravanes","Vans aménagés","Remorques","Vélos et trottinettes","Autres véhicules","Équipements","Pièces & accessoires","Services mécaniques"]:Array.from(new Set(getDepotCategory(id)?.sousCategories??(id==="bons-plans"?["Codes promos","Offres","Promos exclusives","Bonnes affaires","Lots","Déstockage"]:[])))}));
export function directoryCode(category:string,sub:string){return sub?category+"|"+sub:category}
export function normalizeDirectoryCodes(codes:string[]){const result=new Set<string>();for(const code of codes){const [id,sub]=code.split("|");const cat=directoryCategories.find(x=>x.id===id);if(!cat||sub&&!cat.subs.includes(sub))continue;result.add(id);if(sub)result.add(directoryCode(id,sub));}return [...result]}
export function directoryLabel(id:string){return directoryCategories.find(x=>x.id===id)?.label??id}
