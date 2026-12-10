"use client";
import {useEffect,useState} from "react";
import {supabase} from "../lib/supabaseClient";
import PremiumAutoAnnonce from "./PremiumAutoAnnonce";
import {TrackAutoView} from "./FavoriteAnnonceButton";
import {ParcelOffer} from "../components/ParcelDelivery";
import {acceptsParcel} from "../lib/parcelDelivery";
import {autoAdSelect,buildAutoAdDetails,type AutoAd} from "../lib/autoAdDetails";


function titleOf(a:AutoAd){return a.titre?.trim()||[a.marque,a.modele,a.finition].filter(Boolean).join(" ")||"Annonce véhicule";}
export default function AutoAnnonceBrowserFallback({id}:{id:string}){
 const [ad,setAd]=useState<AutoAd|null>(null);
 const [message,setMessage]=useState("Chargement de votre annonce…");
 useEffect(()=>{
  let active=true;
  if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)){setMessage("Identifiant d'annonce incorrect.");return}
  void supabase.from("annonces_auto")
   .select(autoAdSelect)
   .eq("id",id).eq("statut","publiee").maybeSingle()
   .then(({data,error})=>{
    if(!active)return;
    if(error){setMessage("Impossible de charger cette annonce : "+error.message);return}
    if(!data){setMessage("Cette annonce n'est pas disponible publiquement. Vérifiez sa publication.");return}
    setAd(data as AutoAd);
   });
  return()=>{active=false};
 },[id]);
 if(!ad)return <main style={{background:"#f3f7fd",padding:"65px 22px",minHeight:"55vh",fontFamily:"Arial,sans-serif",color:"#0b2147",textAlign:"center"}}>
  <h1>Annonce automobile</h1><p role="status">{message}</p>
  <a href="/automobile" style={{color:"#0d55ad",fontWeight:800}}>← Retour aux véhicules</a>
 </main>;
 const info=buildAutoAdDetails(ad);
 return <><TrackAutoView annonceId={ad.id}/><PremiumAutoAnnonce
  id={ad.id} ownerId={ad.user_id||""} title={titleOf(ad)}
  price={ad.prix} location={[ad.ville,ad.code_postal,ad.departement].filter(Boolean).join(" · ")}
  photos={Array.isArray(ad.photos)?ad.photos:[]} description={ad.description}
  {...info} options={Array.isArray(ad.options)?ad.options:[]}
  videoUrl={ad.video_url||null}
 />
 {acceptsParcel("automobile",ad.type_vehicule??"")&&<ParcelOffer value={ad.details_complementaires?.livraison_colis} price={ad.prix}/>}
 </>;
}
