import {useEffect,useMemo,useState} from "react";
import {supabase} from "./supabaseClient";

const suggestions:Record<string,string[]>={
 nautisme:["Bénéteau","Bombard","Brig","Dufour","Fountaine Pajot","Honda","Jeanneau","Quicksilver","Suzuki","Yamaha","Zodiac"],
 "materiel-pro":["Bosch","Bobcat","Caterpillar","DeWalt","Facom","Hilti","John Deere","Kubota","Makita","Manitou","Milwaukee","Yanmar"],
 "maison-bricolage-jardin":["AEG","Beko","Black+Decker","Bosch","DeWalt","Dyson","Electrolux","IKEA","Kärcher","Makita","Miele","Philips","Rowenta","Siemens","Stihl","Tefal","Whirlpool"],
 "tv-telephonie-informatique":["Acer","Apple","Asus","Bose","Canon","Dell","Google","HP","Huawei","JBL","Lenovo","LG","Logitech","Microsoft","Nintendo","Panasonic","Philips","Samsung","Sony","Xiaomi"],
 "loisirs-voyages":["Adidas","Atomic","Babolat","Canon","Casio","Decathlon","Fender","Garmin","Gibson","GoPro","Head","LEGO","Roland","Rossignol","Salomon","Wilson","Yamaha"],
 "mode-famille":["Adidas","Benetton","Birkenstock","BOSS","Chicco","Converse","H&M","Lacoste","LEGO","Levi’s","Mattel","Nike","Petit Bateau","Playmobil","Puma","Sézane","Uniqlo","Vertbaudet","Zara"],
 animaux:["Ferplast","JBL","Kong","Trixie","Zolux"],
};

export const marketplaceBrandKey=(value:string)=>value.normalize("NFD").replace(/\p{Diacritic}/gu,"").toLocaleLowerCase("fr").trim();
function categoryBrands(slug:string){
 if(slug==="bons-plans"||slug==="autres")return [...new Set(Object.values(suggestions).flat())];
 return suggestions[slug==="famille"||slug==="mode-accessoires"?"mode-famille":slug]??[];
}

export function useMarketplaceBrands(slug:string, enabled:boolean){
 const [record,setRecord]=useState<{slug:string;names:string[]} | null>(null);
 useEffect(()=>{
  if(!enabled)return;
  let current=true;
  async function load(){
   const names=new Set<string>();
   const pageSize=500;
   for(let start=0;;start+=pageSize){
    let query=supabase.from("annonces_marketplace").select("marque:caracteristiques->>marque").eq("statut","publiee").not("caracteristiques->>marque","is",null);
    query=slug==="mode-famille"?query.in("categorie",["mode-famille","mode-accessoires","famille"]):query.eq("categorie",slug);
    const {data,error}=await query.order("id").range(start,start+pageSize-1);
    if(!current||error)return;
    for(const row of data??[]){if(typeof row.marque==="string"&&row.marque.trim())names.add(row.marque);}
    if((data?.length??0)<pageSize)break;
   }
   if(current)setRecord({slug,names:[...names]});
  }
  void load();return()=>{current=false;};
 },[enabled,slug]);
 return useMemo(()=>{
  const names=record?.slug===slug?record.names:[];
  const variants=new Map<string,string[]>();
  const options=new Map<string,string>();
  for(const name of names){const id=marketplaceBrandKey(name);variants.set(id,[...(variants.get(id)??[]),name]);options.set(id,name.trim());}
  for(const name of categoryBrands(slug)){const id=marketplaceBrandKey(name);if(!options.has(id))options.set(id,name);}
  return {variants,options:[...options].map(([id,nom])=>({id,nom})).sort((a,b)=>a.nom.localeCompare(b.nom,"fr",{sensitivity:"base"}))};
 },[record,slug]);
}
