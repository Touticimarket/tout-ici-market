"use client";
import {useEffect,useState} from "react";
import {supabase} from "./supabaseClient";
import {loadVehicleCatalogue,type VehicleOption} from "./vehicleCatalogue";
import {norm,sameBrand} from "./vehicleSearchFilters";
import {utilityModelsByBrand,vehicleBrandSuggestions} from "./vehicleBrandSuggestions";

export const catalogueTypes:Record<string,string[]>={
 motos:[],utilitaires:["utilitaire","fourgon","camionnette"],"vans-amenages":["van-amenage","fourgon-amenage","van"],caravaning:["camping-car","caravane","cellule-camping","van-amenage","fourgon-amenage","van"],remorques:["remorque","remorque-bateau","remorque-moto","porte-voiture"],velos:["velo","vae","velo-route","vtt"],nautisme:["nautisme"]
};
type Model=VehicleOption&{attributs?:Record<string,unknown>};
type Brand=VehicleOption;
type RefModel={id:string;nom:string;marque_id:string;attributs?:Record<string,unknown>;ref_vehicules_marques?:{id:string;nom:string}|{id:string;nom:string}[]|null};
const cache=new Map<string,Promise<Model[]|Brand[]>>();
function cached<T extends Model[]>(key:string,fn:()=>Promise<T>):Promise<T>{
 const old=cache.get(key);if(old)return old as Promise<T>;
 const p=fn().catch(e=>{cache.delete(key);throw e});cache.set(key,p);return p;
}
async function pages<T>(get:(start:number,end:number)=>PromiseLike<{data:unknown;error:unknown}>):Promise<T[]>{
 const all:T[]=[];const step=500;for(let i=0;;i+=step){const {data,error}=await get(i,i+step-1);if(error)throw error;const rows=(data??[]) as T[];all.push(...rows);if(rows.length<step)return all;}
}
export function sortedNames(values:(string|null|undefined)[]):string[]{
 const unique=new Map<string,string>();for(const value of values){const v=value?.trim();if(v&&!unique.has(norm(v)))unique.set(norm(v),v);}
 return [...unique.values()].sort((a,b)=>a.localeCompare(b,"fr",{numeric:true,sensitivity:"base"}));
}
async function brandsFor(slug:string):Promise<Brand[]>{
 if(!Object.prototype.hasOwnProperty.call(catalogueTypes,slug))return [];
 if(slug==="motos")return cached("motos:brands",()=>loadVehicleCatalogue("moto","marque"));
 const types=catalogueTypes[slug];
 return cached(slug+":brands",async()=>{
 const rows=await pages<RefModel>((start,end)=>supabase.from("ref_vehicules_modeles").select("id,nom,marque_id,ref_vehicules_marques!inner(id,nom)").in("type_slug",types).order("id").range(start,end));
 const unique=new Map<string,Brand>();for(const r of rows){const b=Array.isArray(r.ref_vehicules_marques)?r.ref_vehicules_marques[0]:r.ref_vehicules_marques;if(b?.nom)unique.set(b.id,b);}
 return [...unique.values()];});
}
async function modelsFor(slug:string,brands:Brand[]):Promise<Model[]>{
 if(!brands.length)return [];
 const ids=brands.map(b=>b.id);
 if(slug==="motos")return cached("motos:models:"+ids.join(","),async()=>(await Promise.all(ids.map(id=>loadVehicleCatalogue("moto","modele",id)))).flat());
 return cached(slug+":models:"+ids.join(","),()=>pages<Model>((start,end)=>supabase.from("ref_vehicules_modeles").select("id,nom,attributs").in("type_slug",catalogueTypes[slug]).in("marque_id",ids).order("id").range(start,end)));
}
async function versionsFor(slug:string,models:Model[]):Promise<VehicleOption[]>{
 if(!models.length)return [];
 const ids=models.map(m=>m.id);
 if(slug==="motos")return cached("motos:versions:"+ids.join(","),async()=>(await Promise.all(ids.map(id=>loadVehicleCatalogue("moto","finition",id)))).flat());
 return cached(slug+":versions:"+ids.join(","),()=>pages<VehicleOption>((start,end)=>supabase.from("ref_vehicules_versions").select("id,nom").in("modele_id",ids).order("id").range(start,end)));
}
export function useVehicleOptions(slug:string,brand:string,model:string,version:string=""){
 const [brandRows,setBrandRows]=useState<Brand[]>([]),[modelRows,setModelRows]=useState<Model[]>([]),[versionRows,setVersionRows]=useState<VehicleOption[]>([]),[motors,setMotors]=useState<string[]>([]),[loading,setLoading]=useState(false),[error,setError]=useState("");
 const [retry,setRetry]=useState(0);
 useEffect(()=>{let active=true;setBrandRows([]);setError("");setLoading(true);brandsFor(slug).then(v=>{if(active)setBrandRows(v)}).catch(()=>{if(active)setError("Catalogue des marques temporairement indisponible. La saisie libre reste possible.")}).finally(()=>{if(active)setLoading(false)});return()=>{active=false}},[slug,retry]);
 useEffect(()=>{let active=true;setModelRows([]);const selected=brandRows.filter(b=>sameBrand(b.nom,brand));if(selected.length)modelsFor(slug,selected).then(v=>{if(active)setModelRows(v)}).catch(()=>{if(active)setError("Catalogue des modèles temporairement indisponible. La saisie libre reste possible.")});return()=>{active=false}},[slug,brandRows,brand,retry]);
 useEffect(()=>{let active=true;setVersionRows([]);const selected=modelRows.filter(m=>norm(m.nom)===norm(model));if(selected.length)versionsFor(slug,selected).then(v=>{if(active)setVersionRows(v)}).catch(()=>{if(active)setError("Catalogue des versions temporairement indisponible.")});return()=>{active=false}},[slug,modelRows,model,retry]);
 useEffect(()=>{let active=true;const selected=modelRows.filter(m=>norm(m.nom)===norm(model));const confirmed=selected.flatMap(m=>Array.isArray(m.attributs?.motorisations_confirmees)?(m.attributs!.motorisations_confirmees as unknown[]).filter((v):v is string=>typeof v==="string"):[]);setMotors(sortedNames(confirmed));
 if(slug==="motos"&&selected.length&&brand&&model){
  pages<RefModel>((start,end)=>supabase.from("ref_vehicules_modeles").select("id,nom,attributs,ref_vehicules_marques!inner(id,nom)").in("type_slug",["moto","moto-trail","moto-sportive","moto-custom","moto-electrique","moto-collection","scooter","maxi-scooter","cyclomoteur","quad","trois-roues"]).eq("nom",model).order("id").range(start,end)).then(rows=>{if(!active)return;const found=rows.filter(r=>{const b=Array.isArray(r.ref_vehicules_marques)?r.ref_vehicules_marques[0]:r.ref_vehicules_marques;return sameBrand(b?.nom,brand)&&norm(r.nom)===norm(model)}).flatMap(r=>Array.isArray(r.attributs?.motorisations_confirmees)?(r.attributs!.motorisations_confirmees as unknown[]).filter((v):v is string=>typeof v==="string"):[]);setMotors(sortedNames([...confirmed,...found]));}).catch(()=>{});
 }
 if(slug!=="motos"){const ids=versionRows.filter(v=>!version||norm(v.nom)===norm(version)).map(v=>v.id);if(ids.length)pages<{nom:string}>((start,end)=>supabase.from("ref_vehicules_motorisations").select("nom").in("version_id",ids).eq("statut_validation","verifie").order("id").range(start,end)).then(v=>{if(active)setMotors(sortedNames([...confirmed,...v.map(x=>x.nom)]))}).catch(()=>{});}
 return()=>{active=false}},[slug,modelRows,brand,model,versionRows,version]);
 const localModels=slug==="utilitaires"?Object.entries(utilityModelsByBrand).find(([name])=>sameBrand(name,brand))?.[1]??[]:[];
 return {marque:sortedNames([...brandRows.map(b=>b.nom),...(slug==="utilitaires"?vehicleBrandSuggestions.utilitaires:[])]),modele:sortedNames([...modelRows.map(m=>m.nom),...localModels]),finition:sortedNames(versionRows.map(v=>v.nom)),motorisation:motors,loading,error,retry:()=>setRetry(x=>x+1)};
}