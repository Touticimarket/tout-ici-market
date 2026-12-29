"use client";
import {useEffect,useState} from "react";
import {Heart} from "lucide-react";
import {supabase} from "../lib/supabaseClient";
import {rememberListing} from "../lib/recentListings";
import {audienceAllowed} from "../lib/audience";
export default function FavoriteAnnonceButton({annonceId,detail=false}:{annonceId:string;detail?:boolean}){
 const [fav,setFav]=useState(false),[count,setCount]=useState<number|null>(null),[busy,setBusy]=useState(false),[message,setMessage]=useState("");
 const refresh=async()=>{const {data,error}=await supabase.from("annonce_favorite_totals").select("total").eq("annonce_id",annonceId).maybeSingle();if(!error)setCount(data?.total??0);const {data:{user}}=await supabase.auth.getUser();if(!user){setFav(false);return}const result=await supabase.from("favoris").select("id").eq("user_id",user.id).eq("annonce_id",annonceId).maybeSingle();if(!result.error)setFav(Boolean(result.data));};
 useEffect(()=>{setCount(null);setFav(false);void refresh().catch(()=>{});const handler=(event:Event)=>{const id=(event as CustomEvent<string>).detail;if(!id||id===annonceId)void refresh().catch(()=>{})};window.addEventListener("tim-favorites-changed",handler);window.addEventListener("focus",handler);return()=>{window.removeEventListener("tim-favorites-changed",handler);window.removeEventListener("focus",handler)}},[annonceId]);
 async function toggle(){
  setBusy(true);setMessage("");
  try{const {data:{user}}=await supabase.auth.getUser();
   if(!user){setMessage("Connectez-vous pour ajouter cette annonce aux favoris.");return}
   const {error}=fav?await supabase.from("favoris").delete().eq("user_id",user.id).eq("annonce_id",annonceId):await supabase.from("favoris").upsert({user_id:user.id,annonce_id:annonceId},{onConflict:"user_id,annonce_id",ignoreDuplicates:true});
   if(error){setMessage("Impossible de modifier vos favoris.");return}await refresh();window.dispatchEvent(new CustomEvent("tim-favorites-changed",{detail:annonceId}));
  }catch{setMessage("Impossible de modifier vos favoris.")}finally{setBusy(false)}
 }
 const label=fav?"Retirer des favoris":"Ajouter aux favoris";
 return <span className="tim-favorite-control" style={{display:"inline-flex",flexDirection:"column",gap:4,maxWidth:"100%"}}>
 <button type="button" disabled={busy} onClick={toggle} aria-pressed={fav} aria-label={label+(count===null?"":" · "+count+" favori"+(count===1?"":"s"))} title={label} style={{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:7,borderRadius:10,padding:detail?"10px 12px":"7px 10px",minHeight:40,border:"1px solid #d5deea",background:"white",color:"#073b81",cursor:"pointer",fontWeight:800,fontSize:15,whiteSpace:"nowrap"}}><Heart size={20} aria-hidden="true" color={fav?"#c51d42":"#073b81"} fill={fav?"#c51d42":"none"}/>{detail&&<span>{fav?"Dans mes favoris":"Ajouter aux favoris"}</span>}<span aria-live="polite">{count===null?"—":count.toLocaleString("fr-FR")}</span></button>
 {detail&&count!==null&&<small style={{fontSize:14,color:"#405470"}}>{count===0?"Aucun favori pour le moment":count===1?"1 personne a ajouté cette annonce à ses favoris":count.toLocaleString("fr-FR")+" personnes ont ajouté cette annonce à leurs favoris"}</small>}
 {message&&<small role="status" style={{color:"#4c5672",fontSize:14,background:"white",padding:4,whiteSpace:"normal"}}>{message} {message.startsWith("Connectez-vous")&&<a href="/compte">Mon compte →</a>}</small>}
 </span>;
}
export async function recordAutoEvent(id:string,type:"vue"|"clic"){
 if(!audienceAllowed())return;
 try{let visitor=sessionStorage.getItem("tim_visiteur");if(!visitor){visitor=crypto.randomUUID();sessionStorage.setItem("tim_visiteur",visitor);}await supabase.rpc("enregistrer_interaction_auto",{p_annonce_id:id,p_type:type,p_visiteur_id:visitor});}catch{}
}
export function TrackAutoView({annonceId}:{annonceId:string}){
 useEffect(()=>{rememberListing("auto",annonceId);try{if(sessionStorage.getItem("tim_pending_click")===annonceId){sessionStorage.removeItem("tim_pending_click");void recordAutoEvent(annonceId,"clic")}}catch{}void recordAutoEvent(annonceId,"vue")},[annonceId]);return null;
}
