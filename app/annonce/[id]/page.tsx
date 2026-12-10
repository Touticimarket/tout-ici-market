import {createClient} from "@supabase/supabase-js";
import {supabaseUrl,supabasePublicKey} from "../../lib/supabasePublicConfig";
import AutoAnnonceBrowserFallback from "../../components/AutoAnnonceBrowserFallback";
import type {Metadata} from "next";
import {redirect} from "next/navigation";
const bmwDemoId="b9a2c202-8c6b-4dd1-9cab-b5c27c217465";
import PremiumAutoAnnonce from "../../components/PremiumAutoAnnonce";
import {TrackAutoView} from "../../components/FavoriteAnnonceButton";
import {ParcelOffer} from "../../components/ParcelDelivery";
import {acceptsParcel} from "../../lib/parcelDelivery";
import {autoAdSelect,buildAutoAdDetails,type AutoAd} from "../../lib/autoAdDetails";


type Props={params:Promise<{id:string}>};

function titleOf(a:AutoAd){return a.titre?.trim()||[a.marque,a.modele,a.finition].filter(Boolean).join(" ")||"Annonce véhicule"}
async function getAd(id:string):Promise<AutoAd|null>{
 if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id))return null;
 const url=supabaseUrl,key=supabasePublicKey;
 if(!url||!key)return null;
 const client=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false},global:{fetch:(input,init)=>fetch(input,{...init,cache:"no-store"})}});
 const {data,error}=await client.from("annonces_auto").select(autoAdSelect).eq("id",id).eq("statut","publiee").maybeSingle();
 if(error||!data)return null;
 return data as AutoAd;
}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {id}=await params;if(id===bmwDemoId)return {title:"BMW iX1 — annonce de test | TOUT ICI ANNONCES",robots:{index:false,follow:false}};const a=await getAd(id);
 if(!a)return {title:"Annonce indisponible | TOUT ICI ANNONCES",robots:{index:false,follow:false}};
 const title=titleOf(a)+" | TOUT ICI ANNONCES";
 const description=[a.prix!=null?a.prix.toLocaleString("fr-FR")+" €":null,a.ville,a.description].filter(Boolean).join(" · ").slice(0,190);
 const url="https://tout-ici-market.vercel.app/annonce/"+a.id;
 return {title,description,alternates:{canonical:url},openGraph:{title,description,url,type:"article",images:a.photos?.[0]?[{url:a.photos[0]}]:undefined},twitter:{card:a.photos?.[0]?"summary_large_image":"summary",title,description,images:a.photos?.[0]?[a.photos[0]]:undefined}};
}
export default async function AnnoncePage({params}:Props){
 const {id}=await params;
 if(id===bmwDemoId)redirect("/annonce/apercu");
 const a=await getAd(id);
 if(!a)return <AutoAnnonceBrowserFallback id={id}/>;
 const info=buildAutoAdDetails(a);
 return <>
  <TrackAutoView annonceId={a.id}/>
  <PremiumAutoAnnonce
   id={a.id} ownerId={a.user_id||""} title={titleOf(a)} price={a.prix}
   location={[a.ville,a.code_postal,a.departement].filter(Boolean).join(" · ")}
   photos={Array.isArray(a.photos)?a.photos:[]}
   description={a.description} {...info}
   options={Array.isArray(a.options)?a.options:[]}
   videoUrl={a.video_url||null}
 />
 {acceptsParcel("automobile",a.type_vehicule??"")&&<ParcelOffer value={a.details_complementaires?.livraison_colis} price={a.prix}/>}
 </>;
}
