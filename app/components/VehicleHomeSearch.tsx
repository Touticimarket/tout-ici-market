"use client";
import {useEffect,useState} from "react";
import VehicleQuickSearch from "./VehicleQuickSearch";
import {vehicleColors} from "../lib/vehicleColors";
import VehicleCatalogueField from "./VehicleCatalogueField";
import BrandAutocomplete from "./BrandAutocomplete";
import {useVehicleOptions} from "../lib/useVehicleOptions";
import {loadVehicleCatalogue,type VehicleOption} from "../lib/vehicleCatalogue";
import {configs} from "../lib/vehicleSearchFilters";
import {SEARCH_RADIUS_OPTIONS} from "../lib/searchRadius";
import CommuneSelect,{type CommuneOption} from "./CommuneSelect";
const categories=[["voitures","Voitures"],["motos","Motos & Scooters"],["caravaning","Caravaning & Camping-car"],["vans-amenages","Vans aménagés"],["utilitaires","Utilitaires"],["camions","Camions"],["remorques","Remorques"],["velos","Vélos"],["nautisme","Nautisme"],["autres-vehicules","Autres véhicules"]];
export default function VehicleHomeSearch(){
 const [slug,setSlug]=useState("voitures"),[brand,setBrand]=useState(""),[model,setModel]=useState(""),[f,setF]=useState<Record<string,string>>({}),[radius,setRadius]=useState("france"),[commune,setCommune]=useState<CommuneOption|null>(null);
 const [brands,setBrands]=useState<VehicleOption[]>([]),[models,setModels]=useState<VehicleOption[]>([]),[error,setError]=useState("");
 const dedicated=Object.prototype.hasOwnProperty.call(configs,slug);
 const catalogue=useVehicleOptions(dedicated?slug:"",brand,model);
 useEffect(()=>{let active=true;setBrands([]);setError("");if(!dedicated)loadVehicleCatalogue("auto","marque").then(v=>{if(active)setBrands(v)}).catch(()=>{if(active)setError("Catalogue temporairement indisponible.")});return()=>{active=false}},[dedicated]);
 useEffect(()=>{let active=true;setModels([]);if(!dedicated&&brand)loadVehicleCatalogue("auto","modele",brand).then(v=>{if(active)setModels(v)}).catch(()=>{if(active)setError("Modèles temporairement indisponibles.")});return()=>{active=false}},[dedicated,brand]);
 const field=(k:string,v:string)=>setF(old=>({...old,[k]:v}));
 const change=(v:string)=>{setSlug(v);setBrand("");setModel("");setF({});setRadius("france");setCommune(null)};
 const reset=()=>{setBrand("");setModel("");setF({});setRadius("france");setCommune(null)};
 const search=()=>{if(radius!=="france"&&!commune)return;const filters={...f,marque:brand,modele:model};const payload=dedicated?{filters,radius,commune}:{marqueId:brand,modeleId:model,prixMin:f.prixMin||"",prixMax:f.prixMax||"",anneeMin:f.anneeMin||"",anneeMax:f.anneeMax||"",kmMin:f.kilometrageMin||"",kmMax:f.kilometrageMax||"",ville:f.ville||"",couleur:f.couleur||"",rayon:radius,commune};window.location.assign("/automobile/"+slug+"?f="+encodeURIComponent(JSON.stringify(payload)))};
 const range=(key:string,label:string)=><div className="tim-quick-field"><label>{label}</label><div className="tim-quick-range"><input type="number" min="0" aria-label={label+" minimum"} placeholder="De" value={f[key+"Min"]||""} onChange={e=>field(key+"Min",e.target.value)}/><input type="number" min="0" aria-label={label+" maximum"} placeholder="À" value={f[key+"Max"]||""} onChange={e=>field(key+"Max",e.target.value)}/></div></div>;
 return <VehicleQuickSearch onSearch={search} onReset={reset} notice={error||catalogue.error||(radius!=="france"&&!commune?"Choisissez une commune pour appliquer le rayon.":null)}>
 <label>Catégorie<select value={slug} onChange={e=>change(e.target.value)}>{categories.map(([id,label])=><option key={id} value={id}>{label}</option>)}</select></label>
 <div className="tim-quick-field"><label>Marque</label>{dedicated?<VehicleCatalogueField searchable key={slug} value={brand} options={catalogue.marque} onChange={v=>{setBrand(v);setModel("")}} placeholder="Toutes les marques"/>:<BrandAutocomplete brands={brands} value={brand} onChange={v=>{setBrand(v);setModel("")}} label="Marque" allLabel="Toutes les marques" placeholder="Choisir une marque"/>}</div>
 <div className="tim-quick-field"><label>Modèle</label>{dedicated?<VehicleCatalogueField key={slug+":"+brand} value={model} options={catalogue.modele} onChange={setModel} placeholder="Tous les modèles" disabled={!brand}/>:<BrandAutocomplete brands={models} value={model} onChange={setModel} label="Modèle" allLabel="Tous les modèles" placeholder="Choisir un modèle" disabled={!brand}/>}</div>
 <label>Couleur<select value={f.couleur||""} onChange={e=>field("couleur",e.target.value)}><option value="">Toutes les couleurs</option>{vehicleColors.map(color=><option key={color}>{color}</option>)}</select></label>
 {range("prix","Prix (€)")}{(!dedicated||configs[slug].fields.some(x=>x.key==="annee"))&&range("annee","Année")}{(!dedicated||configs[slug].fields.some(x=>x.key==="kilometrage"))&&range("kilometrage","Kilométrage (km)")}
 <div className="tim-quick-field"><label>Localisation / rayon<select value={radius} onChange={e=>{setRadius(e.target.value);field("ville","");setCommune(null)}}>{SEARCH_RADIUS_OPTIONS.map(o=><option key={o.value} value={o.value}>{o.label}</option>)}</select></label>{radius==="france"?<input aria-label="Ville ou code postal" placeholder="Ville ou code postal" value={f.ville||""} onChange={e=>field("ville",e.target.value)}/>:<CommuneSelect value={commune} onChange={setCommune}/>}</div>
 </VehicleQuickSearch>;
}