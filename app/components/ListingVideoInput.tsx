"use client";
import {useEffect,useState} from "react";

export default function ListingVideoInput({file,onChange,maxMb,disabled=false}:{file:File|null;onChange:(file:File|null)=>void;maxMb:number;disabled?:boolean}){
 const [preview,setPreview]=useState("");
 const [error,setError]=useState("");
 useEffect(()=>{
  if(!file){setPreview("");return}
  const url=URL.createObjectURL(file);
  setPreview(url);
  return ()=>URL.revokeObjectURL(url);
 },[file]);
 return <div>
  <label>Vidéo de l’annonce (facultative)
   <input type="file" accept="video/mp4,video/webm,video/quicktime" disabled={disabled} onChange={event=>{
    const selected=event.currentTarget.files?.[0];
    event.currentTarget.value="";
    if(!selected)return;
    if(!["video/mp4","video/webm","video/quicktime"].includes(selected.type)||selected.size>maxMb*1024*1024){
     setError("Choisissez une vidéo MP4, WebM ou MOV de "+maxMb+" Mo maximum.");return;
    }
    setError("");onChange(selected);
   }}/>
  </label>
  <p>Une vidéo de présentation de 45 secondes convient. MP4, WebM ou MOV, jusqu’à {maxMb} Mo.</p>
  {error&&<p role="alert">{error}</p>}
  {file&&<div>{preview&&<video controls playsInline preload="metadata" aria-label="Aperçu de votre vidéo" src={preview} style={{width:"100%",maxHeight:320}}/>}
   <p>{file.name} <button type="button" disabled={disabled} onClick={()=>{onChange(null);setError("")}}>Retirer la sélection</button></p>
  </div>}
 </div>;
}
