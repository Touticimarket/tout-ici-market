"use client";
import {useEffect,useState} from "react";
import PropertyNearbyMap from "./PropertyNearbyMap";
import {NeighborhoodLinks} from "./ImmoExtraDetails";
import {getPublicPro} from "../lib/professionalProfile";
type Point={lat:number;lon:number;label:string;kind:"professional"|"property"|"mairie"|"centre"};
type CommunePoint={lat:number;lon:number};
export default function PublicLocationMap({locality,ownerId,publicAddress,property=false,professionalOnly=false,communeCode="",communePoint}:{locality:string;ownerId?:string;publicAddress?:string;property?:boolean;professionalOnly?:boolean;communeCode?:string;communePoint?:CommunePoint}){
 const [point,setPoint]=useState<Point|null>(null),[busy,B]=useState(true),[error,E]=useState(""),[expanded,X]=useState(false);
 const lat=communePoint?.lat,lon=communePoint?.lon;
 const stored=typeof lat==="number"&&typeof lon==="number"&&Number.isFinite(lat)&&Number.isFinite(lon)&&Math.abs(lat)<=90&&Math.abs(lon)<=180;
 const storedPoint:Point|null=stored?{lat:lat!,lon:lon!,label:"Centre / mairie de "+locality,kind:"centre"}:null;
 useEffect(()=>{let active=true;const controller=new AbortController();setPoint(null);B(true);E("");async function load(){try{
  let address=publicAddress||"",town=locality;
  // Pour l'immobilier, ne jamais confondre l'adresse de l'agence et celle du bien.
  if(!property&&!address&&ownerId){try{const p=await getPublicPro(ownerId);if(p?.adresse&&p.ville){address=[p.adresse,p.code_postal,p.ville,p.pays].filter(Boolean).join(" ");town=[p.ville,p.code_postal].filter(Boolean).join(" · ")}}catch{}}
  if(!active)return;
  if(professionalOnly&&!address){B(false);return;}
  const q=new URLSearchParams({locality:town});
  if(property)q.set("property","1");
  if(communeCode)q.set("code",communeCode);
  if(address)q.set("publicAddress",address);
  const r=await fetch("/api/public-location?"+q,{signal:controller.signal});
  const j=await r.json();if(!r.ok)throw Error(j.error||"Carte indisponible");if(active)setPoint(j);
 }catch(e){if(active)E(e instanceof Error?e.message:"Carte indisponible")}finally{if(active)B(false)}}void load();return()=>{active=false;controller.abort()}},[locality,ownerId,publicAddress,property,professionalOnly,communeCode]);
 if(professionalOnly&&!point&&!busy)return null;
 const displayed=point??storedPoint;
 const bbox=displayed?[displayed.lon-.009,displayed.lat-.005,displayed.lon+.009,displayed.lat+.005].join(","):"";
 const query=locality.trim().replace(/·/g," ");
 const src=displayed?"https://www.openstreetmap.org/export/embed.html?bbox="+encodeURIComponent(bbox)+"&layer=mapnik&marker="+encodeURIComponent(displayed.lat+","+displayed.lon):query?"https://maps.google.com/maps?q="+encodeURIComponent(query+", France")+"&z=13&output=embed":"https://www.openstreetmap.org/export/embed.html?bbox=-5.5,41,9.8,51.5&layer=mapnik";
 const destination=displayed?displayed.lat+","+displayed.lon:query+", France";
 return <section className="panel" style={{border:"1px solid #d5e0ec",borderRadius:12,padding:15,margin:"15px 0",background:"white",color:"#082b60"}}>
  <h2>{professionalOnly?"Adresse de l’agence sur la carte":property?"Localisation du bien et services à proximité":"Localisation sur la carte"}</h2>
  {busy&&<p role="status">Recherche du point de localisation…</p>}
  {displayed?<><strong>{displayed.label}</strong><p style={{fontSize:18}}>{displayed.kind==="property"?"Adresse exacte du bien, publiée par l’annonceur.":displayed.kind==="professional"?"Adresse professionnelle publique géocodée.":property?"Localisation approximative : centre ou mairie de la commune du bien. L’adresse exacte n’est pas confirmée.":"Repère sur le centre ou la mairie de la commune, et non l’adresse du vendeur."}</p></>:!busy?<p role="status">{query?"Carte de recherche de la commune : aucun point précis n’a pu être confirmé.":"Localisation non renseignée : carte générale de la France."}{error&&" "+error+"."}</p>:null}
  {property&&displayed?<PropertyNearbyMap key={displayed.lat+","+displayed.lon+","+displayed.kind} point={displayed} expanded={expanded} fallbackSrc={src} locality={locality}/>:<><iframe title={"Carte — "+(displayed?.label||locality||"France")} src={src} loading="lazy" referrerPolicy="no-referrer" allowFullScreen style={{width:"100%",height:expanded?560:340,border:0,borderRadius:8}}/>{displayed||!query?<p style={{fontSize:12}}>© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a></p>:null}{property&&!busy&&<NeighborhoodLinks city={locality}/>}</>}
  <div style={{display:"flex",gap:10,flexWrap:"wrap"}}><button type="button" onClick={()=>X(!expanded)} style={{padding:10,border:"1px solid #ccd9eb",borderRadius:8,background:"white"}}>{expanded?"Réduire la carte":"Agrandir la carte"}</button>{(displayed||query)&&<a href={"https://www.google.com/maps/"+(displayed?"dir/?api=1&destination=":"search/?api=1&query=")+encodeURIComponent(destination)} target="_blank" rel="noopener noreferrer" style={{padding:10,background:"#ffdb00",color:"#082b60",fontWeight:800,borderRadius:8}}>{displayed?"Itinéraire Google Maps ↗":"Rechercher la commune sur la carte ↗"}</a>}</div>
 </section>
}
