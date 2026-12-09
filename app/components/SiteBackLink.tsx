"use client";

import {usePathname} from "next/navigation";
import type {MouseEvent} from "react";

export default function SiteBackLink(){
  const pathname=usePathname();

  function goBack(event:MouseEvent<HTMLAnchorElement>){
    if(event.button!==0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const navigation=(window as Window & {navigation?:{canGoBack:boolean}}).navigation;
    const canGoBack=navigation?.canGoBack ?? (window.history.length>1);
    if(canGoBack){
      event.preventDefault();
      window.history.back();
    }
  }

  return <a className="tim-back-link" href={pathname==="/"?"/#tim-categories-title":"/"} onClick={goBack}>
    <span aria-hidden="true">←</span> Retour
  </a>;
}
