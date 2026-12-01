"use client";
import {useEffect,useMemo,useState} from "react";
import CommuneSelect,{type CommuneOption} from "../components/CommuneSelect";
import type {SearchCenter} from "../components/AroundMeButton";
import {SEARCH_RADIUS_OPTIONS,distanceKm} from "../lib/searchRadius";
import {ArrowRight, Bath, BedDouble, Building2, CheckCircle2, ChevronDown, ChevronUp, Heart, House, MapPin, Menu, Search, ShieldCheck, SlidersHorizontal, Sparkles, TreePine, X} from "lucide-react";

type Property={id:number;title:string;city:string;postal:string;transaction:"Achat"|"Location";type:string;price:number;area:number;rooms:number;beds:number;photo:string;tags:string[];dpe:string;outdoor:string[];};
const examples:Property[]=[
{id:1,title:"Appartement T3 lumineux",city:"Lyon",postal:"69003",transaction:"Achat",type:"Appartement",price:265000,area:68,rooms:3,beds:2,photo:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=960&q=85",tags:["Balcon","Ascenseur","Fibre optique"],dpe:"C",outdoor:["Balcon"]},
{id:2,title:"Maison familiale avec jardin",city:"Toulouse",postal:"31000",transaction:"Achat",type:"Maison",price:398000,area:120,rooms:5,beds:4,photo:"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=960&q=85",tags:["Jardin","Parking privé","Garage"],dpe:"D",outdoor:["Jardin"]},
{id:3,title:"Appartement T4 avec terrasse",city:"Bordeaux",postal:"33000",transaction:"Achat",type:"Appartement",price:345000,area:85,rooms:4,beds:3,photo:"https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=960&q=85",tags:["Terrasse","Ascenseur","Parking privé"],dpe:"B",outdoor:["Terrasse"]},
{id:4,title:"Villa avec piscine",city:"Aix-en-Provence",postal:"13100",transaction:"Achat",type:"Villa",price:695000,area:150,rooms:5,beds:4,photo:"https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=960&q=85",tags:["Piscine","Jardin","Climatisation"],dpe:"C",outdoor:["Piscine","Jardin"]},
{id:5,title:"Studio proche des transports",city:"Nice",postal:"06000",transaction:"Location",type:"Appartement",price:790,area:31,rooms:1,beds:1,photo:"https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=960&q=85",tags:["Meublé","Fibre optique"],dpe:"D",outdoor:[]},
{id:6,title:"Terrain constructible",city:"Montpellier",postal:"34000",transaction:"Achat",type:"Terrain",price:139000,area:600,rooms:0,beds:0,photo:"https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=960&q=85",tags:["Terrain plat"],dpe:"—",outdoor:[]}
];
const optionGroups=[
{title:"Type de transaction",choices:["Achat","Location","Colocation","Viager","Location-accession","Immobilier neuf"]},
{title:"Type de bien",choices:["Appartement","Maison","Villa","Studio","Duplex","Loft","Terrain","Parking / garage","Immeuble","Commerce","Bureaux"]},
{title:"Extérieurs & confort",choices:["Balcon","Terrasse","Jardin","Piscine","Garage","Parking privé","Ascenseur","Climatisation","Cheminée / poêle","Dépendance","Suite parentale","Dressing","Buanderie","Cellier","Cuisine équipée","Cuisine ouverte","Salle de bains supplémentaire","WC séparés","Sous-sol","Cave","Combles aménagés","Véranda","Pergola","Jardin clôturé","Terrain arboré","Piscine chauffée","Fibre optique","Borne de recharge","Plain-pied","Accessible PMR"]},
{title:"Énergie & construction",choices:["DPE A","DPE B","DPE C","DPE D","DPE E","DPE F","DPE G","Rénové","Travaux à prévoir","Neuf","Double vitrage","Chauffage électrique","Pompe à chaleur","Gaz","Exposition sud","Exposition est-ouest","Isolation renforcée","Chauffage au sol","Panneaux solaires","Logement BBC","RE2020"]},
{title:"Location & investissement",choices:["Meublé","Non meublé","Colocation acceptée","Disponible immédiatement","Charges comprises","Copropriété","Vendu loué","Taxe foncière précisée","Rentabilité affichée","Location saisonnière autorisée","Investissement locatif","Sans vis-à-vis","Faibles charges"]},
{title:"Annonces & vendeur",choices:["Particulier","Professionnel","Avec photos","Avec vidéo","Visite virtuelle","Annonce vérifiée","Baisse de prix","Publiée cette semaine"]}
];
function eur(n:number){return new Intl.NumberFormat("fr-FR").format(n)+" €";}
function normalize(s:string){return s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();}
const immobilierBanners=[
 {src:"https://images.unsplash.com/photo-1783125127199-860da9744dcc?auto=format&fit=crop&w=2000&q=85",alt:"Maison contemporaine et piscine dans un jardin ensoleillé"},
 {src:"https://images.unsplash.com/photo-1635108201275-b1863fcb9eeb?auto=format&fit=crop&w=2000&q=85",alt:"Maison familiale et grand jardin arboré"},
 {src:"https://images.unsplash.com/photo-1685486230154-a978508098c8?auto=format&fit=crop&w=2000&q=85",alt:"Maison de campagne au bord d'une rivière"},
 {src:"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=85",alt:"Villa moderne dans un jardin paysager"},
 {src:"https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=2000&q=85",alt:"Résidence d'appartements avec balcons"},
 {src:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=85",alt:"Intérieur lumineux d'une habitation contemporaine"},
 {src:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85",alt:"Maison moderne avec jardin"}
];
export default function ImmobilierPage(){
 const [banniereActive,setBanniereActive]=useState(0);
 useEffect(()=>{
  const timer=window.setInterval(()=>setBanniereActive(i=>(i+1)%immobilierBanners.length),8500);
  return ()=>window.clearInterval(timer);
 },[]);

 const [transaction,setTransaction]=useState("Achat");
 const [propertyType,setPropertyType]=useState("Tous les biens");
 const [location,setLocation]=useState("");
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
 const [advanced,setAdvanced]=useState(false);const [chosen,setChosen]=useState<string[]>([]);
 const [sort,setSort]=useState("recent");const [favorites,setFavorites]=useState<number[]>([]);
 const [applied,setApplied]=useState(0);const [help,setHelp]=useState(false);
 const toggle=(s:string)=>setChosen(p=>p.includes(s)?p.filter(v=>v!==s):[...p,s]);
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
 // Les exemples immobiliers n'ont pas encore de coordonnées propres : on utilise
 // les centres des communes retournés par l'annuaire officiel, sans inventer des positions.
 useEffect(()=>{
   if(rayon==="france")return;
   let active=true;
   setGeoLoading(true);
   Promise.all(examples.map(async (p)=>{
     try {
       const response=await fetch("/api/communes?q="+encodeURIComponent(p.postal));
       if(!response.ok)return null;
       const data=await response.json() as {communes?:CommuneOption[]};
       const found=(data.communes||[]).find(c=>c.codePostal===p.postal&&(normalize(c.nom)===normalize(p.city)||normalize(c.nom).startsWith(normalize(p.city)+" ")));
       return found?{postal:p.postal,latitude:found.latitude,longitude:found.longitude}:null;
     }catch{return null;}
   })).then(results=>{
     if(!active)return;
     const coords:Record<string,{latitude:number;longitude:number}>={};
     for(const result of results)if(result)coords[result.postal]={latitude:result.latitude,longitude:result.longitude};
     setCityCoords(coords);
   }).finally(()=>{if(active)setGeoLoading(false)});
   return ()=>{active=false};
 },[rayon]);
 const visible=useMemo(()=>{
   let items=examples.filter(p=>{
     if(transaction!=="Tous" && p.transaction!==transaction)return false;
     if(propertyType!=="Tous les biens" && p.type!==propertyType)return false;
     if(rayon==="france"){
       if(location && !normalize(p.city+" "+p.postal).includes(normalize(location.trim())))return false;
     }else{
       const coords=cityCoords[p.postal];
       const center=myPosition??commune;
       if(!center||!coords||distanceKm(center.latitude,center.longitude,coords.latitude,coords.longitude)>Number(rayon))return false;
     }
     if(minPrice && p.price<Number(minPrice))return false;
     if(maxPrice && p.price>Number(maxPrice))return false;
     if(minArea && p.area<Number(minArea))return false;
     if(maxArea && p.area>Number(maxArea))return false;
     if(rooms>0 && p.rooms<rooms)return false;
     if(beds>0 && p.beds<beds)return false;
     const transactionOptions=["Achat","Location","Colocation","Viager","Location-accession","Immobilier neuf"];
     const typeOptions=["Appartement","Maison","Villa","Studio","Duplex","Loft","Terrain","Parking / garage","Immeuble","Commerce","Bureaux"];
     if(!chosen.every(x=>{
       if(transactionOptions.includes(x))return p.transaction===x;
       if(typeOptions.includes(x))return p.type===x;
       if(x.startsWith("DPE "))return p.dpe===x.slice(4);
       if(x==="Avec photos")return Boolean(p.photo);
       return p.tags.includes(x);
     }))return false;
     return true;
   });
   if(sort==="prix-croissant")items=[...items].sort((a,b)=>a.price-b.price);
   if(sort==="prix-decroissant")items=[...items].sort((a,b)=>b.price-a.price);
   if(sort==="surface")items=[...items].sort((a,b)=>b.area-a.area);
   return items;
 },[transaction,propertyType,location,rayon,commune,myPosition,cityCoords,minPrice,maxPrice,minArea,maxArea,rooms,beds,chosen,sort,applied]);
 const apply=()=>{setApplied(x=>x+1);setAdvanced(false)};
 const reset=()=>{setTransaction("Achat");setPropertyType("Tous les biens");setLocation("");setRayon("france");setCommune(null);setMyPosition(null);setMinPrice("");setMaxPrice("");setMinArea("");setMaxArea("");setRooms(0);setBeds(0);setChosen([]);setApplied(x=>x+1)};
 return <main className="immo-v2">
 <style>{`
 .immo-v2{font-family:Arial,Helvetica,sans-serif;color:#061e56;background:#fff;min-width:0;padding:0 12px 40px}
 .immo-v2 *{box-sizing:border-box}
 .immo-v2 button,.immo-v2 input,.immo-v2 select{font:inherit}
 .immo-v2 button{cursor:pointer}
 .immo-v2 .immo-hero{position:relative;min-height:290px;overflow:hidden;border-radius:17px 17px 0 0;background:linear-gradient(100deg,#c8edfc9c,#e9f8ff70),url("https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85") center 48%/cover}
 .immo-v2 .immo-hero:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#d9f3ffdc 0%,#ffffffe6 35%,#ffffff9f 65%,#c9eeff55 100%)}
 .immo-v2 .immo-hero-inner{position:relative;z-index:1;text-align:center;padding:24px 18px 70px}
 .immo-v2 .immo-brand{margin:0;color:#09267b;font-size:clamp(35px,4.2vw,72px);font-weight:950;letter-spacing:-.055em;font-style:italic;line-height:1.04}
 .immo-v2 .immo-brand em{color:#f7b900;font-style:italic;font-size:.57em;letter-spacing:-.025em}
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
 .immo-v2 .search-actions button:hover,.immo-v2 .number-pills button:hover{border-color:#f5c400}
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
 .immo-v2 .price{white-space:nowrap;font-size:17px;color:#092d90;font-weight:900}
 .immo-v2 .tags{display:flex;gap:5px;flex-wrap:wrap;margin-top:10px}
 .immo-v2 .tags span{font-size:10px;border-radius:6px;background:#eef4fc;color:#244a86;padding:4px 6px}
 .immo-v2 .empty{background:#f8fbff;border:1px dashed #c9d8ea;border-radius:12px;padding:30px;text-align:center}
 .immo-v2 .benefits{margin-top:20px;background:#edf5ff;border-radius:14px;padding:16px;display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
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
 .immo-v2 .immo-more-filters-button:hover,.immo-v2 .immo-more-filters-button:focus-visible{background:#ffdf36;color:#082650;border-color:#e4b900}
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
 .immo-v2 .immo-brand em{font-size:.52em!important;color:#ffbe00!important;white-space:nowrap!important}
 .immo-v2 .immo-tagline{font-size:clamp(15px,1.5vw,25px)!important}
 @media(max-width:760px){.immo-v2 .immo-hero{min-height:255px!important}.immo-v2 .immo-hero-inner{padding:60px 10px 60px!important}.immo-v2 .mia-tag{right:7px;top:6px;font-size:10px}}

 /* Sept photos naturelles : texte fixe, photographie changeante et ratio Accueil. */
 .immo-v2 .immo-hero.immo-photo-carousel{
  display:block!important;position:relative!important;aspect-ratio:1362/294!important;
  min-height:0!important;height:auto!important;overflow:hidden!important;
  background:#d6e8f4!important;border-radius:16px!important;
 }
 .immo-v2 .immo-hero.immo-photo-carousel::before,.immo-v2 .immo-hero.immo-photo-carousel::after{display:none!important;content:none!important}
 .immo-v2 .immo-hero .immo-photo-slide{
  display:block;position:absolute;inset:0;width:100%;height:100%;
  object-fit:cover;object-position:center 55%;opacity:0;
  transition:opacity 1.15s ease-in-out;filter:saturate(1.02);
 }
 .immo-v2 .immo-hero .immo-photo-slide.active{opacity:1}
 .immo-v2 .immo-photo-shade{
  position:absolute;inset:0;pointer-events:none;z-index:1;
  background:linear-gradient(to bottom,rgba(239,249,255,.82) 0%,rgba(244,251,255,.83) 53%,rgba(238,247,255,.19) 100%);
 }
 .immo-v2 .immo-photo-copy{
  position:absolute;z-index:2;inset:0;display:flex;flex-direction:column;
  align-items:center;justify-content:flex-start;padding:clamp(12px,2.1vw,30px) 15% 10px 8%;
  text-align:center;pointer-events:none;
 }
 .immo-v2 .immo-photo-copy h1{
  color:#092c83;font-family:Arial,Helvetica,sans-serif;font-style:italic;
  font-size:clamp(18px,2.6vw,42px);line-height:1.13;
  letter-spacing:-.03em;font-weight:900;margin:0;text-shadow:0 1px 5px #fff;
  white-space:nowrap;
 }
 .immo-v2 .immo-photo-benefits{
  display:flex;align-items:center;justify-content:center;gap:clamp(5px,.9vw,15px);
  margin-top:clamp(15px,2.1vw,30px);
  color:#092c83;font-size:clamp(10px,1.08vw,17px);font-weight:850;line-height:1.2;
 }
 .immo-v2 .immo-photo-benefits span{
  display:flex;align-items:center;text-align:left;gap:clamp(4px,.55vw,10px);
  padding-right:clamp(6px,1vw,17px);border-right:1px solid #12378f;
 }
 .immo-v2 .immo-photo-benefits span:last-child{border:0;padding:0}
 .immo-v2 .immo-photo-benefits svg{width:clamp(20px,2.6vw,44px);height:clamp(20px,2.6vw,44px);flex:none}
 .immo-v2 .immo-photo-mia{
  position:absolute;z-index:3;top:clamp(7px,1.25vw,19px);right:clamp(7px,1.25vw,20px);
  background:rgba(255,255,255,.95);border:2px solid #0e317e;border-radius:12px;
  padding:clamp(5px,.7vw,12px);color:#082e83;text-align:center;
  font-size:clamp(9px,.85vw,14px);line-height:1.1;font-weight:900;
  box-shadow:0 2px 6px #001c441e;
 }
 .immo-v2 .immo-photo-mia strong{display:block;color:#079253;font-size:clamp(18px,2.2vw,34px);line-height:1.08}
 .immo-v2 .immo-photo-dots{
  position:absolute;bottom:clamp(4px,.65vw,10px);left:50%;transform:translateX(-50%);
  display:flex;gap:7px;z-index:5;
 }
 .immo-v2 .immo-photo-dots button{
  width:9px;height:9px;border-radius:50%;border:1px solid #fff;background:#ffffffa3;
  box-shadow:0 1px 4px #0e255e76;padding:0;cursor:pointer;
 }
 .immo-v2 .immo-photo-dots button.active{background:#0b3387}
 @media(max-width:760px){
  .immo-v2 .immo-hero.immo-photo-carousel{aspect-ratio:3/1!important}
  .immo-v2 .immo-photo-copy{padding:10px 15% 5px 5%;align-items:flex-start}
  .immo-v2 .immo-photo-copy h1{white-space:normal;text-align:left;font-size:clamp(12px,2.8vw,20px)}
  .immo-v2 .immo-photo-benefits{gap:4px;margin-top:8px;font-size:clamp(7px,1.5vw,10px)}
  .immo-v2 .immo-photo-benefits svg{width:15px;height:15px}
  .immo-v2 .immo-photo-benefits span{padding-right:3px}
  .immo-v2 .immo-photo-mia{font-size:7px;right:4px;top:4px;border-width:1px;padding:4px;border-radius:5px}
  .immo-v2 .immo-photo-mia strong{font-size:12px}
  .immo-v2 .immo-photo-dots button{width:6px;height:6px}
 }
 @media(prefers-reduced-motion:reduce){.immo-v2 .immo-photo-slide{transition:none}}
  `}</style>
 <header className="immo-hero tim-uniform-banner immo-photo-carousel" aria-label="Bannière Immobilier — sept photos de biens et de paysages">
 {immobilierBanners.map((photo,index)=><img key={photo.src} className={`immo-photo-slide ${index===banniereActive?"active":""}`} src={photo.src} alt={photo.alt} loading={index===0?"eager":"lazy"} onError={e=>{e.currentTarget.style.opacity="0"}}/>)}
 <div className="immo-photo-shade" aria-hidden="true"/>
 <div className="immo-photo-copy">
  <h1>Trouvez le bien idéal partout en France</h1>
  <div className="immo-photo-benefits">
   <span><ShieldCheck/>Annonces<br/> vérifiées</span>
   <span><House/>Large choix<br/> de biens</span>
   <span><Sparkles/>Meilleurs<br/> prix</span>
   <span><CheckCircle2/>Accompagnement<br/> personnalisé</span>
  </div>
 </div>
 <div className="immo-photo-mia">ANNONCES<br/>VÉRIFIÉES PAR<strong>✓ MIA</strong></div>
 <div className="immo-photo-dots" aria-label="Choisir la photographie">
  {immobilierBanners.map((photo,index)=><button key={photo.src} type="button" className={index===banniereActive?"active":""} aria-label={`Photo ${index+1} sur 7`} aria-pressed={index===banniereActive} onClick={()=>setBanniereActive(index)}/>)}
 </div>
 </header>
 <section className="immo-search" aria-label="Recherche immobilière">
 <div className="search-grid">
 <div className="field"><label htmlFor="immo-transaction">⇄ Type de transaction</label><select id="immo-transaction" value={transaction} onChange={e=>setTransaction(e.target.value)}>{["Tous","Achat","Location","Colocation","Viager","Location-accession","Immobilier neuf"].map(x=><option key={x} value={x}>{x==="Tous"?"Toutes les transactions":x}</option>)}</select></div>
 <div className="field"><label htmlFor="immo-type"><House size={15}/> Type de bien</label><select id="immo-type" value={propertyType} onChange={e=>setPropertyType(e.target.value)}>{["Tous les biens","Appartement","Maison","Villa","Studio","Duplex","Loft","Terrain","Parking / garage","Immeuble","Commerce","Bureaux"].map(t=><option key={t}>{t}</option>)}</select></div>
 <div className="field"><div className="field-title"><MapPin size={15}/> Ville / département</div>
 {rayon==="france"
 ?<input id="immo-location" aria-label="Ville ou code postal" placeholder="Ville ou code postal" value={location} onChange={e=>setLocation(e.target.value)}/>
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
 <div className="field"><div className="field-title">€ Budget</div><div className="field-two"><input aria-label="Budget minimum" inputMode="numeric" type="number" placeholder="De €" value={minPrice} onChange={e=>setMinPrice(e.target.value)}/><input aria-label="Budget maximum" inputMode="numeric" type="number" placeholder="À €" value={maxPrice} onChange={e=>setMaxPrice(e.target.value)}/></div></div>
 <div className="field"><div className="field-title">▱ Surface</div><div className="field-two"><input aria-label="Surface minimale" inputMode="numeric" type="number" placeholder="De m²" value={minArea} onChange={e=>setMinArea(e.target.value)}/><input aria-label="Surface maximale" inputMode="numeric" type="number" placeholder="À m²" value={maxArea} onChange={e=>setMaxArea(e.target.value)}/></div></div>
 <div className="field"><div className="field-title">Nombre de pièces</div><div className="number-pills">{[0,1,2,3,4,5,6].map(x=><button type="button" className={rooms===x?"active":""} aria-pressed={rooms===x} key={x} onClick={()=>setRooms(x)}>{x===0?"Tous":x===6?"6+":x}</button>)}</div></div>
 <div className="field"><div className="field-title">Chambres</div><div className="number-pills">{[0,1,2,3,4,5].map(x=><button type="button" className={beds===x?"active":""} aria-pressed={beds===x} key={x} onClick={()=>setBeds(x)}>{x===0?"Tous":x===5?"5+":x}</button>)}</div></div>
 <div className="field immo-more-filters"><div className="field-title">Filtres supplémentaires</div><button type="button" className="immo-more-filters-button" aria-expanded={advanced} aria-controls="immo-advanced-filters" onClick={()=>setAdvanced(v=>!v)}><SlidersHorizontal size={19}/> PLUS DE FILTRES {advanced?<ChevronUp size={18}/>:<ChevronDown size={18}/>}</button></div>
 </div>
 <div className="search-actions"><button type="button" className="primary" onClick={apply}><Search size={16}/> RECHERCHER</button><button type="button" onClick={reset}><X size={15}/> Effacer</button></div>
 {advanced&&<div className="advanced" id="immo-advanced-filters"><div className="advanced-header"><h2>Affinez votre recherche</h2><span style={{fontSize:12,color:"#486084"}}>{chosen.length} option(s) choisie(s)</span></div><div className="advanced-list">{optionGroups.map(g=><div key={g.title} className="advanced-group"><h3>{g.title}</h3><div className="checklist">{g.choices.map(x=><label key={x}><input type="checkbox" checked={chosen.includes(x)} onChange={()=>toggle(x)}/>{x}</label>)}</div></div>)}</div><div className="search-actions"><button type="button" className="primary" onClick={apply}>Afficher les résultats <ArrowRight size={16}/></button></div></div>}
 </section>
 <div className="results-top"><div style={{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}><h2>ANNONCES IMMOBILIÈRES</h2><span className="demo-pill">{visible.length} exemple(s) de biens — Démonstration</span></div><label style={{fontSize:12,color:"#466182"}}>Trier par : <select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Trier les annonces"><option value="recent">Plus récents</option><option value="prix-croissant">Prix croissant</option><option value="prix-decroissant">Prix décroissant</option><option value="surface">Plus grande surface</option></select></label></div>
 {rayon!=="france"&&geoLoading&&<p role="status" style={{fontSize:12,color:"#496080"}}>Localisation des biens de démonstration en cours…</p>}
 {rayon!=="france"&&(commune||myPosition)&&<p style={{fontSize:12,color:"#496080"}}>Recherche à {rayon} km autour de {myPosition?"votre position":commune?.nom} — distance à vol d’oiseau calculée depuis le centre des communes pour les biens de démonstration.</p>}
 {visible.length?<section className="result-cards" aria-label="Biens de démonstration">{visible.map(p=><article className="property" key={p.id}><div className="photo"><img alt={p.title} src={p.photo} loading="lazy"/><button className="fav" type="button" aria-label={favorites.includes(p.id)?"Retirer des favoris":"Ajouter aux favoris"} aria-pressed={favorites.includes(p.id)} onClick={()=>setFavorites(o=>o.includes(p.id)?o.filter(n=>n!==p.id):[...o,p.id])}><Heart size={18} fill={favorites.includes(p.id)?"#e34564":"none"} color={favorites.includes(p.id)?"#e34564":"#0b2a62"}/></button><span className="demo-label">EXEMPLE — ANNONCE FICTIVE</span></div><div className="property-body"><h3>{p.title}</h3><span className="location"><MapPin size={13}/>{p.city} ({p.postal}) · {p.transaction}</span><div className="property-bottom"><div className="details"><span><House size={13}/>{p.area} m²</span>{p.rooms>0&&<span><Building2 size={13}/>{p.rooms} pièces</span>}{p.beds>0&&<span><BedDouble size={13}/>{p.beds} ch.</span>}</div><span className="price">{eur(p.price)}{p.transaction==="Location"?"/mois":""}</span></div><div className="tags"><span>DPE {p.dpe}</span>{p.tags.slice(0,3).map(t=><span key={t}>{t}</span>)}</div></div></article>)}</section>:<div className="empty"><strong>Aucun exemple ne correspond à ces critères.</strong><p>Les annonces sont fictives et limitées à six biens de démonstration.</p><button type="button" onClick={reset} style={{padding:10,borderRadius:8,border:"1px solid #c9d8ee",background:"white"}}>Réinitialiser la recherche</button></div>}
 <div className="benefits"><div><House size={29}/><span><strong>ESTIMATION</strong>Fonctionnalité à connecter aux données</span></div><div><Sparkles size={29}/><span><strong>CONSEILS PERSONNALISÉS</strong>Parcours MIA à développer</span></div><div><TreePine size={29}/><span><strong>MARCHÉ LOCAL</strong>Comparer votre secteur</span></div><div><ShieldCheck size={29}/><span><strong>SÉCURITÉ & CONFIANCE</strong>Informations à vérifier</span></div></div>
 <aside className="mia-cta"><p><strong>MIA vous accompagne</strong><br/>Besoin d'aide pour trouver un bien ?</p><button type="button" onClick={()=>setHelp(v=>!v)}>Découvrir MIA</button>{help&&<small>La recherche guidée par MIA est prévue pour une étape ultérieure. Aucun assistant immobilier n'est actuellement connecté à cette démonstration.</small>}</aside>
 </main>;
}
