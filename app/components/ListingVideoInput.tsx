"use client";
import {useEffect,useRef,useState} from "react";

export const FREE_VIDEO_SECONDS=30;

/** Read local video metadata without uploading the file. */
export function readVideoDurationSeconds(file:File):Promise<number>{
 return new Promise((resolve,reject)=>{
  const media=document.createElement("video");
  const url=URL.createObjectURL(file);
  let done=false;
  const finish=(duration?:number)=>{
   if(done)return;done=true;
   clearTimeout(timer);
   media.onloadedmetadata=null;media.onerror=null;
   media.removeAttribute("src");media.load();URL.revokeObjectURL(url);
   if(duration!==undefined&&Number.isFinite(duration)&&duration>0)resolve(duration);
   else reject(new Error("Durée illisible"));
  };
  const timer=window.setTimeout(()=>finish(),10000);
  media.preload="metadata";
  media.onloadedmetadata=()=>finish(media.duration);
  media.onerror=()=>finish();
  media.src=url;
 });
}

export default function ListingVideoInput({file,onChange,maxMb,disabled=false,maxDurationSeconds,showMinuteOption=false}:{file:File|null;onChange:(file:File|null)=>void;maxMb:number;disabled?:boolean;maxDurationSeconds?:number;showMinuteOption?:boolean}){
 const [preview,setPreview]=useState("");
 const [error,setError]=useState("");
 const [checking,setChecking]=useState(false);
 const selection=useRef(0);
 useEffect(()=>{
  if(!file){setPreview("");return}
  const url=URL.createObjectURL(file);
  setPreview(url);
  return ()=>URL.revokeObjectURL(url);
 },[file]);
 const inputLabel=<label>{maxDurationSeconds?"Ajouter une vidéo — "+maxDurationSeconds+" secondes maximum (offre de lancement gratuite)":"Vidéo de l’annonce (facultative)"}
   <input type="file" accept="video/mp4,video/webm,video/quicktime" disabled={disabled||checking} onChange={async event=>{
    const selected=event.currentTarget.files?.[0];
    event.currentTarget.value="";
    if(!selected)return;
    const id=++selection.current;
    if(!["video/mp4","video/webm","video/quicktime"].includes(selected.type)||selected.size>maxMb*1024*1024){
     setError("Choisissez une vidéo MP4, WebM ou MOV de "+maxMb+" Mo maximum.");return;
    }
    if(maxDurationSeconds){
     setChecking(true);setError("");onChange(null);
     try{
      const duration=await readVideoDurationSeconds(selected);
      if(id!==selection.current)return;
      if(duration>maxDurationSeconds){setError("La vidéo gratuite doit durer "+maxDurationSeconds+" secondes maximum.");return}
     }catch{if(id===selection.current)setError("Impossible de vérifier la durée de cette vidéo. Choisissez un autre fichier.");return}
     finally{if(id===selection.current)setChecking(false)}
    }
    if(id===selection.current){setError("");onChange(selected)}
   }}/>
  </label>;
 return <div>
  {showMinuteOption?<div className="listing-video-heading">{inputLabel}<div className="listing-video-option"><small style={{display:"block",fontWeight:800}}>OFFRE DE LANCEMENT</small><strong>VOTRE VIDÉO OFFERTE*</strong><span style={{display:"block",fontWeight:800}}>* Jusqu’à 30 s gratuites. Options à venir : 1 min à 1 € · 2 min à 2 €.</span></div></div>:inputLabel}
  <p>{maxDurationSeconds?"Offre de lancement : "+maxDurationSeconds+" secondes gratuites maximum.":"Ajoutez une vidéo de présentation."} MP4, WebM ou MOV, jusqu’à {maxMb} Mo.</p>
  {checking&&<p role="status">Vérification de la durée…</p>}
  {error&&<p role="alert">{error}</p>}
  {file&&<div>{preview&&<video controls playsInline preload="metadata" aria-label="Aperçu de votre vidéo" src={preview} style={{width:"100%",maxHeight:320}}/>}
   <p>{file.name} <button type="button" disabled={disabled||checking} onClick={()=>{selection.current++;onChange(null);setError("")}}>Retirer la sélection</button></p>
  </div>}
 </div>;
}
