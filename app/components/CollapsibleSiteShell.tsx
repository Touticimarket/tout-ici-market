"use client";
import {useEffect,useRef,useState,type ReactNode} from "react";
import {usePathname} from "next/navigation";

export default function CollapsibleSiteShell({sidebar,children}:{sidebar:ReactNode;children:ReactNode}){
 const pathname=usePathname()||"/";
 // Test du menu automatique : visible pendant cinq secondes, puis replié.
 // La souris l'ouvre ; le bouton permet aussi de le garder ouvert sur tactile.
 const [expanded,setExpanded]=useState(true);
 const pinned=useRef(false);
 const hovering=useRef(false);
 const closeTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const clearClose=()=>{if(closeTimer.current!==null){clearTimeout(closeTimer.current);closeTimer.current=null;}};
 const isNavigationTarget=(target:EventTarget|null)=>target instanceof Element&&Boolean(target.closest(".tim-sidebar, .tim-side-toggle"));
 const closeAfter=(ms:number)=>{
  clearClose();
  closeTimer.current=setTimeout(()=>{
   const focusInMenu=isNavigationTarget(document.activeElement);
   if(!hovering.current&&!pinned.current&&!focusInMenu)setExpanded(false);
  },ms);
 };
 useEffect(()=>{
  pinned.current=false;
  hovering.current=false;
  setExpanded(true);
  const t=setTimeout(()=>{
   if(!hovering.current&&!pinned.current&&!isNavigationTarget(document.activeElement))setExpanded(false);
  },5000);
  return ()=>{clearTimeout(t);clearClose();};
 },[pathname]);
 const onPointerOver=(target:EventTarget|null,pointerType:string)=>{
  if(pointerType!=="mouse"||!isNavigationTarget(target))return;
  hovering.current=true;
  clearClose();
  setExpanded(true);
 };
 const onPointerOut=(target:EventTarget|null,related:EventTarget|null,pointerType:string)=>{
  if(pointerType!=="mouse"||!isNavigationTarget(target)||isNavigationTarget(related))return;
  hovering.current=false;
  if(!pinned.current)closeAfter(1100);
 };
 const toggle=()=>{
  clearClose();
  setExpanded(wasOpen=>{
   pinned.current=!wasOpen;
   if(!wasOpen)hovering.current=false;
   return !wasOpen;
  });
 };
 // Account dashboard: do not render the site's left category banner or its toggle.
 // Keep the account's own navigation visible inside the dashboard.
 if(pathname==="/compte"||pathname==="/compte/"||pathname==="/emploi"||pathname==="/emploi/"){
  return <div className="tim-shell tim-account-shell">
   <style>{`
    html body .tim-shell.tim-account-shell{display:block!important;grid-template-columns:none!important;max-width:none!important;width:100%!important;padding:0!important;margin:0!important}
    html body .tim-shell.tim-account-shell>.tim-content{display:block!important;width:100%!important;min-width:0!important;padding:0!important;margin:0!important}
   `}</style>
   <div className="tim-content">{children}</div>
  </div>;
 }
 // The global left navigation always browses listings. Posting uses only the dedicated button.
 return <div className={"tim-shell "+(expanded?"tim-sidebar-expanded":"tim-sidebar-collapsed")}
  onPointerOver={e=>onPointerOver(e.target,e.pointerType)}
  onPointerOut={e=>onPointerOut(e.target,e.relatedTarget,e.pointerType)}
  onFocusCapture={e=>{if(isNavigationTarget(e.target)){clearClose();setExpanded(true);}}}
  onBlurCapture={e=>{if(isNavigationTarget(e.target)&&!isNavigationTarget(e.relatedTarget)&&!pinned.current)closeAfter(1100);}}
 >
  <style>{`
    .tim-shell.tim-sidebar-expanded,.tim-shell.tim-sidebar-collapsed{position:relative!important;align-items:start!important}
    html body .tim-shell.tim-sidebar-expanded{grid-template-columns:215px minmax(0,1fr)!important}
    html body .tim-shell.tim-sidebar-collapsed{display:grid!important;grid-template-columns:48px minmax(0,1fr)!important;gap:9px!important;max-width:1950px!important;padding-left:4px!important;padding-right:9px!important}
    html body .tim-shell.tim-sidebar-expanded>.tim-sidebar{grid-column:1!important;grid-row:1!important}
    html body .tim-shell.tim-sidebar-expanded>.tim-content{grid-column:2!important;grid-row:1!important;min-width:0!important}
    html body .tim-shell.tim-sidebar-collapsed>.tim-sidebar{display:none!important}
    html body .tim-shell.tim-sidebar-collapsed>.tim-content{display:block!important;grid-column:2!important;grid-row:1!important;min-width:0!important;width:100%!important}
    html body .tim-shell>.tim-side-toggle{position:absolute;left:181px;top:15px;z-index:12;display:flex;align-items:center;justify-content:center;width:34px;height:34px;min-width:34px;border:1px solid #c3d4eb;border-radius:9px;background:#fff;color:#103a76;font-size:20px;cursor:pointer;box-shadow:0 2px 6px #08234b1b}
    html body .tim-shell>.tim-side-toggle:hover,html body .tim-shell>.tim-side-toggle:focus-visible{background:#ffcd00;color:#08244b;border-color:#d4a900;outline:2px solid #ffdb5a}
    html body .tim-shell.tim-sidebar-collapsed>.tim-side-toggle{position:sticky!important;top:16px!important;left:auto!important;grid-column:1!important;grid-row:1!important;margin:4px auto!important;width:42px!important;height:46px!important;border-radius:10px!important}
    html body:has(.depot-entry) .tim-shell.tim-sidebar-expanded{display:grid!important;grid-template-columns:215px minmax(0,1fr)!important}
    html body:has(.depot-entry) .tim-shell.tim-sidebar-collapsed{display:grid!important;grid-template-columns:48px minmax(0,1fr)!important}
    html body:has(.depot-entry) .tim-shell.tim-sidebar-collapsed>.tim-sidebar{display:none!important}
    html body:has(.depot-entry) .tim-shell.tim-sidebar-collapsed>.tim-content{grid-column:2!important}
    @media(max-width:760px){
      html body .tim-shell.tim-sidebar-expanded{display:flex!important;flex-direction:column!important}
      html body .tim-shell.tim-sidebar-expanded>.tim-sidebar{margin-top:40px!important;width:100%!important}
      html body .tim-shell.tim-sidebar-expanded>.tim-content{width:100%!important}
      html body .tim-shell.tim-sidebar-expanded>.tim-side-toggle{left:10px!important;top:8px!important}
      html body .tim-shell.tim-sidebar-collapsed{display:grid!important;grid-template-columns:42px minmax(0,1fr)!important}
    }
  `}</style>
  <button type="button" className="tim-side-toggle" aria-expanded={expanded} aria-label={expanded?"Masquer les rubriques et agrandir la page":"Afficher les rubriques"} title={expanded?"Masquer les rubriques":"Afficher les rubriques"} onClick={toggle}>{expanded?"‹":"☰"}</button>
  {sidebar}
  <div className="tim-content">{children}</div>
 </div>;
}
