"use client";
import {useEffect,useState} from "react";
import {createPortal} from "react-dom";
import GlobalSearch from "./GlobalSearch";
export default function CategoryEntrySearch({category,path}:{category:string;path:string}){
 const [target,setTarget]=useState<HTMLElement|null>(null);
 useEffect(()=>{
  let anchor:HTMLElement|null=null;
  const place=()=>{
   const shell=document.querySelector("#tim-category-shell>.tim-content");
   if(!shell)return;
   const banner=shell.querySelector(".tim-vehicle-banner-v4,.tim-uniform-banner,.vs-banner,.vehicles-photo-hero");
   if(!banner)return;
   if(anchor&&anchor.previousElementSibling===banner)return;
   anchor?.remove();
   anchor=document.createElement("div");
   anchor.className="tim-category-search-anchor";
   banner.insertAdjacentElement("afterend",anchor);
   setTarget(anchor);
  };
  place();
  const observer=new MutationObserver(place);
  const root=document.querySelector("#tim-category-shell>.tim-content");
  if(root)observer.observe(root,{childList:true,subtree:true});
  return ()=>{observer.disconnect();anchor?.remove();setTarget(null)};
 },[path]);
 const search=<div className="tim-category-global-search"><style>{`
 .tim-category-global-search{margin:0 0 12px;display:flex;justify-content:center}
 .tim-category-global-search .tim-home-search{display:flex!important;width:100%!important;max-width:100%!important;min-width:0!important;flex:1!important}
 .tim-category-global-search .tim-home-search input[type=search]{font-size:18px!important;font-weight:700!important}
 /* Même moteur de recherche que l'accueil, utilisable au début de chaque rubrique. */
 html body #tim-category-shell .tim-category-global-search>.tim-premium-search{box-sizing:border-box;position:relative;z-index:5;width:86.3%;max-width:100%;margin:0 auto;background:linear-gradient(180deg,#0b478b,#06265b);color:white;border:1px solid #d5e0ec;border-radius:20px;padding:12px clamp(14px,2.2vw,34px) 16px}
 .tim-category-global-search .tim-premium-search h2{color:white;display:flex;justify-content:center;align-items:center;text-align:center;gap:clamp(8px,1.7vw,27px);font:850 clamp(22px,2.2vw,35px)/1.15 Arial,Helvetica,sans-serif;margin:0 0 10px}
 .tim-category-global-search .tim-premium-search h2 span{width:clamp(24px,13.6vw,215px);height:5px;border-radius:8px;flex-shrink:0;background:#ffcf06}
 .tim-category-global-search .tim-premium-search h2 span:last-child{width:clamp(24px,9.6vw,152px)}
 .tim-category-global-search .tim-premium-search form{display:grid;grid-template-columns:356fr 301fr 346fr 260fr;gap:clamp(9px,1.05vw,17px)}
 .tim-category-global-search .tim-premium-search :is(input,select,button){box-sizing:border-box;min-width:0;min-height:clamp(44px,3.66vw,58px);border:1px solid #d5e0ec;border-radius:12px;background:#fff;color:#09285a;font:800 clamp(13px,1.56vw,25px)/1.15 Arial,Helvetica,sans-serif;padding:6px 9px}
 .tim-category-global-search .tim-premium-search input::placeholder{color:#09285a;opacity:1;font-weight:800}
 .tim-category-global-search .tim-premium-keyword{display:flex;min-width:0;align-items:stretch;background:#fff;border-radius:12px;overflow:hidden}
 .tim-category-global-search .tim-premium-keyword input{flex:1;width:0;border:0;padding-left:4px}
 .tim-category-global-search .tim-premium-search .tim-premium-mic{background:white!important;border:0!important;cursor:pointer;width:clamp(34px,3.5vw,56px)!important;min-width:0!important;margin:0!important}
 .tim-category-global-search .tim-premium-search .tim-premium-mic[aria-pressed=true]{background:#b91c1c!important;color:white!important}
 .tim-category-global-search .tim-premium-field{display:flex;align-items:center;gap:5px;min-width:0;padding-left:clamp(7px,1vw,16px);background:#fff;border-radius:12px}
 .tim-category-global-search .tim-premium-field>svg,.tim-category-global-search .tim-premium-mic:not([aria-pressed=true])>svg{color:#edb600}
 .tim-category-global-search .tim-premium-field input,.tim-category-global-search .tim-premium-field select{flex:1;width:0;border:0;padding-left:3px;background:transparent}
 .tim-category-global-search .tim-premium-search form svg{width:clamp(20px,2.15vw,34px);height:clamp(20px,2.15vw,34px);flex-shrink:0}
 .tim-category-global-search .tim-premium-search .tim-premium-submit{display:flex;align-items:center;justify-content:center;gap:clamp(5px,.65vw,10px);background:#ffcf06;border:0;font-weight:850;cursor:pointer;padding:7px 8px}
 .tim-category-global-search .tim-premium-search p{color:white;margin:8px 0 0;line-height:1.35}
 @media(max-width:900px){html body #tim-category-shell .tim-category-global-search>.tim-premium-search{width:100%;padding:12px}.tim-category-global-search .tim-premium-search form{grid-template-columns:repeat(2,minmax(0,1fr))}.tim-category-global-search .tim-premium-search h2 span{width:clamp(14px,8vw,60px)}.tim-category-global-search .tim-premium-search h2 span:last-child{width:clamp(14px,8vw,60px)}.tim-category-global-search .tim-premium-search :is(input,select,button){font-size:16px}}
 @media(max-width:560px){.tim-category-global-search .tim-premium-search form{grid-template-columns:1fr}.tim-category-global-search .tim-premium-search h2{font-size:21px;gap:6px}.tim-category-global-search .tim-premium-search h2 span,.tim-category-global-search .tim-premium-search h2 span:last-child{width:18px}.tim-category-global-search .tim-premium-search :is(input,select,button){min-height:48px}}
 
 .tim-category-search-anchor{position:relative;z-index:6;display:block;width:100%;margin:0!important;padding:0!important}
 .tim-category-search-anchor .tim-category-global-search{position:relative;margin:calc(-1 * clamp(48px,5.5vw,85px)) 0 16px}
 .tim-category-search-anchor .tim-premium-search h2{font-style:italic}
 .tim-category-search-anchor .tim-premium-search{width:93.4%!important}
 @media(max-width:900px){.tim-category-search-anchor .tim-category-global-search{margin:-28px 0 12px}.tim-category-search-anchor .tim-premium-search{width:94%!important}}
 `}</style><GlobalSearch key={path} home initialCategory={category}/></div>;
 return target?createPortal(search,target):search;
}
