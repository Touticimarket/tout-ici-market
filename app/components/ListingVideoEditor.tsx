"use client";
import {useEffect,useState} from "react";
import {supabase} from "../lib/supabaseClient";
import ListingVideoInput from "./ListingVideoInput";

export default function ListingVideoEditor({id,ownerId,market,hasVideo}:{id:string;ownerId:string;market:boolean;hasVideo:boolean}){
 const [viewer,setViewer]=useState("");
 const [file,setFile]=useState<File|null>(null);
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState("");
 useEffect(()=>{
  if(!ownerId)return;
  let active=true;
  const {data}=supabase.auth.onAuthStateChange((_event,session)=>{if(active)setViewer(session?.user.id??"")});
  return ()=>{active=false;data.subscription.unsubscribe()};
 },[ownerId]);
 if(!viewer||viewer!==ownerId)return null;
 async function save(){
  if(!file||busy)return;
  setBusy(true);setError("");
  const bucket=supabase.storage.from(market?"annonces-marketplace-videos":"annonces-auto-videos");
  const extension=file.type==="video/mp4"?"mp4":file.type==="video/webm"?"webm":"mov";
  const path=ownerId+"/"+id+"/video-"+crypto.randomUUID()+"."+extension;
  try{
   const upload=await bucket.upload(path,file,{contentType:file.type,upsert:false});
   if(upload.error)throw upload.error;
   const video_url=bucket.getPublicUrl(path).data.publicUrl;
   const result=await supabase.from(market?"annonces_marketplace":"annonces_auto").update({video_url}).eq("id",id).eq("user_id",viewer).select("id").single();
   if(result.error)throw result.error;
   window.location.reload();
  }catch{setError("La vidéo n’a pas pu être enregistrée. Réessayez.");setBusy(false)}
 }
 return <details style={{margin:"16px 0"}}><summary>{hasVideo?"Remplacer ma vidéo":"Ajouter une vidéo à mon annonce"}</summary>
  <ListingVideoInput file={file} onChange={setFile} maxMb={market?100:200} disabled={busy}/>
  {file&&<button type="button" onClick={save} disabled={busy}>{busy?"Envoi en cours…":"Enregistrer la vidéo"}</button>}
  {error&&<p role="alert">{error}</p>}
 </details>;
}
