"use client";
import {useEffect,useState} from "react";
import ImmoRecentSales from "./ImmoRecentSales";
import {supabase} from "../lib/supabaseClient";
type Sale={type:string;median:number;mean:number|null;count:number};
type Market={code:string;sales:Sale[];salesStatus:string;covered:boolean};
const eur=(n:number)=>n.toLocaleString("fr-FR",{style:"currency",currency:"EUR",maximumFractionDigits:0});
type Rule={groupe:string;critere:string;coefficient:number};
export default function ImmoEstimateResult({code,city,coordinates,form,options}:{code:string;city:string;coordinates:number[];form:Record<string,string>;options:string[]}){
 const [rules,R]=useState<Rule[]|null>(null),[ruleError,RE]=useState(false);
 useEffect(()=>{let active=true;supabase.from("immo_bareme_estimation").select("groupe,critere,coefficient").eq("version","2026-12-23-v3").eq("actif",true).then(({data,error})=>{if(active){if(error||!data?.length)RE(true);else R(data as Rule[])}});return()=>{active=false}},[]);
 const [market,M]=useState<Market|null>(null),[busy,B]=useState(true),[error,E]=useState("");
 useEffect(()=>{const a=new AbortController();B(true);M(null);E("");fetch("/api/immobilier/marche?code="+encodeURIComponent(code),{signal:a.signal}).then(async r=>{if(!r.ok)throw Error();const j=await r.json();if(!a.signal.aborted)M(j)}).catch(()=>{if(!a.signal.aborted)E("Références momentanément indisponibles.")}).finally(()=>{if(!a.signal.aborted)B(false)});return()=>a.abort()},[code]);
 const sale=market?.code===code?market?.sales.find(s=>s.type===form.type):undefined;
 const localPrice=code==="68066"?(form.type==="Maison"?3058:form.type==="Appartement"?2740:null):null;
 const reference=localPrice??sale?.median??null;
 const rental=form.project==="Non, mise en location";
 const group=form.type==="Maison"?"maison":"appartement";
 const coeff=(g:string,k:string)=>Number(rules?.find(r=>r.groupe===g&&r.critere===k)?.coefficient||0);
 // Compatibilité des anciens libellés, puis une seule application par prestation.
 const aliases:Record<string,string>={"Cave à vin":"Cave à vin aménagée","Pool house":"Pool house aménagé","Cuisine extérieure":"Cuisine extérieure équipée","Cinéma privé":"Salle de cinéma privée","Salle de sport":"Salle de sport aménagée","Court de tennis":"Court de tennis privé","Atelier":"Atelier indépendant","Dressing":"Dressing aménagé","Accès PMR":"Accessibilité PMR","Cheminée / poêle":"Cheminée / poêle à bois","Borne de recharge":"Borne de recharge électrique","Travaux importants":"Rénovation complète nécessaire","Travaux de copropriété":"Travaux importants de copropriété","Aucun vis-à-vis":"Absence de vis-à-vis"};
 const canonical=(k:string)=>k==="Vue exceptionnelle"?(group==="maison"?"Vue panoramique exceptionnelle":"Vue panoramique"):k==="Terrasse"&&group==="maison"?"Terrasse aménagée":aliases[k]||k;
 const unique=new Set([...options,form.view,form.privacy,form.subtype].filter(Boolean).map(canonical));
 if(Number(form.suites_parentales)>0||form.suites_parentales==="5 ou plus")unique.add("Suite parentale");
 if(form.exposition==="Sud")unique.add("Exposition sud");
 if(Number(form.bathrooms)>1)unique.add("Salle de bains supplémentaire");
 if(unique.has("Piscine intérieure")){unique.delete("Piscine extérieure chauffée");unique.delete("Piscine extérieure")}
 else if(unique.has("Piscine extérieure chauffée"))unique.delete("Piscine extérieure");
 if(unique.has("Double garage"))unique.delete("Garage simple");
 if(unique.has("Garage fermé"))unique.delete("Garage privatif");
 if(unique.has("Terrain divisible et constructible"))unique.delete("Grand terrain constructible");
 if(unique.has("Grande terrasse")){unique.delete("Terrasse");unique.delete("Terrasse aménagée")}
 if(unique.has("Appartement indépendant"))unique.delete("Dépendance aménagée");
 if(unique.has("Rénovation complète nécessaire"))unique.delete("Rénovation complète effectuée");
 if(group==="appartement"&&unique.has("Dernier étage")&&unique.has("Ascenseur"))unique.add("Dernier étage avec ascenseur");
 if(unique.has("Dernier étage avec ascenseur"))unique.delete("Ascenseur");
 const raw=Array.from(unique).reduce((sum,k)=>sum+coeff(group,k)+coeff("commun",k)+coeff("moins",k),0)+coeff("standing",form.standing)+coeff("dpe",form.dpe);
  const correction=Math.max(-20,Math.min(20,raw));const surface=Number(form.area);const central=rules!==null&&reference!==null&&!rental&&(form.age!=="Neuf"||localPrice!==null)&&Number.isFinite(surface)&&surface>0&&surface<=10000?reference*surface*(1+correction/100):null;
 return <><div className="estimate-result"><style>{`.estimate-result{display:grid;grid-template-columns:minmax(0,1.8fr) minmax(0,1fr);gap:20px;margin-top:24px}.estimate-result article,.estimate-result aside{border:1px solid #d5e0ec;padding:20px;border-radius:12px;min-width:0}.estimate-result .values{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:10px}.estimate-result .values div{background:#f1f5fb;border-radius:10px;padding:12px}@media(max-width:750px){.estimate-result{grid-template-columns:1fr}}@media print{.estimate-result,.tim-estimation{display:none!important}}`}</style><article><h2>Votre estimation immobilière</h2><p>{form.type} · {city} · {form.area} m²</p>{ruleError?<p role="alert">Barème momentanément indisponible.</p>:!rules?<p>Chargement du barème…</p>:busy&&localPrice===null?<p>Recherche des références de marché…</p>:error&&localPrice===null?<p role="alert">{error}</p>:central!==null&&reference!==null?<><p>Valeur centrale indicative de vente, avant frais et commissions éventuels</p><strong style={{fontSize:42}}>{eur(central)}</strong><div className="values">{[["Estimation basse",.9],["Estimation centrale",1],["Estimation haute",1.1]].map(([label,factor])=><div key={String(label)}><small>{label}</small><p style={{fontSize:23,fontWeight:800}}>{eur(central*Number(factor))}</p></div>)}</div><p>Référence : {eur(reference)}/m² · {localPrice!==null?<>Immo Data, novembre 2026 · prix moyen communal publié, relevé ponctuel, non notarial.</>:<>DVF · {sale?.count} ventes.</>} · barème V3 du 23/12/2026 · correction expérimentale {correction}% (plafond provisoire ±20%). Fourchette indicative ±10%, non statistique. La référence communale ne distingue pas le quartier exact ni systématiquement le neuf et l’ancien. {form.age==="Neuf"&&"Bien neuf : référence tous états utilisée à titre de simulation, sans prime neuf spécifique."}</p></>:<p>{rental?"Les références disponibles sont charges comprises : aucun loyer hors charges fiable ne peut être affiché.":form.age==="Neuf"?"Les références spécifiques au neuf restent à intégrer.":"Les références de vente sont insuffisantes ou indisponibles pour ce secteur."}</p>}<p style={{background:"#fff6d2",padding:14,borderRadius:8}}><strong>Estimation indicative, non contractuelle.</strong> Elle ne constitue ni une expertise ni un prix définitif. Sous réserve de visite du bien, de vérification de son état, de ses caractéristiques et des conditions du marché. Le prix net vendeur devra être confirmé après prise en compte des éventuelles commissions.</p><a href="/deposer/immobilier" style={{display:"block",background:"#ffdb00",color:"#092451",padding:15,borderRadius:8,textAlign:"center",fontWeight:800,textDecoration:"none"}}>{rental?"Mettre votre bien en location":"Mettre votre bien en vente"}</a></article><aside><h2>Nos agences immobilières partenaires</h2><p>À moins de 5 km de votre bien, à vol d’oiseau.</p><p>La sélection des agences clientes vérifiées et de leurs annonces reste en préparation. Aucun partenaire fictif ne sera affiché.</p></aside></div><ImmoRecentSales code={code} city={city} propertyType={form.type}/></>
}
