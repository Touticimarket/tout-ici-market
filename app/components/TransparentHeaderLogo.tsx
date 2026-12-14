"use client";
import {useEffect,useState} from "react";
export default function TransparentHeaderLogo(){
 const [src,setSrc]=useState<string>("");
 useEffect(()=>{
  let active=true;
  const img=new Image();
  img.onload=()=>{
   const c=document.createElement("canvas");
   c.width=img.naturalWidth;c.height=img.naturalHeight;
   const ctx=c.getContext("2d");if(!ctx)return;
   ctx.drawImage(img,0,0);
   const f=ctx.getImageData(0,0,c.width,c.height),d=f.data,w=c.width,h=c.height;
   const seen=new Uint8Array(w*h),q=new Int32Array(w*h);let head=0,tail=0;
   function add(p:number){if(seen[p])return;seen[p]=1;const i=p*4;const lo=Math.min(d[i],d[i+1],d[i+2]),hi=Math.max(d[i],d[i+1],d[i+2]);if(lo>=185&&hi-lo<48){d[i+3]=0;q[tail++]=p;}}
   for(let x=0;x<w;x++){add(x);add((h-1)*w+x);}
   for(let y=0;y<h;y++){add(y*w);add(y*w+w-1);}
   while(head<tail){const p=q[head++],x=p%w;if(x>0)add(p-1);if(x<w-1)add(p+1);if(p>=w)add(p-w);if(p<w*(h-1))add(p+w);}
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 const i=(y*w+x)*4;if(!d[i+3])continue;
 const r=d[i],g=d[i+1],b=d[i+2],X=x/w,Y=y/h;
 const gold=r>130&&g>65&&r>b*1.35&&g>b*1.2;
 const white=Math.min(r,g,b)>185&&Math.max(r,g,b)-Math.min(r,g,b)<48;
 if(X>.65&&Y<.55&&gold){d[i]=255;d[i+1]=255;d[i+2]=255;}
 else if(X>.39&&Y>.56&&Y<.75&&white){d[i]=255;d[i+1]=223;d[i+2]=0;}
 else if(Y>.89&&gold){d[i]=9;d[i+1]=40;d[i+2]=90;}
 }
 ctx.putImageData(f,0,0);
   if(active)setSrc(c.toDataURL("image/png"));
  };
  img.src="/logo%20toutici%20annonces3.png";
  return()=>{active=false;img.onload=null;};
 },[]);
 return <img src={src||"/logo%20toutici%20annonces3.png"} alt="TOUT ICI ANNONCES" style={{visibility:"visible",mixBlendMode:"normal"}}/>;
}
