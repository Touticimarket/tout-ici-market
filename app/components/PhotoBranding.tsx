"use client";
import {useEffect,useRef} from "react";

// Display-only branding: never alters an uploaded photo or its source URL.
const logo="/accueil-valide/logo-tout-ici-annonces-horizontal-20261222.webp";
const photoSelector=".tim-content img, .tim-content svg:has(image), [role='dialog'] img, [aria-modal='true'] img";
const excluded=/logo|favicon|avatar|picto|icone|icon|\bdpe\b|\bges\b|qr.?code|flag|carte de visite|placeholder|sprite|leaflet|mapbox|openstreetmap/i;
export default function PhotoBranding(){
 const layer=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const host=layer.current;
  if(!host)return;
  let frame=0;
  const badges=new Map<Element,HTMLSpanElement>();
  const draw=()=>{
   frame=0;
   const vw=document.documentElement.clientWidth,vh=window.innerHeight;
   const visible=new Set<Element>();
   for(const el of document.querySelectorAll(photoSelector)){
    const img=el instanceof HTMLImageElement?el:null;
    const url=img?(img.currentSrc||img.src):el.querySelector("image")?.getAttribute("href")||"";
    const label=(img?.alt||el.getAttribute("aria-label")||"")+" "+el.getAttribute("class")+" "+url;
    if(!url||excluded.test(label)||el.closest(".tim-logo,.tim-header-logo,.tim-exact-home-logo,.tim-pf-brand,.dealer-logo,.leaflet-container,.maplibregl-map,[data-no-photo-brand]"))continue;
    if(img&&(!img.complete||!img.naturalWidth))continue;
    const rect=el.getBoundingClientRect();
    if(rect.width<90||rect.height<58||rect.bottom<=0||rect.right<=0||rect.left>=vw||rect.top>=vh)continue;
    const s=getComputedStyle(el);
    if(s.visibility!=="visible"||Number(s.opacity)===0)continue;
    let left=rect.left,top=rect.top,right=rect.right,bottom=rect.bottom;
    if(img&&s.objectFit==="contain"&&img.naturalHeight){
     const scale=Math.min(rect.width/img.naturalWidth,rect.height/img.naturalHeight);
     const w=img.naturalWidth*scale,h=img.naturalHeight*scale;
     left+=(rect.width-w)/2;right=left+w;top+=(rect.height-h)/2;bottom=top+h;
    }
    const width=Math.min(105,Math.max(31,(right-left)*.20)),height=width*513/1536;
    const pad=Math.min(7,(right-left)*.035);
    const x=right-width-pad,y=top+pad;
    if(x<0||y<0||x+width>vw||y+height>vh||y+height>bottom)continue;
    let clipped=false;
    for(let p=el.parentElement;p&&p!==document.body;p=p.parentElement){
     const ps=getComputedStyle(p),r=p.getBoundingClientRect();
     if((/(hidden|clip|scroll|auto)/.test(ps.overflowX)&&(x<r.left||x+width>r.right))||(/(hidden|clip|scroll|auto)/.test(ps.overflowY)&&(y<r.top||y+height>r.bottom))){clipped=true;break}
    }
    if(clipped)continue;
    const hit=document.elementFromPoint(x+width/2,y+height/2);
    if(!hit||!(hit===el||el.contains(hit)))continue;
    visible.add(el);
    let badge=badges.get(el);
    if(!badge){
     badge=document.createElement("span");
     Object.assign(badge.style,{position:"absolute",backgroundImage:"url("+logo+")",backgroundSize:"100% 100%",backgroundRepeat:"no-repeat",borderRadius:"2px",opacity:".88",pointerEvents:"none"});
     host.appendChild(badge);badges.set(el,badge);
    }
    Object.assign(badge.style,{left:x+"px",top:y+"px",width:width+"px",height:height+"px"});
   }
   for(const [el,badge] of badges)if(!visible.has(el)){badge.remove();badges.delete(el)}
  };
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(draw)};
  const observer=new MutationObserver(records=>{if(records.some(r=>!host.contains(r.target)))schedule()});
  observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["src","srcset","class","style","hidden","href"]});
  const resize=new ResizeObserver(schedule);resize.observe(document.body);
  window.addEventListener("scroll",schedule,true);window.addEventListener("resize",schedule);
  document.addEventListener("load",schedule,true);document.addEventListener("transitionend",schedule,true);
  schedule();
  return()=>{observer.disconnect();resize.disconnect();cancelAnimationFrame(frame);window.removeEventListener("scroll",schedule,true);window.removeEventListener("resize",schedule);document.removeEventListener("load",schedule,true);document.removeEventListener("transitionend",schedule,true);host.replaceChildren()};
 },[]);
 return <div ref={layer} aria-hidden="true" style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:2147483000,overflow:"hidden"}}/>;
}
