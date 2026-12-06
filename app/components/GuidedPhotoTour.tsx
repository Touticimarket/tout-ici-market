"use client";
import {useEffect,useState} from "react";
export default function GuidedPhotoTour({photos,title}:{photos:string[];title:string}){
 const images=[...new Set(photos.filter(x=>{try{return new URL(x).protocol==="https:"}catch{return false}}))].slice(0,20);
 const [open,O]=useState(false),[index,I]=useState(0),[play,P]=useState(false);
 const count=images.length;
 useEffect(()=>{O(false);I(0);P(false)},[title]);
 useEffect(()=>{if(!open||!play||count<2)return;const id=window.setInterval(()=>I(i=>(i+1)%count),4500);return()=>window.clearInterval(id)},[open,play,count]);
 if(count<2)return null;const pos=Math.min(index,count-1);
 const btn={background:"#ffcf06",color:"#082b60",border:"1px solid #d5e0ec",borderRadius:8,padding:"10px 14px",fontWeight:700,cursor:"pointer"};
 return <section style={{border:"1px solid #d5e0ec",background:"white",borderRadius:12,padding:16,margin:"16px 0",color:"#082b60"}} aria-label="Visite guidée photographique"><h2>Visite guidée en photos</h2><p>{count} photographies de l’annonce, dans leur ordre de dépôt. Cette visite n’est pas une reconstitution 3D ni un panorama 360°.</p><button type="button" aria-expanded={open} style={btn} onClick={()=>{O(!open);P(false);I(0)}}>{open?"Fermer la visite photo":"Démarrer la visite photo"}</button>{open&&<><figure style={{margin:"12px 0",background:"#10243f",borderRadius:10,overflow:"hidden"}}><img key={images[pos]} src={images[pos]} alt={title+" — vue "+(pos+1)} style={{width:"100%",height:"clamp(210px,45vw,480px)",objectFit:"contain",display:"block"}}/><figcaption style={{padding:10,color:"white",textAlign:"center"}}>Vue {pos+1} sur {count}</figcaption></figure><div style={{display:"flex",gap:8,flexWrap:"wrap"}}><button type="button" style={btn} onClick={()=>{P(false);I((pos+count-1)%count)}}>← Précédente</button><button type="button" style={btn} onClick={()=>P(!play)}>{play?"Pause":"Lecture automatique"}</button><button type="button" style={btn} onClick={()=>{P(false);I((pos+1)%count)}}>Suivante →</button></div></>}</section>
}
