"use client";
import {useState} from "react";

export type SearchCenter={latitude:number;longitude:number};

/** La position n'est demandée qu'après clic explicite. Aucune sauvegarde ni envoi au serveur. */
export default function AroundMeButton({onLocate,onClear,active}:{onLocate:(center:SearchCenter)=>void;onClear:()=>void;active:boolean}){
 const [pending,setPending]=useState(false);
 const [message,setMessage]=useState("");
 const locate=()=>{
  if(typeof navigator==="undefined"||!navigator.geolocation){setMessage("La localisation n'est pas disponible sur ce navigateur.");return;}
  setPending(true);setMessage("");
  navigator.geolocation.getCurrentPosition(
   ({coords})=>{setPending(false);onLocate({latitude:coords.latitude,longitude:coords.longitude});setMessage("Position récupérée. Choisissez le rayon souhaité.");},
   (error)=>{setPending(false);setMessage(error.code===1?"Autorisation refusée. Vous pouvez choisir une ville.":error.code===3?"Localisation trop longue. Réessayez ou choisissez une ville.":"Impossible de récupérer votre position. Choisissez une ville.");},
   {enableHighAccuracy:false,timeout:12000,maximumAge:60000}
  );
 };
 return <div style={{display:"flex",flexDirection:"column",gap:7}}>
  <button type="button" className="tim-filter-action" onClick={active?()=>{onClear();setMessage("");}:locate} disabled={pending}
   aria-pressed={active} style={{padding:"10px 12px",minHeight:44,borderRadius:9,border:"1px solid #092855",background:active?"#174e90":"#092855",color:"#fff",fontSize:15,fontWeight:800,cursor:pending?"wait":"pointer"}}>
   {pending?"Localisation en cours…":active?"✓ Autour de moi — Désactiver":"◎ Autour de moi — Utiliser ma position"}
  </button>
  {message&&<small role="status" style={{fontSize:12,lineHeight:1.35,color:"#405574"}}>{message}</small>}
  <small style={{fontSize:11,lineHeight:1.3,color:"#54667b"}}>Avec votre autorisation. Votre position reste dans ce navigateur pour cette recherche.</small>
 </div>;
}
