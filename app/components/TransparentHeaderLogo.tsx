"use client";
import {useEffect,useState} from "react";
const original="/tout-ici-annonces-officiel.svg";
export default function TransparentHeaderLogo(){
 const [src,setSrc]=useState(original);
 useEffect(()=>{
  let active=true;
  const img=new Image();
  img.onload=()=>{
   try{
    const canvas=document.createElement("canvas");
    canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;
    const ctx=canvas.getContext("2d",{willReadFrequently:true});if(!ctx)return;
    const w=canvas.width,h=canvas.height;
    ctx.drawImage(img,0,0);
    const frame=ctx.getImageData(0,0,w,h),d=frame.data;
    const seen=new Uint8Array(w*h),queue=new Int32Array(w*h);
    let head=0,tail=0;
    const add=(p:number)=>{
     if(seen[p])return;seen[p]=1;
     const i=p*4;
     if(d[i+3]===0||(Math.min(d[i],d[i+1],d[i+2])>=235&&Math.max(d[i],d[i+1],d[i+2])-Math.min(d[i],d[i+1],d[i+2])<=18)){
      d[i+3]=0;queue[tail++]=p;
     }
    };
    for(let x=0;x<w;x++){add(x);add((h-1)*w+x)}
    for(let y=0;y<h;y++){add(y*w);add(y*w+w-1)}
    while(head<tail){const p=queue[head++],x=p%w;if(x>0)add(p-1);if(x<w-1)add(p+1);if(p>=w)add(p-w);if(p<(h-1)*w)add(p+w)}
    ctx.putImageData(frame,0,0);
    if(active)setSrc(canvas.toDataURL("image/png"));
   }catch{/* Preserve the original logo if canvas processing is unavailable. */}
  };
  img.src=original;
  return()=>{active=false;img.onload=null};
 },[]);
 return <img src={src} alt="TOUT ICI ANNONCES"/>;
}
