"use client";
import {useEffect,useState} from "react";

type Ref={type:string;median:number;count:number|null};
type Market={code:string;covered:boolean;sales:Ref[];rents:Ref[];salesStatus:string;rentsStatus:string;sourceDate:string};
type Commune={nom:string;code:string;codePostal:string};
const norm=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"");
const money=(n:number,digits=0)=>n.toLocaleString("fr-FR",{maximumFractionDigits:digits});
const validCode=(s:string)=>/^(?:[0-9]{5}|2[AB][0-9]{3})$/.test(s);
const valid=(n:number|null)=>typeof n==="number"&&Number.isFinite(n)&&n>0;
const typeOf=(s:string)=>/^(maison|villa|demeure|château|chateau|propriété|propriete)(?:\b|$)/i.test(s.trim())?"Maison":/^(appartement|studio|duplex|triplex|loft|attique)(?:\b|$)/i.test(s.trim())?"Appartement":"";

export default function ImmoCommunePrice({code="",city,postal="",propertyType,price,surface,transaction,demo=false}:{code?:string;city:string;postal?:string;propertyType:string;price:number|null;surface:number|null;transaction:string;demo?:boolean}){
 const [result,setResult]=useState<Market|null>(null),[busy,setBusy]=useState(true),[error,setError]=useState("");
 const kind=typeOf(propertyType),sell=/^(vente|achat|immobilier neuf)$/i.test(transaction),rent=/^location$/i.test(transaction);
 const perM2=(sell||rent)&&valid(price)&&valid(surface)?Number(price)/Number(surface):null;
 useEffect(()=>{
  let active=true;const controller=new AbortController();setResult(null);setBusy(true);setError("");
  async function run(){
   let id=code.trim().toUpperCase();
   if(!validCode(id)){
    if(!city.trim())throw Error("Commune non renseignée.");
    const lookup=async(q:string)=>{
     const r=await fetch("/api/communes?q="+encodeURIComponent(q),{signal:controller.signal});
     if(!r.ok)throw Error("Référentiel communal momentanément indisponible.");
     const j=await r.json();return (Array.isArray(j.communes)?j.communes:[]) as Commune[];
    };
    const exact=(xs:Commune[])=>Array.from(new Set(xs.filter(x=>norm(x.nom)===norm(city)&&(!postal||x.codePostal===postal)&&validCode(x.code)).map(x=>x.code)));
    let ids=exact(await lookup(postal||city));if(ids.length!==1&&postal)ids=exact(await lookup(city));
    if(ids.length!==1)throw Error("Commune non identifiée de manière certaine.");
    id=ids[0];
   }
   const r=await fetch("/api/immobilier/marche?code="+encodeURIComponent(id),{signal:controller.signal});
   if(!r.ok)throw Error("Références momentanément indisponibles.");
   const data:Market=await r.json();if(active)setResult(data);
  }
  if(sell||rent){run().catch(e=>{if(active)setError(e instanceof Error?e.message:"Référence indisponible.")}).finally(()=>{if(active)setBusy(false)})}
  else setBusy(false);
  return()=>{active=false;controller.abort()};
 },[code,city,postal,sell,rent]);
 if(!sell&&!rent)return null;
 const refs=sell?result?.sales:result?.rents;
 const ref=refs?.find(x=>x.type===kind&&valid(x.median));
 const delta=sell&&transaction.toLowerCase()!=="immobilier neuf"&&!demo&&perM2!==null&&ref?100*(perM2/ref.median-1):null;
 const unit=rent?"€/m²/mois":"€/m²";
 const source=sell?"DGFiP / data.gouv.fr — Statistiques DVF, licence ouverte 2.0, dix semestres disponibles (neuf et ancien).":"ANIL — Carte des loyers d’annonce, T3 2025, estimations charges comprises.";
 return <details open className="tim-commune-price tim-immo-accordion" aria-label={"Prix immobilier à "+city} style={{border:"1px solid #d5e0ec",borderRadius:12,background:"#fff",margin:"0 0 16px",overflow:"hidden",color:"#082b60"}}>
  <summary className="tim-finance-heading" style={{background:"#082b60",color:"#ffdb00",fontSize:19,fontWeight:850,padding:"13px 15px"}}>Prix au m² à {city||"la commune"}</summary>
  <div style={{padding:15,display:"grid",gap:12}}>
   {perM2!==null&&<div><div style={{fontWeight:650,fontSize:14}}>{demo?"Prix de l’exemple":rent?"Loyer demandé":"Prix demandé du bien"}</div><strong style={{fontSize:25,lineHeight:1.25}}>{money(perM2,rent?2:0)} {unit}</strong></div>}
   {busy?<p role="status" style={{margin:0}}>Chargement des références communales…</p>:error?<p role="status" style={{margin:0}}>{error}</p>:!kind?<p style={{margin:0}}>Aucune catégorie de référence comparable pour ce type de bien.</p>:ref?<div style={{background:"#f1f6fc",padding:"12px",borderRadius:9}}>
    <div style={{fontWeight:750,fontSize:15}}>{rent?"Loyer de référence":"Prix médian des ventes"} — {kind==="Maison"?"maisons":"appartements"}</div><strong style={{display:"block",fontSize:26,marginTop:4}}>{money(ref.median,rent?2:0)} {unit}</strong>
    {sell&&ref.count!==null&&<small>{money(ref.count)} ventes</small>}
    {delta!==null&&<p style={{margin:"9px 0 0",fontWeight:750,color:"#082b60"}}>{money(Math.abs(delta),1)} % {delta<0?"sous":delta>0?"au-dessus de":"d’écart avec"} la médiane communale.</p>}
    {rent&&<small style={{display:"block",marginTop:5}}>Charges comprises, à vérifier avant toute comparaison.</small>}
   </div>:<p style={{margin:0}}>{sell&&result&&!result.covered?"Prix de vente communal indisponible : ce territoire n’est pas couvert par DVF.":(sell&&result?.salesStatus==="indisponible")||(rent&&result?.rentsStatus==="partiel")?"Source temporairement indisponible.":"Pas assez de références fiables pour ce type de bien."}</p>}
   {ref&&<small style={{fontSize:12,lineHeight:1.5,color:"#526781"}}>{source} {sell&&result?.sourceDate&&!Number.isNaN(Date.parse(result.sourceDate))?"Consulté le "+new Date(result.sourceDate).toLocaleDateString("fr-FR")+".":""} Indicateur communal, pas une estimation du bien.</small>}
   {!ref&&sell&&result&&!result.covered&&<small style={{color:"#526781"}}>Aucun prix de marché non vérifié n’est affiché. Une autre source autorisée sera nécessaire.</small>}
   {sell&&<a href="#immo-ventes-recentes" style={{fontWeight:750,color:"#174e90",textDecoration:"underline"}}>Voir les dernières ventes réalisées →</a>}
   <a href="#immo-marche" style={{fontWeight:750,color:"#174e90",textDecoration:"underline"}}>Consulter les données du marché sur cette page →</a>
  </div>
 </details>;
}
