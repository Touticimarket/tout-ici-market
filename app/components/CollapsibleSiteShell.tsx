"use client";
import type {ReactNode} from "react";
import {usePathname} from "next/navigation";

/** Mise en page commune sans colonne Rubriques / Catégories.
 * Les liens des catégories restent dans le menu supérieur et sur l'accueil.
 * Le menu personnel du compte, distinct du menu des catégories, est préservé.
 */
export default function CollapsibleSiteShell({children}:{children:ReactNode}){
 const pathname=usePathname()||"/";
 if(pathname==="/compte"||pathname==="/compte/"||pathname==="/emploi"||pathname==="/emploi/"){
  return <div className="tim-shell tim-account-shell">
   <style>{`
    html body .tim-shell.tim-account-shell{display:block!important;grid-template-columns:none!important;max-width:none!important;width:100%!important;padding:0!important;margin:0!important}
    html body .tim-shell.tim-account-shell>.tim-content{display:block!important;width:100%!important;min-width:0!important;padding:0!important;margin:0!important}
   `}</style>
   <div className="tim-content">{children}</div>
  </div>;
 }
 return <div className="tim-shell tim-no-sidebar">
  <style>{`
    /* Préserve toute la largeur du contenu, y compris les exceptions CSS
       déjà présentes sur Accueil, Automobile et Déposer une annonce. */
    html body .tim-shell.tim-no-sidebar,
    html body:has(.tim-home) .tim-shell.tim-no-sidebar,
    html body:has(.depot-entry) .tim-shell.tim-no-sidebar,
    html body .tim-shell.tim-no-sidebar:has(.auto-home){
      display:block!important;
      grid-template-columns:none!important;
      grid-template-areas:none!important;
      width:100%!important;
      max-width:1800px!important;
      margin:0 auto!important;
      padding:12px clamp(8px,1vw,20px) 25px!important;
      box-sizing:border-box!important;
    }
    html body .tim-shell.tim-no-sidebar>.tim-content,
    html body:has(.tim-home) .tim-shell.tim-no-sidebar>.tim-content,
    html body:has(.depot-entry) .tim-shell.tim-no-sidebar>.tim-content,
    html body .tim-shell.tim-no-sidebar:has(.auto-home)>.tim-content{
      display:block!important;
      width:100%!important;
      min-width:0!important;
      max-width:none!important;
      margin:0!important;
      grid-column:auto!important;
      grid-row:auto!important;
      grid-area:auto!important;
      box-sizing:border-box!important;
    }
    html body .tim-shell.tim-no-sidebar>.tim-sidebar,
    html body .tim-shell.tim-no-sidebar>.tim-side-toggle{
      display:none!important;
    }
    @media(max-width:760px){
      html body .tim-shell.tim-no-sidebar,
      html body:has(.tim-home) .tim-shell.tim-no-sidebar,
      html body:has(.depot-entry) .tim-shell.tim-no-sidebar{
        display:block!important;
        width:100%!important;
        padding:8px!important;
      }
    }
  `}</style>
  <div className="tim-content">{children}</div>
 </div>;
}
