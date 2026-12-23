"use client";
import GlobalSearch from "./GlobalSearch";
import CategoryEntrySearch from "./CategoryEntrySearch";
import type {ReactNode} from "react";
import {usePathname} from "next/navigation";

/** Mise en page commune sans colonne Rubriques / Catégories.
 * Les liens des catégories restent dans le menu supérieur et sur l'accueil.
 * Le menu personnel du compte, distinct du menu des catégories, est préservé.
 */
export default function CollapsibleSiteShell({children}:{children:ReactNode}){
 const pathname=usePathname()||"/";
 const cleanPath=pathname.replace(/\/$/,"")||"/";
 const back=cleanPath!=="/"&&!/^\/annonces?\/[^/]+$/.test(cleanPath)?<div style={{width:"100%",padding:"2px 0 5px",boxSizing:"border-box"}}><button type="button" onClick={()=>{if(document.referrer&&new URL(document.referrer).origin===window.location.origin&&window.history.length>1){window.history.back()}else{const parent=cleanPath.split("/").slice(0,-1).join("/")||"/";window.location.assign(parent)}}} style={{display:"inline-flex",alignItems:"center",gap:5,background:"transparent",border:0,color:"#174e90",fontSize:13,fontWeight:600,padding:"4px 8px",cursor:"pointer"}}>← Retour</button></div>:null;
 const categories=new Set(["/","/automobile","/immobilier","/emploi","/materiel-pro","/maison-jardin","/telephones","/vacances-loisirs","/loisirs-culture","/mode-famille","/bon-plan","/autres","/mode","/famille","/bricolage","/jeux-consoles","/moto"]);
 const referencePages=new Set(["/","/immobilier","/automobile","/emploi","/materiel-pro","/maison-jardin","/telephones","/vacances-loisirs","/loisirs-culture","/mode-famille","/bon-plan","/autres"]);
 const isImmoTransaction=/^\/immobilier\/transactions\/[^/]+$/.test(cleanPath);
 const isCategory=isImmoTransaction||categories.has(cleanPath)||(/^\/automobile\/[^/]+$/.test(cleanPath)&&cleanPath!=="/automobile/deposer");
 const entryCategory:Record<string,string>={
  "/automobile":"automobile","/emploi":"emploi-services","/materiel-pro":"materiel-pro",
  "/vacances-loisirs":"loisirs-voyages","/maison-jardin":"maison-bricolage-jardin",
  "/telephones":"tv-telephonie-informatique","/loisirs-culture":"loisirs-culture",
  "/mode-famille":"mode-famille","/bon-plan":"bons-plans","/autres":"autres",
  "/mode":"mode-famille","/famille":"mode-famille","/bricolage":"maison-bricolage-jardin",
  "/jeux-consoles":"tv-telephonie-informatique","/moto":"automobile"
 };
 // La recherche générale des sous-rubriques véhicules cible leur rubrique parente.
 const premiumCategory=entryCategory[cleanPath]||
  (/^\/automobile\/[^/]+$/.test(cleanPath)&&cleanPath!=="/automobile/deposer"&&cleanPath!=="/automobile/recherche-personnalisee"?"automobile":"");

 if(isCategory){
 const enlargeCategoryText=cleanPath!=="/" && !cleanPath.startsWith("/automobile");
 const usesPropertyBannerSize=cleanPath==="/vacances-loisirs" || cleanPath==="/loisirs-culture";
 return <div data-car-category={cleanPath==="/automobile/voitures"||undefined} data-readable-category={enlargeCategoryText || undefined} data-banner-standard={true} data-property-banner-size={usesPropertyBannerSize || undefined} id="tim-category-shell" className="tim-shell tim-no-sidebar tim-category-shell">
 <style>{`
 html:root body #tim-category-shell[data-car-category] .tim-panorama-label{display:none!important}
 /* Gabarit unique pour toutes les pages publiques de rubriques.
    Le même cadre PC et le même ratio 15:4 s'appliquent partout.
    Les pages de dépôt et de compte ne sont pas concernées. */
 html body #tim-category-shell.tim-shell{display:block!important;box-sizing:border-box!important;width:100%!important;max-width:1232px!important;margin:0 auto!important;padding:6px 16px 25px!important;grid-template-columns:none!important;grid-template-areas:none!important}
 html body #tim-category-shell>.tim-content{display:block!important;box-sizing:border-box!important;width:100%!important;min-width:0!important;max-width:none!important;margin:0!important;padding:0!important}
 html body #tim-category-shell>.tim-content>main{display:block!important;box-sizing:border-box!important;width:100%!important;min-width:0!important;max-width:1200px!important;margin:0 auto!important;padding:0 0 28px!important}
 /* Toutes les bannières et leurs images occupent le même cadre, sans bandes vides. */
 html body #tim-category-shell>.tim-content>main>:is(.tim-uniform-banner,.vs-banner){display:block!important;position:relative!important;box-sizing:border-box!important;width:100%!important;max-width:100%!important;height:auto!important;min-height:0!important;max-height:none!important;aspect-ratio:15/4!important;margin:0 0 15px!important;padding:0!important;border:0!important;border-radius:12px!important;overflow:hidden!important;background:#102e58!important}
 html body #tim-category-shell>.tim-content>main>:is(.tim-uniform-banner,.vs-banner)>img{position:absolute!important;inset:0!important;display:block!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;margin:0!important;padding:0!important;aspect-ratio:auto!important;object-fit:cover!important;object-position:center!important;filter:none!important;transform:none!important;z-index:1!important}
 html body #tim-category-shell>.tim-content>main>.emploi-banniere.tim-uniform-banner>img{object-position:center 42%!important}
 html body #tim-category-shell>.tim-content>main>.tim-photo-feature.tim-uniform-banner>img{width:66%!important;height:100%!important;left:auto!important;right:0!important;top:0!important;bottom:0!important;object-fit:cover!important;object-position:center!important;background:none!important}
 html body #tim-category-shell .tim-feature-copy{position:absolute;inset:0 auto 0 0;width:34%;height:100%;z-index:2;display:flex;flex-direction:column;justify-content:center;gap:12px;padding:clamp(12px,2.4vw,36px);background:#102e58;color:white}
 html body #tim-category-shell .tim-feature-copy span{font:600 clamp(9px,1vw,12px)/1.2 system-ui,sans-serif;letter-spacing:.1em;color:#e3eaf3}
 html body #tim-category-shell .tim-feature-copy strong{font:650 clamp(15px,2.2vw,30px)/1.17 system-ui,sans-serif;letter-spacing:-.025em;color:white;overflow-wrap:anywhere}
 html body #tim-category-shell .tim-feature-copy i{width:35px;height:4px;background:#ffdb00}
 html body #tim-category-shell>.tim-content>main>.tim-photo-feature>img[src$="/telephones.webp"]{object-position:center bottom!important}
 html body #tim-category-shell>.tim-content>main>.tim-photo-feature>img[src$="/mode-famille.webp"]{object-position:center 20%!important}
 html body #tim-category-shell>.tim-content>main>.vs-banner[data-banner="motos"]>img{object-position:82% center!important}
 html body #tim-category-shell>.tim-content>main>.vs-banner[data-banner="utilitaires"]>img{object-position:84% center!important}
 html body #tim-category-shell>.tim-content>main>.vs-banner[data-banner="caravaning"]>img{object-position:86% center!important}
 html body #tim-category-shell>.tim-content>main>.vs-banner[data-banner="vans-amenages"]>img{object-position:82% center!important}
 html body #tim-category-shell>.tim-content>main>.vs-banner[data-banner="velos"]>img{object-position:77% center!important}
 html body #tim-category-shell>.tim-content>main>.vs-banner[data-banner="nautisme"]>img{object-position:76% center!important}
 html body #tim-category-shell>.tim-content>main>.vs-banner:not(.vs-banner-trailer)>.tim-panorama-label,html body #tim-category-shell>.tim-content>main>.vehicles-photo-hero>.tim-panorama-label{position:absolute;left:22px;top:18px;z-index:3;max-width:calc(100% - 44px);display:flex;align-items:center;gap:10px;padding:10px 17px;border-radius:6px;background:#102e58;color:white;font:650 clamp(14px,1.8vw,25px)/1.2 system-ui,sans-serif;box-shadow:0 2px 8px #0002}
 html body #tim-category-shell .tim-panorama-label:before{content:"";display:block;width:4px;height:1.2em;background:#ffdb00;border-radius:1px}
 html body #tim-category-shell>.tim-content>main>.vs-banner-trailer>img{left:auto!important;right:0!important;width:66%!important;height:100%!important;object-fit:cover!important;object-position:center!important}
 html body #tim-category-shell>.tim-content>main>.vs-banner-trailer>.vs-banner-title{position:absolute!important;inset:0 auto 0 0!important;z-index:2!important;width:34%!important;display:flex!important;flex-direction:column;justify-content:center;align-items:flex-start!important;box-sizing:border-box;padding:24px!important;background:#102e58!important}
 @media(max-width:600px){html body #tim-category-shell .tim-feature-copy{gap:4px;padding:8px}html body #tim-category-shell .tim-feature-copy span{display:none}html body #tim-category-shell .tim-feature-copy strong{font-size:12px}html body #tim-category-shell>.tim-content>main>.vs-banner:not(.vs-banner-trailer)>.tim-panorama-label,html body #tim-category-shell>.tim-content>main>.vehicles-photo-hero>.tim-panorama-label{left:7px;top:7px;padding:5px 8px;font-size:12px}}
 html body #tim-category-shell .vehicles-sub .inner,html body #tim-category-shell .vehicles-sub.cars-search .inner{box-sizing:border-box!important;width:100%!important;max-width:100%!important;margin:0!important;padding:0 0 20px!important}
 html body #tim-category-shell .immo-v2 .immo-search{max-width:100%!important;width:100%!important;box-sizing:border-box!important;margin:0 0 15px!important}
 html body #tim-category-shell .auto-home .main-panel,html body #tim-category-shell .vs-page .vs-content{margin:0!important;box-sizing:border-box!important;width:100%!important;max-width:100%!important}
 html body #tim-category-shell .tim-home .category-grid{max-width:100%!important;padding:0!important}
 html body #tim-category-shell.tim-shell:has(.tim-home){padding-top:3px!important}
 @media(min-width:1200px){
  html body #tim-category-shell.tim-shell{padding-top:8px!important}
  html body #tim-category-shell.tim-shell:has(.tim-home){padding-top:6px!important}
  html body #tim-category-shell .tim-home .category-grid{grid-template-columns:repeat(5,minmax(0,1fr))!important}
 }
 @media(min-width:1051px){
  html body:has(#tim-category-shell) .tim-header{min-height:120px!important;box-sizing:border-box!important}
  html body:has(#tim-category-shell) .tim-header .tim-logo{width:260px!important}
  html body:has(#tim-category-shell) .tim-header .tim-logo img{max-height:102px!important;width:100%!important;height:auto!important;object-fit:contain!important}
 }
 @media(max-width:760px){
  html body #tim-category-shell.tim-shell{padding:4px 8px 8px!important}
  html body #tim-category-shell.tim-shell:has(.tim-home){padding-top:2px!important}
 }
 /* Cadre Immobilier partagé avec Voyages & Séjours et Loisirs & Culture. */
 html body #tim-category-shell>.tim-content>main.immo-v2>.immo-hero.tim-uniform-banner,
 html body #tim-category-shell[data-property-banner-size]>.tim-content>main.marketplace-category>.tim-uniform-banner{
   width:100%!important;
   max-width:none!important;
   aspect-ratio:75/16!important;
   background:#c9e6f4!important;
 }
 html body #tim-category-shell>.tim-content>main.immo-v2>.immo-hero.tim-uniform-banner>img.immo-reference-banner,
 html body #tim-category-shell[data-property-banner-size]>.tim-content>main.marketplace-category>.tim-uniform-banner>img{
   object-fit:contain!important;
   object-position:center!important;
 }
 @media(min-width:1233px){
   html body #tim-category-shell>.tim-content>main.immo-v2>.immo-hero.tim-uniform-banner,
 html body #tim-category-shell[data-property-banner-size]>.tim-content>main.marketplace-category>.tim-uniform-banner{
     width:calc(100vw - 16px)!important;
     max-width:none!important;
     left:50%!important;
     transform:translateX(-50%)!important;
   }
 }

 /* PC : même panorama que la référence Immobilier, contenu élargi. */
 @media(min-width:1051px){
   html body #tim-category-shell.tim-shell{max-width:1596px!important}
   html body #tim-category-shell>.tim-content>main{max-width:1564px!important}
   html body #tim-category-shell>.tim-content>main>:is(.tim-uniform-banner,.vs-banner){
     aspect-ratio:75/16!important;width:100%!important;max-width:none!important;
   }
   html body #tim-category-shell>.tim-content>main>:is(.tim-uniform-banner,.vs-banner):not(.tim-photo-feature):not(.vs-banner-trailer)>img{
     object-fit:contain!important;object-position:center!important;
   }
   html body:has(#tim-category-shell) .tim-header a.tim-logo.tim-logo{width:clamp(265px,25vw,375px)!important}
   html body:has(#tim-category-shell) .tim-header a.tim-logo.tim-logo img{max-height:126px!important}
 }
 @media(min-width:1233px){
   html body #tim-category-shell>.tim-content>main>:is(.tim-uniform-banner,.vs-banner){
     width:calc(100vw - 16px)!important;max-width:none!important;
     left:50%!important;transform:translateX(-50%)!important;
   }
 }

 /* Le composant VehicleBanner utilise une classe distincte : même largeur
    et même hauteur explicite que le panorama immobilier, sur PC uniquement. */
 @media(min-width:1051px){
   html body #tim-category-shell>.tim-content>main>.tim-vehicle-banner-v4{
     box-sizing:border-box!important;width:100%!important;max-width:none!important;
     aspect-ratio:75/16!important;height:auto!important;min-height:0!important;
     border:0!important;border-radius:12px!important;margin:0 0 15px!important;
   }
   html body #tim-category-shell>.tim-content>main.marketplace-category>h1.marketplace-category-title{
     font-size:clamp(34px,3vw,44px)!important;font-weight:750!important;line-height:1.2!important;margin:24px 0 8px!important;
   }
   html body #tim-category-shell>.tim-content>main.marketplace-category>p.marketplace-category-intro{
     font-size:clamp(19px,1.55vw,23px)!important;line-height:1.5!important;color:#37485e!important;margin:0 0 24px!important;
   }
 }
 @media(min-width:1233px){
   html body #tim-category-shell>.tim-content>main>.tim-vehicle-banner-v4,
   html body #tim-category-shell>.tim-content>main>:is(.tim-uniform-banner,.vs-banner){
     box-sizing:border-box!important;width:calc(100vw - 16px)!important;
     max-width:none!important;height:calc((100vw - 16px) * 16 / 75)!important;
     min-height:0!important;max-height:none!important;left:50%!important;transform:translateX(-50%)!important;
   }
 }

 /* PC : panneau de texte plus étroit, davantage de place pour la photo. */
 @media(min-width:1051px){
   html body #tim-category-shell>.tim-content>main>.tim-photo-feature.tim-uniform-banner>.tim-feature-copy{
     box-sizing:border-box!important;width:21%!important;padding:clamp(12px,1.4vw,23px)!important;gap:10px!important;
   }
   html body #tim-category-shell>.tim-content>main>.tim-photo-feature.tim-uniform-banner>img{
     width:79%!important;left:auto!important;right:0!important;
   }
   html body #tim-category-shell>.tim-content>main>.tim-photo-feature.tim-uniform-banner>.tim-feature-copy strong{
     font-size:clamp(20px,1.85vw,29px)!important;line-height:1.2!important;
   }
 }

 /* PC : proportions communes des filtres, sur le modèle Immobilier. */
 @media(min-width:1051px){
   html body #tim-category-shell :is(.tim-market-results .mc-search,.tim-vehicle-quick,.immo-v2 .immo-search){padding:22px!important}
   html body #tim-category-shell :is(.tim-market-results .mc-fields,.tim-vehicle-quick .tim-quick-grid,.immo-v2 .search-grid){gap:18px 22px!important}
   html body #tim-category-shell :is(.tim-market-results .mc-fields label,.tim-vehicle-quick label,.immo-v2 .field>label,.immo-v2 .field-title){font-size:clamp(16px,1.15vw,18px)!important;line-height:1.35!important;font-weight:750!important}
   html body #tim-category-shell :is(.tim-market-results .mc-search,.tim-vehicle-quick,.immo-v2 .immo-search,.emploi-form) :is(input:not([type=checkbox]):not([type=radio]):not([type=hidden]),select){
     box-sizing:border-box!important;min-height:54px!important;font-size:clamp(17px,1.2vw,19px)!important;padding:12px 13px!important;
   }
   html body #tim-category-shell .tim-market-results .mc-cats{gap:12px!important}
   html body #tim-category-shell .tim-market-results .mc-cats button{min-height:60px!important;font-size:clamp(16px,1.15vw,18px)!important;font-weight:650!important;padding:13px 15px!important;overflow-wrap:anywhere}
   html body #tim-category-shell .tim-market-results .mc-cats button svg{flex-shrink:0}
   html body #tim-category-shell :is(.tim-market-results .mc-heading h2,.tim-market-results .mc-search h2,.tim-vehicle-quick h2){font-size:clamp(24px,1.9vw,30px)!important}
   html body #tim-category-shell :is(.tim-market-results .mc-tools button,.tim-vehicle-quick .tim-quick-actions button,.immo-v2 .search-actions button,.immo-v2 .immo-more-filters-button,.emploi-form button){min-height:54px!important;font-size:17px!important}
   html body #tim-category-shell .tim-vehicle-quick :is(.tim-quick-advanced>summary,.tim-advanced-groups>details>summary){min-height:50px!important;font-size:17px!important}
   html body #tim-category-shell .immo-v2 .number-pills button{min-width:46px!important;min-height:46px!important;font-size:16px!important}
   html body #tim-category-shell .immo-v2 .checklist label{font-size:16px!important}
   html body #tim-category-shell .tim-vehicle-nav .tim-vehicle-select{max-width:440px!important}
   html body #tim-category-shell .tim-vehicle-nav :is(.tim-vehicle-select select,.tim-vehicle-all){min-height:54px!important;font-size:18px!important}
   html body #tim-category-shell .tim-search-summary :is(dt,dd,p){font-size:15px!important}
   html body #tim-category-shell .tim-search-summary button{min-height:48px!important;font-size:15px!important}
   html body #tim-category-shell .emploi-reel .emploi-left a{min-height:48px!important;font-size:16px!important}
   html body #tim-category-shell .emploi-reel .emploi-card-title{min-height:54px!important;font-size:17px!important}
   html body #tim-category-shell .emploi-reel .emploi-chips a{font-size:14px!important;padding:9px!important;white-space:normal!important}
 }


 @media(max-width:760px){
   html body #tim-category-shell.tim-category-shell.tim-shell>.tim-content>main:not(.tim-home) :is(.tim-uniform-banner,.vs-banner,.tim-vehicle-banner-v4){
     width:100%!important;
     max-width:100%!important;
     margin-inline:auto!important;
     margin-top:0!important;
     left:auto!important;
     transform:none!important;
   }
   html body #tim-category-shell.tim-category-shell.tim-shell>.tim-content>main:not(.tim-home) :is(.tim-uniform-banner,.vs-banner,.tim-vehicle-banner-v4) img{
     object-position:center top!important;
   }
 }


 /* Nouveau gabarit commun des rubriques publiques : 3:1, comme Voyages
    & Séjours et Mode & Famille. Accueil, dépôt et compte inchangés.
    Les visuels plus panoramiques restent entiers, sans étirement. */
 html body #tim-category-shell[data-banner-standard]>.tim-content :is(main.marketplace-category,main.immo-v2,main.emploi-reel,main.auto-home,main.vehicles-sub,.vs-page)>:is(.tim-uniform-banner,.vs-banner,.tim-vehicle-banner-v4){
   box-sizing:border-box!important;width:100%!important;max-width:none!important;
   height:auto!important;min-height:0!important;max-height:none!important;
   aspect-ratio:3/1!important;margin:0 auto 15px!important;
   left:auto!important;right:auto!important;transform:none!important;
   overflow:hidden!important;
 }
 html body #tim-category-shell[data-banner-standard]>.tim-content :is(main.marketplace-category,main.immo-v2,main.emploi-reel,main.auto-home,main.vehicles-sub,.vs-page)>:is(.tim-uniform-banner,.vs-banner):not(.tim-photo-feature):not(.vs-banner-trailer)>img{
   width:100%!important;height:100%!important;object-fit:contain!important;
   object-position:center!important;transform:none!important;filter:none!important;
 }
 html body #tim-category-shell[data-banner-standard] main.marketplace-category>.tim-photo-feature{
   --photo-width:62%;
 }
 html body #tim-category-shell[data-banner-standard] main.marketplace-category>.tim-photo-feature:has(img:is([src$="/materiel-pro.webp"],[src$="/maison-jardin.webp"])){
   --photo-width:100%;
 }
 html body #tim-category-shell[data-banner-standard] main.marketplace-category>.tim-photo-feature.tim-uniform-banner>img{
   width:var(--photo-width)!important;inset:0 0 0 auto!important;object-fit:contain!important;object-position:center!important;background:white!important;
 }
 html body #tim-category-shell[data-banner-standard] main.marketplace-category>.tim-photo-feature.tim-uniform-banner>.tim-feature-copy{
   width:calc(100% - var(--photo-width))!important;box-sizing:border-box;
 }
 html body #tim-category-shell[data-banner-standard] main.marketplace-category>.tim-photo-feature:has(img:is([src$="/materiel-pro.webp"],[src$="/maison-jardin.webp"]))>.tim-feature-copy{
   width:auto!important;height:auto;inset:auto auto 4% 2%;padding:5px 12px!important;border-radius:6px;
 }
 html body #tim-category-shell[data-banner-standard] main.marketplace-category>.tim-photo-feature:has(img:is([src$="/materiel-pro.webp"],[src$="/maison-jardin.webp"])) i{display:none}
 @media(max-width:760px){
   /* Le titre des sous-rubriques véhicules reste lisible sur smartphone. */
   html body #tim-category-shell[data-banner-standard]>.tim-content main.vehicles-sub>.tim-vehicle-banner-v4{
     aspect-ratio:auto!important;
   }
   html body #tim-category-shell[data-banner-standard]>.tim-content main.auto-home>.tim-vehicle-banner-v4.tim-banner-main>.tim-banner-photo{
     position:absolute!important;inset:0!important;width:100%!important;height:100%!important;object-fit:contain!important;
   }
   html body #tim-category-shell[data-banner-standard]>.tim-content main.auto-home>.tim-vehicle-banner-v4.tim-banner-main>.tim-banner-heading{
     position:absolute!important;z-index:2;left:8px;top:8px;padding:5px 8px;background:#ffdb00;border-radius:6px;max-width:calc(100% - 16px);
   }
   html body #tim-category-shell[data-banner-standard]>.tim-content main.auto-home>.tim-vehicle-banner-v4.tim-banner-main>.tim-banner-heading strong{
     font-size:clamp(12px,3vw,20px);border:0;padding:0;
   }
   html body #tim-category-shell[data-banner-standard]>.tim-content main.auto-home>.tim-vehicle-banner-v4.tim-banner-main>.tim-banner-heading span{display:none}
 }

 /* Gabarit unique : la référence actuelle des rubriques est 3:1.
    Une hauteur calculée, et non une hauteur intrinsèque de l'image,
    impose des dimensions identiques même pour les fichiers 16:9. */
 html body #tim-category-shell.tim-category-shell.tim-shell[data-banner-standard]>.tim-content{container-type:inline-size}
 html body #tim-category-shell.tim-category-shell.tim-shell[data-banner-standard]>.tim-content main :is(.tim-uniform-banner,.vs-banner,.tim-vehicle-banner-v4):is(.tim-uniform-banner,.vs-banner,.tim-vehicle-banner-v4){
   box-sizing:border-box!important;display:block!important;
   width:100cqw!important;max-width:100cqw!important;min-width:0!important;
   height:calc(100cqw / 3)!important;min-height:calc(100cqw / 3)!important;max-height:calc(100cqw / 3)!important;
   aspect-ratio:3/1!important;margin:0 auto 15px!important;padding:0!important;
   position:relative!important;left:auto!important;right:auto!important;transform:none!important;
   border:0!important;border-radius:12px!important;overflow:hidden!important;flex:none!important;
 }
 html body #tim-category-shell.tim-category-shell.tim-shell[data-banner-standard]>.tim-content main:not(.tim-home) .tim-vehicle-banner-v4.tim-banner-custom>.tim-banner-photo{
   position:absolute!important;inset:0!important;display:block!important;
   width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;
   object-fit:cover!important;object-position:center 42%!important;transform:none!important;filter:none!important;
 }
 html body #tim-category-shell.tim-category-shell.tim-shell[data-banner-standard]>.tim-content main:not(.tim-home) .tim-vehicle-banner-v4.tim-banner-custom>.tim-banner-heading{display:none!important}
 @media(max-width:760px){
 html body #tim-category-shell.tim-category-shell.tim-shell[data-banner-standard]>.tim-content>main.auto-home.auto-home>.tim-vehicle-banner-v4.tim-banner-main{
 width:100cqw!important;max-width:100cqw!important;height:calc(100cqw / 3)!important;min-height:calc(100cqw / 3)!important;max-height:calc(100cqw / 3)!important;aspect-ratio:3/1!important;background:transparent!important;
 }
 html body #tim-category-shell.tim-category-shell.tim-shell[data-banner-standard]>.tim-content>main.auto-home.auto-home>.tim-vehicle-banner-v4.tim-banner-main>img.tim-banner-photo{
 position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;object-fit:contain!important;object-position:center!important;
 }
 }
 /* Accueil : gabarit commun 3:1, référence Immobilier. */
 html body #tim-category-shell.tim-category-shell.tim-shell>.tim-content>main.tim-home>.tim-static-home-hero.tim-uniform-banner{
   box-sizing:border-box!important;display:block!important;position:relative!important;
   width:100cqw!important;max-width:100cqw!important;min-width:0!important;
   height:calc(100cqw / 3)!important;min-height:calc(100cqw / 3)!important;max-height:calc(100cqw / 3)!important;
   aspect-ratio:3/1!important;margin:0 auto 15px!important;padding:0!important;
   left:auto!important;right:auto!important;transform:none!important;
   border:0!important;border-radius:12px!important;background:transparent!important;box-shadow:none!important;
   overflow:hidden!important;
 }
 html body #tim-category-shell.tim-category-shell.tim-shell>.tim-content>main.tim-home>.tim-static-home-hero.tim-uniform-banner>img{
   position:absolute!important;inset:0!important;display:block!important;
   width:100%!important;height:100%!important;max-width:100%!important;max-height:none!important;
   aspect-ratio:auto!important;object-fit:cover!important;object-position:center 30%!important;margin:0!important;padding:0!important;
   background:transparent!important;transform:none!important;filter:none!important;
 }
   /* Typographie des rubriques alignée sur Automobile, sans toucher aux bannières. */
 html body #tim-category-shell[data-readable-category]>.tim-content>main{font-size:17px;line-height:1.5}
 html body #tim-category-shell[data-readable-category] main :is(section,article,aside,form):not(:is(.tim-uniform-banner,.vs-banner,.tim-photo-feature,.immo-hero) *) :is(p,label,summary,dt,dd,li){font-size:clamp(16px,1.15vw,18px)!important;line-height:1.45!important;overflow-wrap:anywhere}
 html body #tim-category-shell[data-readable-category] main :is(section,article,aside,form):not(:is(.tim-uniform-banner,.vs-banner,.tim-photo-feature,.immo-hero) *) :is(h2,h3,h4){line-height:1.3!important;overflow-wrap:anywhere}
 html body #tim-category-shell[data-readable-category] main :is(section,article,aside,form):not(:is(.tim-uniform-banner,.vs-banner,.tim-photo-feature,.immo-hero) *) h2{font-size:clamp(24px,2vw,32px)!important}
 html body #tim-category-shell[data-readable-category] main :is(section,article,aside,form):not(:is(.tim-uniform-banner,.vs-banner,.tim-photo-feature,.immo-hero) *) h3{font-size:clamp(18px,1.4vw,22px)!important}
 html body #tim-category-shell[data-readable-category] main :is(input:not([type=checkbox]):not([type=radio]),select,textarea,button):not(:is(.tim-uniform-banner,.vs-banner,.tim-photo-feature,.immo-hero) *){font-size:clamp(16px,1.15vw,18px)!important}
 html body #tim-category-shell[data-readable-category] .immo-v2 :is(.location,.details,.demo-pill,.tags span){font-size:14px!important;line-height:1.4!important}
 html body #tim-category-shell[data-readable-category] .immo-v2 .price{font-size:clamp(20px,1.6vw,24px)!important;white-space:normal!important;text-align:right}
 html body #tim-category-shell[data-readable-category] .immo-v2 .property-bottom{flex-wrap:wrap}
 html body #tim-category-shell[data-readable-category] .immo-v2 .benefits :is(div,strong){font-size:16px!important}
 html body #tim-category-shell[data-readable-category] .tim-market-results :is(.mc-card h3,.mc-card-title){font-size:clamp(18px,1.4vw,22px)!important}
 html body #tim-category-shell[data-readable-category] .emploi-reel .emploi-card-title{font-size:19px!important;line-height:1.35!important}
 @media(max-width:600px){
 html body #tim-category-shell[data-readable-category]>.tim-content>main{font-size:16px}
 html body #tim-category-shell[data-readable-category] .immo-v2 .price{font-size:20px!important}
 }

 /* Bandeaux alignés sur le cadre commun de navigation et d'avantages. */
 @media(min-width:1233px){
 html:root body #tim-category-shell.tim-category-shell>.tim-content>main>:is(.tim-uniform-banner,.vs-banner,.tim-vehicle-banner-v4){
 width:100%!important;max-width:100%!important;height:auto!important;aspect-ratio:75/16!important;left:auto!important;transform:none!important;
 }
 }
 /* Typographie unique et plus lisible dans chaque moteur de recherche. */
 @media(min-width:901px){
 html:root body #tim-category-shell main.tim-home .tim-home-reference-hero .tim-premium-search form :is(input,select,button),
 html:root body #tim-category-shell[data-readable-category] main.immo-v2 .immo-visual-hero .tim-premium-search form :is(input,select,button),
 html:root body #tim-category-shell main.auto-home .tim-auto-reference-hero .tim-premium-search form :is(input,select,button),
 html:root body #tim-category-shell .tim-category-global-search .tim-premium-search form :is(input,select,button){font-size:clamp(12px,1.18cqw,19px)!important;font-weight:600!important}
 html:root body #tim-category-shell main.tim-home .tim-home-reference-hero .tim-premium-search form .tim-premium-submit,
 html:root body #tim-category-shell[data-readable-category] main.immo-v2 .immo-visual-hero .tim-premium-search form .tim-premium-submit,
 html:root body #tim-category-shell main.auto-home .tim-auto-reference-hero .tim-premium-search form .tim-premium-submit,
 html:root body #tim-category-shell .tim-category-global-search .tim-premium-search form .tim-premium-submit{font-size:clamp(13px,1.28cqw,21px)!important;font-weight:850!important}
 html:root body #tim-category-shell main.tim-home .tim-home-reference-hero .tim-premium-search h2,
 html:root body #tim-category-shell main.immo-v2 .immo-visual-hero .tim-premium-search h2,
 html:root body #tim-category-shell main.auto-home .tim-auto-reference-hero .tim-premium-search h2,
 html:root body #tim-category-shell .tim-category-global-search .tim-premium-search h2{font-size:clamp(20px,2.1cqw,33px)!important}
 }
 @media(max-width:900px){html:root body #tim-category-shell .tim-premium-search form :is(input,select,button){font-size:14px!important}html:root body #tim-category-shell .tim-premium-search h2{font-size:clamp(18px,3vw,24px)!important}}
 `}</style>
 <div className="tim-content">{back}{!isImmoTransaction&&!referencePages.has(cleanPath)&&(premiumCategory?<CategoryEntrySearch key={cleanPath} category={premiumCategory} path={cleanPath}/>:<GlobalSearch key={cleanPath}/>)}{children}</div>
 </div>;
 }
 if(pathname==="/compte"||pathname==="/compte/"){
  return <div className="tim-shell tim-account-shell">
   <style>{`
    html body .tim-shell.tim-account-shell{display:block!important;grid-template-columns:none!important;max-width:none!important;width:100%!important;padding:0!important;margin:0!important}
    html body .tim-shell.tim-account-shell>.tim-content{display:block!important;width:100%!important;min-width:0!important;padding:0!important;margin:0!important}
   `}</style>
   <div className="tim-content">{back}{children}</div>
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
  <div className="tim-content">{back}{children}</div>
 </div>;
}
