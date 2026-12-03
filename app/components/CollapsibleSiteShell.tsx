"use client";
import type {ReactNode} from "react";
import {usePathname} from "next/navigation";

/** Mise en page commune sans colonne Rubriques / Catégories.
 * Les liens des catégories restent dans le menu supérieur et sur l'accueil.
 * Le menu personnel du compte, distinct du menu des catégories, est préservé.
 */
export default function CollapsibleSiteShell({children}:{children:ReactNode}){
 const pathname=usePathname()||"/";
 const cleanPath=pathname.replace(/\/$/,"")||"/";
 const categories=new Set(["/","/automobile","/immobilier","/emploi","/materiel-pro","/maison-jardin","/telephones","/vacances-loisirs","/mode-famille","/bon-plan","/autres","/mode","/famille","/bricolage","/jeux-consoles","/moto"]);
 const isCategory=categories.has(cleanPath)||(/^\/automobile\/[^/]+$/.test(cleanPath)&&cleanPath!=="/automobile/deposer");
 if(isCategory){
 return <div id="tim-category-shell" className="tim-shell tim-no-sidebar tim-category-shell">
 <style>{`
 /* Gabarit unique pour toutes les pages publiques de rubriques.
    Le même cadre PC et le même ratio 15:4 s'appliquent partout.
    Les pages de dépôt et de compte ne sont pas concernées. */
 html body #tim-category-shell.tim-shell{display:block!important;box-sizing:border-box!important;width:100%!important;max-width:1232px!important;margin:0 auto!important;padding:12px 16px 25px!important;grid-template-columns:none!important;grid-template-areas:none!important}
 html body #tim-category-shell>.tim-content{display:block!important;box-sizing:border-box!important;width:100%!important;min-width:0!important;max-width:none!important;margin:0!important;padding:0!important}
 html body #tim-category-shell>.tim-content>main{display:block!important;box-sizing:border-box!important;width:100%!important;min-width:0!important;max-width:1200px!important;margin:0 auto!important;padding:0 0 28px!important}
 html body #tim-category-shell>.tim-content>main>:is(.tim-uniform-banner,.vs-banner){display:block!important;position:relative!important;box-sizing:border-box!important;width:100%!important;max-width:100%!important;height:auto!important;min-height:0!important;max-height:none!important;aspect-ratio:15/4!important;margin:0 0 15px!important;padding:0!important;border:0!important;border-radius:12px!important;overflow:hidden!important;background:#f2f5f8!important}
 html body #tim-category-shell>.tim-content>main>:is(.tim-uniform-banner,.vs-banner)>img{position:absolute!important;inset:0!important;display:block!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;margin:0!important;padding:0!important;aspect-ratio:auto!important;object-fit:contain!important;object-position:center!important;filter:none!important;transform:none!important;z-index:1!important}
 html body #tim-category-shell>.tim-content>main>.emploi-banniere.tim-uniform-banner>img{object-fit:contain!important;object-position:center!important;background:#0b2f6d!important}
 html body #tim-category-shell>.tim-content>main>.tim-photo-feature.tim-uniform-banner{background:#fff!important;border:1px solid #e1e6ec!important}
 html body #tim-category-shell>.tim-content>main>.tim-photo-feature.tim-uniform-banner>img{width:66%!important;left:auto!important;right:0!important;object-fit:contain!important;background:#f2f5f8!important}
 html body #tim-category-shell .tim-feature-copy{position:absolute;inset:0 auto 0 0;width:34%;z-index:2;display:flex;flex-direction:column;justify-content:center;gap:12px;padding:clamp(12px,2.4vw,36px);background:#102e58;color:white}
 html body #tim-category-shell .tim-feature-copy span{font:600 clamp(9px,1vw,12px)/1.2 system-ui,sans-serif;letter-spacing:.1em;color:#e3eaf3}
 html body #tim-category-shell .tim-feature-copy strong{font:650 clamp(15px,2.2vw,30px)/1.17 system-ui,sans-serif;letter-spacing:-.025em;color:white;overflow-wrap:anywhere}
 html body #tim-category-shell .tim-feature-copy i{width:35px;height:4px;background:#ffcf06}
 @media(max-width:600px){html body #tim-category-shell .tim-feature-copy{gap:4px;padding:8px}html body #tim-category-shell .tim-feature-copy span{display:none}html body #tim-category-shell .tim-feature-copy strong{font-size:12px}}
 /* Les photos originales validées sont utilisées directement, sans texte
    incrusté, étirement ni effet flou. Recadrage photographique du panorama. */
 html body #tim-category-shell>.tim-content>main>.tim-uniform-banner>img[src^="/accueil-originales/"]{object-fit:contain!important;object-position:center!important}
 html body #tim-category-shell>.tim-content>main>.tim-uniform-banner>img[src="/accueil-originales/mode-famille.webp"]{object-position:center!important}
 html body #tim-category-shell>.tim-content>main>.vs-banner-trailer{background:#08234b!important}
 html body #tim-category-shell>.tim-content>main>.vs-banner-trailer>img{left:auto!important;right:0!important;width:48%!important;object-fit:cover!important;object-position:center!important}
 html body #tim-category-shell>.tim-content>main>.vs-banner-trailer>.vs-banner-title{z-index:2!important}
 html body #tim-category-shell .vehicles-sub .inner,html body #tim-category-shell .vehicles-sub.cars-search .inner{box-sizing:border-box!important;width:100%!important;max-width:100%!important;margin:0!important;padding:0 0 20px!important}
 html body #tim-category-shell .immo-v2 .immo-search{max-width:100%!important;width:100%!important;box-sizing:border-box!important;margin:0 0 15px!important}
 html body #tim-category-shell .auto-home .main-panel,html body #tim-category-shell .vs-page .vs-content{margin:0!important;box-sizing:border-box!important;width:100%!important;max-width:100%!important}
 html body #tim-category-shell .tim-home .category-grid{max-width:100%!important;padding:0!important}
 @media(min-width:1200px){
  html body #tim-category-shell.tim-shell{padding-top:102px!important}
  html body #tim-category-shell .tim-home .category-grid{grid-template-columns:repeat(5,minmax(0,1fr))!important}
 }
 @media(min-width:1051px){
  html body:has(#tim-category-shell) .tim-header{min-height:120px!important;box-sizing:border-box!important}
  html body:has(#tim-category-shell) .tim-header .tim-logo{width:260px!important}
  html body:has(#tim-category-shell) .tim-header .tim-logo img{max-height:102px!important;width:100%!important;height:auto!important;object-fit:contain!important}
 }
 @media(max-width:760px){html body #tim-category-shell.tim-shell{padding:8px!important}}
 `}</style>
 <div className="tim-content">{children}</div>
 </div>;
 }
 if(pathname==="/compte"||pathname==="/compte/"){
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
