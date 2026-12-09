"use client";

import {usePathname} from "next/navigation";
import type {MouseEvent} from "react";

export default function SiteBackLink(){
  const pathname=usePathname();

  // Les fiches affichent leur propre lien vers la rubrique de l’annonce.
  if(!pathname || /^\/(?:annonces?|demonstration\/alsace\/groupes-auto|demonstration\/est\/vehicules)\/[^/]+\/?$/.test(pathname))return null;
  const parent=pathname.startsWith("/automobile/")?"/automobile":pathname.startsWith("/compte/")?"/compte":pathname.startsWith("/immobilier/")?"/immobilier":pathname.startsWith("/deposer/")?"/deposer":pathname.startsWith("/professionnel/")?"/annuaire-professionnels":"/";
  function goBack(event:MouseEvent<HTMLAnchorElement>){
    if(event.button!==0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const navigation=(window as Window & {navigation?:{canGoBack:boolean}}).navigation;
    const canGoBack=navigation?.canGoBack ?? (window.history.length>1);
    if(canGoBack){
      event.preventDefault();
      window.history.back();
    }
  }

  return <div style={{margin:"4px 0 8px"}}><a className="tim-back-link" style={{display:"inline-flex",alignItems:"center",gap:5,fontSize:13,fontWeight:500,color:"#52637a",textDecoration:"none"}} href={pathname==="/"?"/#tim-categories-title":parent} onClick={goBack}>
    <span aria-hidden="true">←</span> Retour
  </a></div>;
}
