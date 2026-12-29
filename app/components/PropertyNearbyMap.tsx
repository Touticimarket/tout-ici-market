"use client";
import {useEffect,useMemo,useRef,useState} from "react";
import type {Map as LeafletMap,Marker} from "leaflet";
import {nearbyCategories,nearbyFormat,nearbyRadius,type NearbyCategory,type NearbyPlace} from "../lib/nearby";
type Point={lat:number;lon:number;label:string;kind:string};
type Filter=NearbyCategory|"all";
export default function PropertyNearbyMap({point,expanded,fallbackSrc,locality}:{point:Point;expanded:boolean;fallbackSrc:string;locality:string}){
 const {lat,lon,label,kind}=point;
 const [items,setItems]=useState<NearbyPlace[]>([]),[loading,setLoading]=useState(true),[error,setError]=useState(""),[filter,setFilter]=useState<Filter>("all"),[retry,setRetry]=useState(0),[mapFailed,setMapFailed]=useState(false),[tileError,setTileError]=useState(false),[source,setSource]=useState(""),[partial,setPartial]=useState(false);
 const host=useRef<HTMLDivElement>(null),map=useRef<LeafletMap|null>(null),markers=useRef(new Map<string,Marker>());
 const visible=useMemo(()=>filter==="all"?items:items.filter(x=>x.categories.includes(filter)),[items,filter]);
 useEffect(()=>{
  let active=true;const controller=new AbortController();
  setItems([]);setLoading(true);setError("");setFilter("all");setSource("");setPartial(false);
  fetch("/api/property-nearby?"+new URLSearchParams({lat:String(lat),lon:String(lon)}),{signal:controller.signal})
   .then(async r=>{const data=await r.json();if(!r.ok||!Array.isArray(data.items))throw Error(data.error||"Services indisponibles");return data as {items:NearbyPlace[];source?:string;partial?:boolean};})
   .then(results=>{if(active){setItems(results.items);setSource(results.source||"");setPartial(!!results.partial);}})
   .catch(()=>{if(active)setError("Les services à proximité sont momentanément indisponibles.");})
   .finally(()=>{if(active)setLoading(false);});
  return()=>{active=false;controller.abort();};
 },[lat,lon,retry]);
 useEffect(()=>{
  let active=true;let instance:LeafletMap|null=null;
  setMapFailed(false);setTileError(false);
  import("leaflet").then(L=>{
   if(!active||!host.current)return;
   instance=L.map(host.current,{scrollWheelZoom:false}).setView([lat,lon],13);
   map.current=instance;
   const tiles=L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'});
   tiles.on("tileerror",()=>{if(active)setTileError(true);});tiles.on("load",()=>{if(active)setTileError(false);});tiles.addTo(instance);
   const pin=L.divIcon({className:"tim-nearby-origin",html:"<span>●</span>",iconSize:[32,32],iconAnchor:[16,16]});
   const origin=L.marker([lat,lon],{icon:pin,title:label,zIndexOffset:1000}).addTo(instance);
   const originLabel=document.createElement("strong");originLabel.textContent=label;origin.bindPopup(originLabel);
   const coords:[number,number][]=[[lat,lon]];
   markers.current.clear();
   for(const place of visible){
    const category=nearbyCategories.find(c=>c.id===(filter==="all"?place.categories[0]:filter));
    if(!category)continue;
    const icon=L.divIcon({className:"tim-nearby-icon",html:'<span style="background:'+category.color+'">'+category.short+"</span>",iconSize:[28,28],iconAnchor:[14,14]});
    const marker=L.marker([place.lat,place.lon],{icon,title:place.name,alt:place.name}).addTo(instance);
    const popup=document.createElement("div"),name=document.createElement("strong"),distance=document.createElement("p");
    name.textContent=place.name;distance.textContent=nearbyFormat(place.meters)+" à vol d’oiseau";
    popup.append(name,distance);marker.bindPopup(popup);
    markers.current.set(place.id,marker);coords.push([place.lat,place.lon]);
   }
   if(coords.length>1)instance.fitBounds(coords,{padding:[28,28],maxZoom:15});
   instance.invalidateSize();
  }).catch(()=>{if(active){instance?.remove();instance=null;map.current=null;setMapFailed(true);}});
  return()=>{active=false;instance?.remove();map.current=null;markers.current.clear();};
 },[lat,lon,label,visible,filter]);
 useEffect(()=>{const frame=requestAnimationFrame(()=>map.current?.invalidateSize());return()=>cancelAnimationFrame(frame);},[expanded]);
 const selectPlace=(place:NearbyPlace)=>{map.current?.setView([place.lat,place.lon],16);markers.current.get(place.id)?.openPopup();host.current?.scrollIntoView({block:"nearest",behavior:"smooth"});};
 const sourceLink=(category:string)=>"https://www.openstreetmap.org/search?query="+encodeURIComponent(category+" "+locality.replace(/·/g," "));
 return <div className="tim-nearby"><link rel="stylesheet" href="/vendor/leaflet/leaflet.css"/><link rel="stylesheet" href="/vendor/property-nearby.css"/>
  <h3>Équipements et services à proximité</h3>
  <p>Dans un rayon de {nearbyRadius/1000} km {kind==="property"?"autour de l’adresse publique du bien":"autour du centre ou de la mairie de la commune"}. Les distances sont à vol d’oiseau, non des temps de trajet.</p>
  <div className="tim-nearby-filters" aria-label="Catégories de services">
   <button type="button" aria-pressed={filter==="all"} onClick={()=>setFilter("all")}>Tout afficher</button>
   {nearbyCategories.map(c=><button type="button" key={c.id} aria-pressed={filter===c.id} onClick={()=>setFilter(c.id)}><span className="tim-nearby-dot" style={{background:c.color}} aria-hidden="true">{c.short}</span>{c.label}{!loading&&!error?" ("+items.filter(p=>p.categories.includes(c.id)).length+")":""}</button>)}
  </div>
  {mapFailed?<iframe title={"Carte — "+label} src={fallbackSrc} loading="lazy" referrerPolicy="no-referrer" allowFullScreen style={{width:"100%",height:expanded?560:340,border:0,borderRadius:8}}/>:<div ref={host} className="tim-nearby-map" style={{height:expanded?560:340}} aria-label="Carte interactive des services de proximité"/>}
  <p className="tim-nearby-legend"><span aria-hidden="true" className="tim-nearby-origin-legend">●</span>{kind==="property"?"Bien immobilier":"Centre de la commune"} · © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a></p>
  {mapFailed||tileError?<p role="status">Le fond de carte rencontre un problème de chargement. Les liens de recherche restent disponibles.</p>:null}
  {loading?<p role="status">Recherche des services à proximité…</p>:error?<div role="status"><p>{error}</p><button type="button" onClick={()=>setRetry(x=>x+1)}>Réessayer</button></div>:visible.length?<ul className="tim-nearby-list">{visible.map(p=><li key={p.id}><button type="button" onClick={()=>selectPlace(p)} disabled={mapFailed}><span><strong>{p.name}</strong><small>{p.categories.map(c=>nearbyCategories.find(x=>x.id===c)?.label).join(" · ")}</small></span><b>{nearbyFormat(p.meters)}</b></button></li>)}</ul>:<p role="status">Aucun établissement de cette catégorie n’a été identifié dans les données disponibles à moins de 5 km.</p>}
  {source&&<p className="tim-nearby-note">Source des établissements : {source}.{partial?" Certaines catégories sont temporairement indisponibles.":""}</p>}
  <p className="tim-nearby-note">Données cartographiques indicatives, non exhaustives. Jusqu’à six établissements proches par catégorie ; les niveaux scolaires non identifiés ne sont pas classés.</p>
  <details className="tim-nearby-links"><summary>Rechercher d’autres établissements sur OpenStreetMap</summary><div>{nearbyCategories.map(c=><a key={c.id} href={sourceLink(c.label)} target="_blank" rel="noopener noreferrer">{c.label} ↗</a>)}</div></details>
 </div>;
}
