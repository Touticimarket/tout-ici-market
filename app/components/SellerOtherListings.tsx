"use client";
import {useEffect,useState} from "react";
import {supabase} from "../lib/supabaseClient";
import {getPublicPro} from "../lib/professionalProfile";
type Item={id:string;titre:string|null;prix:number|null;photos:string[]|null;ville:string|null};
export default function SellerOtherListings({ownerId,id,market=true,onlyPrivate=false,embedded=false}:{ownerId:string;id:string;market?:boolean;onlyPrivate?:boolean;embedded?:boolean}){
 const [items,setItems]=useState<Item[]>([]);
 useEffect(()=>{let active=true;setItems([]);if(!ownerId)return;async function load(){
  if(onlyPrivate&&await getPublicPro(ownerId))return;
  const {data,error}=await supabase.from(market?"annonces_marketplace":"annonces_auto").select("id,titre,prix,photos,ville").eq("user_id",ownerId).eq("statut","publiee").neq("id",id).order("created_at",{ascending:false}).limit(5);
  if(active&&!error)setItems((data||[]) as Item[]);
 }void load().catch(()=>{});return()=>{active=false}},[ownerId,id,market,onlyPrivate]);
 if(!items.length)return null;
 return <section className={embedded?"tim-seller-other":"panel tim-seller-other"}>{embedded?<h3>Autres annonces du vendeur</h3>:<h2>Autres annonces du vendeur</h2>}{items.map(a=><a key={a.id} href={(market?"/annonces/":"/annonce/")+a.id}>{a.photos?.[0]&&<img src={a.photos[0]} alt={a.titre||"Annonce"} loading="lazy"/>}<strong>{a.titre||"Annonce"}</strong><b>{a.prix===null?"Prix non renseigné":a.prix.toLocaleString("fr-FR")+" €"}</b>{a.ville&&<p>{a.ville}</p>}</a>)}</section>;
}
