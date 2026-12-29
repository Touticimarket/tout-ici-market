"use client";
import {transactions,professionalTypes,propertyTypes,optionGroups,professionalGroups,professionalTransactions,immoSearchTags,immoOrientations,immoSuiteCounts,immoStandings,immoOrientationTag,immoSuiteTag,immoStandingTag} from "../lib/immoCriteria";
import {immoPriceStyle} from "../components/immoPriceStyle";

import ImmoEstimateBanner from "../components/ImmoEstimateBanner";
import ImmoDiscovery from "../components/ImmoDiscovery";
import FavoriteAnnonceButton from "../components/FavoriteAnnonceButton";
import ImmoTransactionExtras from "./ImmoTransactionExtras";
import {transactionRoutes,transactionHeading} from "./transactionRoutes";
import GlobalSearch from "../components/GlobalSearch";
import {rows as referenceRows,gallery as referenceGallery,verifiedDetails} from "../lib/immoReferences";
import {specimens,towns,agencyName} from "../lib/immoSpecimens";
import ImmoFinance from "../components/ImmoFinance";
import {useEffect,useMemo,useState} from "react";
import {supabase} from "../lib/supabaseClient";
import CommuneSelect,{type CommuneOption} from "../components/CommuneSelect";
import type {SearchCenter} from "../components/AroundMeButton";
import {SEARCH_RADIUS_OPTIONS,distanceKm} from "../lib/searchRadius";
import {Bath, BedDouble, Building2, CheckCircle2, ChevronDown, Heart, House, MapPin, Menu, Search, ShieldCheck, SlidersHorizontal, Sparkles, X} from "lucide-react";

type Property={demo?:boolean;href?:string;agency?:string;id:string;title:string;description?:string;city:string;postal:string;transaction:string;type:string;price:number|null;previousPrice?:number|null;area:number;rooms:number;beds:number;photo:string;tags:string[];dpe:string;outdoor:string[];created:string;updated?:string;code:string};
const positive=(v:unknown)=>{const n=Number(v);return Number.isFinite(n)&&n>0?n:0};
const record=(v:unknown):Record<string,unknown>=>v&&typeof v==="object"&&!Array.isArray(v)?v as Record<string,unknown>:{};
function eur(n:number){return new Intl.NumberFormat("fr-FR").format(n)+" €";}
function normalize(s:string){return s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();}
const referencePostals:Record<string,string>={"Ingersheim":"68040","Ungersheim":"68190","Biesheim":"68600","Wintzenheim":"68920","Bennwihr":"68630","Metzeral":"68380"};
function classifyTransaction(raw:string){const s=normalize(raw.trim());if(s==="achat"||s==="vente"||s==="a vendre")return "Vente";return [...transactions,"Cession"].find(t=>normalize(t)===s)||"Autres transactions";}
function matchesTransaction(value:string,selected:string){return selected==="Tous"||value===selected||(["Achat","Vente"].includes(selected)&&["Achat","Vente"].includes(value));}
function classifyType(raw:string){const s=normalize(raw.trim());if(["local commercial","local professionnel","local commercial ou professionnel"].includes(s))return "Local commercial ou professionnel";if(s==="bureau"||s==="bureaux")return "Bureaux";if(["parking","garage","parking / garage"].includes(s))return "Parking / garage";return propertyTypes.slice(1).find(t=>normalize(t)===s)||"Autres biens";}
function matchesType(value:string,selected:string){return selected==="Tous les biens"||value===selected||(selected==="Appartement"&&["Studio","Duplex","Loft","Appartement atypique"].includes(value))||(selected==="Maison"&&["Villa","Demeure","Château","Maison d’architecte"].includes(value));}
function matchesPlace(p:Property,query:string){const q=normalize(query.trim());if(!q)return true;const dep=p.postal.startsWith("97")||p.postal.startsWith("98")?p.postal.slice(0,3):p.postal.slice(0,2);const names:Record<string,string>={"67":"bas-rhin","68":"haut-rhin","57":"moselle"};const clean=(s:string)=>normalize(s).replace(/[-–]/g," ");return clean(p.city+" "+p.postal+" "+(names[dep]||"")).includes(clean(q))||dep===q;}

export default function ImmobilierPage({initialTransaction="Tous"}:{initialTransaction?:string}){
 const professional=initialTransaction==="Immobilier professionnel";
 const dedicated=initialTransaction!=="Tous";
 const pageTypes=propertyTypes.filter(t=>t==="Tous les biens"||professional===professionalTypes.includes(t));
 const transactionBanner=({"Immobilier professionnel":"immo pro.png","Achat":"biens-immobiliers-a-vendre.png.png","Vente":"biens-immobiliers-a-vendre.png.png","Location":"a louer.png","Colocation":"colocation.png","Viager":"en viager.png","Location-accession":"location accesion.png","Immobilier neuf":"immo neuf.png","Autres transactions":"autres transactions.png"} as Record<string,string>)[initialTransaction];
 const [transaction,setTransaction]=useState(professional?"Tous":initialTransaction);
 const [keyword,setKeyword]=useState("");const [filtersOpen,setFiltersOpen]=useState(false);const [mapMode,setMapMode]=useState(false);
 const [propertyType,setPropertyType]=useState("Tous les biens");
 const [location,setLocation]=useState("");
 useEffect(()=>{const p=new URLSearchParams(window.location.search);if(professional){const t=new URLSearchParams(window.location.search).get("transaction");if(t&&professionalTransactions.includes(t))setTransaction(t)}setKeyword(p.get("q")||"");setLocation(p.get("ville")||"")},[]);
 const [rayon,setRayon]=useState("france");
 const [commune,setCommune]=useState<CommuneOption|null>(null);
 const [myPosition,setMyPosition]=useState<SearchCenter|null>(null);
 const [positionPending,setPositionPending]=useState(false);
 const [positionMessage,setPositionMessage]=useState("");
 const [cityCoords,setCityCoords]=useState<Record<string,{latitude:number;longitude:number}>>({});
 const [geoLoading,setGeoLoading]=useState(false);
 const [minPrice,setMinPrice]=useState("");const [maxPrice,setMaxPrice]=useState("");
 const [minArea,setMinArea]=useState("");const [maxArea,setMaxArea]=useState("");
 const [rooms,setRooms]=useState(0);const [beds,setBeds]=useState(0);
 const [chosen,setChosen]=useState<string[]>([]);
 const [sort,setSort]=useState("recent");const [properties,setProperties]=useState<Property[]>([]);const [loading,setLoading]=useState(true);const [loadError,setLoadError]=useState("");const [truncated,setTruncated]=useState(false);
 useEffect(()=>{let active=true;async function load(){setLoading(true);setLoadError("");try{const result=await supabase.from("annonces_marketplace").select("id,titre,description,ville,code_postal,sous_categorie,prix,prix_precedent,caracteristiques,photos,video_url,created_at,updated_at").eq("categorie","immobilier").eq("statut","publiee").order("created_at",{ascending:false}).limit(1000);if(result.error)throw result.error;if(!active)return;setTruncated((result.data||[]).length===1000);setProperties((result.data||[]).map(a=>{const c=record(a.caracteristiques),loc=record(c.localisation);const raw=String(c.transaction||"Autres transactions");const transaction=classifyTransaction(raw);const type=classifyType(String(a.sous_categorie||""));const tags=immoSearchTags(c,a);return {id:a.id,title:a.titre,description:a.description||"",city:a.ville||"",postal:a.code_postal||"",transaction,type,price:typeof a.prix==="number"?a.prix:null,previousPrice:typeof a.prix_precedent==="number"?a.prix_precedent:null,area:positive(c.surface),rooms:positive(c.pieces),beds:positive(c.chambres),photo:Array.isArray(a.photos)?a.photos[0]||"":"",tags,dpe:String(c.classe_energie||"—"),outdoor:[],created:a.created_at,updated:a.updated_at||a.created_at,code:String(loc.code||"")}}));}catch{if(active)setLoadError("Impossible de charger les annonces. Réessayez dans quelques instants.")}finally{if(active)setLoading(false)}}void load();return()=>{active=false}},[]);
 const [showDemo,setShowDemo]=useState(true);
 const demoProperties=useMemo<Property[]>(()=>[...referenceRows.map((r,i)=>{const detail=verifiedDetails[i]?.fields??{};const tags=["Professionnel",...Object.entries(detail).filter(([k,v])=>v==="Oui"&&optionGroups.some(g=>g.choices.includes(k))).map(([k])=>k)];return {id:"ref-"+i,title:r.title,city:r.city,postal:referencePostals[r.city]||towns.find(t=>t[0]===r.city)?.[1]||"",transaction:"Vente",type:propertyTypes.slice(1).sort((a,b)=>b.length-a.length).find(t=>normalize(r.title)===normalize(t)||normalize(r.title).startsWith(normalize(t)+" "))||"Appartement",price:r.price,area:r.area,rooms:r.rooms??0,beds:r.beds??positive(detail["Chambres"]),photo:referenceGallery(i)[0],tags,dpe:detail["DPE"]||"—",outdoor:[],created:"",code:"",demo:true,href:"/immobilier/specimens/references?bien="+i,agency:r.agency}}),...specimens.map(r=>({id:"demo-"+r.id,title:r.title,city:r.city,postal:r.postal,transaction:"Vente",type:classifyType(r.type),price:r.price,area:r.area,rooms:r.rooms,beds:0,photo:r.photo,tags:[],dpe:"—",outdoor:[],created:"",code:"",demo:true,href:"/immobilier/specimens?bien="+encodeURIComponent(r.id),agency:agencyName(r.agency)}))],[]);
 const stock=useMemo(()=>(showDemo?[...properties,...demoProperties]:properties).filter(p=>professional===professionalTypes.includes(p.type)),[showDemo,properties,demoProperties,professional]);
 const [applied,setApplied]=useState(0);
 const toggle=(s:string)=>setChosen(p=>p.includes(s)?p.filter(v=>v!==s):[...p,s]);
 const selectTag=(all:string[],value:string)=>setChosen(p=>[...p.filter(v=>!all.includes(v)),...(value?[value]:[])]);
 const orientationTags=immoOrientations.map(immoOrientationTag),suiteTags=["Suite parentale",...immoSuiteCounts.map(immoSuiteTag)],standingTags=immoStandings.map(immoStandingTag);
 const locateMe=()=>{
  setPositionMessage("");
  if(typeof navigator==="undefined"||!navigator.geolocation){setPositionMessage("La localisation n'est pas disponible. Choisissez une ville.");return;}
  setPositionPending(true);
  navigator.geolocation.getCurrentPosition(
   ({coords})=>{setPositionPending(false);setMyPosition({latitude:coords.latitude,longitude:coords.longitude});setCommune(null);setLocation("");setRayon("1");setPositionMessage("Position activée : choisissez la distance souhaitée.");},
   error=>{setPositionPending(false);setPositionMessage(error.code===1?"Localisation refusée. Vous pouvez choisir une ville.":"Impossible de vous localiser. Vous pouvez choisir une ville.");},
   {enableHighAccuracy:false,timeout:12000,maximumAge:60000}
  );
 };
 useEffect(()=>{
 if(rayon==="france")return;let active=true;setGeoLoading(true);
 const unique=Array.from(new Map(stock.map(p=>[p.code||p.postal+"|"+p.city,p])).values());
 async function locate(){const coords:Record<string,{latitude:number;longitude:number}>={};for(let start=0;start<unique.length&&active;start+=8){await Promise.all(unique.slice(start,start+8).map(async p=>{try{const r=await fetch("/api/communes?q="+encodeURIComponent(p.postal||p.city));if(!r.ok)return;const d=await r.json() as {communes?:CommuneOption[]};const c=(d.communes||[]).find(c=>p.code?c.code===p.code:normalize(c.nom)===normalize(p.city)&&(!p.postal||c.codePostal===p.postal));if(c)coords[p.code||p.postal+"|"+p.city]={latitude:c.latitude,longitude:c.longitude};}catch{}}))}if(active){setCityCoords(coords);setGeoLoading(false)}}void locate();return()=>{active=false};
 },[rayon,stock]);
 const visible=useMemo(()=>{
   let items=stock.filter(p=>{
     if(!matchesTransaction(p.transaction,transaction))return false;
     if(keyword.trim()&&!normalize([p.title,p.description||"",p.type,p.city,p.postal,...p.tags].join(" ")).includes(normalize(keyword.trim())))return false;
     if(!matchesType(p.type,propertyType)&&!(propertyType==="Prestige"&&p.tags.some(t=>t===immoStandingTag("Prestige")||t===immoStandingTag("Propriété d’exception"))))return false;
     if(rayon==="france"){
       if(!matchesPlace(p,location))return false;
     }else{
       const coords=cityCoords[p.code||p.postal+"|"+p.city];
       const center=myPosition??commune;
       if(!center||!coords||distanceKm(center.latitude,center.longitude,coords.latitude,coords.longitude)>Number(rayon))return false;
     }
     if(minPrice && (p.price===null||p.price<Number(minPrice)))return false;
     if(maxPrice && (p.price===null||p.price>Number(maxPrice)))return false;
     if(minArea && p.area<Number(minArea))return false;
     if(maxArea && (!p.area||p.area>Number(maxArea)))return false;
     if(!professional&&rooms>0 && p.rooms<rooms)return false;
     if(!professional&&beds>0 && p.beds<beds)return false;
     const transactionOptions=[...transactions.slice(1),"Cession"];
     const typeOptions=propertyTypes.slice(1);
     const selectedTransactions=chosen.filter(x=>transactionOptions.includes(x));const selectedTypes=chosen.filter(x=>typeOptions.includes(x));
     if(selectedTransactions.length&&!selectedTransactions.some(x=>matchesTransaction(p.transaction,x)))return false;
     if(selectedTypes.length&&!selectedTypes.some(x=>matchesType(p.type,x)||x==="Prestige"&&p.tags.some(t=>t===immoStandingTag("Prestige")||t===immoStandingTag("Propriété d’exception"))))return false;
     const selectedDpe=chosen.filter(x=>x.startsWith("DPE "));if(selectedDpe.length&&!selectedDpe.some(x=>p.dpe===x.slice(4)))return false;
     if(!chosen.every(x=>{
       if(transactionOptions.includes(x)||typeOptions.includes(x))return true;
       if(x.startsWith("DPE "))return true;
       if(x==="Avec photos")return Boolean(p.photo);
       return p.tags.includes(x);
     }))return false;
     return true;
   });
   if(sort==="prix-croissant")items=[...items].sort((a,b)=>(a.price??Infinity)-(b.price??Infinity));
   if(sort==="prix-decroissant")items=[...items].sort((a,b)=>(b.price??-Infinity)-(a.price??-Infinity));
   if(sort==="surface")items=[...items].sort((a,b)=>b.area-a.area);
   return items;
 },[stock,transaction,propertyType,location,rayon,commune,myPosition,cityCoords,minPrice,maxPrice,minArea,maxArea,rooms,beds,chosen,sort,applied,keyword,professional]);
 const apply=()=>{setApplied(x=>x+1);setFiltersOpen(false);setMapMode(false);requestAnimationFrame(()=>document.getElementById("annonces-immobilieres")?.scrollIntoView({block:"start",behavior:"smooth"}))};
 const reset=()=>{setTransaction(professional?"Tous":initialTransaction);setKeyword("");setPropertyType("Tous les biens");setLocation("");setRayon("france");setCommune(null);setMyPosition(null);setMinPrice("");setMaxPrice("");setMinArea("");setMaxArea("");setRooms(0);setBeds(0);setChosen([]);setApplied(x=>x+1)};
 const criteria={transaction,keyword,propertyType,location,rayon:myPosition?"france":rayon,commune:myPosition?null:commune,minPrice,maxPrice,minArea,maxArea,rooms,beds,chosen,sort};
 const restore=(c:typeof criteria)=>{setKeyword(c.keyword||"");setPropertyType(c.propertyType||"Tous les biens");setLocation(c.location||"");setRayon(c.rayon||"france");setCommune(c.commune||null);setMyPosition(null);setPositionMessage("");setMinPrice(c.minPrice||"");setMaxPrice(c.maxPrice||"");setMinArea(c.minArea||"");setMaxArea(c.maxArea||"");setRooms(c.rooms||0);setBeds(c.beds||0);setChosen(Array.isArray(c.chosen)?Array.from(new Set([...c.chosen.filter(x=>professional||!["Taxe foncière précisée","Rentabilité affichée","Exposition est-ouest"].includes(x)),...(c.propertyType&&c.propertyType!=="Tous les biens"?[c.propertyType]:[])])):[]);if(dedicated)setPropertyType("Tous les biens");setSort(c.sort||"recent")};
 function changeTransaction(value:string){if(value==="estimation"){window.location.assign("/immobilier/estimation");return}if(professional&&value!=="estimation"){setTransaction(value);return}if(value==="Tous"){window.location.assign("/immobilier");return}const route=transactionRoutes.find(t=>t.value===value);if(route){window.location.assign("/immobilier/transactions/"+route.slug+"?"+new URLSearchParams({q:keyword,ville:location}).toString());return}setTransaction(value)}
 return <main className={"immo-v2"+(dedicated?" immo-transaction":"")}>

 <style>{`
 .immo-v2{font-family:Arial,Helvetica,sans-serif;color:#061e56;background:#fff;min-width:0;padding:0 12px 40px}
 .immo-v2 *{box-sizing:border-box}
 .immo-v2 button,.immo-v2 input,.immo-v2 select{font:inherit}
 .immo-v2 button{cursor:pointer}
 .immo-v2 .immo-hero{position:relative;min-height:290px;overflow:hidden;border-radius:17px 17px 0 0;background:linear-gradient(100deg,#c8edfc9c,#e9f8ff70),url("https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85") center 48%/cover}
 .immo-v2 .immo-hero:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#d9f3ffdc 0%,#ffffffe6 35%,#ffffff9f 65%,#c9eeff55 100%)}
 .immo-v2 .immo-hero-inner{position:relative;z-index:1;text-align:center;padding:24px 18px 70px}
 .immo-v2 .immo-brand{margin:0;color:#09267b;font-size:clamp(35px,4.2vw,72px);font-weight:950;letter-spacing:-.055em;font-style:italic;line-height:1.04}
 .immo-v2 .immo-brand em{color:#ffdb00;font-style:italic;font-size:.57em;letter-spacing:-.025em}
 .immo-v2 .immo-tagline{font-size:clamp(15px,1.7vw,23px);font-weight:800;margin:10px 0 19px}
 .immo-v2 .hero-features{display:flex;justify-content:center;flex-wrap:wrap;gap:12px 27px;font-size:12px;font-weight:850}
 .immo-v2 .hero-features span{display:inline-flex;align-items:center;gap:7px;max-width:185px;text-align:left}
 .immo-v2 .hero-features svg{flex-shrink:0;color:#082c91}
 .immo-v2 .mia-tag{position:absolute;right:17px;top:17px;background:#fff;border-radius:13px;padding:8px 11px;font-size:12px;box-shadow:0 3px 12px #0e2e5e26;display:flex;align-items:center;gap:6px;color:#0b6d43;font-weight:900}
 .immo-v2 .immo-search{position:relative;z-index:2;margin:-35px auto 0;background:#fff;border:1px solid #e1e8f4;border-radius:21px;padding:17px;box-shadow:0 8px 25px #0e316116;max-width:1750px}
 .immo-v2 .search-grid{display:grid;grid-template-columns:1.15fr 1.25fr 1.5fr 1.1fr 1.15fr;gap:12px;align-items:start}
 .immo-v2 .field{display:flex;flex-direction:column;gap:7px;min-width:0}
 .immo-v2 .field>label,.immo-v2 .field-title{display:flex;gap:5px;align-items:center;font-size:11px;color:#05236e;font-weight:900;text-transform:uppercase;min-height:19px}
 .immo-v2 input,.immo-v2 select{background:#fff;border:1px solid #dfe6f2;border-radius:8px;padding:11px 9px;width:100%;min-width:0;color:#132c57;font-size:13px;outline-offset:2px}
 .immo-v2 .checks{display:flex;flex-direction:column;gap:6px}
 .immo-v2 .checks label{display:flex;align-items:center;font-size:12px;font-weight:700;gap:7px}
 .immo-v2 .checks input,.immo-v2 .checklist input{width:15px;height:15px;accent-color:#0b37a1}
 .immo-v2 .field-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
 .immo-v2 .number-pills{display:flex;gap:5px;flex-wrap:wrap}
 .immo-v2 .number-pills button{border:1px solid #dbe5f3;background:#fff;color:#092864;border-radius:50px;min-width:31px;height:32px;font-size:12px;font-weight:900}
 .immo-v2 .number-pills button.active{background:#092f99;color:white;border-color:#092f99}
 .immo-v2 .search-actions{display:flex;justify-content:center;gap:10px;margin-top:12px;flex-wrap:wrap}
 .immo-v2 .search-actions button{border:1px solid #e4e9f5;background:#fff;color:#082968;font-size:12px;font-weight:900;border-radius:8px;padding:13px 22px;display:inline-flex;align-items:center;gap:9px}
 .immo-v2 .search-actions .primary,.immo-v2 .btn-primary{background:#0639af;color:#fff;border-color:#0639af}
 .immo-v2 .search-actions button:hover,.immo-v2 .number-pills button:hover{border-color:#ffdb00}
 html:root body .immo-v2 .immo-more-filters-button{background:#ffdb00!important;color:#174e90!important;font-weight:900!important;font-size:clamp(16px,1.3vw,20px)!important;border:1px solid #174e90!important;border-radius:9px!important;min-height:48px!important;width:100%!important}
 .immo-v2 .advanced{margin-top:17px;border-top:1px solid #e2e8f2;padding-top:15px}
 .immo-v2 .advanced-header{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px}
 .immo-v2 .advanced-header h2{font-size:20px;margin:0}
 .immo-v2 .advanced-list{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
 .immo-v2 .advanced-group{background:#f7faff;border:1px solid #e0e9f6;border-radius:12px;padding:12px}
 .immo-v2 .advanced-group h3{margin:0 0 10px;font-size:13px}
 .immo-v2 .checklist{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
 .immo-v2 .checklist label{display:flex;align-items:flex-start;gap:6px;font-size:11px;line-height:1.3}
 .immo-v2 .results-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:25px 0 12px;flex-wrap:wrap}
 .immo-v2 .results-top h2{font-size:19px;margin:0;color:#071f67}
 .immo-v2 .demo-pill{font-size:11px;font-weight:800;background:#fff2c6;border-radius:99px;padding:7px 11px;color:#6b4700}
 .immo-v2 .results-top select{width:auto;padding:8px}
 .immo-v2 .result-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px}
 .immo-v2 .property{border:1px solid #dee5ee;border-radius:12px;overflow:hidden;background:#fff;box-shadow:0 3px 10px #0e2a5810;min-width:0}
 .immo-v2 .photo{position:relative;aspect-ratio:16/10;overflow:hidden;background:#e7edf5}
 .immo-v2 .photo img{display:block;width:100%;height:100%;object-fit:cover}
 .immo-v2 .fav{position:absolute;top:9px;right:9px;border:0;border-radius:50%;background:#fff;padding:7px;display:grid;place-items:center}
 .immo-v2 .photo .demo-label{position:absolute;bottom:0;left:0;padding:6px 9px;background:#0d417ce6;color:#fff;font-size:10px;font-weight:800}
 .immo-v2 .property-body{padding:12px}
 .immo-v2 .property-body h3{font-size:15px;margin:0 0 6px}
 .immo-v2 .location{display:flex;align-items:center;gap:3px;color:#5a6c86;font-size:11px}
 .immo-v2 .property-bottom{display:flex;justify-content:space-between;gap:5px;align-items:center;margin-top:12px}
 .immo-v2 .details{display:flex;gap:9px;flex-wrap:wrap;font-size:11px;color:#37455f}
 .immo-v2 .details span{display:inline-flex;align-items:center;gap:3px}
 .immo-v2 .price{display:inline-block;white-space:nowrap;font-size:clamp(19px,1.5vw,25px);color:#174e90;font-weight:950;background:#ffdb00;border-radius:8px;padding:6px 10px;line-height:1.2;font-variant-numeric:tabular-nums}
 .immo-v2 .tags{display:flex;gap:5px;flex-wrap:wrap;margin-top:10px}
 .immo-v2 .tags span{font-size:10px;border-radius:6px;background:#eef4fc;color:#244a86;padding:4px 6px}
 .immo-v2 .empty{background:#f8fbff;border:1px dashed #c9d8ea;border-radius:12px;padding:30px;text-align:center}
 .immo-v2 .benefits{margin-top:20px;background:#edf5ff;border-radius:14px;padding:16px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
 .immo-v2 .benefits>div{display:flex;gap:9px;align-items:center;font-size:11px;font-weight:750}
 .immo-v2 .benefits strong{font-size:12px;display:block}
 .immo-v2 .mia-cta{position:fixed;right:22px;bottom:22px;background:#fff;z-index:9;border:1px solid #dbe5f1;border-radius:15px;padding:11px;max-width:225px;box-shadow:0 4px 22px #1c3e6e2c}
 .immo-v2 .mia-cta button{border:0;border-radius:8px;background:#0736a1;color:#fff;padding:10px;font-size:12px;font-weight:850}
 .immo-v2 .mia-cta p{font-size:11px;line-height:1.4;margin:0 0 9px}
 .immo-v2 .mia-cta small{display:block;margin-top:8px;line-height:1.35;color:#516681}
 @media(max-width:1100px){.immo-v2 .search-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.immo-v2 .advanced-list{grid-template-columns:repeat(2,minmax(0,1fr))}.immo-v2 .result-cards{grid-template-columns:repeat(2,minmax(0,1fr))}.immo-v2 .mia-cta{position:static;max-width:none;margin-top:17px}}
 @media(max-width:760px){.immo-v2{padding:0 5px 28px}.immo-v2 .search-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.immo-v2 .advanced-list{grid-template-columns:1fr}.immo-v2 .immo-hero{min-height:255px}.immo-v2 .immo-hero-inner{padding:45px 10px 60px}.immo-v2 .hero-features{font-size:10px}.immo-v2 .benefits{grid-template-columns:repeat(2,1fr)}}
 @media(max-width:520px){.immo-v2 .search-grid,.immo-v2 .result-cards{grid-template-columns:1fr}.immo-v2 .checklist{grid-template-columns:repeat(2,minmax(0,1fr))}.immo-v2 .immo-search{padding:12px;margin-top:-22px}.immo-v2 .immo-brand{font-size:33px}}
 /* Lisibilité du formulaire Immobilier, PC, tablette et mobile. Bandeau inchangé. */
 .immo-v2 .immo-search{padding:clamp(18px,1.8vw,28px)}
 .immo-v2 .search-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(15px,1.5vw,24px)}
 .immo-v2 .field{gap:10px}
 .immo-v2 .field>label,.immo-v2 .field-title{font-size:clamp(14px,1.03vw,17px);line-height:1.35;min-height:23px;gap:8px;text-transform:none}
 .immo-v2 .field input:not([type="radio"]):not([type="checkbox"]),.immo-v2 .field select{font-size:clamp(16px,1.05vw,18px);min-height:49px;padding:12px 13px}
 .immo-v2 .checks{gap:12px}
 .immo-v2 .checks label{font-size:clamp(15px,1vw,17px);gap:10px;line-height:1.35}
 .immo-v2 .checks input,.immo-v2 .checklist input{width:19px;height:19px;flex-shrink:0}
 .immo-v2 .field-two{gap:10px}
 .immo-v2 .number-pills{gap:8px}
 .immo-v2 .number-pills button{min-width:42px;min-height:42px;font-size:15px}
 .immo-v2 .immo-more-filters{justify-content:flex-end;align-self:stretch}
 .immo-v2 .immo-more-filters-button{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:49px;padding:12px 14px;border:1px solid #cbd9ee;border-radius:9px;background:#fff;color:#092b69;font-size:clamp(15px,1.04vw,17px);font-weight:900;cursor:pointer}
 .immo-v2 .immo-more-filters-button:hover,.immo-v2 .immo-more-filters-button:focus-visible{background:#ffdb00;color:#082650;border-color:#ffdb00}
 .immo-v2 .search-actions{gap:12px;margin-top:22px}
 .immo-v2 .search-actions button{font-size:clamp(15px,1.04vw,17px);min-height:49px;padding:13px 22px}
 .immo-v2 .advanced{margin-top:24px;padding-top:22px}
 .immo-v2 .advanced-header h2{font-size:clamp(23px,1.8vw,29px);line-height:1.3}
 .immo-v2 .advanced-header span{font-size:14px!important}
 .immo-v2 .advanced-list{gap:16px}
 .immo-v2 .advanced-group{padding:16px}
 .immo-v2 .advanced-group h3{font-size:17px;line-height:1.35}
 .immo-v2 .checklist{gap:11px}
 .immo-v2 .checklist label{font-size:15px;line-height:1.45;gap:9px}
 @media(max-width:1150px){
  .immo-v2 .search-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
 }
 @media(max-width:600px){
  .immo-v2 .immo-search{padding:17px 14px}
  .immo-v2 .search-grid{grid-template-columns:1fr;gap:17px}
  .immo-v2 .field>label,.immo-v2 .field-title{font-size:16px}
  .immo-v2 .field input:not([type="radio"]):not([type="checkbox"]),.immo-v2 .field select{font-size:16px;min-height:50px}
  .immo-v2 .checks label{font-size:16px}
  .immo-v2 .advanced-list{grid-template-columns:1fr}
  .immo-v2 .advanced-header{align-items:flex-start;flex-wrap:wrap}
  .immo-v2 .checklist{grid-template-columns:1fr}
  .immo-v2 .search-actions button{width:100%;justify-content:center}
 }
 /* Bandeau immobilier : architecture visuelle fidèle à la référence validée. */
 .immo-v2 .immo-hero{position:relative!important;min-height:320px!important;background:linear-gradient(110deg,#bcecff,#fff 46%,#c6efff)!important;isolation:isolate!important}
 .immo-v2 .immo-hero::before,.immo-v2 .immo-hero::after{content:"";position:absolute;top:0;bottom:0;opacity:1;pointer-events:none;z-index:0}
 .immo-v2 .immo-hero::before{left:0;right:auto;width:43%;inset:auto;top:0;bottom:0;left:0;background:linear-gradient(90deg,#ffffff00 0%,#ffffff18 44%,#fff 100%),url("https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1100&q=85") center/cover no-repeat!important}
 .immo-v2 .immo-hero::after{left:auto;right:0;width:44%;background:linear-gradient(90deg,#fff 0%,#ffffff19 55%,#ffffff00 100%),url("https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85") center/cover no-repeat!important}
 .immo-v2 .immo-hero-inner{position:relative;z-index:1;padding:24px 18px 78px!important}
 .immo-v2 .mia-tag{z-index:2!important}
 .immo-v2 .immo-brand{font-size:clamp(35px,5.1vw,83px)!important}
 .immo-v2 .immo-brand em{font-size:.52em!important;color:#ffdb00!important;white-space:nowrap!important}
 .immo-v2 .immo-tagline{font-size:clamp(15px,1.5vw,25px)!important}
 @media(max-width:760px){.immo-v2 .immo-hero{min-height:255px!important}.immo-v2 .immo-hero-inner{padding:60px 10px 60px!important}.immo-v2 .mia-tag{right:7px;top:6px;font-size:10px}}

 /* Image immobilière de référence : le visuel intégral devient le bandeau si présent. */
 .immo-v2 .immo-hero:has(.immo-reference-banner:not([style*="display: none"])){min-height:0!important;background:none!important}
 .immo-v2 .immo-hero:has(.immo-reference-banner:not([style*="display: none"]))::before,
 .immo-v2 .immo-hero:has(.immo-reference-banner:not([style*="display: none"]))::after,
 .immo-v2 .immo-hero:has(.immo-reference-banner:not([style*="display: none"])) .immo-hero-inner,
 .immo-v2 .immo-hero:has(.immo-reference-banner:not([style*="display: none"])) .mia-tag{display:none!important}
 .immo-v2 .immo-reference-banner{display:block;width:94%;height:auto;margin:0 auto;object-fit:contain;object-position:center}
 
 /* Palette jaune : uniquement la page de recherche immobilière. */
 .immo-v2 .immo-search{background:#ffdb00;border-color:#ffdb00}
 .immo-v2 .search-actions .primary,.immo-v2 .btn-primary{background:#ffdb00;color:#174e90;border-color:#ffdb00}
 .immo-v2 .search-actions .primary:hover,.immo-v2 .btn-primary:hover{background:#ffdb00;color:#174e90}
 .immo-v2 .number-pills button.active{background:#ffdb00;color:#174e90;border-color:#ffdb00}
 .immo-v2 .immo-more-filters-button{background:#ffdb00;border-color:#ffdb00;color:#174e90}
 .immo-v2 .advanced{border-top-color:#ffdb00}
 .immo-v2 .advanced-group{background:#ffdb00;border-color:#ffdb00}
 .immo-v2 .checks input,.immo-v2 .checklist input,.immo-v2 input[type="checkbox"]{accent-color:#ffdb00}
 .immo-v2 .demo-pill{background:#ffdf4e;color:#174e90}
 /* Visuel validé : seul le paysage, sans l'en-tête ni la recherche dessinée. */
 .immo-v2 .immo-visual-hero{position:relative;width:100%;margin:0 auto 0;border-radius:12px 12px 0 0;overflow:hidden;background:#d5e9f4}
 .immo-v2 .immo-visual-hero>svg{display:block;width:100%;height:auto;aspect-ratio:1672/580}
 .immo-v2 .tim-premium-search{position:relative;z-index:3;background:#174e90;color:white;border-radius:20px;padding:20px 24px 24px;margin:0 0 16px;box-sizing:border-box;width:100%;max-width:100%}
 .immo-v2 .tim-premium-search h2{color:white;font-size:clamp(23px,3vw,40px);font-weight:850;font-style:italic;display:flex;align-items:center;justify-content:center;gap:22px;margin:0 0 18px;text-align:center}
 .immo-v2 .tim-premium-search h2 span{width:clamp(20px,12vw,200px);height:4px;background:#ffdb00;border-radius:4px;flex-shrink:0}
 .immo-v2 .tim-premium-search form{display:grid;grid-template-columns:1.35fr 1fr 1.15fr auto;gap:clamp(12px,1.6vw,26px)}
 .immo-v2 .tim-premium-search input,.immo-v2 .tim-premium-search select,.immo-v2 .tim-premium-search button{min-width:0;min-height:54px;font:700 clamp(16px,1.3vw,20px) Arial,sans-serif;border:1px solid #d5e0ec;border-radius:12px;padding:12px;color:#174e90;background:#fff}
 .immo-v2 .tim-premium-keyword{display:flex;min-width:0;background:#fff;border-radius:12px;overflow:hidden}
 .immo-v2 .tim-premium-keyword input{flex:1;width:0;border:0!important;padding-left:4px}
 .immo-v2 .tim-premium-keyword button{border:0!important;cursor:pointer;padding:8px 12px;width:auto}
 .immo-v2 .tim-premium-field{display:flex;align-items:center;gap:6px;min-width:0;background:#fff;color:#174e90;border-radius:12px;padding-left:12px}
 .immo-v2 .tim-premium-field>svg{flex-shrink:0}
 .immo-v2 .tim-premium-field input,.immo-v2 .tim-premium-field select{flex:1;width:0;border:0;padding-left:3px;background:transparent}
 .immo-v2 .tim-premium-search .tim-premium-submit{display:flex;align-items:center;justify-content:center;gap:10px;background:#ffdb00;color:#174e90;font-weight:850;cursor:pointer;border:0;padding:12px 23px}
 .immo-v2 .tim-premium-search p{color:white;margin:10px 0 0}
 .immo-v2 .tim-premium-field>svg,.immo-v2 .tim-premium-mic>svg{color:#ffdb00}
 .immo-v2 .tim-premium-search .tim-premium-mic[aria-pressed=true]{background:#b91c1c!important}
 .immo-v2 .tim-premium-search .tim-premium-mic[aria-pressed=true]>svg{color:white}
 @media(max-width:900px){.immo-v2 .tim-premium-search form{grid-template-columns:1fr 1fr}}
 @media(max-width:560px){.immo-v2 .tim-premium-search{padding:14px 10px;margin:0 0 12px}.immo-v2 .tim-premium-search h2{gap:8px}.immo-v2 .tim-premium-search form{grid-template-columns:1fr}.immo-v2 .tim-premium-search h2 span{width:20px}}
 /* La recherche est superposée à son emplacement exact dans le visuel validé.
    Les champs restent de vrais contrôles accessibles et modifiables. */
 .immo-v2 .immo-visual-hero{position:relative;overflow:visible;background:transparent;border-radius:12px;margin:0 0 16px}
 .immo-v2 .immo-visual-hero>svg{display:block;width:100%;height:auto;border-radius:12px;overflow:hidden}
 .immo-v2 .immo-visual-hero>.immo-visual-desktop{aspect-ratio:1672/813}
 .immo-v2 .immo-visual-hero>.immo-visual-mobile{display:none;aspect-ratio:1672/611}
 .immo-v2 .immo-visual-hero .tim-premium-search{background:#062c66;color:white}
 .immo-v2 .immo-visual-hero .tim-premium-search .tim-premium-mic:not([aria-pressed=true]){background:white!important}
 .immo-v2 .immo-visual-hero .tim-premium-field>svg,.immo-v2 .immo-visual-hero .tim-premium-mic:not([aria-pressed=true])>svg{color:#174e90!important}
 @media(min-width:901px){
  html body #tim-category-shell .immo-v2 .immo-visual-hero>.tim-premium-search{position:absolute;inset:75.1% 3.2% 2.1%;width:auto;max-width:none;min-height:0;margin:0;box-sizing:border-box;padding:1.05cqw 1.65cqw 1.35cqw;border-radius:2cqw;display:flex;flex-direction:column;justify-content:space-between}
  html body #tim-category-shell .immo-v2 .immo-visual-hero .tim-premium-search h2{font-size:3.15cqw!important;line-height:1.12!important;gap:3.2cqw;margin:0;text-align:center;white-space:nowrap;font-weight:850;font-style:italic}
  .immo-v2 .immo-visual-hero .tim-premium-search h2 span{width:16cqw;height:.28cqw}
  .immo-v2 .immo-visual-hero .tim-premium-search form{grid-template-columns:380fr 354fr 401fr 312fr;gap:1.15cqw;min-height:0;height:4.15cqw;flex-shrink:0}
  html body #tim-category-shell[data-readable-category] main.immo-v2 .immo-visual-hero .tim-premium-search form :is(input,select,button){font-size:clamp(14px,1.65cqw,28px)!important;line-height:1.15!important;min-height:0;height:100%;box-sizing:border-box}
  .immo-v2 .immo-visual-hero .tim-premium-keyword,.immo-v2 .immo-visual-hero .tim-premium-field{border-radius:1cqw;min-height:0;box-sizing:border-box}
  .immo-v2 .immo-visual-hero .tim-premium-keyword input,.immo-v2 .immo-visual-hero .tim-premium-field input,.immo-v2 .immo-visual-hero .tim-premium-field select{font-weight:500;padding:0 .4cqw}
  .immo-v2 .immo-visual-hero .tim-premium-keyword input::placeholder,.immo-v2 .immo-visual-hero .tim-premium-field input::placeholder{color:#454b55;opacity:1;font-weight:500}
  .immo-v2 .immo-visual-hero .tim-premium-mic{min-width:3cqw!important;width:3cqw!important;min-height:0!important;height:100%!important;margin:0!important;padding:.3cqw!important}
  .immo-v2 .immo-visual-hero .tim-premium-search form svg{width:2cqw;height:2cqw;flex-shrink:0}
  .immo-v2 .immo-visual-hero .tim-premium-field{padding-left:1cqw;gap:.45cqw}
  .immo-v2 .immo-visual-hero .tim-premium-submit{border-radius:1cqw;padding:0 .7cqw;gap:.6cqw}
  html body #tim-category-shell[data-readable-category] main.immo-v2 .immo-visual-hero .tim-premium-search form button.tim-premium-submit{font-size:clamp(15px,1.8cqw,30px)!important}
  .immo-v2 .immo-visual-hero .tim-premium-search p[role=status]{position:absolute;top:100%;left:0;right:0;margin:0;padding:8px 12px;background:#062c66;border-radius:0 0 10px 10px;z-index:5}
 }
 @media(max-width:900px){
  .immo-v2 .immo-visual-hero>.immo-visual-desktop{display:none}
  .immo-v2 .immo-visual-hero>.immo-visual-mobile{display:block}
  .immo-v2 .immo-visual-hero>.tim-premium-search{position:relative;margin:-18px auto 0;width:94%;max-width:94%;padding:14px 12px 16px;border-radius:15px}
  .immo-v2 .immo-visual-hero .tim-premium-search h2{font-size:clamp(20px,4vw,32px);gap:10px;line-height:1.2}
  .immo-v2 .immo-visual-hero .tim-premium-search h2 span{width:clamp(12px,6vw,80px)}
 }

  
 .immo-v2.immo-transaction{background:#ffdb00!important;width:100%;margin:auto;padding:0 12px 40px}
 .immo-transaction .transaction-hero,.immo-transaction .transaction-layout{box-sizing:border-box;max-width:100%;min-width:0}
 .immo-transaction .transaction-hero{background:#174e90;color:white;border-radius:14px;padding:24px clamp(16px,2.4vw,36px);margin:0 0 16px}
 .immo-transaction .transaction-hero a{color:white;font-size:15px;text-decoration:none}
 .immo-transaction .transaction-hero h1{color:white;font-size:clamp(29px,3vw,45px);margin:10px 0 18px;font-weight:850}
 .immo-transaction .transaction-top-fields{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) minmax(0,1fr) auto;gap:12px;align-items:end}
 .immo-transaction .transaction-top-fields label{font-size:14px;color:white;font-weight:750;display:grid;gap:6px}
 .immo-transaction .transaction-top-fields input{min-height:48px;font-size:16px}
 .immo-transaction .transaction-top-fields button{border:0;border-radius:9px;padding:13px 18px;font-weight:850;background:#ffdb00;color:#174e90;min-height:48px}
 .immo-transaction .transaction-layout{display:grid;grid-template-columns:minmax(265px,320px) minmax(0,1fr);gap:18px;align-items:start}
 .immo-transaction .professional-global-search{position:relative;z-index:2;margin-top:clamp(-24px,-1.5vw,-10px)}
 .immo-transaction .transaction-hero:not(:has(>img))>.professional-global-search{margin-inline:calc(-1 * clamp(16px,2.4vw,36px));margin-top:0}
 @media(max-width:760px){.immo-transaction .transaction-hero:not(:has(>img))>.professional-global-search{margin-inline:-14px}}
 .immo-transaction .professional-global-search .tim-premium-search{position:relative!important;inset:auto!important;width:calc(100% - 20px)!important;margin:8px auto!important;height:auto!important;max-height:none!important;background:#174e90!important;box-sizing:border-box!important;overflow:visible!important}\n .immo-transaction .transaction-sidebar{min-width:0}
 .immo-transaction .transaction-sidebar .immo-search{margin:0;max-width:none;padding:17px;background:#fff;border:1px solid #e4e9ef;border-radius:14px}
 .immo-transaction .transaction-sidebar h2{font-size:22px;margin:0 0 18px;color:#174e90}
 .immo-transaction .transaction-sidebar .search-grid{grid-template-columns:minmax(0,1fr);gap:19px}
 .immo-transaction .transaction-sidebar .field>label,.immo-transaction .transaction-sidebar .field-title{font-size:14px;letter-spacing:0;line-height:1.3;text-transform:none}
 .immo-transaction .transaction-sidebar :is(input,select){font-size:14px;min-height:44px;padding:10px 8px}
 .immo-transaction .transaction-sidebar input[type=checkbox]{min-height:0}
 .immo-transaction .transaction-sidebar .advanced-list,.immo-transaction .transaction-sidebar .checklist{grid-template-columns:minmax(0,1fr)}
 .immo-transaction .transaction-sidebar .checklist label{font-size:13px}
 .immo-transaction .transaction-sidebar .search-actions button{width:100%;justify-content:center}
 .immo-transaction .transaction-sidebar .advanced-header{flex-wrap:wrap}
 .immo-transaction .immo-sidebar-accordions{display:grid;gap:8px;margin-top:16px}
 .immo-transaction .immo-accordion{border:1px solid #d5e0ec;border-radius:9px;background:#fff;overflow:hidden}
 .immo-transaction .immo-accordion summary{display:flex;align-items:center;justify-content:space-between;gap:8px;list-style:none;padding:13px 10px;font-size:17px;font-weight:800;color:#174e90;cursor:pointer}
 .immo-transaction .professional-sidebar .immo-accordion summary{background:#ffdb00;color:#174e90;font-weight:900;font-size:17px}
 .immo-transaction .professional-sidebar .immo-accordion[open] summary{background:#ffdb00;border-bottom:1px solid #174e90}
 .immo-transaction .professional-sidebar .immo-accordion summary:hover{background:#ffdb00}
 .immo-transaction .professional-sidebar h2{font-weight:900;color:#174e90}
 .immo-transaction .immo-accordion summary::-webkit-details-marker{display:none}
 .immo-transaction .immo-accordion summary:hover{background:#ffdb00}
 .immo-transaction .immo-accordion[open] summary{background:#ffdb00;border-bottom:1px solid #ffdb00}
 .immo-transaction .immo-accordion[open] summary svg{transform:rotate(180deg)}
 .immo-transaction .immo-accordion .checklist{padding:10px 12px;gap:9px;grid-template-columns:1fr}
 .immo-transaction .immo-accordion .checklist label{font-size:16px;line-height:1.45;align-items:center;cursor:pointer}
 .immo-transaction .immo-accordion .checklist input{flex-shrink:0;width:17px;height:17px;min-height:0;margin:0}
 
 .immo-transaction .transaction-content{min-width:0}
 .immo-transaction .results-top{background:#fff;border-radius:12px;padding:16px;margin:0 0 12px;border:1px solid #e1e6ec}
 .immo-transaction .results-top h2{font-size:clamp(19px,2vw,26px)}
 .immo-transaction .transaction-view{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px}
 .immo-transaction .transaction-view button,.immo-transaction .transaction-mobile-filter{border:1px solid #174e90;border-radius:8px;background:#fff;color:#174e90;font-weight:800;padding:11px 15px}
 .immo-transaction .transaction-view button[aria-pressed=true]{background:#174e90;color:#fff}
 .immo-transaction .result-cards{grid-template-columns:repeat(2,minmax(0,1fr));gap:15px}
 .immo-transaction .property{position:relative}
 .immo-transaction .property-body h3{font-size:19px;line-height:1.2}
 .immo-transaction .property-bottom{flex-wrap:wrap}
 .immo-transaction .location,.immo-transaction .details{font-size:14px}
 .immo-transaction .tags span{font-size:12px}
 .immo-transaction .transaction-fav{position:absolute;right:10px;top:10px;z-index:1}
 .immo-transaction .transaction-mobile-filter{display:none}
 @media(max-width:900px){.immo-transaction .transaction-layout{grid-template-columns:minmax(235px,280px) minmax(0,1fr)}.immo-transaction .result-cards{grid-template-columns:minmax(0,1fr)}}
 @media(max-width:760px){.immo-transaction .transaction-layout{display:block}.immo-transaction .transaction-sidebar:not(.is-open){display:none}.immo-transaction .transaction-sidebar{margin-bottom:14px}.immo-transaction .transaction-mobile-filter{display:block;width:100%;margin-bottom:12px}.immo-transaction .transaction-top-fields{grid-template-columns:1fr}.immo-transaction .transaction-hero{padding:18px 14px}.immo-transaction .transaction-content{width:100%}}

 /* Accueil Immobilier : la recherche rapide reprend le gabarit latéral de
    l'Automobile. Les pages de transaction et le bandeau restent inchangés. */
 .immo-v2:not(.immo-transaction) .immo-home-layout{display:grid;grid-template-columns:minmax(265px,320px) minmax(0,1fr);gap:18px;align-items:start;min-width:0;width:100%}
 .immo-v2:not(.immo-transaction) :is(.immo-home-sidebar,.immo-home-content){min-width:0}
 html:root body #tim-category-shell .immo-v2:not(.immo-transaction) .immo-home-sidebar .immo-search{margin:0!important;padding:12px!important;position:relative;max-width:none!important;box-shadow:none}
 .immo-home-sidebar .search-grid{grid-template-columns:minmax(0,1fr);gap:15px}
 .immo-home-sidebar .field>label,.immo-home-sidebar .field-title{font-size:16px;line-height:1.35}
 .immo-home-sidebar .field input:not([type="checkbox"]):not([type="radio"]),.immo-home-sidebar .field select{min-height:44px;padding:9px 10px;font-size:16px}
 .immo-home-sidebar .number-pills{gap:5px}
 .immo-home-sidebar .number-pills button{min-width:34px;min-height:36px;font-size:15px}
 .immo-home-sidebar .immo-sidebar-accordions{display:grid;gap:8px;margin-top:16px}
 .immo-home-sidebar .immo-accordion{border:1px solid #d5e0ec;border-radius:8px;background:#fff;overflow:hidden}
 .immo-home-sidebar .immo-accordion summary{display:flex;align-items:center;justify-content:space-between;gap:8px;list-style:none;padding:12px 10px;font-size:17px;font-weight:800;cursor:pointer}
 .immo-home-sidebar .immo-accordion summary::-webkit-details-marker{display:none}
 .immo-home-sidebar .immo-accordion[open] summary svg{transform:rotate(180deg)}
 .immo-home-sidebar .immo-accordion .checklist{padding:10px 12px;gap:9px;grid-template-columns:1fr}
 .immo-home-sidebar .immo-accordion .checklist label{font-size:15px;line-height:1.4;align-items:center;cursor:pointer}
 .immo-home-sidebar .immo-accordion .checklist input{flex-shrink:0;width:18px;height:18px;min-height:0;margin:0}
 .immo-home-sidebar .search-actions button{width:100%;justify-content:center;min-height:44px;padding:10px}
 .immo-home-content .results-top{margin:0 0 12px;background:#fff;border:1px solid #dce5ef;border-radius:12px;padding:14px}
 .immo-home-content .result-cards{grid-template-columns:repeat(3,minmax(0,1fr));gap:13px}
 .immo-home-content .property-bottom{flex-wrap:wrap}
 .immo-v2:not(.immo-transaction) .transaction-mobile-filter{display:none;background:#092855;color:#fff;border:0;border-radius:8px;padding:12px 15px;font-weight:850;cursor:pointer;min-height:44px}
 @media(max-width:1250px){.immo-home-content .result-cards{grid-template-columns:repeat(2,minmax(0,1fr))}}
 @media(max-width:1000px){.immo-v2:not(.immo-transaction) .immo-home-layout{grid-template-columns:minmax(235px,280px) minmax(0,1fr);gap:12px}.immo-home-content .result-cards{grid-template-columns:repeat(2,minmax(0,1fr))}}
 @media(min-width:761px) and (max-width:900px){.immo-home-content .result-cards{grid-template-columns:minmax(0,1fr)}}
 @media(max-width:760px){.immo-v2:not(.immo-transaction) .immo-home-layout{display:block}.immo-home-sidebar:not(.is-open){display:none}.immo-home-sidebar{margin-bottom:14px}.immo-v2:not(.immo-transaction) .transaction-mobile-filter{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-bottom:12px}}
 @media(max-width:520px){.immo-home-content .result-cards{grid-template-columns:minmax(0,1fr)}}

`}</style>
 {dedicated?<header className="transaction-hero" style={transactionBanner?{padding:0,background:"transparent",overflow:"hidden"}:undefined}>{transactionBanner?<><h1 style={{position:"absolute",width:1,height:1,overflow:"hidden",clipPath:"inset(50%)"}}>{transactionHeading(initialTransaction)}</h1><img src={"/"+encodeURIComponent(transactionBanner)} alt={transactionHeading(initialTransaction)} style={{display:"block",width:"100%",height:"auto",aspectRatio:"3 / 1",objectFit:"contain",borderRadius:12}}/></>:<><a href="/immobilier">← Immobilier</a><h1>{transactionHeading(initialTransaction)}</h1></>}{professional?<div className="professional-global-search"><GlobalSearch home initialCategory="immobilier" initialCategoryLabel="Immobilier professionnel" professional/></div>:<div className="professional-global-search"><GlobalSearch home initialCategory="immobilier" transactionSearch={{keyword,city:rayon==="france"?location:commune?.nom||"",transaction:transaction==="Achat"?"Vente":transaction,transactions,onKeyword:setKeyword,onCity:value=>{setRayon("france");setMyPosition(null);setCommune(null);setLocation(value)},onTransaction:changeTransaction,onSubmit:apply}}/></div>}</header>:<header className="immo-visual-hero" aria-label="Immobilier"><h1 style={{position:"absolute",width:1,height:1,overflow:"hidden",clipPath:"inset(50%)"}}>Immobilier</h1><div className="tim-compact-hero-photo" style={{backgroundImage:"url(/bandeaux-panoramiques/immobilier.webp)"}}><img src="/bandeaux-panoramiques/immobilier.webp" alt="Immobilier — résidences modernes et maison avec terrasse, au bord du lac" fetchPriority="high"/></div><GlobalSearch home initialCategory="immobilier"/></header>}
 <button type="button" className="transaction-mobile-filter" aria-expanded={filtersOpen} onClick={()=>setFiltersOpen(v=>!v)}><SlidersHorizontal size={17}/> {filtersOpen?"Masquer les filtres":"Afficher les filtres"}</button>
 <div className={dedicated?"transaction-layout":"immo-home-layout"}><div className={(dedicated?"transaction-sidebar"+(professional?" professional-sidebar":""):"immo-home-sidebar")+(filtersOpen?" is-open":"")}>
 <section className="immo-search tim-filter-surface" aria-label="Recherche immobilière">
 <h2 className="tim-filter-title">Recherche rapide</h2>
 <div className="search-grid">

 {!dedicated&&(professional?professionalGroups:optionGroups).filter(g=>g.title==="Type de transaction").map(g=><details key={g.title} className="immo-accordion"><summary><span>{g.title}{chosen.filter(x=>g.choices.includes(x)).length>0&&<small> ({chosen.filter(x=>g.choices.includes(x)).length})</small>}</span><ChevronDown size={19}/></summary><div className="checklist">{(g.title==="Type de bien"?pageTypes.slice(1):g.choices).map(x=><label key={x}><input type="checkbox" checked={chosen.includes(x)} onChange={()=>toggle(x)}/>{x}</label>)}</div></details>)}
 <details className="immo-accordion"><summary><span>Type de bien{chosen.filter(x=>propertyTypes.includes(x)).length>0&&<small> ({chosen.filter(x=>propertyTypes.includes(x)).length})</small>}</span><ChevronDown size={19}/></summary><div className="checklist">{pageTypes.slice(1).map(x=><label key={x}><input type="checkbox" checked={chosen.includes(x)} onChange={()=>{setPropertyType("Tous les biens");toggle(x)}}/>{x}</label>)}{!professional&&<label className="immo-select-criteria">Standing<select value={standingTags.find(x=>chosen.includes(x))||""} onChange={e=>selectTag(standingTags,e.target.value)}><option value="">Tous</option>{immoStandings.map(x=><option key={x} value={immoStandingTag(x)}>{x==="Standing"?"Standing +":x}</option>)}</select></label>}</div></details>

 <div className="field"><div className="field-title"><MapPin size={15}/> Ville / département</div>
 {rayon==="france"
 ?<input id="immo-location" aria-label="Ville, code postal ou département" placeholder="Ville, code postal ou département" value={location} onChange={e=>setLocation(e.target.value)}/>
 :myPosition?<span style={{fontWeight:800,color:"#1a5a30",fontSize:15}}>Position actuelle utilisée</span>:<CommuneSelect value={commune} onChange={setCommune}/>}
 </div>
 <div className="field"><label htmlFor="immo-rayon"><MapPin size={15}/> Rayon de recherche</label>
 <select id="immo-rayon" value={myPosition?"autour":rayon} disabled={positionPending} onChange={e=>{const value=e.target.value;if(value==="autour"){locateMe();return;}setRayon(value);setMyPosition(null);setPositionMessage("");if(value==="france"){setCommune(null);}else setLocation("");}}>
 <option value="autour">◎ Autour de moi — Utiliser ma position</option>
 {SEARCH_RADIUS_OPTIONS.map(option=><option key={option.value} value={option.value}>{option.label}</option>)}
 </select>
 {myPosition&&<div style={{display:"flex",flexDirection:"column",gap:6}}>
 <label htmlFor="immo-rayon-autour" style={{fontSize:14,fontWeight:800,color:"#174c3e"}}>✓ Autour de moi — Distance</label>
 <select id="immo-rayon-autour" aria-label="Distance autour de ma position" value={rayon} onChange={e=>setRayon(e.target.value)}>
 {SEARCH_RADIUS_OPTIONS.filter(option=>option.value!=="france").map(option=><option key={option.value} value={option.value}>{option.label}</option>)}
 </select>
 <button type="button" onClick={()=>{setMyPosition(null);setPositionMessage("");}} style={{alignSelf:"start",border:0,background:"none",color:"#174887",textDecoration:"underline",cursor:"pointer",padding:2,fontSize:13}}>Rechercher autour d'une ville</button>
 </div>}
 {positionPending&&<small role="status">Localisation en cours…</small>}
 {positionMessage&&<small role="status" style={{fontSize:12,color:"#5a5970"}}>{positionMessage}</small>}
 {rayon!=="france"&&!commune&&!myPosition&&!positionPending&&<small style={{fontSize:11,color:"#715527"}}>Choisissez une ville ou « Ma position » dans cette liste.</small>}
 </div>
 <div className="field"><div className="field-title">€ {dedicated&&["Location","Colocation"].includes(transaction)?"Loyer mensuel":dedicated&&transaction==="Location saisonnière"?"Budget du séjour":"Budget"}</div><div className="field-two"><input aria-label="Budget minimum" inputMode="numeric" type="number" placeholder="De €" value={minPrice} onChange={e=>setMinPrice(e.target.value)}/><input aria-label="Budget maximum" inputMode="numeric" type="number" placeholder="À €" value={maxPrice} onChange={e=>setMaxPrice(e.target.value)}/></div></div>
 <div className="field"><div className="field-title">▱ Surface</div><div className="field-two"><input aria-label="Surface minimale" inputMode="numeric" type="number" placeholder="De m²" value={minArea} onChange={e=>setMinArea(e.target.value)}/><input aria-label="Surface maximale" inputMode="numeric" type="number" placeholder="À m²" value={maxArea} onChange={e=>setMaxArea(e.target.value)}/></div></div>
{!professional&&(<div className="field"><div className="field-title">Nombre de pièces</div><div className="number-pills">{[0,1,2,3,4,5,6].map(x=><button type="button" className={rooms===x?"active":""} aria-pressed={rooms===x} key={x} onClick={()=>setRooms(x)}>{x===0?"Tous":x===6?"6+":x}</button>)}</div></div>)}
{!professional&&(<div className="field"><div className="field-title">Chambres</div><div className="number-pills">{[0,1,2,3,4,5].map(x=><button type="button" className={beds===x?"active":""} aria-pressed={beds===x} key={x} onClick={()=>setBeds(x)}>{x===0?"Tous":x===5?"5+":x}</button>)}</div></div>)}

 </div>
 <div className="immo-sidebar-accordions" aria-label="Filtres détaillés">{(professional?professionalGroups:optionGroups).filter(g=>g.title!=="Type de bien"&&g.title!=="Type de transaction").map(g=><details key={g.title} className="immo-accordion"><summary><span>{g.title}{chosen.filter(x=>g.choices.includes(x)).length>0&&<small> ({chosen.filter(x=>g.choices.includes(x)).length})</small>}</span><ChevronDown size={19}/></summary><div className="checklist">{g.choices.filter(x=>x!=="Suite parentale").map(x=><label key={x}><input type="checkbox" checked={chosen.includes(x)} onChange={()=>toggle(x)}/>{x}</label>)}{g.title==="Extérieurs & confort"&&<label className="immo-select-criteria">Suite parentale<select value={suiteTags.find(x=>chosen.includes(x))||""} onChange={e=>selectTag(suiteTags,e.target.value)}><option value="">Tous</option><option value="Suite parentale">Présente (nombre indifférent)</option>{immoSuiteCounts.map(x=><option key={x} value={immoSuiteTag(x)}>{x}</option>)}</select></label>}{g.title==="Énergie & construction"&&<label className="immo-select-criteria">Exposition<select value={orientationTags.find(x=>chosen.includes(x))||""} onChange={e=>selectTag(orientationTags,e.target.value)}><option value="">Toutes</option>{immoOrientations.map(x=><option key={x} value={immoOrientationTag(x)}>{x}</option>)}</select></label>}</div></details>)}</div>
 <div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:16}}><label style={{display:"flex",alignItems:"center",gap:6}}><input type="checkbox" checked={showDemo} onChange={e=>setShowDemo(e.target.checked)} style={{width:18}}/> {dedicated?"Inclure les exemples du catalogue":"Inclure les spécimens test"}</label></div><div className="search-actions"><button type="button" className="primary" onClick={apply}><Search size={16}/> RECHERCHER</button><button type="button" onClick={reset}><X size={15}/> Effacer</button></div>


 </section></div><div className={dedicated?"transaction-content":"immo-home-content"}>

 <div className="results-top" id="annonces-immobilieres"><div style={{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}><h2>{dedicated?"Résultats de recherche":"ANNONCES IMMOBILIÈRES"}</h2><span className="demo-pill">{loading?"Chargement…":visible.filter(p=>!p.demo).length+" annonce(s) publiée(s)"+(showDemo?" · "+visible.filter(p=>p.demo).length+" exemple(s) de test":"")+(truncated?" · 1 000 plus récentes":"")}</span></div><label style={{fontSize:12,color:"#466182"}}>Trier par : <select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Trier les annonces"><option value="recent">Plus récents</option><option value="prix-croissant">Prix croissant</option><option value="prix-decroissant">Prix décroissant</option><option value="surface">Plus grande surface</option></select></label></div>
 {dedicated&&<ImmoTransactionExtras criteria={criteria} restore={restore} mapMode={mapMode} setMapMode={setMapMode} properties={visible.filter(p=>!p.demo)} positionActive={Boolean(myPosition)}/>}
 {rayon!=="france"&&geoLoading&&<p role="status" style={{fontSize:12,color:"#496080"}}>Localisation des biens en cours…</p>}
 {rayon!=="france"&&(commune||myPosition)&&<p style={{fontSize:12,color:"#496080"}}>Recherche à {rayon} km autour de {myPosition?"votre position":commune?.nom} — distance à vol d’oiseau calculée depuis le centre des communes pour les biens.</p>}
 {loadError&&<p role="alert">{loadError}</p>}{loadError&&!visible.length?<div className="empty" role="alert">{loadError}<button onClick={()=>window.location.reload()}>Réessayer</button></div>:loading?<p role="status">Chargement des annonces immobilières…</p>:mapMode&&dedicated?null:visible.length?<section className="result-cards" aria-label="Annonces immobilières">{visible.map(p=><article className="property" key={p.id}><a href={p.href||"/annonces/"+p.id} style={{display:"block",color:"inherit",textDecoration:"none"}}><div className="photo">{p.photo?<img alt={p.title} src={p.photo} loading="lazy"/>:<div style={{display:"grid",placeItems:"center",height:"100%",color:"#526781"}}>Photo non disponible</div>}</div><div className="property-body">{p.demo&&<small className="immo-test-label">Spécimen test · photo d’illustration</small>}<h3>{p.title}</h3><span className="location"><MapPin size={13}/>{p.city} ({p.postal}) · {p.transaction}</span><div className="property-bottom"><div className="details">{p.area>0&&<span><House size={13}/>{p.area} m²</span>}{p.rooms>0&&<span><Building2 size={13}/>{p.rooms} pièces</span>}{p.beds>0&&<span><BedDouble size={13}/>{p.beds} ch.</span>}</div><span className="price" style={immoPriceStyle}>{p.price===null?(p.demo?"Prix à confirmer":"Prix sur demande"):eur(p.price)}{p.transaction==="Location"&&p.price!==null?" / mois":""}</span></div><div className="tags">{p.dpe!=="—"&&<span>DPE {p.dpe}</span>}{p.tags.slice(0,3).map(t=><span key={t}>{t}</span>)}</div>{p.agency&&<p style={{fontSize:12}}>{p.agency}</p>}<p style={{fontWeight:800,color:"#164caa"}}>{p.demo?"Voir la fiche test →":"Voir le bien →"}</p></div></a>{dedicated&&!p.demo&&<div className="transaction-fav"><FavoriteAnnonceButton annonceId={p.id}/></div>}</article>)}</section>:<div className="empty"><strong>Aucune annonce publiée ne correspond à ces critères.</strong><p>Modifiez vos critères pour élargir la recherche.</p><button type="button" onClick={reset} style={{padding:10,borderRadius:8,border:"1px solid #c9d8ee",background:"white"}}>Réinitialiser la recherche</button> <a href="/deposer/immobilier" style={{display:"inline-block",padding:10,background:"#ffdb00",color:"#082b60",borderRadius:8,fontWeight:800}}>Déposer une annonce immobilière</a></div>}
 </div></div>
  {!dedicated&&<><section style={{width:"100%",maxWidth:"100%",margin:"16px auto",borderRadius:12,overflow:"hidden",background:"#174e90",color:"white"}}><a href="/immobilier/estimation" aria-label="Estimez votre bien immobilier gratuitement" style={{display:"block",textDecoration:"none",color:"inherit"}}><ImmoEstimateBanner/><span style={{position:"absolute",width:1,height:1,padding:0,overflow:"hidden",clipPath:"inset(50%)"}}>Estimez mon bien gratuitement</span></a></section><ImmoDiscovery published={properties} examples={showDemo?demoProperties:[]} nearby={location.trim()||myPosition||commune?visible.filter(p=>!p.demo):[]} nearbyExamples={location.trim()||myPosition||commune?visible.filter(p=>p.demo&&p.id.startsWith("ref-")):[]} place={location.trim()||commune?.nom||(myPosition?"Autour de moi":"")} agencyPlace={commune?.nom||location.trim()} loading={loading} error={loadError}/><p style={{margin:"16px 0"}}><a href="/immobilier/specimens">Catalogue immobilier</a></p></>}
 {!dedicated&&<><div className="benefits"><div><Sparkles size={29}/><span><strong>CONSEILS PERSONNALISÉS</strong>Parcours MIA à développer</span></div><div><ShieldCheck size={29}/><span><strong>SÉCURITÉ & CONFIANCE</strong>Informations à vérifier</span></div></div>

 <section id="outils-immobiliers" style={{marginTop:24}}><h2>Outils gratuits pour votre projet</h2><p><a href="/immobilier/dossier">Tout savoir sur l’immobilier — journal, dossiers et outils gratuits</a> · <a href="/professionnel/apercu">Découvrir une vitrine professionnelle</a></p><ImmoFinance/></section></>}</main>;
}
