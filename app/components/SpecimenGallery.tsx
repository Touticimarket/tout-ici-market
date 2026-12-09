"use client";
import {useState} from "react";
import {specimenPhotos} from "../lib/specimenPhotos";
import PhotoCredits from "./PhotoCredits";

export function SpecimenVisual({id,index=0,title}:{id:string;index?:number;title?:string}){
 const gallery=specimenPhotos(id);
 const url=gallery.photos[index]??gallery.photos[0];
 return url?<img src={url} alt={title??""} loading="lazy" style={{width:"100%",height:"auto",objectFit:"contain"}}/>:null;
}
export default function SpecimenGallery({id,title}:{id:string;title:string}){
 const [selected,setSelected]=useState(0);
 const gallery=specimenPhotos(id);
 if(!gallery.photos.length)return null;
 return <figure style={{margin:0}}>
  <SpecimenVisual id={id} index={selected} title={title}/>
  <figcaption>{gallery.specimen?"Photo spécimen du modèle":"Photo du vendeur"} · {selected+1} / {gallery.photos.length}</figcaption>
  <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>{gallery.photos.map((src,i)=><button key={src} type="button" aria-pressed={i===selected} aria-label={"Voir la photo "+(i+1)} onClick={()=>setSelected(i)} style={{width:75}}><img src={src} alt="" loading="lazy" style={{width:"100%"}}/></button>)}</div>
  <PhotoCredits credits={gallery.credits}/>
 </figure>;
}
