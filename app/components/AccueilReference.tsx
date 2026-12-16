"use client";
import {useEffect,useState,type ReactNode} from "react";
const src="/accueil-valide/ACCUEIL%20OK%202.png";
export type Crop=readonly [number,number,number,number];
export function useAccueilReference(){
 const [ready,setReady]=useState(false);
 useEffect(()=>{let active=true;const img=new Image();img.onload=()=>{if(active)setReady(true)};img.onerror=()=>{if(active)setReady(false)};img.src=src;if(img.complete&&img.naturalWidth>0)setReady(true);return()=>{active=false;img.onload=null;img.onerror=null}},[]);
 return ready;
}
export function ExactCrop({crop,alt=""}:{crop:Crop;alt?:string}){
 const [x,y,w,h]=crop;
 return <svg className="tim-exact-crop" viewBox={x+" "+y+" "+w+" "+h} width={w} height={h} role={alt?"img":undefined} aria-label={alt||undefined} aria-hidden={alt?undefined:true} style={{display:"block",width:"100%",height:"auto",overflow:"hidden",flexShrink:0}}><image href={src} x="0" y="0" width="1648" height="928" preserveAspectRatio="none"/></svg>;
}
export function AccueilReferenceCrop({crop,alt,children,homeOnly=false}:{crop:Crop;alt:string;children:ReactNode;homeOnly?:boolean}){
 const ready=useAccueilReference();
 if(!ready)return <>{children}</>;
 if(homeOnly)return <><style>{`body:has(.tim-home) .tim-original-logo-fallback{display:none!important}body:not(:has(.tim-home)) .tim-exact-home-logo{display:none!important}`}</style><span className="tim-exact-home-logo" style={{display:"block",width:"100%"}}><ExactCrop crop={crop} alt={alt}/></span><span className="tim-original-logo-fallback" style={{display:"contents"}}>{children}</span></>;
 return <ExactCrop crop={crop} alt={alt}/>;
}
