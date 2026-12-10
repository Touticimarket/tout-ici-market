"use client";
import {useEffect,useState} from "react";
const original="/573d5360-613f-4829-a940-affaa4dcfd7e.png";
export default function TransparentHeaderLogo(){
 const [src,setSrc]=useState<string | null>(null);
 useEffect(()=>{
  let active=true;
  const img=new Image();
  img.onload=()=>{
   try{
    const canvas=document.createElement("canvas");
    canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;
    const ctx=canvas.getContext("2d",{willReadFrequently:true});if(!ctx){if(active)setSrc(original);return;}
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
    // Trim transparent outer margins while preserving white lettering inside the mark.
    let left=w,top=h,right=-1,bottom=-1;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
     const i=(y*w+x)*4;
     if(d[i+3]>16&&Math.min(d[i],d[i+1],d[i+2])<225){
      left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
     }
    }
    if(right>=left&&bottom>=top){
     const pad=4;left=Math.max(0,left-pad);top=Math.max(0,top-pad);right=Math.min(w-1,right+pad);bottom=Math.min(h-1,bottom+pad);
     const crop=document.createElement("canvas");crop.width=right-left+1;crop.height=bottom-top+1;
     const c=crop.getContext("2d");if(c){c.drawImage(canvas,left,top,crop.width,crop.height,0,0,crop.width,crop.height);if(active)setSrc(crop.toDataURL("image/png"));return;}
    }
    if(active)setSrc(canvas.toDataURL("image/png"));
   }catch{if(active)setSrc(original);}
  };
  img.onerror=()=>{if(active)setSrc("/tout-ici-annonces-officiel.svg");};
  img.src=original;
  return()=>{active=false;img.onload=null;img.onerror=null};
 },[]);
 return <img src={src??original} alt="TOUT ICI ANNONCES" style={{visibility:src?"visible":"hidden"}}/>;
}
