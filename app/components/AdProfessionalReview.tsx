"use client";
import {useState} from "react";
import {supabase} from "../lib/supabaseClient";
import SellerReviewForm from "./SellerReviewForm";

export default function AdProfessionalReview({adId,sellerId,onSaved}:{adId:string;sellerId:string;onSaved:()=>void}){
 const [eligible,setEligible]=useState<{conversationId:string;buyerId:string}|null>(null);
 const [message,setMessage]=useState("");
 const [busy,setBusy]=useState(false);
 const [login,setLogin]=useState(false);
 async function checkExchange(){
  if(busy)return;
  setBusy(true);setMessage("");setLogin(false);
  try{
   const {data:{user}}=await supabase.auth.getUser();
   if(!user){setLogin(true);return}
   if(user.id===sellerId){setMessage("Cette annonce appartient à votre compte.");return}
   const conversation=await supabase.from("conversations_auto").select("id").eq("annonce_id",adId).eq("vendeur_id",sellerId).eq("acheteur_id",user.id).order("created_at",{ascending:false}).limit(1).maybeSingle();
   if(conversation.error)throw conversation.error;
   const id=conversation.data?.id;
   if(!id){setMessage("Vous pourrez donner votre avis après un échange avec ce professionnel dans la messagerie de cette annonce.");return}
   const [buyer,seller,existing]=await Promise.all([
    ...[user.id,sellerId].map(author=>supabase.from("messages_auto").select("id").eq("conversation_id",id).eq("auteur_id",author).limit(1).maybeSingle()),
    supabase.from("avis_vendeurs_auto").select("id").eq("conversation_id",id).eq("auteur_id",user.id).limit(1).maybeSingle()
   ]);
   if(buyer.error||seller.error||existing.error)throw Error();
   if(existing.data){setMessage("Vous avez déjà donné votre avis sur cet échange.");return}
   if(!buyer.data||!seller.data){setMessage("Vous pourrez noter le professionnel après un message de chacun dans cette conversation.");return}
   setEligible({conversationId:id,buyerId:user.id});
  }catch{setMessage("Vérification de votre échange indisponible. Réessayez dans un instant.")}
  finally{setBusy(false)}
 }
 if(eligible)return <SellerReviewForm {...eligible} sellerId={sellerId} expanded onSaved={onSaved}/>;
 return <div><button type="button" className="action" disabled={busy} onClick={()=>void checkExchange()}>{busy?"Vérification…":"Noter ce professionnel"}</button>
 {login&&<p><a href="/compte">Connectez-vous pour évaluer votre échange.</a></p>}
 {message&&<p role="status">{message}</p>}</div>;
}
