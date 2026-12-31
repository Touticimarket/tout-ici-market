import ExactHomeHeader from "./components/ExactHomeHeader";
import SiteBenefits from "./components/SiteBenefits";
import GlobalSearch from "./components/GlobalSearch";
import MiaChat from "./components/MiaChat";
import TransparentHeaderLogo from "./components/TransparentHeaderLogo";
import AudienceMeasurement from "./components/AudienceMeasurement";
import PublicationFooter from "./components/PublicationFooter";
import type {ReactNode} from "react";
import type { Metadata } from "next";
import CollapsibleSiteShell from "./components/CollapsibleSiteShell";
export const metadata:Metadata={
 title:"TOUT ICI ANNONCES — Annonces gratuites pour les particuliers",
 description:"Tout acheter, tout vendre, tout trouver. Site d’annonces gratuites pour les particuliers : automobile, immobilier, maison, loisirs et plus encore.",
 metadataBase:new URL("https://tout-ici-market.vercel.app"),
 icons:{icon:[{url:"/accueil-valide/logo-tout-ici-annonces-horizontal-20261222.webp",type:"image/webp"}]},
 openGraph:{title:"TOUT ICI ANNONCES — Annonces gratuites",description:"Tout acheter, tout vendre, tout trouver. Découvrez les annonces gratuites pour les particuliers.",url:"https://tout-ici-market.vercel.app",siteName:"TOUT ICI ANNONCES",type:"website",images:[{url:"/accueil-valide/logo-tout-ici-annonces-horizontal-20261222.webp",width:1536,height:513,alt:"TOUT ICI ANNONCES"}]},
 twitter:{card:"summary",images:["/accueil-valide/logo-tout-ici-annonces-horizontal-20261222.webp"],title:"TOUT ICI ANNONCES — Annonces gratuites",description:"Tout acheter, tout vendre, tout trouver."}
};
export default function RootLayout({children}:{children:ReactNode}){
  return <html lang="fr"><body style={{margin:0,background:"#ffffff",fontFamily:"Arial,Helvetica,sans-serif"}}>
    <style>{`

/* Typographie responsive : uniquement les petits écrans et tablettes tactiles.
   Première couche pour neutraliser les anciennes tailles forcées, sans changer les gabarits. */
@layer timResponsiveTypography {
  @media(max-width:599px), (max-width:950px) and (max-height:500px) and (hover:none) and (pointer:coarse){
    html body .tim-global-benefits.tim-home-benefits,html body .tim-mobile-home-benefits{display:none!important}
  }
  @media (max-width:1100px), (max-width:1366px) and (hover:none) and (pointer:coarse) {
    :root {
      --tim-copy:17px!important;
      --tim-label:17px!important;
      --tim-small:15px!important;
      --tim-type-h1:30px;
      --tim-type-h2:23px;
      --tim-type-h3:20px;
      --tim-type-price:32px;
      --tim-type-card-price:23px;
    }
    body {font-size:var(--tim-copy)!important;}
    body :where(.tim-content,.tim-account-dashboard,.premium-auto-ad,.market-ad,.em-private,main.refdemo,main.tim-estimation) {font-size:var(--tim-copy)!important;}
    body .tim-content :where(main,article,section).premium-auto-ad,
    body .tim-content :where(main,article,section).market-ad,
    body .tim-content :where(main,article,section).refdemo,
    body .tim-content :where(main,article,section).em-private,
    body .tim-content :where(main,article,section).tim-estimation {font-size:var(--tim-copy)!important;}

    body .tim-content :where(p,li,blockquote,figcaption,dt,dd,td,th,label,legend,summary):not(:where([class*="price"],[class*="prix"],[data-price-display],[class*="icon"],[class*="watermark"],.tim-premium-search *)) {
      font-size:var(--tim-copy)!important;
    }
    body .tim-content :where(a,button):not(:where([class*="icon"],[class*="arrow"],[class*="zoom"],[class*="mic"],[class*="close"],[class*="favorite"],[class*="fav-btn"],[class*="logo"],[class*="price"],[class*="prix"],[data-price-display],.tim-home-icon,.tim-premium-search *)) {
      font-size:var(--tim-label)!important;
    }
    body .tim-content :where(label,legend,dt,th) {font-size:var(--tim-label)!important;}
    /* 16 px évite le zoom automatique à la saisie sur les téléphones. */
    body .tim-content :where(input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]),select,textarea):not(:where(.tim-premium-search *)) {font-size:16px!important;}
    body .tim-content :where(input,textarea)::placeholder {font-size:inherit!important;}
    body .tim-content :where(small,caption,.breadcrumb,.ad-meta,.kicker,.location,.seller-location,.gallery-definition,.seller-hint,.tim-credit-note,.tim-credit-warning,.tim-demo-note,.tim-immo-demo-note,.tim-credito-note,.caption,.meta,.hint,.status,.tags span,.demo-pill,.immo-test-label,.account-admetrics,.seller-kicker,.ttc-label,.tim-rating-line) {font-size:var(--tim-small)!important;}

    body .tim-content :where(h1,.tim-listing-title h1,.title-block h1):not(:where(.tim-panorama-label,.tim-premium-search *)) {font-size:var(--tim-type-h1)!important;}
    body .tim-content :where(h2,.tim-filter-title,.tim-immo-accordion>summary,.immo-depot-options>summary,.tim-credito-novo):not(:where(.tim-premium-search *)) {font-size:var(--tim-type-h2)!important;}
    body .tim-content :where(h3,h4,h5,h6,.tim-pro-name,.tim-seller-model,.dealer-stock-card strong,.adrow .adtext strong,.adrow .adtext b,.home-discovery-text b) {font-size:var(--tim-type-h3)!important;}
    body .tim-content :where(.option,.detail strong,.tim-credit-duration,.tim-credit-totals div,.tim-credit-payment>div,.tim-pro-yellow-card span,.tim-pro-yellow-card div:not([class]),.tim-commune-price>div>div>div,.tim-media-status,.tim-media-promo,.tim-filter-surface summary,.tim-unified-tile-label,.tim-feature-copy strong,.tim-feature-copy span,.tim-account-dashboard .overview,.tim-account-dashboard .trust strong,.dealer-metrics strong,.tim-credit-intro,.tim-price-head .tax-note strong,.tim-price-head .tax-note) {font-size:var(--tim-copy)!important;}

    /* Conserver les prix et les mensualités visuellement prioritaires. */
    body .tim-content :where(.seller-price,.tim-reference-price,main.market-ad .price,.tim-credit-payment strong,.tim-demo-score>strong,.tim-immo-finance [aria-live] strong,.tim-finance-works [aria-live] strong) {font-size:var(--tim-type-price)!important;}
    body .tim-content :where(.tim-price,.property-body .price,.home-discovery-text strong,.dealer-stock-card b,.refdemo .grid>article>p>strong) {font-size:var(--tim-type-card-price)!important;}
    body .tim-content :where(.seller-price .ttc-label,.tim-credit-payment strong span) {font-size:var(--tim-small)!important;}

    body footer.tim-publication-footer {font-size:var(--tim-label)!important;}
    body footer.tim-publication-footer :where(a,button,p,summary,.tim-pf-country) {font-size:var(--tim-small)!important;}
    body footer.tim-publication-footer :where(h2,.tim-pf-slogan) {font-size:var(--tim-type-h3)!important;}
    body #tim-exact-header :where(.tim-exact-menu a) {font-size:var(--tim-label)!important;}
    body .mia-chat :where(h2,h3) {font-size:var(--tim-type-h3)!important;}
    body .mia-chat :where(p,label,button) {font-size:var(--tim-label)!important;}
  }
  @media (max-width:760px) {
    :root {
      --tim-copy:16px!important;
      --tim-label:16px!important;
      --tim-small:14px!important;
      --tim-type-h1:26px;
      --tim-type-h2:21px;
      --tim-type-h3:18px;
      --tim-type-price:28px;
      --tim-type-card-price:21px;
    }
  }
}

      .tim-header{background:#041837;color:white;display:flex;align-items:center;justify-content:space-between;gap:20px;padding:16px clamp(15px,3vw,45px)}
      .tim-logo{display:block;width:clamp(250px,27vw,395px);flex-shrink:0}
      .tim-logo img{display:block;width:100%;height:auto;max-height:155px;object-fit:contain}
      .tim-logo-caption{display:block;color:#fff;font-size:clamp(10px,1.05vw,13px);font-weight:700;text-align:center;line-height:1.35;margin-top:3px}
      .tim-search{display:flex;flex:1;max-width:420px;height:42px;border-radius:32px;background:#fff;overflow:hidden}
      .tim-search input{flex:1;width:0;min-width:0;border:0;outline:0;padding:0 20px;font-size:15px}
      .tim-search button{border:0;background:#ffdb00;padding:0 20px;font-size:21px;cursor:pointer}
      .tim-home-search{display:flex;align-items:center;flex:1;max-width:500px;min-width:200px;height:48px;border-radius:25px;background:#fff;padding:5px;gap:8px}.tim-home-search .search-symbol{font-size:23px;color:#174e90;padding-left:12px}.tim-home-search input{flex:1;width:0;min-width:0;border:0;outline:0;padding:9px;font-size:15px}.tim-home-search button{background:#ffdb00;color:#174e90;border:0;border-radius:22px;padding:11px 17px;font-weight:800;cursor:pointer}
      .tim-sidebar-image{display:none}
      .tim-header-links{display:flex;align-items:center;gap:10px;white-space:nowrap}
      .tim-header-links a{color:#fff;text-decoration:none;font-weight:700;font-size:14px}
      .tim-header-links .tim-post{background:#ffdb00;color:#174e90;padding:15px 20px;border-radius:19px}
      .tim-navbar{display:flex;background:#052453;overflow-x:auto;padding:0 12px;gap:4px;scrollbar-width:thin;justify-content:space-between}
      .tim-navbar a{white-space:nowrap;color:#fff;text-decoration:none;padding:14px 10px;font-weight:700;font-size:13px}
      .tim-navbar a:hover{background:#0a4b9e}
      .tim-shell{display:grid;grid-template-columns:205px minmax(0,1fr);gap:12px;max-width:1800px;margin:auto;padding:12px 12px}
      .tim-sidebar{background:#f8fbff;border:1px solid #e0e9f5;border-radius:14px;padding:6px;position:sticky;top:16px;align-self:start}
      .tim-sidebar a{display:flex;align-items:center;gap:12px;color:#091d45;text-decoration:none;padding:12px 7px;border-bottom:1px solid #dfebf7;font-size:12px;font-weight:800;border-radius:9px}
      .tim-sidebar a:last-child{border-bottom:0}
      .tim-sidebar-title{background:#ffdb00;color:#174e90;font-size:13px;font-weight:900;border-radius:9px;padding:11px 7px;margin-bottom:7px}
      .tim-sidebar a:first-of-type{background:#fff;color:#091d45}
      .tim-sidebar a:hover,.tim-sidebar a:focus-visible,.tim-sidebar a:first-of-type:hover,.tim-sidebar a:first-of-type:focus-visible{background:#ffdb00;color:#091d45}
      .tim-sidebar .tim-sidebar-icon{font-size:17px;width:20px;flex-shrink:0;text-align:center}
      .tim-sidebar .tim-sidebar-chevron{margin-left:auto}
      .tim-content{min-width:0}
      @media(min-width:761px) and (max-width:980px){.tim-shell{grid-template-columns:180px minmax(0,1fr)}.tim-navbar{justify-content:flex-start}}
      @media(max-width:1050px){.tim-search{display:none}.tim-header{flex-wrap:wrap}.tim-home-search{order:3;max-width:none;flex-basis:100%}.tim-header-links{gap:10px}}
      .tim-auto-sidebar-post{display:none}
      .tim-shell:has(.auto-home) .tim-auto-sidebar-post{display:flex;align-items:center;justify-content:center;gap:7px;background:linear-gradient(#073e9c,#052b79);color:#fff;font-size:16px;font-weight:900;border-radius:13px;padding:15px 8px;margin:1px 2px 10px;text-decoration:none}
      .tim-shell:has(.auto-home) .tim-sidebar{background:linear-gradient(#fff,#f3f8ff);border:1px solid #d8e5f6;border-radius:15px;padding:8px}
      .tim-shell:has(.auto-home) .tim-sidebar-title{background:transparent;padding:12px 8px;color:#0a235d}
      .tim-shell:has(.auto-home) .tim-sidebar a:not(.tim-auto-sidebar-post){background:transparent;font-size:13px;min-height:43px}
      .tim-shell:has(.auto-home) .tim-sidebar a[href="/automobile"]{background:#ffdb00;font-weight:900;border-radius:13px}
      .tim-shell:has(.auto-home) .tim-sidebar-image{display:none}
      /* Automobile : bandeau sur toute la largeur, rubriques à gauche seulement sous l’image. */
      .tim-shell:has(.auto-home){grid-template-areas:"auto-hero auto-hero" "auto-side auto-main";align-items:start}
      .tim-shell:has(.auto-home)>.tim-sidebar{grid-area:auto-side}
      .tim-shell:has(.auto-home)>.tim-content{display:contents}
      .tim-shell:has(.auto-home) .auto-home{display:contents}
      .tim-shell:has(.auto-home) .auto-home .hero{grid-area:auto-hero;margin:0;width:100%;border-radius:12px;overflow:hidden}
      .tim-shell:has(.auto-home) .auto-home .main-panel{grid-area:auto-main;margin:0}
      @media(max-width:760px){.tim-shell:has(.auto-home){grid-template-columns:minmax(0,1fr);grid-template-areas:"auto-hero" "auto-side" "auto-main"}}
      @media(max-width:760px){.tim-sidebar-title{flex-shrink:0;white-space:nowrap}.tim-shell{grid-template-columns:1fr}.tim-sidebar{position:static;display:flex;overflow-x:auto;white-space:nowrap;padding:5px}.tim-sidebar a{border:0;flex-shrink:0;font-size:13px}.tim-sidebar .tim-sidebar-chevron{display:none}.tim-header{gap:10px;flex-wrap:wrap}.tim-header-links{margin-left:auto}.tim-header-links a:not(.tim-post){display:none}.tim-header-links .tim-post{padding:12px;font-size:12px}}

      /* En-tête plus compact : logo préservé, navigation principale plus lisible. */
      .tim-header{min-height:91px;padding:8px clamp(14px,2vw,32px);gap:18px}
      .tim-logo{width:clamp(175px,17vw,250px)}
      .tim-logo img{max-height:74px}
      .tim-logo-caption{font-size:10px}
      .tim-navbar{min-height:64px;align-items:stretch;gap:4px;background:#06275d;border-bottom:3px solid #ffdb00}
      .tim-navbar a{display:flex;align-items:center;justify-content:center;font-size:clamp(14px,1.02vw,18px);font-weight:850;padding:14px clamp(9px,1vw,18px)}
      .tim-navbar a:hover,.tim-navbar a:focus-visible{background:#164a91}
      @media(max-width:760px){.tim-header{min-height:75px}.tim-logo{width:180px}.tim-logo img{max-height:65px}.tim-navbar{min-height:56px;justify-content:flex-start}.tim-navbar a{font-size:15px}}
      /* En-tête blanc sur toutes les rubriques : le nouveau logo conserve son ratio naturel. */
      .tim-header{background:#ffffff!important;color:#0a2555!important;min-height:150px!important;border-bottom:1px solid #e4ebf4;box-shadow:0 3px 14px rgba(13,39,82,.06)}
      .tim-logo{width:clamp(260px,23vw,330px)!important;flex-shrink:0!important;text-decoration:none!important}
      .tim-logo img{display:block!important;width:100%!important;height:auto!important;max-height:140px!important;object-fit:contain!important;aspect-ratio:auto!important}
      .tim-logo-caption{color:#163b78!important;font-size:11px;line-height:1.3;font-weight:750}
      .tim-header-links a{color:#102c60!important}
      .tim-header-links .tim-post{background:#ffdb00!important;color:#071e4a!important}
      .tim-home-search{border:1px solid #ccd8eb;box-shadow:0 2px 11px rgba(6,40,91,.08)}
      .tim-navbar{background:#ffffff!important;border-bottom:3px solid #ffdb00!important;box-shadow:0 3px 10px rgba(8,33,75,.05)}
      .tim-navbar a{color:#0b2d68!important}
      .tim-navbar a:hover,.tim-navbar a:focus-visible{background:#ffdb00!important;color:#092452!important}
      @media(max-width:1100px){.tim-logo{width:clamp(240px,31vw,315px)!important}}
      @media(max-width:760px){.tim-header{min-height:115px!important}.tim-logo{width:clamp(210px,65vw,310px)!important}.tim-logo img{max-height:110px!important}.tim-navbar{min-height:56px}}


      /* Lisibilité accrue de la navigation sur toutes les pages. */
      .tim-shell{grid-template-columns:240px minmax(0,1fr);gap:14px}
      .tim-navbar{min-height:70px;justify-content:flex-start;gap:3px}
      .tim-navbar a{font-size:clamp(15px,1.1vw,17px);padding:17px clamp(12px,1.12vw,19px);line-height:1.35}
      .tim-sidebar{padding:9px}
      .tim-sidebar-title{font-size:16px;padding:13px 9px}
      .tim-sidebar a{font-size:14px;line-height:1.35;min-height:49px;padding:12px 9px;gap:10px}
      .tim-sidebar .tim-sidebar-icon{font-size:20px;width:24px}
      .tim-shell:has(.auto-home) .tim-sidebar a:not(.tim-auto-sidebar-post){font-size:14px;min-height:50px}
      @media(min-width:761px) and (max-width:1050px){.tim-shell{grid-template-columns:220px minmax(0,1fr)}.tim-navbar{justify-content:flex-start}}
      @media(max-width:760px){.tim-shell{display:block}.tim-navbar{min-height:60px;justify-content:flex-start}.tim-navbar a{font-size:15px;padding:14px 13px}.tim-sidebar{display:flex;overflow-x:auto;white-space:nowrap}.tim-sidebar a{font-size:14px;min-height:48px;flex-shrink:0}.tim-sidebar-title{font-size:14px}}


      /* Colonne des rubriques : charte de la page Véhicules sur tout le site. */
      .tim-sidebar,body:has(.tim-home) .tim-sidebar{
        background:linear-gradient(180deg,#ffffff 0%,#f3f8ff 100%)!important;
        border:1px solid #d8e5f6!important;border-radius:15px!important;
        padding:9px!important;box-shadow:0 2px 10px #153b6a12!important;
      }
      .tim-sidebar-title,body:has(.tim-home) .tim-sidebar-title{
        background:#ffffff!important;color:#09265f!important;
        border-left:5px solid #ffdb00!important;border-radius:9px!important;
        padding:14px 10px!important;margin:0 0 9px!important;
        font-size:17px!important;font-weight:900!important;line-height:1.25!important;
      }
      .tim-sidebar .tim-auto-sidebar-post,body:has(.tim-home) .tim-sidebar .tim-auto-sidebar-post{
        display:flex!important;align-items:center!important;justify-content:center!important;
        gap:7px!important;background:linear-gradient(180deg,#073e9c,#052b79)!important;
        color:#ffffff!important;border:0!important;border-radius:13px!important;
        font-size:15px!important;font-weight:900!important;line-height:1.2!important;
        min-height:51px!important;padding:12px 9px!important;
        margin:2px 1px 11px!important;text-align:center!important;
      }
      .tim-sidebar a:not(.tim-auto-sidebar-post),body:has(.tim-home) .tim-sidebar a:not(.tim-auto-sidebar-post){
        background:transparent!important;color:#09265f!important;
        border-bottom:1px solid #e0eaf6!important;border-radius:9px!important;
        padding:11px 9px!important;min-height:51px!important;
        font-size:14px!important;font-weight:800!important;line-height:1.32!important;
        gap:10px!important;
      }
      .tim-sidebar a:not(.tim-auto-sidebar-post):hover,
      .tim-sidebar a:not(.tim-auto-sidebar-post):focus-visible,
      body:has(.tim-home) .tim-sidebar a:not(.tim-auto-sidebar-post):hover,
      body:has(.tim-home) .tim-sidebar a:not(.tim-auto-sidebar-post):focus-visible{
        background:#ffdb00!important;color:#174e90!important;
        border-bottom-color:#ffdb00!important;
      }
      .tim-sidebar .tim-sidebar-image,body:has(.tim-home) .tim-sidebar .tim-sidebar-image{display:none!important}
      .tim-sidebar .tim-sidebar-icon,body:has(.tim-home) .tim-sidebar .tim-sidebar-icon{
        display:inline-block!important;font-size:20px!important;width:26px!important;
        flex-shrink:0!important;text-align:center!important;color:#0b3f8d!important;
      }
      .tim-shell:has(.auto-home) .tim-sidebar a[href="/automobile"]{
        background:#ffdb00!important;color:#174e90!important;
        border-radius:11px!important;font-weight:900!important;
      }
      @media(max-width:760px){
        .tim-sidebar,body:has(.tim-home) .tim-sidebar{display:flex!important;align-items:center!important;overflow-x:auto!important}
        .tim-sidebar-title,body:has(.tim-home) .tim-sidebar-title{display:none!important}
        .tim-sidebar .tim-auto-sidebar-post,body:has(.tim-home) .tim-sidebar .tim-auto-sidebar-post{
          flex-shrink:0!important;min-height:47px!important;margin:0 7px 0 0!important;
        }
        .tim-sidebar a:not(.tim-auto-sidebar-post),body:has(.tim-home) .tim-sidebar a:not(.tim-auto-sidebar-post){
          min-height:47px!important;flex-shrink:0!important;border-bottom:0!important;
        }
      }


      /* Harmonisation de la charte : même bandeau et rubriques sur toutes les pages. */
      .tim-shared-banner{width:calc(100% - 24px);max-width:1776px;margin:14px auto 0}
      .tim-shared-banner .tim-ad-carousel{border:1px solid #dce6f3;border-radius:16px}
      html body .tim-header{background:#fff!important;color:#0b285e!important;min-height:150px!important;border-bottom:1px solid #e4ebf4!important}
      html body .tim-header .tim-logo{display:block!important;width:clamp(260px,23vw,330px)!important}
      html body .tim-header .tim-logo img{max-height:140px!important;height:auto!important;width:100%!important;object-fit:contain!important}
      html body .tim-header .tim-header-links a:not(.tim-post){color:#102c60!important}
      html body .tim-header .tim-header-links .tim-post{background:#ffdb00!important;color:#071e4a!important}
      html body .tim-navbar{display:flex!important;background:#fff!important;min-height:70px!important;border-bottom:3px solid #ffdb00!important;justify-content:flex-start!important;align-items:stretch!important;gap:3px!important}
      html body .tim-navbar a{color:#0b2d68!important;font-size:clamp(15px,1.1vw,17px)!important;font-weight:850!important;padding:16px clamp(11px,1.08vw,18px)!important;line-height:1.3!important}
      html body .tim-navbar a:hover,html body .tim-navbar a:focus-visible{background:#ffdb00!important;color:#174e90!important}
      html body .tim-sidebar{display:block!important;background:linear-gradient(#fff,#f3f8ff)!important}
      html body .tim-sidebar .tim-auto-sidebar-post{display:flex!important}
      html body .tim-sidebar .tim-sidebar-title{display:block!important}
      html body .tim-sidebar .tim-sidebar-image{display:none!important}
      html body .tim-sidebar .tim-sidebar-icon{display:inline-block!important}
      /* Automobile : la bannière commune remplace l'ancien bandeau de catégorie. */
      html body .tim-shell:has(.auto-home){display:grid!important;grid-template-columns:240px minmax(0,1fr)!important;grid-template-areas:none!important;align-items:start!important}
      html body .tim-shell:has(.auto-home)>.tim-sidebar{grid-area:auto!important}
      html body .tim-shell:has(.auto-home)>.tim-content{display:block!important}
      html body .tim-shell:has(.auto-home) .auto-home{display:block!important;margin:0!important}
      html body .tim-shell:has(.auto-home) .auto-home .main-panel{display:block!important;margin:0!important}
      @media(max-width:1050px) and (min-width:761px){html body .tim-shell:has(.auto-home){grid-template-columns:220px minmax(0,1fr)!important}}
      @media(max-width:760px){
        .tim-shared-banner{width:calc(100% - 16px);margin-top:8px}
        html body .tim-navbar{min-height:58px!important;justify-content:flex-start!important}
        html body .tim-navbar a{font-size:15px!important;padding:13px 12px!important}
        html body .tim-shell:has(.auto-home){display:flex!important;flex-direction:column!important}
        html body .tim-sidebar{display:flex!important;overflow-x:auto!important}
        html body .tim-sidebar .tim-sidebar-title{display:none!important}
        html body .tim-header{min-height:115px!important}
      }


      /* Priorité aux styles communs, y compris sur l'accueil et dans Mon compte. */
      html body:has(.tim-home) .tim-header,
      html body:has(.tim-account-dashboard) .tim-header{display:flex!important;background:#fff!important;color:#0b285e!important;min-height:150px!important;border-bottom:1px solid #e4ebf4!important;padding:8px clamp(14px,2vw,32px)!important;gap:18px!important}
      html body:has(.tim-home) .tim-header .tim-logo,
      html body:has(.tim-account-dashboard) .tim-header .tim-logo{display:block!important;width:clamp(260px,23vw,330px)!important}
      html body:has(.tim-home) .tim-header .tim-logo img,
      html body:has(.tim-account-dashboard) .tim-header .tim-logo img{max-height:140px!important;width:100%!important;height:auto!important}
      html body:has(.tim-home) .tim-header .tim-header-links a:not(.tim-post),
      html body:has(.tim-account-dashboard) .tim-header .tim-header-links a:not(.tim-post){color:#102c60!important}
      html body:has(.tim-home) .tim-header .tim-header-links .tim-post,
      html body:has(.tim-account-dashboard) .tim-header .tim-header-links .tim-post{background:#ffdb00!important;color:#071e4a!important}
      html body:has(.tim-home) .tim-navbar,
      html body:has(.tim-account-dashboard) .tim-navbar{display:flex!important;background:#fff!important;min-height:70px!important;border-bottom:3px solid #ffdb00!important;justify-content:flex-start!important;gap:3px!important;padding:0 12px!important}
      html body:has(.tim-home) .tim-navbar a,
      html body:has(.tim-account-dashboard) .tim-navbar a{color:#0b2d68!important;font-size:clamp(15px,1.1vw,17px)!important;padding:16px clamp(11px,1.08vw,18px)!important}
      html body:has(.tim-home) .tim-navbar a:first-child{font-size:clamp(15px,1.1vw,17px)!important}
      html body:has(.tim-home) .tim-navbar a:first-child::before{content:none!important;display:none!important}
      html body:has(.tim-account-dashboard) .tim-sidebar{display:block!important}
      html body:has(.tim-home) .tim-shell{grid-template-columns:240px minmax(0,1fr)!important;gap:14px!important}
      html body:has(.tim-account-dashboard) .tim-shell{grid-template-columns:240px minmax(0,1fr)!important}
      @media(max-width:1050px) and (min-width:761px){
        html body:has(.tim-home) .tim-shell,
        html body:has(.tim-account-dashboard) .tim-shell{grid-template-columns:220px minmax(0,1fr)!important}
      }
      @media(max-width:760px){
        html body:has(.tim-home) .tim-header,
        html body:has(.tim-account-dashboard) .tim-header{min-height:115px!important;flex-wrap:wrap!important}
        html body:has(.tim-home) .tim-shell,
        html body:has(.tim-account-dashboard) .tim-shell{display:flex!important;flex-direction:column!important}
        html body:has(.tim-account-dashboard) .tim-sidebar{display:flex!important}
        html body:has(.tim-home) .tim-navbar,
        html body:has(.tim-account-dashboard) .tim-navbar{min-height:60px!important;overflow-x:auto!important}
        html body:has(.tim-home) .tim-navbar a,
        html body:has(.tim-account-dashboard) .tim-navbar a{font-size:15px!important;padding:13px 12px!important}
      }


      /* Navigation unifiée : centrage, lisibilité et survol jaune doré. */
      html body .tim-navbar,
      html body:has(.tim-home) .tim-navbar,
      html body:has(.tim-account-dashboard) .tim-navbar{
        justify-content:safe center!important;
        min-height:76px!important;
        gap:3px!important;
        padding:0 12px!important;
        overflow-x:auto!important;
        scrollbar-width:thin;
      }
      html body .tim-navbar a,
      html body:has(.tim-home) .tim-navbar a,
      html body:has(.tim-account-dashboard) .tim-navbar a{
        font-size:clamp(16px,1.16vw,19px)!important;
        font-weight:850!important;
        line-height:1.35!important;
        padding:17px clamp(10px,1.05vw,19px)!important;
        border-radius:9px!important;
        transition:background-color .15s ease,color .15s ease!important;
      }
      html body .tim-navbar a:is(:hover,:focus-visible),
      html body:has(.tim-home) .tim-navbar a:is(:hover,:focus-visible),
      html body:has(.tim-account-dashboard) .tim-navbar a:is(:hover,:focus-visible){
        background:#ffdb00!important;
        color:#082452!important;
        box-shadow:inset 0 -3px 0 #ffdb00!important;
      }
      html body .tim-sidebar a:not(.tim-auto-sidebar-post):is(:hover,:focus-visible),
      html body:has(.tim-home) .tim-sidebar a:not(.tim-auto-sidebar-post):is(:hover,:focus-visible),
      html body:has(.tim-account-dashboard) .tim-sidebar a:not(.tim-auto-sidebar-post):is(:hover,:focus-visible){
        background:#ffdb00!important;
        color:#082452!important;
        border-bottom-color:#ffdb00!important;
        box-shadow:inset 4px 0 0 #ffdb00!important;
      }
      html body .tim-sidebar a:not(.tim-auto-sidebar-post):is(:hover,:focus-visible) .tim-sidebar-icon{
        color:#082452!important;
      }
      @media(max-width:900px){
        html body .tim-navbar,
        html body:has(.tim-home) .tim-navbar,
        html body:has(.tim-account-dashboard) .tim-navbar{
          justify-content:flex-start!important;
          min-height:62px!important;
        }
        html body .tim-navbar a,
        html body:has(.tim-home) .tim-navbar a,
        html body:has(.tim-account-dashboard) .tim-navbar a{
          font-size:15px!important;
          padding:13px 12px!important;
          flex-shrink:0!important;
        }
      }


      /* Retour aux captures validées : bandeau de navigation bleu nuit et catégories illustrées. */
      html body .tim-header,
      html body:has(.tim-home) .tim-header,
      html body:has(.tim-account-dashboard) .tim-header{
        background:linear-gradient(108deg,#051b49 0%,#052660 57%,#04143e 100%)!important;
        color:#fff!important;
        min-height:95px!important;
        border-bottom:1px solid #173c79!important;
        padding:12px clamp(14px,2vw,32px)!important;
      }
      html body .tim-header .tim-logo,
      html body:has(.tim-home) .tim-header .tim-logo,
      html body:has(.tim-account-dashboard) .tim-header .tim-logo{width:clamp(225px,21vw,315px)!important}
      html body .tim-header .tim-logo img,
      html body:has(.tim-home) .tim-header .tim-logo img{max-height:102px!important}
      html body .tim-header .tim-logo-caption{color:#fff!important}
      html body .tim-header .tim-header-links a:not(.tim-post),
      html body:has(.tim-home) .tim-header .tim-header-links a:not(.tim-post),
      html body:has(.tim-account-dashboard) .tim-header .tim-header-links a:not(.tim-post){color:#fff!important}
      html body .tim-navbar,
      html body:has(.tim-home) .tim-navbar,
      html body:has(.tim-account-dashboard) .tim-navbar{
        background:linear-gradient(#07417a,#052653)!important;
        border-bottom:3px solid #ffdb00!important;
        color:#fff!important;
        min-height:53px!important;
      }
      html body .tim-navbar a,
      html body:has(.tim-home) .tim-navbar a,
      html body:has(.tim-account-dashboard) .tim-navbar a{color:#fff!important;font-size:clamp(14px,1.05vw,17px)!important;padding:13px clamp(9px,.9vw,16px)!important}
      html body .tim-navbar a:is(:hover,:focus-visible),
      html body:has(.tim-home) .tim-navbar a:is(:hover,:focus-visible),
      html body:has(.tim-account-dashboard) .tim-navbar a:is(:hover,:focus-visible){background:#ffdb00!important;color:#174e90!important}
      html body .tim-sidebar .tim-sidebar-image,
      html body:has(.tim-home) .tim-sidebar .tim-sidebar-image{display:block!important;width:45px!important;height:42px!important;object-fit:cover!important;border-radius:9px!important}
      html body .tim-sidebar a,
      html body:has(.tim-home) .tim-sidebar a{font-size:13px!important}
      html body .tim-sidebar a:is(:hover,:focus-visible),
      html body:has(.tim-home) .tim-sidebar a:is(:hover,:focus-visible){background:#ffdb00!important;color:#174e90!important}
      @media(max-width:760px){
        html body .tim-header,
        html body:has(.tim-home) .tim-header{min-height:85px!important}
        html body .tim-header .tim-logo,
        html body:has(.tim-home) .tim-header .tim-logo{width:clamp(185px,53vw,260px)!important}
        html body .tim-navbar,
        html body:has(.tim-home) .tim-navbar{justify-content:flex-start!important;overflow-x:auto!important}
      }


      /* Charte confirmée : en-tête logo entièrement blanc ; navigation inférieure distincte. */
      html body .tim-header,
      html body:has(.tim-home) .tim-header,
      html body:has(.tim-account-dashboard) .tim-header{
        background:#fff!important;
        background-image:none!important;
        color:#0a285d!important;
        border-bottom:1px solid #dce5f1!important;
        box-shadow:0 2px 12px rgba(8,34,73,.06)!important;
      }
      html body .tim-header .tim-logo-caption,
      html body:has(.tim-home) .tim-header .tim-logo-caption,
      html body:has(.tim-account-dashboard) .tim-header .tim-logo-caption{color:#163a75!important}
      html body .tim-header .tim-header-links a:not(.tim-post),
      html body:has(.tim-home) .tim-header .tim-header-links a:not(.tim-post),
      html body:has(.tim-account-dashboard) .tim-header .tim-header-links a:not(.tim-post){color:#102d65!important}
      /* Rubriques de gauche : mêmes tailles de texte que les liens du menu supérieur. */
      html body .tim-shell,
      html body:has(.tim-home) .tim-shell{grid-template-columns:255px minmax(0,1fr)!important}
      html body .tim-sidebar,
      html body:has(.tim-home) .tim-sidebar{min-width:0!important}
      html body .tim-sidebar-title,
      html body:has(.tim-home) .tim-sidebar-title{font-size:16px!important;line-height:1.3!important;padding:13px 9px!important}
      html body .tim-sidebar a:not(.tim-auto-sidebar-post),
      html body:has(.tim-home) .tim-sidebar a:not(.tim-auto-sidebar-post),
      html body:has(.tim-account-dashboard) .tim-sidebar a:not(.tim-auto-sidebar-post){
        font-size:clamp(14px,1.05vw,17px)!important;
        line-height:1.3!important;
        min-height:53px!important;
        padding:10px 8px!important;
        gap:10px!important;
      }
      html body .tim-sidebar .tim-sidebar-image,
      html body:has(.tim-home) .tim-sidebar .tim-sidebar-image{width:43px!important;height:39px!important}
      @media(min-width:761px) and (max-width:1100px){
        html body .tim-shell,
        html body:has(.tim-home) .tim-shell{grid-template-columns:235px minmax(0,1fr)!important}
      }
      @media(max-width:760px){
        html body .tim-shell,
        html body:has(.tim-home) .tim-shell{display:flex!important;flex-direction:column!important}
        html body .tim-sidebar,
        html body:has(.tim-home) .tim-sidebar{max-width:100%!important;overflow-x:auto!important}
        html body .tim-sidebar a:not(.tim-auto-sidebar-post),
        html body:has(.tim-home) .tim-sidebar a:not(.tim-auto-sidebar-post){font-size:14px!important;min-height:45px!important}
      }


      /* Paiement Confiance sous Mon compte / Mes favoris, hors menu principal. */
      html body .tim-header-links{display:flex!important;align-items:center!important;gap:18px!important}
      html body .tim-account-nav{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;min-width:0}
      html body .tim-account-nav-top{display:flex;align-items:center;justify-content:center;gap:17px}
      html body .tim-header-links .tim-trust-link{display:inline-flex!important;align-items:center;justify-content:center;text-decoration:none;font-size:13px!important;font-weight:800;color:#0b3879!important;padding:5px 13px;border-radius:9px;background:#eef5ff}
      html body .tim-header-links .tim-trust-link:hover,html body .tim-header-links .tim-trust-link:focus-visible{background:#ffdb00!important;color:#174e90!important}
      @media(max-width:760px){
        html body .tim-account-nav-top{gap:8px}
        html body .tim-account-nav-top a{display:inline-block!important;font-size:11px!important}
        html body .tim-header-links{gap:8px!important;flex-wrap:wrap!important;justify-content:flex-end}
        html body .tim-header-links .tim-trust-link{font-size:11px!important;padding:4px 7px}
      }


      /* Recherche principale agrandie sur le fond blanc ; actions compte et dépôt préservées. */
      html body .tim-home-search,
      html body:has(.tim-home) .tim-home-search,
      html body:has(.tim-account-dashboard) .tim-home-search{
        flex:1 1 530px!important;
        max-width:760px!important;
        min-width:210px!important;
        height:62px!important;
        padding:6px!important;
        border-radius:16px!important;
        border:2px solid #d7e2f1!important;
        background:#fff!important;
        box-sizing:border-box!important;
      }
      html body .tim-home-search .search-symbol{font-size:21px!important;padding-left:7px!important;flex:none}
      html body .tim-home-search input{font-size:15px!important;padding:8px 6px!important}
      html body .tim-home-search input::placeholder{font-size:14px;opacity:1}
      html body .tim-home-search button{font-size:14px!important;padding:10px 14px!important;border-radius:11px!important;flex:none}
      html body .tim-header{column-gap:clamp(12px,1.1vw,24px)!important}
      @media(max-width:1300px){
        html body .tim-home-search,
        html body:has(.tim-home) .tim-home-search,
        html body:has(.tim-account-dashboard) .tim-home-search{max-width:none!important;flex-basis:100%!important;order:3!important}
      }
      @media(max-width:760px){
        html body .tim-home-search,
        html body:has(.tim-home) .tim-home-search{height:55px!important;min-width:0!important}
        html body .tim-home-search .search-symbol{font-size:18px!important;padding-left:4px!important}
        html body .tim-home-search button{font-size:13px!important;padding:8px 9px!important}
      }


      /* Logo and header stay white; deposit call to action is unmistakable. */
      html body .tim-header-links .tim-post,
      html body:has(.tim-home) .tim-header-links .tim-post,
      html body:has(.tim-account-dashboard) .tim-header-links .tim-post{
        display:inline-flex!important;
        align-items:center!important;
        justify-content:center!important;
        background:linear-gradient(180deg,#ffdb00 0%,#ffdb00 100%)!important;
        color:#061e4e!important;
        border:2px solid #ffdb00!important;
        border-radius:15px!important;
        min-height:62px!important;
        padding:15px clamp(16px,1.6vw,28px)!important;
        font-size:clamp(17px,1.3vw,21px)!important;
        font-weight:950!important;
        line-height:1.2!important;
        white-space:nowrap!important;
        box-shadow:0 4px 13px rgba(119,82,0,.21)!important;
        text-decoration:none!important;
      }
      html body .tim-header-links .tim-post:hover,
      html body .tim-header-links .tim-post:focus-visible{
        background:#ffdb00!important;
        box-shadow:0 6px 19px rgba(110,74,0,.28)!important;
        transform:translateY(-1px);
      }
      /* Left side: blue section title, gold highlighted categories. */
      html body .tim-sidebar .tim-sidebar-title,
      html body:has(.tim-home) .tim-sidebar .tim-sidebar-title,
      html body:has(.depot-entry) .tim-sidebar .tim-sidebar-title{
        display:block!important;
        background:linear-gradient(110deg,#053b89,#082563)!important;
        color:#fff!important;
        font-weight:900!important;
        border-left:5px solid #ffdb00!important;
        border-radius:10px!important;
        padding:15px 12px!important;
        font-size:17px!important;
        line-height:1.3!important;
      }
      html body .tim-sidebar a:not(.tim-auto-sidebar-post),
      html body:has(.depot-entry) .tim-sidebar a:not(.tim-auto-sidebar-post){
        border-left:3px solid #ffdb00!important;
        color:#082b65!important;
      }
      html body .tim-sidebar a:not(.tim-auto-sidebar-post):is(:hover,:focus-visible),
      html body:has(.depot-entry) .tim-sidebar a:not(.tim-auto-sidebar-post):is(:hover,:focus-visible){
        background:#ffdb00!important;color:#08234a!important;border-left-color:#06448c!important;
      }
      @media(max-width:760px){
        html body .tim-header-links .tim-post,
        html body:has(.tim-home) .tim-header-links .tim-post{min-height:49px!important;font-size:14px!important;padding:10px 13px!important}
      }


      /* Ajustements finaux : appel au depot visible et colonne categories bleu/or. */
      html body .tim-header-links .tim-post,
      html body:has(.tim-home) .tim-header-links .tim-post,
      html body:has(.depot-entry) .tim-header-links .tim-post{
        display:inline-flex!important;align-items:center!important;justify-content:center!important;
        background:#ffdb00!important;color:#061d4a!important;
        font-size:clamp(18px,1.45vw,23px)!important;font-weight:950!important;
        min-height:68px!important;padding:18px 29px!important;
        border:3px solid #ffdb00!important;border-radius:16px!important;
        box-shadow:0 5px 0 #c89900,0 8px 20px #001d4b30!important;
        white-space:nowrap!important;line-height:1.1!important;
      }
      html body .tim-sidebar,
      html body:has(.tim-home) .tim-sidebar,
      html body:has(.depot-entry) .tim-sidebar{
        background:linear-gradient(180deg,#0b3d88 0%,#062860 100%)!important;
        border:2px solid #08418c!important;
      }
      html body .tim-sidebar .tim-sidebar-title,
      html body:has(.tim-home) .tim-sidebar .tim-sidebar-title,
      html body:has(.depot-entry) .tim-sidebar .tim-sidebar-title{
        background:#073172!important;color:#ffdb00!important;
        border-left:5px solid #ffdb00!important;
        font-size:19px!important;
      }
      html body .tim-sidebar a:not(.tim-auto-sidebar-post),
      html body:has(.tim-home) .tim-sidebar a:not(.tim-auto-sidebar-post),
      html body:has(.depot-entry) .tim-sidebar a:not(.tim-auto-sidebar-post){
        color:#fff!important;border-bottom:1px solid #ffffff35!important;
        border-left:3px solid transparent!important;background:transparent!important;
      }
      html body .tim-sidebar .tim-sidebar-icon{color:#ffdb00!important}
      html body .tim-sidebar .tim-sidebar-chevron{color:#ffdb00!important}
      html body .tim-sidebar a:not(.tim-auto-sidebar-post):hover,
      html body .tim-sidebar a:not(.tim-auto-sidebar-post):focus-visible,
      html body:has(.depot-entry) .tim-sidebar a:not(.tim-auto-sidebar-post):hover,
      html body:has(.depot-entry) .tim-sidebar a:not(.tim-auto-sidebar-post):focus-visible{
        background:#ffdb00!important;color:#062860!important;
        border-left-color:#fff!important;
      }
      html body .tim-sidebar a:not(.tim-auto-sidebar-post):hover .tim-sidebar-icon,
      html body .tim-sidebar a:not(.tim-auto-sidebar-post):hover .tim-sidebar-chevron{color:#062860!important}
      @media(max-width:760px){
        html body .tim-header-links .tim-post,
        html body:has(.tim-home) .tim-header-links .tim-post,
        html body:has(.depot-entry) .tim-header-links .tim-post{
          font-size:15px!important;min-height:52px!important;padding:12px 14px!important;
          border-width:2px!important;border-radius:12px!important;
        }
      }


      /* Menu latéral compact : fond blanc, mêmes caractères que le menu supérieur, survol jaune. */
      html body .tim-sidebar,
      html body:has(.tim-home) .tim-sidebar,
      html body:has(.depot-entry) .tim-sidebar{
        background:#fff!important;
        border:1px solid #dfe6f0!important;
        padding:5px!important;
        box-shadow:none!important;
      }
      html body .tim-sidebar .tim-sidebar-title,
      html body:has(.tim-home) .tim-sidebar .tim-sidebar-title,
      html body:has(.depot-entry) .tim-sidebar .tim-sidebar-title{
        background:#fff!important;
        color:#09275f!important;
        border-left:0!important;
        border-bottom:1px solid #dfe6f0!important;
        border-radius:6px!important;
        font-size:clamp(14px,1.05vw,17px)!important;
        font-weight:850!important;
        line-height:1.3!important;
        padding:13px 9px!important;
        margin-bottom:3px!important;
      }
      html body .tim-sidebar a:not(.tim-auto-sidebar-post),
      html body:has(.tim-home) .tim-sidebar a:not(.tim-auto-sidebar-post),
      html body:has(.depot-entry) .tim-sidebar a:not(.tim-auto-sidebar-post),
      html body .tim-shell:has(.auto-home) .tim-sidebar a:not(.tim-auto-sidebar-post){
        font-size:clamp(14px,1.05vw,17px)!important;
        font-weight:850!important;
        line-height:1.3!important;
        min-height:53px!important;
        padding:10px 8px!important;
        gap:7px!important;
        color:#0a2b61!important;
        background:#fff!important;
        border-left:0!important;
        border-bottom:1px solid #edf0f5!important;
        border-radius:5px!important;
      }
      html body .tim-sidebar a:not(.tim-auto-sidebar-post):is(:hover,:focus-visible),
      html body:has(.tim-home) .tim-sidebar a:not(.tim-auto-sidebar-post):is(:hover,:focus-visible),
      html body:has(.depot-entry) .tim-sidebar a:not(.tim-auto-sidebar-post):is(:hover,:focus-visible),
      html body .tim-shell:has(.auto-home) .tim-sidebar a[href="/automobile"]:is(:hover,:focus-visible){
        background:#ffdb00!important;
        color:#082650!important;
        border-left:0!important;
      }
      html body .tim-sidebar .tim-sidebar-icon,
      html body .tim-sidebar .tim-sidebar-chevron{color:#0a3977!important;font-size:17px!important}
      html body .tim-sidebar a:hover .tim-sidebar-icon,
      html body .tim-sidebar a:hover .tim-sidebar-chevron{color:#082650!important}
      @media(max-width:760px){
        html body .tim-sidebar a:not(.tim-auto-sidebar-post){min-height:48px!important;font-size:15px!important}
      }

      /* Charte définitive de toutes les bannières photos du site.
         Format unique 1500 × 320 (75:16), responsive, sans fonds flous.
         Les images restent entières, sans compression ni étirement. */
      html body .tim-uniform-banner.tim-uniform-banner.tim-uniform-banner{
        display:block!important;
        position:relative!important;
        box-sizing:border-box!important;
        width:100%!important;
        max-width:1500px!important;
        height:auto!important;
        min-height:0!important;
        max-height:none!important;
        aspect-ratio:75 / 16!important;
        margin:0 auto 15px!important;
        padding:0!important;
        overflow:hidden!important;
        border-radius:16px!important;
        background:#e9f2f8!important;
      }
      html body .tim-uniform-banner.tim-uniform-banner.tim-uniform-banner > img,
      html body .tim-uniform-banner.tim-uniform-banner.tim-uniform-banner > .moto-hero-image,
      html body .tim-uniform-banner.tim-uniform-banner.tim-uniform-banner > .immo-reference-banner{
        display:block!important;
        position:absolute!important;
        inset:0!important;
        width:100%!important;
        height:100%!important;
        max-width:none!important;
        max-height:none!important;
        aspect-ratio:auto!important;
        object-fit:contain!important;
        object-position:center center!important;
        margin:0!important;
        padding:0!important;
        transform:none!important;
        filter:none!important;
        z-index:1!important;
      }
      /* Les anciennes variantes Immobilier et Emploi avaient leur propre
         ratio 3:1 ; la charte commune est désormais prioritaire. */
      html body .immo-v2 .immo-hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner,
      html body .emploi-reel .emploi-banniere.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner,
      html body .moto-deposit .moto-hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner{
        aspect-ratio:75 / 16!important;
        width:100%!important;
        max-width:1500px!important;
        height:auto!important;
        min-height:0!important;
        overflow:hidden!important;
      }
      html body .immo-v2 .immo-hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner > img.immo-reference-banner,
      html body .emploi-reel .emploi-banniere.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner > img,
      html body .moto-deposit .moto-hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner > img.moto-hero-image{
        object-fit:contain!important;
        object-position:center center!important;
        width:100%!important;
        height:100%!important;
      }
      /* Immobilier : nouvelle image panoramique 1500×320 (75:16), le titre
         et MIA sont entièrement visibles, sans déformation ni recadrage. */
      html body .immo-v2 .immo-hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner > img.immo-reference-banner{
        object-fit:contain!important;
        object-position:center center!important;
      }
      html body .immo-v2 .immo-hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner{
        background:#c9e6f4!important;
      }
      html body .emploi-reel .emploi-banniere.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner{
        background:#092f69!important;
      }
      /* Aucun effet de flou/fond dupliqué : les photos source sont visibles. */
      html body .tim-home .tim-static-home-hero.tim-uniform-banner::before,
      html body .auto-home .hero.tim-uniform-banner::before,
      html body .vehicles-sub .vehicles-photo-hero.tim-uniform-banner::before{
        content:none!important;
        display:none!important;
        background:none!important;
        filter:none!important;
      }
      @media(max-width:760px){
        html body .tim-uniform-banner.tim-uniform-banner.tim-uniform-banner,
        html body .immo-v2 .immo-hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner,
        html body .emploi-reel .emploi-banniere.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner,
        html body .moto-deposit .moto-hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner{
          aspect-ratio:75 / 16!important;
        }
      }
      /* Accueil, Immobilier et Emploi : même cadre panoramique responsive.
         La largeur reste limitée par la colonne disponible, sans modifier la navigation. */
      html body .tim-home .tim-static-home-hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner,
      html body .immo-v2 .immo-hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner,
      html body .emploi-reel .emploi-banniere.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner{
        width:100%!important;max-width:1086px!important;aspect-ratio:75/16!important;
        height:auto!important;min-height:0!important;max-height:none!important;
        margin:0 auto 15px!important;padding:0!important;border:0!important;border-radius:12px!important;
        box-sizing:border-box!important;overflow:hidden!important;
      }
      html body .tim-home .tim-static-home-hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner>img{
        width:100%!important;height:100%!important;object-fit:contain!important;object-position:center!important;
      }
      /* Bouton Déposer : à nouveau bien visible, sans revenir à l'ancien grand format. */
      html body .tim-header-links .tim-post,
      html body:has(.tim-home) .tim-header-links .tim-post{
        display:inline-flex!important;
        align-items:center!important;
        justify-content:center!important;
        min-height:40px!important;
        height:auto!important;
        font-size:15px!important;
        line-height:1.2!important;
        padding:9px 16px!important;
        border-radius:11px!important;
        white-space:nowrap!important;
      }
      @media(max-width:760px){
        html body .tim-header-links .tim-post,
        html body:has(.tim-home) .tim-header-links .tim-post{
          min-height:36px!important;
          padding:8px 11px!important;
          font-size:13px!important;
        }
      }
      html body .vehicles-sub .vehicles-hero-back{z-index:2!important;}
      /* Automobile uniquement : bandeau bord à bord de l'écran d'ordinateur.
         Les autres bannières validées (notamment Immobilier) ne changent pas. */
      html body .auto-home .hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner,
      html body .vehicles-sub .vehicles-photo-hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner{
        width:100vw!important;
        max-width:none!important;
        margin-left:calc(50% - 50vw)!important;
        margin-right:0!important;
        margin-top:0!important;
        margin-bottom:16px!important;
        border-radius:0!important;
        aspect-ratio:75 / 16!important;
      }
      html body .auto-home .hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner > img,
      html body .vehicles-sub .vehicles-photo-hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner > img{
        width:100%!important;
        height:100%!important;
        object-fit:cover!important;
        object-position:center center!important;
      }
      @media(max-width:760px){
        html body .auto-home .hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner,
        html body .vehicles-sub .vehicles-photo-hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner{
          aspect-ratio:75 / 16!important;
        }
      }

    
      /* Module Véhicules : largeur centrale commune, mêmes bords pour
         les bandeaux, navigation et recherche, sans colonne de rubriques. */
      html body:has(.auto-home) .tim-shell.tim-no-sidebar,
      html body:has(.vehicles-sub) .tim-shell.tim-no-sidebar,
      html body:has(.vs-page) .tim-shell.tim-no-sidebar{
        display:block!important;grid-template-columns:none!important;grid-template-areas:none!important;width:100%!important;max-width:1536px!important;margin:0 auto!important;padding:12px clamp(8px,1vw,18px) 25px!important;box-sizing:border-box!important;
      }
      html body:has(.auto-home) .tim-shell.tim-no-sidebar>.tim-content,
      html body:has(.vehicles-sub) .tim-shell.tim-no-sidebar>.tim-content,
      html body:has(.vs-page) .tim-shell.tim-no-sidebar>.tim-content{display:block!important;width:100%!important;min-width:0!important;max-width:none!important;margin:0!important;padding:0!important;box-sizing:border-box!important}
      html body .auto-home.auto-home,html body .vehicles-sub.vehicles-sub,html body .vs-page.vs-page{width:100%!important;max-width:1500px!important;margin:0 auto!important;min-width:0!important;box-sizing:border-box!important}
      html body .auto-home .hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner,
      html body .vehicles-sub .vehicles-photo-hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner,
      html body .vehicles-sub.cars-search .vehicles-photo-hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner{
        width:100%!important;max-width:100%!important;margin:0 0 12px!important;border-radius:12px!important;aspect-ratio:75/16!important;overflow:hidden!important;
      }
      html body .vehicles-sub .inner{margin-left:0!important;margin-right:0!important;max-width:100%!important;box-sizing:border-box!important}
      html body .auto-home .main-panel{margin:0!important}
      @media(max-width:760px){html body:has(.auto-home) .tim-shell.tim-no-sidebar,html body:has(.vehicles-sub) .tim-shell.tim-no-sidebar,html body:has(.vs-page) .tim-shell.tim-no-sidebar{padding:8px!important}}
    
      /* Module Véhicules : gabarit publicitaire central de 1086 px,
         sans publicité active et sans incidence sur les pages de dépôt. */
      html body:has(.auto-home) .tim-shell.tim-no-sidebar,
      html body:has(.vehicles-sub) .tim-shell.tim-no-sidebar,
      html body:has(.vs-page) .tim-shell.tim-no-sidebar{
        max-width:1118px!important;width:100%!important;margin:0 auto!important;padding:12px 16px 25px!important;
      }
      html body .auto-home.auto-home,html body .vehicles-sub.vehicles-sub,html body .vs-page.vs-page{
        width:100%!important;max-width:1086px!important;margin:0 auto!important;
      }
      html body .vehicles-sub.cars-search .inner,html body .vehicles-sub .inner{
        width:100%!important;max-width:100%!important;margin:0!important;padding:0 0 20px!important;
      }
      @media(min-width:1200px){
        html body:has(.auto-home) .tim-shell.tim-no-sidebar,
        html body:has(.vehicles-sub) .tim-shell.tim-no-sidebar,
        html body:has(.vs-page) .tim-shell.tim-no-sidebar{padding-top:8px!important}
      }
      @media(max-width:760px){
        html body:has(.auto-home) .tim-shell.tim-no-sidebar,
        html body:has(.vehicles-sub) .tim-shell.tim-no-sidebar,
        html body:has(.vs-page) .tim-shell.tim-no-sidebar{padding:8px!important}
      }

      /* Charte photo commune véhicules : cadre 75:16, image entière, sans zoom. */
      html body .auto-home .hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner,
      html body .vehicles-sub .vehicles-photo-hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner,
      html body .vehicles-sub.cars-search .vehicles-photo-hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner,
      html body .vs-page .vs-banner{
        width:100%!important;max-width:100%!important;height:auto!important;min-height:0!important;
        aspect-ratio:75/16!important;margin:0 0 12px!important;padding:0!important;
        border-radius:12px!important;overflow:hidden!important;background:#e8eff7!important;
      }
      html body .auto-home .hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner>img,
      html body .vehicles-sub .vehicles-photo-hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner>img,
      html body .vehicles-sub.cars-search .vehicles-photo-hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner>img,
      html body .vs-page .vs-banner>img{
        object-fit:contain!important;object-position:center center!important;transform:none!important;filter:none!important;
        width:100%!important;height:100%!important;max-width:100%!important;max-height:100%!important;
      }
      html body .vs-page .vs-banner.vs-banner-trailer{background:#08234b!important}
      html body .vs-page .vs-banner.vs-banner-trailer>img{width:53%!important;object-fit:contain!important;object-position:center!important}

@media(max-width:760px){
html body .tim-header,html body:has(.tim-home) .tim-header,html body:has(.tim-account-dashboard) .tim-header{box-sizing:border-box!important;display:flex!important;flex-wrap:wrap!important;min-height:0!important;padding:10px 12px!important;gap:10px!important;max-width:100%!important;align-items:center!important}
html body .tim-header .tim-logo,html body:has(.tim-home) .tim-header .tim-logo,html body:has(.tim-account-dashboard) .tim-header .tim-logo{width:clamp(135px,43vw,205px)!important;max-width:100%!important}
html body .tim-header .tim-logo img{max-height:80px!important;object-fit:contain!important}
html body .tim-header .tim-home-search,html body:has(.tim-home) .tim-home-search,html body:has(.tim-account-dashboard) .tim-home-search{order:3;flex:1 1 100%!important;width:100%!important;max-width:100%!important;min-width:0!important;height:48px!important}
html body .tim-header .tim-home-search{gap:4px;padding:4px!important}
html body .tim-home-search input{font-size:16px!important;min-width:0!important}
html body .tim-header-links{flex:1 1 145px!important;justify-content:flex-end!important;min-width:0!important;gap:7px!important}
html body .tim-header-links .tim-post,html body:has(.tim-home) .tim-header-links .tim-post,html body:has(.tim-account-dashboard) .tim-header-links .tim-post{min-height:44px!important;font-size:13px!important;line-height:1.2!important;white-space:normal!important;text-align:center!important;padding:8px 10px!important}
html body .tim-navbar{max-width:100%!important;overflow-x:auto!important;min-height:48px!important;flex-wrap:nowrap!important}
html body .tim-navbar a{flex-shrink:0!important;min-height:44px!important}
html body .tim-shell,html body .tim-content{min-width:0!important;max-width:100%!important;box-sizing:border-box!important}
}
      /* Navigation principale compacte : taille réduite sans changer les liens. */
      html body nav.tim-navbar.tim-navbar[aria-label="Navigation principale"]{
        min-height:40px!important;
        height:auto!important;
        gap:2px!important;
        padding:0 10px!important;
      }
      html body nav.tim-navbar.tim-navbar[aria-label="Navigation principale"]>a{
        box-sizing:border-box!important;
        min-height:40px!important;
        padding:7px clamp(6px,.65vw,11px)!important;
        font-size:clamp(12px,.85vw,14px)!important;
        line-height:1.2!important;
      }
      @media(max-width:760px){
        html body nav.tim-navbar.tim-navbar[aria-label="Navigation principale"],
        html body nav.tim-navbar.tim-navbar[aria-label="Navigation principale"]>a{
          min-height:44px!important;
        }
        html body nav.tim-navbar.tim-navbar[aria-label="Navigation principale"]>a{
          padding:7px 9px!important;
          font-size:13px!important;
        }
      }
      html body nav.tim-navbar.tim-navbar>a.tim-home-icon{min-width:42px!important;flex-shrink:0!important}
      html body nav.tim-navbar.tim-navbar>a.tim-home-icon svg{display:block;flex-shrink:0;filter:drop-shadow(0 1px 1px #08245380)}
      html body nav.tim-navbar.tim-navbar>a.tim-home-icon:is(:hover,:focus-visible) svg{fill:#174e90}

/* Bouton de dépôt : gabarit visuel comparable au logo, sur toutes les pages. */
      html body .tim-header .tim-header-links a.tim-post.tim-post,
      html body:has(.tim-home) .tim-header .tim-header-links a.tim-post.tim-post,
      html body:has(.tim-account-dashboard) .tim-header .tim-header-links a.tim-post.tim-post,
      html body:has(.depot-entry) .tim-header .tim-header-links a.tim-post.tim-post{
        box-sizing:border-box!important;width:clamp(190px,17.5vw,265px)!important;
        min-height:80px!important;max-width:100%!important;
        font-size:clamp(17px,1.45vw,23px)!important;font-weight:900!important;
        display:inline-flex!important;align-items:center!important;justify-content:center!important;
        text-align:center!important;white-space:normal!important;padding:12px 16px!important;
      }
      @media(max-width:760px){
        html body .tim-header .tim-header-links a.tim-post.tim-post,
        html body:has(.tim-home) .tim-header .tim-header-links a.tim-post.tim-post,
        html body:has(.tim-account-dashboard) .tim-header .tim-header-links a.tim-post.tim-post,
        html body:has(.depot-entry) .tim-header .tim-header-links a.tim-post.tim-post{
          width:clamp(115px,36vw,175px)!important;min-height:64px!important;
          font-size:clamp(13px,3.8vw,18px)!important;padding:8px!important;
        }
      }
      html body .tim-header a.tim-logo.tim-logo,html body:has(.tim-home) .tim-header a.tim-logo.tim-logo,html body:has(.tim-account-dashboard) .tim-header a.tim-logo.tim-logo{width:clamp(346px,32.5vw,494px)!important}
      html body .tim-header a.tim-logo.tim-logo img,html body:has(.tim-home) .tim-header a.tim-logo.tim-logo img,html body:has(.tim-account-dashboard) .tim-header a.tim-logo.tim-logo img{max-height:166px!important}
      .tim-header a.tim-logo > img{object-view-box:none}
      @media(max-width:1150px){html body .tim-header{flex-wrap:wrap!important}}
      @media(max-width:760px){html body .tim-header a.tim-logo.tim-logo,html body:has(.tim-home) .tim-header a.tim-logo.tim-logo,html body:has(.tim-account-dashboard) .tim-header a.tim-logo.tim-logo{width:clamp(163px,51vw,247px)!important}html body .tim-header a.tim-logo.tim-logo img,html body:has(.tim-home) .tim-header a.tim-logo.tim-logo img{max-height:92px!important}}
      
      @media(min-width:1051px){
        html body nav.tim-navbar.tim-navbar[aria-label="Navigation principale"]{
          box-sizing:border-box!important;width:100%!important;max-width:none!important;min-height:54px!important;
          justify-content:space-evenly!important;gap:0!important;padding:0 clamp(10px,1.3vw,24px)!important;
          flex-wrap:nowrap!important;overflow-x:auto!important;
        }
        html body nav.tim-navbar.tim-navbar[aria-label="Navigation principale"]>a{
          font-size:clamp(14px,1.08vw,18px)!important;min-height:54px!important;
          padding:12px clamp(7px,.65vw,14px)!important;display:flex!important;align-items:center!important;justify-content:center!important;flex-shrink:0!important;
        }
        html body nav.tim-navbar.tim-navbar[aria-label="Navigation principale"]>a.tim-home-icon{min-width:50px!important}
        html body nav.tim-navbar.tim-navbar[aria-label="Navigation principale"]>a.tim-home-icon svg{width:26px;height:26px}
      }

      /* En-tête jaune vif demandé le 10 décembre : conserver le logo et les boutons. */
      html body header.tim-header.tim-header,
      html body:has(.tim-home) header.tim-header.tim-header,
      html body:has(.tim-account-dashboard) header.tim-header.tim-header,
      html body:has(#tim-category-shell) header.tim-header.tim-header {
        background:#ffdb00!important;color:#174e90!important;border-bottom-color:#ffdb00!important;
      }
      html body header.tim-header.tim-header .tim-header-links a:not(.tim-post):not(.tim-trust-link),
      html body:has(.tim-account-dashboard) header.tim-header.tim-header .tim-header-links a:not(.tim-post):not(.tim-trust-link),
      html body header.tim-header.tim-header .tim-logo-caption {color:#174e90!important}
      html body header.tim-header.tim-header a.tim-logo {background:transparent!important;border-radius:0}
      html body header.tim-header.tim-header .tim-header-links a.tim-post.tim-post,html body:has(.tim-home) header.tim-header.tim-header .tim-header-links a.tim-post.tim-post,html body:has(.tim-account-dashboard) header.tim-header.tim-header .tim-header-links a.tim-post.tim-post,html body:has(.depot-entry) header.tim-header.tim-header .tim-header-links a.tim-post.tim-post{background:#174e90!important;color:#fff!important}
      @media(max-width:760px){
        html body header.tim-header.tim-header a.tim-logo.tim-logo,
        html body:has(.tim-home) header.tim-header.tim-header a.tim-logo.tim-logo,
        html body:has(.tim-account-dashboard) header.tim-header.tim-header a.tim-logo.tim-logo{
          margin-inline:auto!important;
          flex:0 0 auto!important;
        }
        html body header.tim-header.tim-header .tim-header-links{
          flex:1 1 100%!important;
          justify-content:center!important;
        }
      }
      
      /* Fond uniforme du bandeau supérieur, logo inclus. */
      html body header.tim-header.tim-header .tim-logo,
      html body header.tim-header.tim-header .tim-logo img {background:transparent!important;}
      html body header.tim-header.tim-header .tim-logo img {mix-blend-mode:normal;}
      html body header.tim-header.tim-header {background:#ffdb00!important;}
      @media(max-width:760px){
        html body header.tim-header.tim-header a.tim-logo.tim-logo,
        html body:has(.tim-home) header.tim-header.tim-header a.tim-logo.tim-logo,
        html body:has(.tim-account-dashboard) header.tim-header.tim-header a.tim-logo.tim-logo{width:min(86vw,350px)!important;max-width:100%!important}
        html body header.tim-header.tim-header a.tim-logo.tim-logo img,
        html body:has(.tim-home) header.tim-header.tim-header a.tim-logo.tim-logo img,
        html body:has(.tim-account-dashboard) header.tim-header.tim-header a.tim-logo.tim-logo img{max-height:150px!important;height:auto!important;width:100%!important}
        html body #tim-category-shell.tim-category-shell[data-banner-standard]>.tim-content main.auto-home>.tim-vehicle-banner-v4.tim-banner-main{display:block!important;position:relative!important;width:100%!important;height:auto!important;max-width:100%!important;min-height:0!important;aspect-ratio:3/1!important;overflow:hidden!important}
        html body #tim-category-shell.tim-category-shell[data-banner-standard]>.tim-content main.auto-home>.tim-vehicle-banner-v4.tim-banner-main>.tim-banner-photo{display:block!important;position:absolute!important;inset:0!important;width:100%!important;height:100%!important;min-height:0!important;max-height:none!important;object-fit:contain!important;object-position:center!important;visibility:visible!important}
      }
      
 .tim-premium-home-nav{display:none}
 html:root body:has(.tim-shell) header.tim-header .tim-header-search-wrap,html:root body:has(.tim-shell) header.tim-header .tim-header-links,html:root body:has(.tim-shell) nav.tim-navbar{display:none!important}
 html:root body:has(.tim-shell) header.tim-header{background:#ffdb00!important;display:flex!important;align-items:center!important;gap:24px!important;padding:12px clamp(12px,2vw,32px)!important;min-height:110px!important}
 html:root body:has(.tim-shell) header.tim-header .tim-premium-home-nav{display:flex!important;align-items:center;justify-content:space-between;gap:clamp(12px,2vw,30px);flex:1;min-width:0;color:#174e90}
 .tim-premium-home-nav a,.tim-premium-home-nav summary{color:#174e90;text-decoration:none;font-size:clamp(16px,1.35vw,22px);font-weight:850;cursor:pointer;white-space:nowrap}
 .tim-premium-home-nav details{position:relative}
 .tim-premium-home-nav details>div{position:absolute;top:calc(100% + 15px);left:0;z-index:90;display:grid;min-width:250px;max-width:90vw;background:white;border:1px solid #d5e0ec;border-radius:12px;box-shadow:0 6px 20px #08265325;padding:8px}
 .tim-premium-home-nav details>div a{padding:9px;font-size:16px;white-space:normal}
 .tim-premium-home-nav details>div a:hover{background:#ffdb00}
 .tim-premium-home-nav .tim-premium-post{margin-left:auto;background:white;border:2px solid #174e90;border-radius:12px;padding:14px 18px;box-shadow:0 2px 6px #08265320}
 @media(max-width:1100px){html:root body:has(.tim-shell) header.tim-header .tim-premium-home-nav{flex-basis:100%;flex-wrap:wrap;justify-content:center;gap:14px}.tim-premium-home-nav .tim-premium-post{margin-left:0}}
 @media(max-width:600px){html:root body:has(.tim-shell) header.tim-header{justify-content:center!important;gap:10px!important}.tim-premium-home-nav a,.tim-premium-home-nav summary{font-size:15px}.tim-premium-home-nav .tim-premium-post{padding:10px 12px}.tim-premium-home-nav details>div{left:50%;transform:translateX(-40%)}}

 html:root body:has(.tim-shell) header.tim-header .tim-premium-home-nav{justify-content:space-between}
 .tim-premium-nav-center{display:flex;align-items:center;justify-content:center;flex:1;gap:clamp(16px,2.1vw,36px);flex-wrap:wrap}
 .tim-premium-nav-center>a,.tim-premium-nav-center>details>summary{font-size:clamp(18px,1.55vw,25px)}
 .tim-premium-home-nav .tim-premium-post{flex-shrink:0}
 @media(max-width:1100px){.tim-premium-nav-center{flex:1 1 100%;gap:16px}}
 @media(max-width:600px){.tim-premium-nav-center>a,.tim-premium-nav-center>details>summary{font-size:16px}}
 
 .tim-premium-nav-right{display:flex;align-items:center;justify-content:flex-end;gap:clamp(12px,1.4vw,24px);flex-shrink:0}
 .tim-premium-nav-right>a{font-size:clamp(17px,1.4vw,23px)}
 .tim-premium-nav-right .tim-premium-post{margin-left:0}
 html:root body:has(.tim-shell) header.tim-header a.tim-logo{position:relative;isolation:isolate}
 /* Masque d'affichage : conserver le logo d'origine et laisser apparaître le jaune du bandeau autour du dessin. */
 #tim-exact-header .tim-header-logo img,header.tim-header .tim-logo img,html body:has(.tim-home) .tim-exact-home-logo{
  -webkit-mask-image:url("/accueil-valide/logo-horizontal-masque-fond.svg");
  mask-image:url("/accueil-valide/logo-horizontal-masque-fond.svg");
  -webkit-mask-size:contain;mask-size:contain;
  -webkit-mask-position:center;mask-position:center;
  -webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;
  mask-mode:alpha;
 }
 html:root body:has(.tim-shell) header.tim-header a.tim-logo::before{content:none!important;}
 @media(max-width:1100px){.tim-premium-nav-right{flex:1 1 100%;justify-content:center;flex-wrap:wrap}}
 @media(max-width:600px){.tim-premium-nav-right>a{font-size:16px}}
 
 @media(min-width:1101px){
   html:root body:has(.tim-shell) .tim-premium-nav-center{justify-content:flex-start;padding-left:clamp(16px,2.2vw,36px);gap:clamp(20px,2.2vw,36px)}
   html:root body:has(.tim-shell) .tim-premium-nav-center>a,html:root body:has(.tim-shell) .tim-premium-nav-center>details>summary{font-size:clamp(19px,1.65vw,27px)}
 }
 
 html:root body:has(.tim-shell) header.tim-header.tim-header{min-height:145px!important;padding-top:18px!important;padding-bottom:18px!important}
 html:root body:has(.tim-shell) header.tim-header .tim-logo img{max-height:125px!important;object-fit:contain}
 html:root body:has(.tim-shell) .tim-premium-home-nav .tim-premium-post{background:#174e90;color:white;border:2px solid #174e90;border-radius:20px;padding:15px 22px}
 .tim-premium-home-nav details>div{width:min(560px,90vw);grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;padding:14px;border-top:4px solid #ffdb00;z-index:1000}
 .tim-premium-home-nav details>div a{font-size:clamp(17px,1.4vw,21px);padding:14px 12px;border-radius:8px;line-height:1.35;background:#f4f7fc;display:flex;align-items:center}
 .tim-premium-home-nav details>div a:hover{background:#ffdb00}
 @media(max-width:600px){.tim-premium-home-nav details>div{grid-template-columns:1fr;max-height:65vh;overflow:auto;width:260px}}
 
 .tim-premium-nav-center>a,.tim-premium-nav-center summary,.tim-premium-nav-right>a{display:flex;align-items:center;gap:10px;font-weight:850}
 .tim-premium-home-nav svg{flex-shrink:0}

 /* Fond jaune commun à toutes les pages. Les cartes, photos, formulaires,
    boutons, navigations et pied de page conservent leurs couleurs propres. */
 :root{--tim-page-yellow:#ffdb00}
 html:root,html:root body:has(.tim-shell){background:#fff!important}
 html:root body .tim-shell.tim-shell:has(.tim-content),
 html:root body #tim-category-shell.tim-shell,
 html:root body .tim-shell.tim-shell>.tim-content.tim-content,
 html:root body #tim-category-shell.tim-shell>.tim-content,
 html:root body .tim-shell.tim-shell>.tim-content.tim-content>:is(main,div,section,article),
 html:root body #tim-category-shell.tim-shell>.tim-content>:is(main,div,section,article),
 html:root body .tim-shell.tim-shell>.tim-content.tim-content>div>main,
 html:root body .tim-shell.tim-shell .auto-home>.main-panel,
 html:root body .tim-shell.tim-shell .depot-entry>.categories-wrap{
   background:#fff!important;
 }
 html:root body header.tim-header.tim-header,
 html:root body:has(.tim-home) header.tim-header.tim-header,
 html:root body:has(.tim-account-dashboard) header.tim-header.tim-header,
 html:root body:has(#tim-category-shell) header.tim-header.tim-header,
 html:root body #tim-exact-header,
 html:root body #tim-exact-header .tim-menu-clean{
   background:var(--tim-page-yellow)!important;
 }
 /* En-tête et bandeau communs : même navigation que l'accueil, sur toutes les pages. */
 html:root body:has(.tim-shell) header.tim-header.tim-header{background:var(--tim-page-yellow)!important;color:#174e90!important;min-height:145px!important;padding:18px clamp(12px,2vw,32px)!important;gap:24px!important;border-bottom:0!important}
 html:root body:has(.tim-shell) header.tim-header.tim-header a.tim-logo.tim-logo img{max-height:125px!important}
 html:root body:has(.tim-shell) header.tim-header .tim-header-search-wrap,html:root body:has(.tim-shell) header.tim-header .tim-header-links,html:root body:has(.tim-shell) nav.tim-navbar.tim-navbar.tim-navbar[aria-label="Navigation principale"]{display:none!important}
 html:root body:has(.tim-shell) header.tim-header .tim-premium-home-nav svg{color:#174e90!important}
 @media(max-width:600px){html:root body:has(.tim-shell) header.tim-header.tim-header{justify-content:center!important;gap:10px!important;padding:12px!important}}
 @media(min-width:1000px){html:root body:has(#tim-exact-header) header.tim-header.tim-header{display:none!important}}

/* Compactage exclusivement smartphone : aucune règle ordinateur modifiée. */
@media(max-width:760px){
html:root body:has(.tim-shell) header.tim-header.tim-header{min-height:0!important;padding:5px 8px!important;gap:4px!important;justify-content:center!important}
html:root body:has(.tim-shell) header.tim-header.tim-header a.tim-logo.tim-logo{width:min(48vw,165px)!important;margin:0 auto!important}
html:root body:has(.tim-shell) header.tim-header.tim-header a.tim-logo.tim-logo img{max-height:66px!important;width:100%!important;height:auto!important}
html:root body:has(.tim-shell) header.tim-header .tim-premium-home-nav{flex:1 1 100%!important;gap:3px!important;justify-content:center!important;flex-wrap:wrap!important}
html:root body:has(.tim-shell) header.tim-header .tim-premium-nav-center,html:root body:has(.tim-shell) header.tim-header .tim-premium-nav-right{flex:0 1 auto!important;gap:5px!important;justify-content:center!important}
html:root body:has(.tim-shell) header.tim-header .tim-premium-home-nav :is(a,summary){font-size:11px!important;gap:3px!important;min-height:40px;box-sizing:border-box}
html:root body:has(.tim-shell) header.tim-header .tim-premium-home-nav svg{width:17px!important;height:17px!important}
html:root body:has(.tim-shell) header.tim-header .tim-premium-home-nav .tim-premium-post{padding:5px 8px!important;border-radius:9px!important;white-space:normal!important;text-align:center}
html:root body .tim-global-benefits.tim-home-benefits{gap:4px!important;padding:4px!important;margin:0 auto!important}
html:root body .tim-global-benefits.tim-home-benefits>div{font-size:10px!important;line-height:1.15!important;flex:1 1 30%!important}
html:root body #tim-category-shell.tim-category-shell main .tim-premium-search.tim-premium-search,html:root body #tim-category-shell.tim-category-shell .tim-category-global-search .tim-premium-search{position:relative!important;inset:auto!important;width:100%!important;box-sizing:border-box!important;margin:4px auto 8px!important;padding:6px!important;min-height:0!important;height:auto!important;border-radius:9px!important}
html:root body #tim-category-shell.tim-category-shell .tim-premium-search.tim-premium-search h2{font-size:14px!important;line-height:1.2!important;margin:0 0 5px!important;gap:5px!important}
html:root body #tim-category-shell.tim-category-shell .tim-premium-search h2 span{width:18px!important;height:2px!important}
html:root body #tim-category-shell.tim-category-shell .tim-premium-search.tim-premium-search form{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:5px!important;height:auto!important}
html:root body #tim-category-shell.tim-category-shell .tim-premium-search.tim-premium-search form :is(input,select,button){font-size:14px!important;min-height:40px!important;height:auto!important;padding:5px!important;box-sizing:border-box!important}
html:root body #tim-category-shell.tim-category-shell .tim-premium-search .tim-premium-keyword{grid-column:1/-1;min-width:0!important}
html:root body #tim-category-shell.tim-category-shell .tim-premium-search .tim-premium-submit{grid-column:1/-1}
html:root body #tim-category-shell.tim-category-shell .tim-premium-search .tim-premium-mic{width:40px!important;min-width:40px!important;margin:0!important}
html:root body #tim-category-shell.tim-category-shell .tim-premium-search form svg{width:18px!important;height:18px!important}
html:root body #tim-category-shell.tim-category-shell[data-readable-category] main :is(section,article,aside,form) h2,html:root body #tim-category-shell.tim-category-shell main.tim-home h2:not(.tim-premium-search h2){font-size:19px!important;line-height:1.25!important}
html:root body #tim-category-shell.tim-category-shell[data-readable-category] main :is(section,article,aside,form) h3{font-size:16px!important}
html:root body #tim-category-shell.tim-category-shell[data-readable-category] main :is(section,article,aside,form) :is(p,label,summary,dt,dd,li){font-size:14px!important}
html:root body .tim-shell .tim-content{min-width:0!important;max-width:100%!important}
}

@media(max-width:760px){
html:root body #tim-category-shell.tim-category-shell main .tim-premium-search.tim-premium-search{padding:4px!important;margin:2px auto 6px!important}
html:root body #tim-category-shell.tim-category-shell .tim-premium-search.tim-premium-search form{gap:4px!important}
html:root body #tim-category-shell.tim-category-shell .tim-premium-search.tim-premium-search form :is(input,select,button){font-size:13px!important;min-height:38px!important;padding:4px!important}
html:root body #tim-category-shell.tim-category-shell .tim-premium-search .tim-premium-keyword{grid-column:1/-1}
html:root body #tim-category-shell.tim-category-shell .tim-premium-search .tim-premium-submit{grid-column:1/-1}
html:root body #tim-category-shell.tim-category-shell main.tim-home .tim-home-reference-hero>.tim-reference-mobile{width:100%!important;height:auto!important;min-height:clamp(145px,43vw,310px)!important;object-fit:contain!important;object-position:center!important}
html:root body #tim-category-shell.tim-category-shell main :is(.tim-home-reference-hero,.tim-auto-reference-hero,.immo-visual-hero){height:auto!important;max-height:none!important;overflow:visible!important}
}
 
@media(max-width:760px){
html:root body:has(.tim-shell) header.tim-header .tim-premium-home-nav{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));width:100%!important;gap:4px!important;align-items:center}
html:root body:has(.tim-shell) header.tim-header .tim-premium-home-nav :is(.tim-premium-nav-center,.tim-premium-nav-right){display:contents!important}
html:root body:has(.tim-shell) header.tim-header .tim-premium-nav-center>a,html:root body:has(.tim-shell) header.tim-header .tim-premium-nav-center>details>summary,html:root body:has(.tim-shell) header.tim-header .tim-premium-nav-right>a:not(.tim-premium-post){justify-content:center!important;white-space:nowrap;font-size:11px!important;gap:3px!important;min-height:36px!important}
html:root body:has(.tim-shell) header.tim-header .tim-premium-nav-center>details{min-width:0}
html:root body:has(.tim-shell) header.tim-header .tim-premium-home-nav .tim-premium-post{grid-column:1/-1;justify-self:center;justify-content:center!important;margin:0!important;min-height:36px!important;padding:5px 16px!important}
html:root body .tim-global-benefits.tim-home-benefits{display:flex!important;flex-wrap:wrap!important;justify-content:center!important;gap:3px 6px!important;padding:4px 5px!important}
html:root body .tim-global-benefits.tim-home-benefits>div{flex:0 1 auto!important;font-size:10px!important;line-height:1.2!important;text-align:center!important;padding:2px!important;min-width:0!important}
}

@media(max-width:760px){
html:root body:has(main.tim-home) .tim-global-benefits.tim-home-benefits{display:flex!important;flex-wrap:wrap!important;justify-content:center!important;gap:3px 6px!important;padding:4px 5px!important}
html:root body #tim-category-shell.tim-category-shell main.tim-home .tim-home-reference-hero>.tim-reference-mobile{height:auto!important;min-height:0!important;aspect-ratio:1592/282!important;object-fit:contain!important}
html:root body #tim-category-shell.tim-category-shell main.tim-home .tim-home-reference-hero>.tim-premium-search.tim-premium-search{position:relative!important;inset:auto!important;margin:0!important;width:100%!important;border-radius:0 0 9px 9px!important}
}

@media(max-width:760px){
html:root body #tim-category-shell.tim-category-shell main.tim-home .tim-home-reference-hero{position:relative!important;display:block!important;overflow:visible!important}
html:root body #tim-category-shell.tim-category-shell main.tim-home .tim-home-reference-hero>.tim-reference-mobile{display:block!important;width:100%!important;height:auto!important;min-height:0!important;aspect-ratio:1592/282!important}
html:root body #tim-category-shell.tim-category-shell main.tim-home .tim-home-reference-hero>.tim-premium-search.tim-premium-search{position:relative!important;inset:auto!important;margin:0!important}
}

@media(max-width:760px){
html:root body #tim-category-shell.tim-category-shell.tim-shell[data-banner-standard]>.tim-content main :is(.tim-uniform-banner,.vs-banner,.tim-vehicle-banner-v4){width:100%!important;max-width:100%!important;height:calc(100cqw * 611 / 1672)!important;min-height:calc(100cqw * 611 / 1672)!important;max-height:calc(100cqw * 611 / 1672)!important;aspect-ratio:1672/611!important}
html:root body #tim-category-shell.tim-category-shell main.tim-home .tim-home-reference-hero>.tim-reference-mobile,html:root body #tim-category-shell.tim-category-shell main .tim-auto-reference-hero>svg:not([class*="desktop"]),html:root body #tim-category-shell.tim-category-shell main.immo-v2 .immo-visual-hero>.immo-visual-mobile{width:100%!important;height:calc(100cqw * 611 / 1672)!important;min-height:0!important;aspect-ratio:1672/611!important}
html:root body #tim-category-shell.tim-category-shell main .tim-premium-search.tim-premium-search,html:root body #tim-category-shell.tim-category-shell .tim-category-global-search .tim-premium-search.tim-premium-search{box-sizing:border-box!important;width:100%!important;max-width:100%!important;padding:6px!important;margin:0 auto 8px!important}
html:root body #tim-category-shell.tim-category-shell .tim-premium-search.tim-premium-search h2{font-size:14px!important;line-height:1.2!important}
html:root body #tim-category-shell.tim-category-shell .tim-premium-search.tim-premium-search form{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:4px!important;height:auto!important}
html:root body #tim-category-shell.tim-category-shell .tim-premium-search.tim-premium-search form :is(input,select,button){font-size:13px!important;min-height:38px!important}
}

@media (max-width:760px), (max-width:1100px) and (orientation:landscape) and (pointer:coarse){
html:root body #tim-category-shell .tim-premium-search{box-sizing:border-box!important;max-width:94%!important;margin-inline:auto!important;padding:6px!important}
html:root body #tim-category-shell .tim-premium-search form{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:5px!important;height:auto!important}
html:root body #tim-category-shell .tim-premium-search form>*{min-width:0!important;grid-column:auto!important;box-sizing:border-box!important}
html:root body #tim-category-shell .tim-premium-search form :is(input,select,button){font-size:clamp(10px,2.7vw,12px)!important;min-width:0!important;max-width:100%!important;letter-spacing:0!important}
html:root body #tim-category-shell .tim-premium-search input::placeholder{font-size:inherit!important;opacity:1}
html:root body #tim-category-shell .tim-premium-search .tim-premium-field{gap:3px!important;padding-inline:4px!important}
html:root body #tim-category-shell .tim-premium-search .tim-premium-field svg{width:13px!important;height:13px!important;flex-shrink:0}
html:root body #tim-category-shell .tim-premium-search .tim-premium-mic{width:25px!important;min-width:25px!important;margin:2px!important;padding:3px!important}
html:root body #tim-category-shell .tim-premium-search .tim-premium-mic svg{width:16px!important;height:16px!important}
}

/* Align the yellow header with the centered page panorama. */
html:root body #tim-exact-header,html:root body:has(.tim-shell) header.tim-header.tim-header{box-sizing:border-box!important;width:calc(100% - 32px)!important;max-width:1564px!important;margin-inline:auto!important}
html:root body #tim-exact-header .tim-header-inner{width:calc(100% - 32px)!important;max-width:1200px!important;margin-inline:auto!important}
@media(min-width:1051px){html:root body #tim-exact-header .tim-header-inner{max-width:1564px!important}}
@media(max-width:999px){html:root body header.tim-header.tim-header{box-sizing:border-box!important;width:calc(100% - 32px)!important;max-width:1564px!important;margin-inline:auto!important;padding-inline:16px!important}}
@media(max-width:760px){html:root body header.tim-header.tim-header{width:calc(100% - 16px)!important;padding-inline:10px!important}}
@media(max-width:760px){html:root body #tim-exact-header,html:root body:has(.tim-shell) header.tim-header.tim-header{width:calc(100% - 16px)!important}}

/* Permanent shared listing price identity. */
html:root body :is(.price,.prix,.popular-price,.listing-price,.card-price,.annonce-price,.annonce-prix,.vehicle-price,.property-price,.tim-price,.price-tag,.price-badge,.price-value,.price-amount,[data-price-display]){
color:#174e90!important;background:#ffdb00!important;background-image:none!important;border-radius:6px!important;padding:4px 8px!important;font-weight:900!important;box-decoration-break:clone;-webkit-box-decoration-break:clone;font-variant-numeric:tabular-nums;font-size:clamp(19px,1.55vw,27px)!important;letter-spacing:-.35px;-webkit-text-stroke:.35px currentColor;line-height:1.25!important;
}
html:root body :is(.price,.prix,.popular-price,.listing-price,.card-price,.annonce-price,.annonce-prix,.vehicle-price,.property-price,.tim-price,.price-tag,.price-badge,.price-value,.price-amount,[data-price-display]) :is(span,strong,b,small){color:#174e90!important;font-weight:900!important}
/* Shared header spacing, independent of page-specific rules. */
@media(min-width:1000px){html:root body #tim-exact-header#tim-exact-header .tim-header-inner{width:calc(100% - 48px)!important;max-width:1516px!important;margin-inline:auto!important}html:root body #tim-exact-header#tim-exact-header .tim-header-logo{left:8px!important}html:root body #tim-exact-header#tim-exact-header .tim-header-deposit{right:8px!important}}
@media(max-width:760px){
html:root body #tim-category-shell#tim-category-shell .tim-premium-search.tim-premium-search form,html:root body .tim-premium-search.tim-premium-search form{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:7px!important;height:auto!important;max-height:none!important}
html:root body .tim-premium-search.tim-premium-search form>.tim-premium-keyword,html:root body .tim-premium-search.tim-premium-search form>.tim-premium-submit{grid-column:1/-1!important}
html:root body #tim-category-shell#tim-category-shell .tim-premium-search.tim-premium-search form :is(input,select),html:root body .tim-premium-search.tim-premium-search form :is(input,select){font-size:11px!important;letter-spacing:0!important;min-width:0!important;max-width:100%!important;padding-inline:3px!important;font-weight:600!important}
html:root body .tim-premium-search.tim-premium-search input::placeholder{font-size:11px!important;opacity:1!important;color:#334155!important}
html:root body .tim-premium-search.tim-premium-search :is(.tim-premium-field,.tim-premium-keyword){min-width:0!important;gap:3px!important;padding-inline:4px!important;min-height:40px!important}
html:root body .tim-premium-search.tim-premium-search .tim-premium-field>svg{display:none!important}
html:root body .tim-premium-search.tim-premium-search .tim-premium-mic{width:30px!important;min-width:30px!important;min-height:30px!important;margin:2px!important;padding:4px!important}
html:root body .tim-premium-search.tim-premium-search .tim-premium-mic svg{width:16px!important;height:16px!important}
html:root body .tim-global-benefits.tim-home-benefits,html:root body:has(main.tim-home) .tim-global-benefits.tim-home-benefits{display:flex!important;flex-wrap:wrap!important;justify-content:center!important;gap:8px 14px!important;padding:12px 8px!important}
html:root body .tim-global-benefits.tim-home-benefits>div{flex:0 1 auto!important;font-size:11px!important;line-height:1.35!important;padding:3px 4px!important;white-space:normal!important}
}

/* Compact mobile header: approved portrait and landscape trial. */
@media(max-width:760px), (max-width:999px) and (orientation:landscape) and (pointer:coarse){
html:root body:has(.tim-shell) header.tim-header.tim-header{min-height:0!important;height:auto!important;padding:4px 8px!important;gap:3px!important;justify-content:flex-start!important;align-items:center!important}
html:root body:has(.tim-shell) header.tim-header.tim-header a.tim-logo.tim-logo{width:min(36vw,124px)!important;max-width:124px!important;flex:0 0 auto!important;margin:0 auto 0 0!important;align-self:flex-start!important}
html:root body:has(.tim-shell) header.tim-header.tim-header a.tim-logo.tim-logo img{max-height:50px!important;width:100%!important;height:auto!important}
}
@media(min-width:600px) and (max-width:999px) and (orientation:landscape) and (pointer:coarse){
html:root body:has(.tim-shell) header.tim-header.tim-header{flex-wrap:nowrap!important}
html:root body:has(.tim-shell) header.tim-header .tim-premium-home-nav{display:flex!important;flex:1 1 auto!important;width:auto!important;flex-wrap:nowrap!important;gap:8px!important}
html:root body:has(.tim-shell) header.tim-header .tim-premium-home-nav :is(.tim-premium-nav-center,.tim-premium-nav-right){display:flex!important;flex:0 1 auto!important;flex-wrap:nowrap!important;gap:8px!important}
html:root body:has(.tim-shell) header.tim-header .tim-premium-home-nav :is(a,summary){font-size:11px!important;min-height:36px!important;white-space:nowrap!important}
html:root body:has(.tim-shell) header.tim-header .tim-premium-home-nav .tim-premium-post{padding:5px 8px!important;margin:0!important}
}
@media(min-width:1000px) and (max-width:1100px) and (orientation:landscape) and (pointer:coarse){
html:root body #tim-exact-header#tim-exact-header .tim-header-frame{aspect-ratio:1648/93!important}
html:root body #tim-exact-header#tim-exact-header .tim-header-logo{width:12.75%!important}
}

/* Center compact logo in portrait only. */
@media(max-width:760px) and (orientation:portrait){
html:root body:has(.tim-shell) header.tim-header.tim-header{justify-content:center!important;flex-wrap:wrap!important}
html:root body:has(.tim-shell) header.tim-header.tim-header a.tim-logo.tim-logo{margin:0 auto!important;align-self:center!important}
}

/* Center navigation group on mobile without changing logo or header height. */
@media(max-width:760px) and (orientation:portrait){
html:root body:has(.tim-shell) header.tim-header .tim-premium-home-nav{width:100%!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;justify-items:center!important;justify-content:center!important;margin-inline:auto!important}
html:root body:has(.tim-shell) header.tim-header .tim-premium-home-nav :is(.tim-premium-nav-center>a,.tim-premium-nav-center>details,.tim-premium-nav-right>a:not(.tim-premium-post)){justify-self:center!important;text-align:center!important}
}
@media(min-width:600px) and (max-width:999px) and (orientation:landscape) and (pointer:coarse){
html:root body:has(.tim-shell) header.tim-header .tim-premium-home-nav{display:grid!important;grid-template-columns:1fr 1fr 1fr auto!important;justify-items:center!important;align-items:center!important;gap:8px!important}
html:root body:has(.tim-shell) header.tim-header .tim-premium-home-nav :is(.tim-premium-nav-center,.tim-premium-nav-right){display:contents!important}
html:root body:has(.tim-shell) header.tim-header .tim-premium-home-nav .tim-premium-post{grid-column:4!important;justify-self:end!important}
}

/* Mobile benefits: one continuous line, original wording retained. */
@media(max-width:760px), (max-width:1100px) and (orientation:landscape) and (pointer:coarse){
html:root body .tim-global-benefits.tim-home-benefits,html:root body:has(main.tim-home) .tim-global-benefits.tim-home-benefits{display:flex!important;flex-wrap:nowrap!important;justify-content:space-between!important;align-items:center!important;gap:3px!important;padding:4px 2px!important;aspect-ratio:auto!important;overflow-x:auto!important;scrollbar-width:none}
html:root body .tim-global-benefits.tim-home-benefits>div{flex:0 0 auto!important;min-width:0!important;font-size:clamp(7px,1.3vw,12px)!important;line-height:1.2!important;padding:0!important;white-space:nowrap!important;border:0!important}
html:root body .tim-global-benefits.tim-home-benefits>div>strong{font-size:inherit!important;white-space:nowrap!important}
}

/* Mobile benefits: preserve all five labels on a single line. */
@media(max-width:760px), (max-width:1100px) and (orientation:landscape) and (pointer:coarse){
html:root body .tim-global-benefits.tim-home-benefits.tim-home-benefits,html:root body:has(main.tim-home) .tim-global-benefits.tim-home-benefits.tim-home-benefits{display:flex!important;flex-wrap:nowrap!important;align-items:center!important;justify-content:space-between!important;gap:2px!important;padding:5px 2px!important;width:calc(100% - 8px)!important;aspect-ratio:auto!important;overflow-x:auto!important}
html:root body .tim-global-benefits.tim-home-benefits.tim-home-benefits>div,html:root body:has(main.tim-home) .tim-global-benefits.tim-home-benefits.tim-home-benefits>div{flex:0 0 auto!important;min-width:0!important;min-height:0!important;font-size:clamp(5px,1.45vw,12px)!important;line-height:1.2!important;letter-spacing:-.1px!important;padding:0!important;white-space:nowrap!important;border:0!important}
html:root body .tim-global-benefits.tim-home-benefits.tim-home-benefits>div>strong{font-size:inherit!important;white-space:nowrap!important}
}

@media(max-width:760px), (max-width:1100px) and (orientation:landscape) and (pointer:coarse){
html:root body:has(main.tim-home) .tim-global-benefits.tim-home-benefits.tim-home-benefits{display:flex!important}
html:root body #tim-category-shell main.tim-home .tim-mobile-home-benefits{display:none!important}
}
@media(max-width:760px) and (orientation:portrait){
html:root body .tim-global-benefits.tim-home-benefits.tim-home-benefits,html:root body:has(main.tim-home) .tim-global-benefits.tim-home-benefits.tim-home-benefits{display:grid!important;grid-template-columns:repeat(6,minmax(0,1fr))!important;gap:5px 2px!important;justify-items:center!important;overflow:visible!important}
html:root body .tim-global-benefits.tim-home-benefits.tim-home-benefits>div,html:root body:has(main.tim-home) .tim-global-benefits.tim-home-benefits.tim-home-benefits>div{grid-column:span 2;font-size:clamp(8px,2.4vw,12px)!important;text-align:center!important}
html:root body .tim-global-benefits.tim-home-benefits.tim-home-benefits>div:nth-child(n+4){grid-column:span 3}
}

/* Portrait only: balanced spacing between the five benefit labels. */
@media(max-width:760px) and (orientation:portrait){
html:root body .tim-global-benefits.tim-home-benefits.tim-home-benefits,html:root body:has(main.tim-home) .tim-global-benefits.tim-home-benefits.tim-home-benefits{display:flex!important;flex-wrap:wrap!important;justify-content:center!important;align-items:center!important;column-gap:12px!important;row-gap:6px!important;padding:6px 4px!important;overflow:visible!important}
html:root body .tim-global-benefits.tim-home-benefits.tim-home-benefits>div,html:root body:has(main.tim-home) .tim-global-benefits.tim-home-benefits.tim-home-benefits>div{flex:0 0 auto!important;font-size:clamp(7px,2.25vw,11px)!important;letter-spacing:0!important;text-align:center!important}
html:root body .tim-global-benefits.tim-home-benefits.tim-home-benefits>div:nth-child(3){margin-right:0!important}
html:root body .tim-global-benefits.tim-home-benefits.tim-home-benefits>div:nth-child(4){margin-left:0!important}
html:root body .tim-global-benefits.tim-home-benefits.tim-home-benefits::after{content:"";flex-basis:100%;height:0;order:1}
html:root body .tim-global-benefits.tim-home-benefits.tim-home-benefits>div:nth-child(n+4){order:2}
html:root body .tim-global-benefits.tim-home-benefits.tim-home-benefits{row-gap:3px!important}
}

/* Equal mobile search margins and four rounded corners. */
@media(max-width:760px), (max-width:1100px) and (orientation:landscape) and (pointer:coarse){
html:root body .tim-premium-search.tim-premium-search,html:root body #tim-category-shell#tim-category-shell.tim-category-shell main .tim-premium-search.tim-premium-search,html:root body #tim-category-shell#tim-category-shell.tim-category-shell main.tim-home .tim-home-reference-hero>.tim-premium-search.tim-premium-search,html:root body #tim-category-shell#tim-category-shell.tim-category-shell .tim-category-global-search .tim-premium-search.tim-premium-search{box-sizing:border-box!important;width:calc(100% - 20px)!important;max-width:calc(100% - 20px)!important;margin-left:auto!important;margin-right:auto!important;border-radius:12px!important}
}


/* Desktop search visual reference: Mode & Famille. */
@media(min-width:1000px) and (hover:hover) and (pointer:fine){
html:root body #tim-category-shell#tim-category-shell main .tim-premium-search.tim-premium-search{box-sizing:border-box!important;background:#082c68!important;border:1px solid #d5e0ec!important;border-radius:20px!important;padding:14px 20px 17px!important}
html:root body #tim-category-shell#tim-category-shell main .tim-premium-search.tim-premium-search h2{color:white!important;font:850 italic clamp(20px,2.1cqw,33px)/1.12 Arial,Helvetica,sans-serif!important;display:flex!important;align-items:center!important;justify-content:center!important;gap:3.2cqw!important;margin:0 0 12px!important;text-align:center!important}
html:root body #tim-category-shell#tim-category-shell main .tim-premium-search.tim-premium-search h2 span{width:16cqw!important;height:4px!important;background:#ffdb00!important;border-radius:4px!important}
html:root body #tim-category-shell#tim-category-shell main .tim-premium-search.tim-premium-search form{gap:14px!important;min-height:44px!important;height:auto!important;align-items:stretch!important}
html:root body #tim-category-shell#tim-category-shell main .tim-premium-search.tim-premium-search form :is(input,select,button){min-height:44px!important;border-radius:12px!important;font-size:clamp(13px,1.18cqw,19px)!important}
html:root body #tim-category-shell#tim-category-shell main .tim-premium-search.tim-premium-search .tim-premium-submit{background:#ffdb00!important;color:#174e90!important;font-weight:850!important}
html:root body #tim-category-shell#tim-category-shell main.tim-home .tim-home-reference-hero>.tim-premium-search.tim-premium-search{position:relative!important;inset:auto!important;width:97%!important;max-width:97%!important;margin:0 auto 8px!important;background:#082c68!important;border-radius:20px!important;padding:14px 20px 17px!important}
html:root body #tim-category-shell#tim-category-shell main.tim-home .tim-home-reference-hero>.tim-premium-search.tim-premium-search h2{font:850 italic clamp(20px,2.1cqw,33px)/1.12 Arial,Helvetica,sans-serif!important;gap:3.2cqw!important;margin:0 0 12px!important}
html:root body #tim-category-shell#tim-category-shell main.tim-home .tim-home-reference-hero>.tim-premium-search.tim-premium-search form{display:grid!important;grid-template-columns:362fr 339fr 383fr 294fr!important;gap:14px!important;height:auto!important;min-height:44px!important}
html:root body #tim-category-shell#tim-category-shell main.tim-home .tim-home-reference-hero>.tim-premium-search.tim-premium-search form :is(input,select,button){font-size:clamp(13px,1.18cqw,19px)!important;min-height:44px!important}
}

/* Typographie du bouton de dépôt uniquement, PC et mobile. */
html:root body #tim-exact-header#tim-exact-header .tim-header-deposit{box-sizing:border-box;font-size:clamp(14px,1.35vw,22px)!important;font-weight:700!important;-webkit-text-stroke:0;line-height:1.15;padding-inline:6px;gap:6px;text-align:center}
html:root body #tim-exact-header#tim-exact-header .tim-header-deposit svg{flex-shrink:0;width:clamp(18px,1.65vw,25px);height:clamp(18px,1.65vw,25px)}
html:root body:has(.tim-shell) header.tim-header .tim-premium-home-nav .tim-premium-post{box-sizing:border-box;max-width:100%;font-size:16px!important;font-weight:700!important;-webkit-text-stroke:0;line-height:1.2;text-align:center;justify-content:center}
@media(max-width:760px){
html:root body:has(.tim-shell) header.tim-header .tim-premium-home-nav .tim-premium-post{font-size:15px!important}
}
@media(min-width:600px) and (max-width:999px) and (orientation:landscape) and (pointer:coarse){
html:root body:has(.tim-shell) header.tim-header .tim-premium-home-nav .tim-premium-post{font-size:12px!important}
}

/* Recherche plus compacte : réduction du titre, lisibilité des champs préservée. */
@media(min-width:1000px) and (hover:hover) and (pointer:fine){
html:root body #tim-category-shell#tim-category-shell main .tim-premium-search.tim-premium-search,
html:root body #tim-category-shell#tim-category-shell main.tim-home .tim-home-reference-hero>.tim-premium-search.tim-premium-search{padding-top:10px!important;padding-bottom:12px!important}
html:root body #tim-category-shell#tim-category-shell main .tim-premium-search.tim-premium-search h2,
html:root body #tim-category-shell#tim-category-shell main.tim-home .tim-home-reference-hero>.tim-premium-search.tim-premium-search h2{font-size:clamp(17px,1.65cqw,26px)!important;margin-bottom:8px!important}
}
@media(max-width:999px), (max-width:1100px) and (orientation:landscape) and (pointer:coarse){
html:root body #tim-category-shell#tim-category-shell main .tim-premium-search.tim-premium-search h2,
html:root body #tim-category-shell#tim-category-shell main.tim-home .tim-home-reference-hero>.tim-premium-search.tim-premium-search h2{font-size:13px!important;line-height:1.2!important;margin-bottom:4px!important}
html:root body #tim-category-shell#tim-category-shell .tim-premium-search.tim-premium-search form :is(input,select),
html:root body #tim-category-shell#tim-category-shell main .tim-premium-search.tim-premium-search form :is(input,select){font-size:12px!important}
html:root body #tim-category-shell#tim-category-shell .tim-premium-search.tim-premium-search input::placeholder{font-size:inherit!important}
}

/* Logo : proportions d’origine, hauteur compacte, sans débordement. */
@media(min-width:1000px){
html:root body #tim-exact-header#tim-exact-header .tim-header-logo{overflow:hidden}
html:root body #tim-exact-header#tim-exact-header .tim-header-logo img{transform:scale(1);transform-origin:center}
}
@media(max-width:760px) and (orientation:portrait){
html:root body:has(.tim-shell) header.tim-header.tim-header a.tim-logo.tim-logo{width:min(52vw,180px)!important;max-width:180px!important;overflow:hidden}
html:root body:has(.tim-shell) header.tim-header.tim-header a.tim-logo.tim-logo img{max-height:60px!important;transform:scale(.95);transform-origin:center}
}

/* Mêmes proportions du logo en mode paysage sur smartphone. */
@media(max-width:999px) and (orientation:landscape) and (pointer:coarse){
html:root body:has(.tim-shell) header.tim-header.tim-header a.tim-logo.tim-logo{overflow:hidden}
html:root body:has(.tim-shell) header.tim-header.tim-header a.tim-logo.tim-logo img{transform:scale(1);transform-origin:center}
}

/* Recherche : marges symétriques et profil moins haut, sans réduire le texte des cases. */
html:root body #tim-category-shell#tim-category-shell.tim-category-shell main .tim-premium-search.tim-premium-search,
html:root body #tim-category-shell#tim-category-shell.tim-category-shell main.tim-home .tim-home-reference-hero>.tim-premium-search.tim-premium-search,
html:root body #tim-category-shell#tim-category-shell.tim-category-shell .tim-category-global-search .tim-premium-search.tim-premium-search{box-sizing:border-box!important;width:94%!important;max-width:calc(100% - 32px)!important;margin-inline:auto!important;border-radius:12px!important;height:auto!important;min-height:0!important;padding-top:5px!important;padding-bottom:7px!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell main .tim-premium-search.tim-premium-search h2,
html:root body #tim-category-shell#tim-category-shell.tim-category-shell main.tim-home .tim-home-reference-hero>.tim-premium-search.tim-premium-search h2{margin-bottom:4px!important}
@media(min-width:1000px) and (hover:hover) and (pointer:fine){
html:root body #tim-category-shell#tim-category-shell.tim-category-shell main .tim-premium-search.tim-premium-search form,
html:root body #tim-category-shell#tim-category-shell.tim-category-shell main.tim-home .tim-home-reference-hero>.tim-premium-search.tim-premium-search form{min-height:38px!important;height:auto!important;gap:10px!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell main .tim-premium-search.tim-premium-search form :is(input,select,button){min-height:38px!important;padding-block:5px!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell main .tim-premium-search.tim-premium-search form .tim-premium-mic{height:32px!important;min-height:32px!important;width:34px!important;min-width:34px!important;margin:3px!important;padding:3px!important}
}
@media(max-width:999px), (max-width:1100px) and (orientation:landscape) and (pointer:coarse){
html:root body #tim-category-shell#tim-category-shell.tim-category-shell main .tim-premium-search.tim-premium-search,
html:root body #tim-category-shell#tim-category-shell.tim-category-shell main.tim-home .tim-home-reference-hero>.tim-premium-search.tim-premium-search,
html:root body #tim-category-shell#tim-category-shell.tim-category-shell .tim-category-global-search .tim-premium-search.tim-premium-search{width:calc(100% - 28px)!important;max-width:calc(100% - 28px)!important;padding:4px 6px!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell main .tim-premium-search.tim-premium-search form{gap:4px!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell main .tim-premium-search.tim-premium-search form :is(.tim-premium-keyword,.tim-premium-field,input,select,button){min-height:36px!important;padding-block:3px!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell main .tim-premium-search.tim-premium-search form .tim-premium-mic{height:28px!important;min-height:28px!important;margin:2px!important}
}

/* Bloc de recherche mobile : hauteurs explicites, texte et marges inchangés. */
@media(max-width:760px), (max-width:1100px) and (orientation:landscape) and (pointer:coarse){
html:root body #tim-category-shell#tim-category-shell.tim-category-shell .tim-premium-search.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces']{padding-block:3px!important;min-height:0!important;height:auto!important;max-height:none!important;margin-block:0 6px!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell .tim-premium-search.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] h2{margin:0 0 3px!important;line-height:1.1!important;min-height:0!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell .tim-premium-search.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form{height:auto!important;min-height:0!important;max-height:none!important;row-gap:3px!important;align-items:center!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell .tim-premium-search.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form>:is(.tim-premium-keyword,.tim-premium-field,.tim-premium-submit){box-sizing:border-box!important;height:33px!important;min-height:33px!important;max-height:33px!important;padding-block:0!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell .tim-premium-search.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form>div>:is(input,select),html:root body #tim-category-shell#tim-category-shell.tim-category-shell .tim-premium-search.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form>.tim-premium-submit{box-sizing:border-box!important;height:33px!important;min-height:33px!important;max-height:33px!important;line-height:1.2!important;padding-block:2px!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell .tim-premium-search.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form .tim-premium-mic{box-sizing:border-box!important;height:27px!important;min-height:27px!important;max-height:27px!important;margin-block:2px!important;padding-block:2px!important}
}

/* Recherche des rubriques : mêmes dimensions et espacement que l'accueil.
   Les champs supplémentaires des rubriques et les formulaires métier restent en place. */
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces']{box-sizing:border-box!important;width:94%!important;max-width:calc(100% - 32px)!important;margin-inline:auto!important;inset-inline:0!important;border-radius:12px!important;background:#082c68!important;color:#fff!important;padding:5px 20px 7px!important;min-height:0!important;max-height:none!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] h2{display:flex!important;align-items:center!important;justify-content:center!important;gap:3.2cqw!important;color:white!important;font:850 italic clamp(17px,1.65cqw,26px)/1.12 Arial,Helvetica,sans-serif!important;margin:0 0 8px!important;min-height:0!important;text-align:center!important;white-space:nowrap!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] h2 span{width:16cqw!important;height:4px!important;flex-shrink:0!important;background:#ffdb00!important;border-radius:4px!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form{display:grid!important;grid-template-columns:minmax(0,362fr) minmax(0,339fr) minmax(0,383fr) minmax(0,294fr)!important;gap:10px!important;height:auto!important;max-height:none!important;min-height:50px!important;align-items:stretch!important;grid-auto-rows:auto!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces']:is(.tim-vehicle-premium-search,.tim-employment-search) form{grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) minmax(0,1fr) minmax(0,1.35fr) minmax(0,.8fr)!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form>*{min-width:0!important;grid-column:auto!important;box-sizing:border-box!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form>:is(.tim-premium-keyword,.tim-premium-field,.tim-premium-submit){min-height:50px!important;height:50px!important;max-height:none!important;padding-block:0!important;border-radius:12px!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form>div>:is(input,select),html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form>.tim-premium-submit{box-sizing:border-box!important;min-width:0!important;max-width:100%!important;height:50px!important;min-height:50px!important;font-size:clamp(13px,1.18cqw,19px)!important;line-height:1.15!important;padding-block:5px!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form .tim-premium-mic{box-sizing:border-box!important;width:34px!important;min-width:34px!important;height:44px!important;min-height:44px!important;margin:3px!important;padding:3px!important;background:white!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form .tim-premium-mic[aria-pressed=true]{background:#b91c1c!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form>.tim-premium-submit{background:#ffdb00!important;color:#174e90!important;font-weight:850!important}
@media(max-width:999px), (max-width:1100px) and (orientation:landscape) and (pointer:coarse){
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces']{width:calc(100% - 28px)!important;max-width:calc(100% - 28px)!important;padding:4px 6px!important;background:#174e90!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] h2{font-size:13px!important;line-height:1.2!important;gap:5px!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] h2 span{width:18px!important;height:2px!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form,html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces']:is(.tim-vehicle-premium-search,.tim-employment-search) form{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:4px!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces']:is(.tim-vehicle-premium-search,.tim-employment-search) form>.tim-premium-submit{grid-column:1/-1!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form>div>:is(input,select),html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form>.tim-premium-submit{font-size:12px!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form input::placeholder{font-size:inherit!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form .tim-premium-field>svg{display:none!important}
}
@media(max-width:760px), (max-width:1100px) and (orientation:landscape) and (pointer:coarse){
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces']{padding-block:3px!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] h2{line-height:1.1!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form,html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces']:is(.tim-vehicle-premium-search,.tim-employment-search) form{min-height:0!important;row-gap:3px!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form>:is(.tim-premium-keyword,.tim-premium-field,.tim-premium-submit),html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form>div>:is(input,select){height:33px!important;min-height:33px!important;max-height:33px!important;padding-block:0!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form>div>:is(input,select),html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form>.tim-premium-submit{padding-block:2px!important;line-height:1.2!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form .tim-premium-mic{height:27px!important;min-height:27px!important;max-height:27px!important;margin:2px!important;padding-block:2px!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form .tim-premium-mic svg{width:16px!important;height:16px!important}
}


html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces']{margin-block:0 8px!important;border:1px solid #d5e0ec!important;overflow:visible!important;height:max-content!important;justify-content:flex-start!important;flex-direction:column!important}
@media(min-width:1000px) and (hover:hover) and (pointer:fine){
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces']{top:auto!important}
}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form>:is(.tim-premium-keyword,.tim-premium-field){display:flex!important;align-items:center!important;background:#fff!important;gap:3px!important;padding-inline:4px!important;border:1px solid #d5e0ec!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form>div>:is(input,select){flex:1!important;width:100%!important;border:0!important;background:transparent!important;color:#174e90!important;font-weight:800!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form input::placeholder{color:#174e90!important;font-weight:800!important;opacity:1!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form>.tim-premium-submit{display:flex!important;align-items:center!important;justify-content:center!important;gap:.65cqw!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form .tim-premium-field>svg{display:block!important;flex-shrink:0!important;width:25px!important;height:25px!important;color:#174e90!important}
@media(max-width:999px), (max-width:1100px) and (orientation:landscape) and (pointer:coarse){
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form .tim-premium-field>svg{display:none!important}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell:not(:has(main.tim-home)) section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces']{margin-block:0 6px!important}
}

/* Recherche rapide — palette validée : jaune #FFDF46 et bleu marine #092855.
   Limité aux panneaux de filtres, indépendant des en-têtes et des annonces. */
html:root body :is(.tim-shell,#tim-category-shell) .tim-filter-surface {
  background: #ffdf46 !important;
  color: #092855 !important;
  border: 1px solid #e8c729 !important;
  border-radius: 12px;
  min-width: 0;
  box-sizing: border-box;
}
html:root body :is(.tim-shell,#tim-category-shell) .tim-filter-surface > .tim-filter-title {
  background: #092855 !important;
  color: #fff !important;
  border-radius: 8px;
  padding: 12px 14px !important;
  margin: 0 0 14px !important;
  font-size: clamp(20px, 1.65vw, 25px) !important;
  font-weight: 850 !important;
  line-height: 1.3 !important;
  box-sizing: border-box;
  width: 100%;
  text-align: left;
}
html:root body :is(.tim-shell,#tim-category-shell) .tim-filter-surface :is(label,legend,.field-title) {
  color: #092855 !important;
  font-weight: 750;
}
html:root body :is(.tim-shell,#tim-category-shell) .tim-filter-surface :is(input:not([type=checkbox]):not([type=radio]):not([type=hidden]):not([type=range]),select,textarea) {
  background: #fff !important;
  color: #092855 !important;
  border-color: #b6a559 !important;
  min-width: 0;
  box-sizing: border-box;
}
html:root body :is(.tim-shell,#tim-category-shell) .tim-filter-surface :is(.tim-quick-submit,.search-btn,.search-actions .primary,.emploi-form>button[type=submit],.pd-buttons button[type=submit]) {
  background: #092855 !important;
  border-color: #092855 !important;
  color: #fff !important;
}
html:root body :is(.tim-shell,#tim-category-shell) .emploi-form.tim-filter-surface>button[type=submit] {
  background:#092855!important;color:white!important;border-color:#092855!important;
}
html:root body :is(.tim-shell,#tim-category-shell) .cars-filter-panel.tim-filter-surface {
  padding: 8px;
}
html:root body :is(.tim-shell,#tim-category-shell) .cars-filter-panel.tim-filter-surface > summary.tim-filter-title {
  cursor: pointer;
  margin-bottom: 8px!important;
  font-size: 20px!important;
}
html:root body :is(.tim-shell,#tim-category-shell) .cars-filter-panel .tim-vehicle-quick.tim-filter-surface {
  background: transparent !important;
  border: 0!important;
  box-shadow: none!important;
  padding: 8px!important;
  margin: 0!important;
}
html:root body :is(.tim-shell,#tim-category-shell) .cars-filter-panel .tim-vehicle-quick > .tim-filter-title {
  display:none!important;
}
html:root body :is(.tim-shell,#tim-category-shell) .cars-filter-panel .tim-more-filter-link {
  background:#fff!important;color:#092855!important;border-color:#b6a559!important;
}
html:root body :is(.tim-shell,#tim-category-shell) .tim-filter-surface :is(.tim-quick-advanced>summary,.tim-advanced-groups>details>summary,.immo-accordion>summary,.travel-type details>summary) {
  background: #fff !important;
  color: #092855 !important;
  border-color: #d3b942 !important;
}
html:root body :is(.tim-shell,#tim-category-shell) .tim-filter-surface :is(.tim-advanced-groups>details,.immo-accordion) {
  background:#fff8d7!important;border-color:#d3b942!important;
}
html:root body :is(.tim-shell,#tim-category-shell) .emploi-form .tim-filter-title {
  grid-column:1/-1;
}
html:root body :is(.tim-shell,#tim-category-shell) .tim-global-filter {
  padding:14px;
}
html:root body :is(.tim-shell,#tim-category-shell) .tim-global-filter > .tim-filter-title {
  flex: 0 0 100%;
}
html:root body :is(.tim-shell,#tim-category-shell) .tim-global-filter :is(input:not([type=checkbox]),select) {
  border:1px solid #b6a559;
  border-radius:7px;
  padding:9px;
  font-size:16px;
  max-width:100%;
}
html:root body :is(.tim-shell,#tim-category-shell) .emploi-left {
  background:#ffdf46!important;border-color:#e8c729!important;
}
html:root body :is(.tim-shell,#tim-category-shell) .emploi-left>h2 {
  background:#092855!important;color:#fff!important;
}
@media(max-width:760px){
  html:root body :is(.tim-shell,#tim-category-shell) .tim-filter-surface>.tim-filter-title{font-size:20px!important;}
  html:root body :is(.tim-shell,#tim-category-shell) .tim-global-filter>label{max-width:100%;overflow-wrap:anywhere;}
}


/* Contraste des actions et des accordéons sur les fonds jaunes. */
html:root body :is(.tim-shell,#tim-category-shell) .tim-filter-surface :is(
  .tim-more-filter-link,.tim-more-filter,.tim-search-summary>button,
  .tim-quick-actions>button,.tim-quick-advanced>summary,
  .tim-advanced-groups>details>summary,.immo-accordion>summary,
  .immo-more-filters-button,.search-actions>button,.mc-tools>button,
  .pd-buttons>button,.transaction-mobile-filter,.travel-type details>summary,
  .tim-filter-action
){
  background:#092855!important;
  color:#fff!important;
  border-color:#092855!important;
}
html:root body :is(.tim-shell,#tim-category-shell) .cars-filter-panel .tim-more-filter-link,
html:root body :is(.tim-shell,#tim-category-shell) .tim-search-summary.tim-filter-surface>button,
html:root body :is(.tim-shell,#tim-category-shell) .tim-filter-surface .tim-advanced-groups>details[open]>summary,
html:root body :is(.tim-shell,#tim-category-shell) .tim-filter-surface .immo-accordion[open]>summary,
html:root body :is(.tim-shell,#tim-category-shell) .immo-transaction .transaction-mobile-filter,
html:root body :is(.tim-shell,#tim-category-shell) .immo-transaction .transaction-view .tim-filter-action{
  background:#092855!important;color:#fff!important;border-color:#092855!important;
}
html:root body :is(.tim-shell,#tim-category-shell) .tim-filter-surface :is(.number-pills,.travel-chips,.travel-binary) button[aria-pressed=true]{
  background:#092855!important;color:#fff!important;border-color:#092855!important;
}
html:root body :is(.tim-shell,#tim-category-shell) .tim-filter-surface .tim-filter-action[aria-pressed=true]{
  background:#174e90!important;color:#fff!important;border-color:#092855!important;
}
html:root body :is(.tim-shell,#tim-category-shell) .tim-filter-surface :is(button,summary).tim-filter-action:focus-visible,
html:root body :is(.tim-shell,#tim-category-shell) .tim-filter-surface :is(.tim-more-filter-link,.tim-quick-advanced>summary,.tim-advanced-groups>details>summary,.immo-accordion>summary):focus-visible{
  outline:2px solid #fff;outline-offset:2px;box-shadow:0 0 0 4px #092855;
}
html:root body :is(.tim-shell,#tim-category-shell) .tim-filter-surface button:disabled.tim-filter-action{
  opacity:.75;cursor:wait;
}

/* Annonces : hiérarchie typographique commune, sans changement de bannière ni de photos. */
html:root body :is(.tim-shell,#tim-category-shell) :is(.cars-ad-body,.vs-card-info,.mc-card-copy,.property-body,.vehicles-sub .ads>article,.tim-global-ad-card,.home-discovery-text,.immo-discovery-content,.dealer-ad,.stock-body,.dealer-stock-card) {
  font-size:18px!important;line-height:1.5;min-width:0;overflow-wrap:anywhere;
}
html:root body :is(.tim-shell,#tim-category-shell) :is(.cars-ad-body,.vs-card-info,.mc-card-copy,.property-body,.vehicles-sub .ads>article,.tim-global-ad-card,.dealer-ad,.stock-body) h3 {
  font-size:clamp(22px,1.8vw,26px)!important;
  font-weight:800!important;line-height:1.3!important;
  white-space:normal!important;overflow-wrap:anywhere;max-height:none!important;
  -webkit-line-clamp:unset!important;
}
html:root body :is(.tim-shell,#tim-category-shell) :is(.cars-ad-body,.vs-card-info,.mc-card-copy,.property-body,.vehicles-sub .ads>article,.tim-global-ad-card,.dealer-ad,.stock-body) h3>a{
  font-size:inherit!important;line-height:inherit!important;white-space:normal!important;
}
html:root body :is(.tim-shell,#tim-category-shell) :is(.cars-ad-body .price,.vs-card-bottom>strong,.mc-card-copy>.tim-price,.immo-v2 .property-body .price,.vehicles-sub .ads>article .price,.tim-global-ad-card>div>strong,.home-discovery-text>.tim-price,.immo-discovery-content>.tim-price,.dealer-ad>div>strong,.stock-body .stock-price,.dealer-stock-card b){
  font-size:clamp(26px,2.1vw,31px)!important;
  line-height:1.25!important;white-space:normal!important;overflow-wrap:anywhere;max-width:100%;
}
html:root body :is(.tim-shell,#tim-category-shell) :is(
 .cars-facts span,.cars-location,.cars-location span,.cars-ad-body>a,
 .vs-card-info p,.vs-facts span,.vs-card-bottom span,.mc-card-copy p,.mc-card-copy .mc-unit,
 .immo-v2 .property-body .location,.immo-v2 .property-body .details,.immo-v2 .property-body .details span,
 .immo-v2 .property-body p,.vehicles-sub .ads>article p,.stock-body p,.stock-body .stock-link,
 .tim-global-ad-card p,.dealer-ad small,.dealer-stock-card small
){
  font-size:17px!important;line-height:1.45!important;white-space:normal!important;overflow-wrap:anywhere;min-width:0;
}
html:root body :is(.tim-shell,#tim-category-shell) :is(.cars-ad-actions>a,.cars-ad-actions button,.cars-ad-actions summary,.vehicles-sub .ads>article>a:not(:first-child)){
  font-size:17px!important;line-height:1.4!important;white-space:normal!important;
}
html:root body :is(.tim-shell,#tim-category-shell) :is(.cars-facts svg,.cars-location svg,.vs-facts svg,.vs-card-bottom svg,.property-body svg){flex-shrink:0}
html:root body :is(.tim-shell,#tim-category-shell) :is(.cars-ad-card .specimen-cover-label,.property .tags span,.property-body>small,.tim-global-ad-card small,.mc-card .mc-video,.stock-stamp){
  font-size:15px!important;line-height:1.4!important;white-space:normal!important;
}
html:root body :is(.tim-shell,#tim-category-shell) :is(.home-discovery-text,.immo-discovery-content)>b{
  font-size:21px!important;line-height:1.3!important;font-weight:800!important;white-space:normal!important;overflow-wrap:anywhere;
}
html:root body :is(.tim-shell,#tim-category-shell) :is(.home-discovery-text,.immo-discovery-content)>small{
  font-size:16px!important;line-height:1.45!important;
}
html:root body :is(.tim-shell,#tim-category-shell) .immo-v2 .property-body .property-bottom{flex-wrap:wrap}
html:root body :is(.tim-shell,#tim-category-shell) .immo-v2 .property-body .price{text-align:left}
html:root body :is(.tim-shell,#tim-category-shell) .dealer-stock-card strong{font-size:21px!important;line-height:1.3;overflow-wrap:anywhere}
html:root body :is(.tim-account-dashboard,.ads-account) .adrow :is(.adtext strong,.adtext b)>*{font-size:inherit}
html:root body :is(.tim-account-dashboard,.ads-account) .adrow :is(.adtext strong,.adtext b,div>strong){font-size:19px!important;line-height:1.35!important;white-space:normal!important;overflow-wrap:anywhere}
html:root body :is(.tim-account-dashboard,.ads-account) .adrow :is(.adtext small,.account-admetrics span,div>p,.status){font-size:16px!important;line-height:1.4!important}
html:root body :is(.tim-account-dashboard,.ads-account) .adrow :is(.ad-actions a,.ad-actions button){font-size:16px!important;white-space:normal!important}
/* Fiches détaillées : priorité à la lecture des caractéristiques et des services. */
html:root body :is(.premium-auto-ad,.market-ad,.em-private){font-size:20px!important;line-height:1.6!important}
html:root body .premium-auto-ad :is(.content>.panel h2,.tim-overview-pair>.panel h2,.tim-dealer-rail>.panel h2,#ad-garantie h2,#ad-assurance h2),
html:root body .market-ad h2,html:root body .em-private h2{font-size:clamp(26px,1.9vw,29px)!important;line-height:1.3!important;overflow-wrap:anywhere}
html:root body .premium-auto-ad :is(.detail small,.tim-overview-pair .primary-panel .detail small),
html:root body .market-ad :is(dt,label),html:root body .em-private dt{font-size:18px!important;line-height:1.45!important}
html:root body .premium-auto-ad :is(.detail strong,.primary-panel .detail strong,.tim-overview-pair .primary-panel .detail strong),
html:root body .market-ad dd,html:root body .em-private dd{font-size:21px!important;line-height:1.4!important;overflow-wrap:anywhere}
html:root body .premium-auto-ad :is(.option,.equipment-group h3,.content>.panel p,#ad-description p,#ad-garantie p,#ad-assurance p){font-size:20px!important;line-height:1.6!important}
html:root body .premium-auto-ad :is(#ad-garantie button,#ad-assurance button,.tim-credit-fields label,.tim-credit-intro,.tim-credit-duration,.tim-credit-payment small,.tim-credit-payment>div,.tim-credit-totals div,.tim-credit-options button,.tim-credit-reset){font-size:18px!important;line-height:1.45!important}
html:root body .premium-auto-ad :is(.tim-credit-note,.tim-credit-warning,#ad-garantie small,#ad-assurance small){font-size:16px!important;line-height:1.55!important}
html:root body .premium-auto-ad .tim-credit-payment strong{font-size:clamp(35px,3vw,44px)!important;line-height:1.25!important;overflow-wrap:anywhere}
html:root body .premium-auto-ad .tim-price-head .seller-price{font-size:clamp(34px,3.8vw,52px)!important;line-height:1.2!important;overflow-wrap:anywhere}
html:root body .premium-auto-ad :is(.seller .action,.demo-contact,.demo-phone,.seller-actions button,.tim-ad-tabs a){font-size:18px!important;line-height:1.4!important;white-space:normal!important;overflow-wrap:anywhere}
html:root body .premium-auto-ad .tim-overview-pair .primary-panel .details{grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr))!important}
html:root body .premium-auto-ad .tim-credit-options{grid-template-columns:repeat(3,minmax(0,1fr))}
html:root body .premium-auto-ad .tim-credit-totals div{flex-wrap:wrap}
html:root body .premium-auto-ad .tim-credit-totals dd{max-width:100%;margin-left:auto}
html:root body .market-ad .columns :is(input:not([type=checkbox]):not([type=radio]),select,textarea,button){font-size:18px}
@media(max-width:760px){
 html:root body :is(.tim-shell,#tim-category-shell) :is(.cars-ad-body,.vs-card-info,.mc-card-copy,.property-body,.vehicles-sub .ads>article,.tim-global-ad-card,.dealer-ad,.stock-body) h3{font-size:22px!important}
 html:root body .premium-auto-ad .tim-credit-options{grid-template-columns:repeat(3,minmax(0,1fr))}
 html:root body :is(.premium-auto-ad,.market-ad,.em-private){font-size:19px!important}
 html:root body :is(.tim-shell,#tim-category-shell) .cars-facts{grid-template-columns:repeat(auto-fit,minmax(min(100%,136px),1fr))!important}
}

/* Logo plus visible : mêmes proportions, même navigation, bandeau légèrement rehaussé. */
@media(min-width:1000px){
 html:root body #tim-exact-header#tim-exact-header .tim-header-frame{aspect-ratio:1648/158!important}
 html:root body #tim-exact-header#tim-exact-header .tim-header-logo{width:26%!important;left:-2.2%!important;height:calc(100% - 6px)!important}
 html:root body #tim-exact-header#tim-exact-header .tim-header-logo img{width:100%!important;height:100%!important;max-height:100%!important;object-fit:contain!important;transform:none!important}
 html:root body #tim-exact-header#tim-exact-header .tim-header-deposit{height:43.5%!important}
 html:root body #tim-exact-header#tim-exact-header .tim-header-hit[aria-label="Tout Ici Annonces"]{width:21%!important}
}
@media(min-width:1000px) and (max-width:1100px) and (orientation:landscape) and (pointer:coarse){
 html:root body #tim-exact-header#tim-exact-header .tim-header-frame{aspect-ratio:1648/135!important}
 html:root body #tim-exact-header#tim-exact-header .tim-header-logo{width:21.2%!important;left:-1.6%!important}
 html:root body #tim-exact-header#tim-exact-header .tim-header-deposit{height:39%!important}
}
@media(max-width:760px) and (orientation:portrait){
 html:root body:has(.tim-shell) header.tim-header.tim-header{padding:6px 8px!important;gap:4px!important}
 html:root body:has(.tim-shell) header.tim-header.tim-header a.tim-logo.tim-logo{width:min(85vw,300px)!important;max-width:300px!important;margin:0 auto!important;align-self:center!important}
 html:root body:has(.tim-shell) header.tim-header.tim-header a.tim-logo.tim-logo img{width:100%!important;height:auto!important;max-height:101px!important;object-fit:contain!important;transform:none!important}
}
@media(max-width:999px) and (orientation:landscape) and (pointer:coarse){
 html:root body:has(.tim-shell) header.tim-header.tim-header a.tim-logo.tim-logo{width:min(39vw,180px)!important;max-width:180px!important}
 html:root body:has(.tim-shell) header.tim-header.tim-header a.tim-logo.tim-logo img{max-height:61px!important;transform:none!important}
}
@media(min-width:761px) and (max-width:999px) and (pointer:fine){
 html:root body:has(.tim-shell) header.tim-header.tim-header a.tim-logo.tim-logo{width:min(48vw,430px)!important;max-width:100%!important}
 html:root body:has(.tim-shell) header.tim-header.tim-header a.tim-logo.tim-logo img{max-height:145px!important;object-fit:contain!important}
}

/* Photographies publiques panoramiques à pleine largeur, sans bandes latérales.
   Chaque image a le même ratio 3:1 et reste visible entièrement ; les originaux sont conservés. */
html:root body #tim-category-shell#tim-category-shell.tim-category-shell main :is(.tim-home-reference-hero,.tim-category-reference-hero,.tim-auto-reference-hero,.immo-visual-hero){
 display:flow-root!important;overflow:visible!important;height:auto!important;max-height:none!important;
}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell main .tim-compact-hero-photo{
 position:relative!important;display:block!important;isolation:isolate;overflow:hidden!important;
 width:100%!important;height:auto!important;min-height:0!important;max-height:none!important;
 aspect-ratio:3 / 1!important;margin:0 auto 6px!important;padding:0!important;border-radius:12px;
 background-color:#eef3f8;background-image:none!important;
}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell main .tim-compact-hero-photo>img{
 position:absolute!important;inset:0!important;display:block!important;width:100%!important;height:100%!important;
 max-width:100%!important;max-height:none!important;min-height:0!important;object-fit:contain!important;
 object-position:center!important;clip-path:none!important;filter:none!important;transform:none!important;
 margin:0!important;padding:0!important;aspect-ratio:auto!important;
}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell main.tim-home .tim-compact-hero-photo>img{
 object-position:center!important;
}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell main.immo-v2 .tim-compact-hero-photo>img{
 object-position:center!important;
}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell main :is(.tim-home-reference-hero,.tim-category-reference-hero,.tim-auto-reference-hero,.immo-visual-hero)>.tim-premium-search.tim-premium-search{
 position:relative!important;inset:auto!important;margin:0 auto 8px!important;max-height:none!important;height:auto!important;
}
@media(max-width:760px){
 html:root body #tim-category-shell#tim-category-shell.tim-category-shell main .tim-compact-hero-photo{aspect-ratio:3 / 1!important;border-radius:8px;margin-bottom:4px!important}
}
/* Même gabarit pour les bandeaux simples des sous-rubriques. */
html:root body #tim-category-shell#tim-category-shell.tim-category-shell.tim-shell[data-banner-standard]>.tim-content main :is(.tim-uniform-banner,.vs-banner,.tim-vehicle-banner-v4):is(.tim-uniform-banner,.vs-banner,.tim-vehicle-banner-v4){
 height:calc(100cqw / 3)!important;min-height:calc(100cqw / 3)!important;max-height:calc(100cqw / 3)!important;aspect-ratio:3 / 1!important;
}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell.tim-shell[data-banner-standard]>.tim-content main :is(.tim-uniform-banner,.vs-banner,.tim-vehicle-banner-v4):is(.tim-uniform-banner,.vs-banner,.tim-vehicle-banner-v4):not(.tim-photo-feature)>img{
 object-fit:contain!important;object-position:center!important;clip-path:none!important;transform:none!important;
}
@media(max-width:760px){
 html:root body #tim-category-shell#tim-category-shell.tim-category-shell.tim-shell[data-banner-standard]>.tim-content main :is(.tim-uniform-banner,.vs-banner,.tim-vehicle-banner-v4):is(.tim-uniform-banner,.vs-banner,.tim-vehicle-banner-v4){
  height:calc(100cqw / 3)!important;min-height:calc(100cqw / 3)!important;max-height:calc(100cqw / 3)!important;aspect-ratio:3 / 1!important;
 }
}
html:root body #tim-category-shell#tim-category-shell .immo-transaction .transaction-hero>img{
 aspect-ratio:3 / 1!important;height:auto!important;object-fit:contain!important;object-position:center!important;
}
/* Images panoramiques d’équipement : conservation exacte du titre et du cadrage. */
html:root body #tim-category-shell#tim-category-shell.tim-category-shell.tim-shell[data-banner-standard]>.tim-content main .tim-vehicle-banner-v4.tim-banner-equipment.tim-banner-custom{
 height:auto!important;min-height:0!important;max-height:none!important;aspect-ratio:3 / 1!important;
}
html:root body #tim-category-shell#tim-category-shell.tim-category-shell.tim-shell[data-banner-standard]>.tim-content main .tim-vehicle-banner-v4.tim-banner-equipment.tim-banner-custom>img.tim-banner-photo{
 object-fit:contain!important;object-position:center!important;
}
/* La recherche ne masque pas les illustrations d’équipement. */
html:root body #tim-category-shell#tim-category-shell.tim-category-shell.tim-shell[data-banner-standard]>.tim-content main :is(.tim-vehicle-banner-v4,.tim-uniform-banner,.vs-banner) + .tim-category-search-anchor .tim-category-global-search.tim-category-global-search{
 margin-top:0!important;
}
/* Le pied de page suit exactement les bords du contenu commun. */
html:root body footer.tim-publication-footer{width:calc(100% - 32px)!important;max-width:1564px!important;margin:16px auto 0!important;box-sizing:border-box!important;overflow:hidden;border-radius:0}
@media(max-width:760px){html:root body footer.tim-publication-footer{width:calc(100% - 16px)!important}}

/* Toutes les fiches publiques : pas de réserve blanche sous les avantages. */
html:root body:has(main:is(.premium-auto-ad,.market-ad,.em-private)) .tim-shell.tim-shell.tim-no-sidebar{
 box-sizing:border-box!important;width:100%!important;max-width:1596px!important;
 margin:0 auto!important;padding:8px 16px 24px!important;
}
html:root body:has(main:is(.premium-auto-ad,.market-ad,.em-private)) .tim-shell.tim-shell.tim-no-sidebar>.tim-content{
 width:100%!important;max-width:1564px!important;margin:0 auto!important;padding:0!important;
}
html:root body .tim-shell main:is(.premium-auto-ad,.market-ad,.em-private){
 box-sizing:border-box!important;width:100%!important;max-width:1564px!important;margin:0 auto!important;padding-top:0!important;
}
html:root body main.premium-auto-ad .title-block h1.tim-listing-title,
html:root body main.market-ad .tim-listing-title{
 box-sizing:border-box!important;width:100%!important;max-width:100%!important;margin:4px 0 12px!important;
 padding:12px 16px!important;background:#fffbea!important;border:1px solid #e8d77f!important;
 border-left:5px solid #ffdb00!important;border-radius:10px!important;color:#092451!important;
 overflow-wrap:anywhere;line-height:1.2!important;
}
html:root body main.market-ad .tim-listing-title{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
html:root body main.market-ad .tim-listing-title h1{margin:0!important;min-width:0;flex:1;overflow-wrap:anywhere;font-size:clamp(25px,3vw,39px)!important;line-height:1.2!important}
html:root body main.premium-auto-ad .breadcrumb{margin-bottom:6px!important}
@media(max-width:760px){
 html:root body:has(main:is(.premium-auto-ad,.market-ad,.em-private)) .tim-shell.tim-shell.tim-no-sidebar{padding:6px 8px 18px!important}
 html:root body main.premium-auto-ad .title-block h1.tim-listing-title,html:root body main.market-ad .tim-listing-title{padding:10px 12px!important;border-radius:8px!important}
}

/* Les fiches de référence immobilières en phase de test suivent aussi le cadre commun. */
html:root body:has(main.refdemo>div>h1) .tim-shell.tim-shell.tim-no-sidebar{
 box-sizing:border-box!important;width:100%!important;max-width:1596px!important;margin:0 auto!important;padding:8px 16px 24px!important;
}
html:root body main.refdemo:has(>div>h1){box-sizing:border-box!important;width:100%!important;max-width:1564px!important;margin:0 auto!important;padding:0 0 24px!important}
html:root body main.refdemo>div:has(>h1),html:root body main.em-private h1{
 box-sizing:border-box!important;width:100%!important;max-width:100%!important;margin:8px 0 12px!important;
 padding:12px 16px!important;background:#fffbea!important;border:1px solid #e8d77f!important;border-left:5px solid #ffdb00!important;border-radius:10px!important;
}
html:root body main.refdemo>div:has(>h1)>h1{margin:0!important;min-width:0;flex:1;overflow-wrap:anywhere;font-size:clamp(25px,3vw,39px)!important;line-height:1.2!important}
html:root body main.premium-auto-ad .top-card>.actions:empty{display:none!important}
@media(max-width:760px){html:root body:has(main.refdemo>div>h1) .tim-shell.tim-shell.tim-no-sidebar{padding:6px 8px 18px!important}}


/* Alignement des fiches de toutes les rubriques sur la référence automobile. */
html:root body main.refdemo{font-size:20px!important;line-height:1.55!important}
html:root body :is(main.refdemo>div:has(>h1)>h1,main.market-ad .tim-listing-title h1){font-size:clamp(29px,3.8vw,45px)!important}
html:root body main.refdemo h2{font-size:clamp(26px,1.9vw,29px)!important;line-height:1.3!important;overflow-wrap:anywhere}
html:root body :is(main.refdemo,main.market-ad) h3{font-size:20px!important;line-height:1.35!important;overflow-wrap:anywhere}
html:root body main.refdemo :is(dt,label){font-size:18px!important;line-height:1.45!important;overflow-wrap:anywhere}
html:root body main.refdemo dd{font-size:21px!important;line-height:1.4!important;overflow-wrap:anywhere}
html:root body :is(main.refdemo,main.market-ad) :is(.panel>p,.panel>ul,.panel>ol){font-size:20px!important;line-height:1.55!important;overflow-wrap:anywhere}
html:root body :is(main.refdemo,main.market-ad) :is(.split>div,.split>aside,.columns>div,.columns>aside,dl>div){min-width:0}
html:root body main.refdemo :is(button:not(.mg-zoom),select){font-size:18px;max-width:100%;white-space:normal;overflow-wrap:anywhere}
html:root body :is(main.refdemo .tim-reference-price,main.market-ad .price){font-size:clamp(34px,3.8vw,52px)!important;line-height:1.2!important;overflow-wrap:anywhere}
html:root body main.refdemo .grid>article h3{font-size:22px!important}
html:root body main.refdemo .grid>article>p{font-size:18px!important;overflow-wrap:anywhere}
html:root body main.refdemo .grid>article>p>strong{font-size:24px!important}
html:root body main.refdemo .grid{grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr))!important}
@media(max-width:760px){
 html:root body main.refdemo{font-size:19px!important}
 html:root body :is(main.refdemo,main.market-ad) :is(.panel>p,.panel>ul,.panel>ol){font-size:19px!important}
 html:root body main.refdemo dd{font-size:20px!important}
}

/* Référentiel visuel commun : même lisibilité des rubriques et formulaires, sans toucher aux visuels. */
html:root body #tim-category-shell#tim-category-shell main :is(.marketplace-category-title,.emploi-section-title),
html:root body #tim-category-shell#tim-category-shell main.auto-home .main-panel>h1,
html:root body #tim-category-shell#tim-category-shell main.immo-transaction .transaction-hero h1:not([style*="clip-path"]){
 font-size:clamp(28px,3vw,40px)!important;line-height:1.2!important;font-weight:850!important;overflow-wrap:anywhere
}
html:root body #tim-category-shell#tim-category-shell main :is(.marketplace-category-intro,.auto-home .subtitle){font-size:18px!important;line-height:1.45!important}
html:root body #tim-category-shell#tim-category-shell :is(.tim-market-results,.immo-v2,.emploi-reel){font-size:18px!important;line-height:1.45!important}
html:root body #tim-category-shell#tim-category-shell :is(.tim-market-results .mc-toolbar h2,.immo-v2 .results-top h2,.emploi-reel .emploi-notice h2){font-size:clamp(23px,2.1vw,29px)!important;line-height:1.25!important;overflow-wrap:anywhere}
html:root body #tim-category-shell#tim-category-shell :is(.mc-card-copy,.property-body,.cars-ad-body,.vs-card-info) h3{font-size:22px!important;line-height:1.3!important;overflow-wrap:anywhere}
html:root body #tim-category-shell#tim-category-shell :is(.mc-card-copy,.property-body,.cars-ad-body,.vs-card-info) :is(.location,.details span,p,.mc-unit){font-size:16px!important;line-height:1.4!important;overflow-wrap:anywhere}
html:root body #tim-category-shell#tim-category-shell :is(.mc-card-copy .tim-price,.property-body .price,.cars-ad-body .tim-price,.vs-card-info .tim-price){font-size:clamp(24px,2vw,29px)!important;line-height:1.25!important;font-weight:900!important;overflow-wrap:anywhere}
html:root body #tim-category-shell#tim-category-shell .immo-v2 .property-body .tags span{font-size:14px!important;line-height:1.35!important}
html:root body #tim-category-shell#tim-category-shell .immo-v2 .immo-test-label{display:block;color:#664900;background:#fff3bf;border:1px solid #e6ce6b;border-radius:6px;padding:5px 8px;font-size:14px!important;line-height:1.3!important;font-weight:750}
html:root body #tim-category-shell#tim-category-shell .immo-v2 .demo-pill{font-size:15px!important;line-height:1.4!important;white-space:normal!important}
html:root body #tim-category-shell#tim-category-shell .tim-filter-surface :is(label,legend){font-size:16px!important;line-height:1.4!important;overflow-wrap:anywhere}
html:root body #tim-category-shell#tim-category-shell .tim-filter-surface :is(input:not([type=checkbox]):not([type=radio]):not([type=range]),select,button){font-size:16px!important;max-width:100%;min-width:0;box-sizing:border-box}
html:root body #tim-category-shell#tim-category-shell .tim-filter-surface :is(.immo-accordion>summary,.tim-advanced-groups>details>summary, .travel-type details>summary){font-size:17px!important;line-height:1.4!important;color:white!important;background:#092855!important}
html:root body #tim-category-shell#tim-category-shell .tim-filter-surface .immo-select-criteria{display:grid!important;grid-template-columns:1fr!important;gap:6px!important;padding-top:8px!important;width:100%!important}
html:root body #tim-category-shell#tim-category-shell .tim-filter-surface .immo-select-criteria select{width:100%!important;min-height:44px!important;color:#092451!important;background:white!important}
html:root body main.depot-special-standard :is(.box h2,.immo-depot-options>summary){font-size:clamp(22px,2vw,28px)!important;line-height:1.3!important;overflow-wrap:anywhere}
html:root body main.depot-special-standard :is(label,input:not([type=checkbox]):not([type=radio]):not([type=range]),select,textarea){font-size:18px!important;line-height:1.4!important;max-width:100%;min-width:0;box-sizing:border-box}
html:root body main.depot-special-standard .caption{font-size:16px!important;line-height:1.4!important}
html:root body main.tim-estimation{font-size:18px!important;line-height:1.5!important}
html:root body main.tim-estimation :is(h2,h3){font-size:26px!important;line-height:1.3!important;overflow-wrap:anywhere}
html:root body main.tim-estimation :is(label,button,input:not([type=checkbox]):not([type=range]),select){font-size:18px!important;line-height:1.4!important}
html:root body main.tim-estimation small{font-size:16px!important}
@media(max-width:760px){
 html:root body #tim-category-shell#tim-category-shell :is(.tim-market-results,.immo-v2,.emploi-reel){font-size:17px!important}
 html:root body #tim-category-shell#tim-category-shell :is(.mc-card-copy,.property-body,.cars-ad-body,.vs-card-info) h3{font-size:21px!important}
 html:root body main.depot-special-standard :is(label,input:not([type=checkbox]):not([type=radio]):not([type=range]),select,textarea){font-size:17px!important}
 html:root body #tim-category-shell#tim-category-shell .tim-filter-surface :is(input:not([type=checkbox]):not([type=radio]):not([type=range]),select,button){min-height:44px}
 html:root body #tim-category-shell#tim-category-shell.tim-category-shell section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form>div>:is(input,select),html:root body #tim-category-shell#tim-category-shell.tim-category-shell section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form>.tim-premium-submit{font-size:16px!important;line-height:1.2!important}
 html:root body #tim-category-shell#tim-category-shell.tim-category-shell section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form{grid-template-columns:1fr!important;grid-auto-rows:auto!important;gap:6px!important;height:auto!important}
 html:root body #tim-category-shell#tim-category-shell.tim-category-shell section.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] form>*{grid-column:1/-1!important}
}

/* Référentiel visuel commun TOUT ICI ANNONCES.
   La couche importante garantit une seule règle face aux anciens styles locaux.
   Aucun visuel, couleur ni contenu d'annonce n'est modifié. */
@layer timUniformReadability {
  :root {
    --tim-frame: min(1564px, calc(100% - 32px));
    --tim-copy: 20px;
    --tim-label: 19px;
    --tim-small: 18px;
    --tim-gap-top: 8px;
    --tim-gap-bottom: 24px;
  }
  @media (max-width:760px) {
    :root {
      --tim-frame: min(1564px, calc(100% - 16px));
      --tim-copy: 19px;
      --tim-label: 18px;
      --tim-small: 17px;
      --tim-gap-top: 6px;
      --tim-gap-bottom: 20px;
    }
  }
  html { -webkit-text-size-adjust:100%; text-size-adjust:100%; }
  body { font-size:var(--tim-copy) !important; line-height:1.5; }
  /* Le bord visible de chaque page prend pour référence le bandeau de l'accueil. */
  body :is(#tim-exact-header,header.tim-header,.tim-global-benefits,footer.tim-publication-footer,.tim-shell) {
    box-sizing:border-box !important; width:var(--tim-frame) !important; max-width:1564px !important;
    margin-inline:auto !important;
  }
  body .tim-shell {
    padding:var(--tim-gap-top) 0 var(--tim-gap-bottom) !important;
    margin-block:0 !important; min-width:0 !important;
  }
  body .tim-shell > .tim-content {
    box-sizing:border-box !important; width:100% !important; max-width:100% !important;
    min-width:0 !important; margin:0 !important; padding:0 !important;
  }
  body .tim-shell > .tim-content > :is(main,section,div) {
    box-sizing:border-box !important; width:100% !important; max-width:100% !important;
    min-width:0 !important; margin-inline:auto !important;
  }
  body .tim-shell > .tim-content > main {
    padding-inline:0 !important; margin-block:0 !important;
    padding-block:0 !important; font-size:var(--tim-copy) !important;
  }
  body .tim-shell > .tim-content > main > :is(section,article,div) { min-width:0; max-width:100%; }
  body .tim-global-benefits > div {
    font-size:var(--tim-label) !important; line-height:1.25 !important; white-space:normal !important;
  }
  body .tim-global-benefits { min-height:46px; }
  /* Textes courants, descriptions, formulaires, navigation et listes. */
  body .tim-content :is(p,li,blockquote,figcaption,legend,dt,dd,label,th,td,summary):not(:is([class*="price"],[class*="prix"],[data-price-display],[class*="hero-title"],[class*="panorama-label"],[class*="photo-label"],[class*="watermark"])) {
    font-size:max(var(--tim-copy), 1em) !important; line-height:1.48;
    overflow-wrap:anywhere;
  }
  body .tim-content :is(label,legend,dt,th) { font-size:max(var(--tim-label), 1em) !important; }
  body .tim-content :is(small,caption):not(:is([class*="price"],[class*="prix"],[data-price-display])) {
    font-size:var(--tim-small) !important; line-height:1.4 !important;
  }
  body .tim-content a:not(:is([class*="price"],[class*="prix"],[data-price-display],.tim-home-icon,[class*="logo"],[class*="icon"],[class*="tile"],[class*="arrow"])) {
    font-size:max(var(--tim-label), 1em) !important; overflow-wrap:anywhere;
  }
  body .tim-content :is(button,input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]),select,textarea):not(:is([class*="arrow"],[class*="zoom"],[class*="icon"],[class*="mic"],[class*="close"],[class*="favorite"],[class*="fav-btn"])) {
    font-size:var(--tim-label) !important;
  }
  body .tim-content :is(input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]),select,textarea) {
    max-width:100%; min-width:0; box-sizing:border-box; line-height:1.3;
  }
  body .tim-content :is(input,textarea)::placeholder { font-size:inherit !important; }
  body .tim-content :is(button,summary,label) { overflow-wrap:anywhere; }
  body .tim-content :is([class*="subtitle"],[class*="description"],[class*="caption"],[class*="meta"],[class*="location"],[class*="helper"],[class*="hint"],[class*="empty"],[class*="status"],[class*="badge"],[class*="pill"],[class*="tag"],[class*="label"]):not(:is([class*="price"],[class*="prix"],[class*="hero"],[class*="logo"],[class*="marker"],[class*="map"],[class*="photo"],[class*="panorama"],[class*="tile"],[class*="icon"],[class*="grade"],[class*="energy"],[class*="watermark"])):not(svg):not(svg *) {
    font-size:max(var(--tim-small), 1em) !important; line-height:1.4; overflow-wrap:anywhere;
  }
  /* Accueil, cartes de découverte et catégories. */
  body .home-discovery { padding-inline:0 !important; font-size:var(--tim-copy) !important; }
  body .home-discovery-head a,body .home-discovery-text small,body .home-discovery-placeholder {font-size:var(--tim-small) !important;}
  body .home-discovery-text b {font-size:20px !important;line-height:1.4 !important;}
  body .home-discovery-text strong {font-size:24px !important;}
  body .home-discovery-track article {flex-basis:clamp(220px,22vw,280px) !important;}
  body .home-discovery-text {gap:7px !important;padding:13px !important;}
  body .tim-unified-tile-label {font-size:clamp(16px,1.25vw,19px) !important;height:auto !important;min-height:44px !important;line-height:1.2 !important;padding:5px !important;}
  body .tim-mobile-home-benefits {font-size:var(--tim-small) !important;}
  body .tim-content :is(.property-body,.cars-ad-body,.vs-card-info,.mc-card-copy,.emploi-card,.refdemo .grid>article) :is(.location,.details,.details span,p,.mc-unit,.tags span,.demo-pill,.immo-test-label):not(:is([class*="price"],[class*="prix"],[data-price-display])) {
    font-size:var(--tim-label) !important;line-height:1.4 !important;overflow-wrap:anywhere;
  }
  body .tim-content :is(.tim-filter-surface,.tim-premium-search) :is(label,legend,select,input:not([type=checkbox]):not([type=radio]):not([type=range]),button:not([class*="mic"]),summary) {
    font-size:var(--tim-label) !important;line-height:1.3 !important;white-space:normal;
  }
  body .tim-content .tim-filter-surface :is(select,input:not([type=checkbox]):not([type=radio]):not([type=range]),button) {min-height:44px;}
  body .tim-content .tim-premium-search form :is(input,select) {text-overflow:ellipsis;}
  /* Compte et vitrines : rétablir les textes, pas seulement les titres. */
  body .tim-account-dashboard :is(.account-quick a,.profile-link,.dash-nav a,.dash-nav .disabled,.dash-nav>button,.panel-header a,.ad-actions a,.adtext small,.account-admetrics,.pro-quick-metrics,.pro-row-links,.pro-row-links a,.pro-live-status,.pro-other-status,.empty,.trust small,.mia p,.mia a,.fav-card strong,.fav-card b,.account-mainnav a,.pro-kpis div,.mia-floating strong) {
    font-size:var(--tim-label) !important;line-height:1.4 !important;white-space:normal !important;overflow-wrap:anywhere;
  }
  body .tim-account-dashboard :is(.adtext strong,.adtext b,.trust strong,.overview,.panel h2) {font-size:20px !important;line-height:1.35 !important;white-space:normal !important;}
  body .tim-account-dashboard .dash-nav .count {font-size:var(--tim-small) !important;}
  body .tim-account-dashboard :is(.account-quick,.ad-actions,.panel-header,.pro-quick-metrics,.pro-row-links) {flex-wrap:wrap !important;}
  body .tim-account-dashboard :is(.ac-box,.ac-editor,.workarea,.dash-hero,.panel,.pro-unified-row) {min-width:0 !important;max-width:100% !important;}
  body .tim-account-dashboard table {font-size:var(--tim-label) !important;}
  body .tim-account-dashboard .adtext {min-width:0 !important;}
  body .tim-account-dashboard .adtext strong {display:block !important;overflow:visible !important;text-overflow:clip !important;}
  body .tim-content .tim-agency-showcase :is(p,a):not(:is([class*="price"],[class*="prix"])) {font-size:var(--tim-copy) !important;}
  /* Pied de page commun, entièrement lisible y compris les mentions de fin. */
  body footer.tim-publication-footer {font-size:var(--tim-label) !important;line-height:1.5 !important;}
  body footer.tim-publication-footer :is(.tim-pf-inner,.tim-pf-bottom-inner) {max-width:none !important;width:100% !important;box-sizing:border-box !important;padding-inline:clamp(16px,2.4vw,36px) !important;}
  body footer.tim-publication-footer :is(.tim-pf-column a,.tim-pf-index a,.tim-pf-section summary,.tim-pf-bottom a,.tim-pf-bottom button,.tim-pf-bottom p,.tim-pf-country) {
    font-size:var(--tim-label) !important;line-height:1.5 !important;overflow-wrap:anywhere;
  }
  body footer.tim-publication-footer .tim-pf-column h2 {font-size:22px !important;line-height:1.3 !important;}
  body footer.tim-publication-footer .tim-pf-column a {padding-block:5px !important;}
  body footer.tim-publication-footer .tim-pf-bottom .tim-pf-slogan {font-size:20px !important;}
  @media(max-width:1050px) {
    body .tim-content .tim-premium-search form {grid-template-columns:repeat(2,minmax(0,1fr)) !important;grid-auto-rows:auto !important;height:auto !important;max-height:none !important;gap:8px !important;}
    body .tim-content .tim-premium-search form > :is(.tim-premium-keyword,.tim-premium-submit) {grid-column:1/-1 !important;}
    body .tim-content .tim-premium-search form :is(input,select,button:not([class*="mic"])) {min-height:44px !important;}
  }
  @media(max-width:760px) {
    body .tim-content .tim-premium-search form {grid-template-columns:1fr !important;}
    body .tim-content .tim-premium-search form>* {grid-column:1/-1 !important;}
    body .tim-account-dashboard .dash-nav {flex-wrap:wrap !important;overflow-x:visible !important;}
    body .tim-account-dashboard .dash-nav :is(a,button,.disabled) {flex:1 1 145px !important;white-space:normal !important;}
    body .tim-account-dashboard :is(.ad-actions,.account-quick,.pro-row-links) {gap:8px !important;}
    body footer.tim-publication-footer .tim-pf-column h2 {font-size:19px !important;}
  }
}
/* Échelle minimale pour les petits textes définis inline (indépendante des titres et prix). */
@layer timUniformReadability {
  body .tim-content :is(p,a,span,div,strong,b,small,label,td,th,button,summary)[style*="font-size:9px"]:not(:is([class*="price"],[class*="prix"],[class*="icon"],[class*="marker"],[class*="map"],[class*="logo"])),
  body .tim-content :is(p,a,span,div,strong,b,small,label,td,th,button,summary)[style*="font-size: 9px"]:not(:is([class*="price"],[class*="prix"],[class*="icon"],[class*="marker"],[class*="map"],[class*="logo"])) {font-size:var(--tim-small) !important;}
  body .tim-content :is(p,a,span,div,strong,b,small,label,td,th,button,summary)[style*="font-size:10px"]:not(:is([class*="price"],[class*="prix"],[class*="icon"],[class*="marker"],[class*="map"],[class*="logo"])),
  body .tim-content :is(p,a,span,div,strong,b,small,label,td,th,button,summary)[style*="font-size: 10px"]:not(:is([class*="price"],[class*="prix"],[class*="icon"],[class*="marker"],[class*="map"],[class*="logo"])) {font-size:var(--tim-small) !important;}
  body .tim-content :is(p,a,span,div,strong,b,small,label,td,th,button,summary)[style*="font-size:11px"]:not(:is([class*="price"],[class*="prix"],[class*="icon"],[class*="marker"],[class*="map"],[class*="logo"])),
  body .tim-content :is(p,a,span,div,strong,b,small,label,td,th,button,summary)[style*="font-size: 11px"]:not(:is([class*="price"],[class*="prix"],[class*="icon"],[class*="marker"],[class*="map"],[class*="logo"])) {font-size:var(--tim-small) !important;}
  body .tim-content :is(p,a,span,div,strong,b,small,label,td,th,button,summary)[style*="font-size:12px"]:not(:is([class*="price"],[class*="prix"],[class*="icon"],[class*="marker"],[class*="map"],[class*="logo"])),
  body .tim-content :is(p,a,span,div,strong,b,small,label,td,th,button,summary)[style*="font-size: 12px"]:not(:is([class*="price"],[class*="prix"],[class*="icon"],[class*="marker"],[class*="map"],[class*="logo"])) {font-size:var(--tim-small) !important;}
  body .tim-content :is(p,a,span,div,strong,b,small,label,td,th,button,summary)[style*="font-size:13px"]:not(:is([class*="price"],[class*="prix"],[class*="icon"],[class*="marker"],[class*="map"],[class*="logo"])),
  body .tim-content :is(p,a,span,div,strong,b,small,label,td,th,button,summary)[style*="font-size: 13px"]:not(:is([class*="price"],[class*="prix"],[class*="icon"],[class*="marker"],[class*="map"],[class*="logo"])) {font-size:var(--tim-small) !important;}
  body .tim-content :is(p,a,span,div,strong,b,small,label,td,th,button,summary)[style*="font-size:14px"]:not(:is([class*="price"],[class*="prix"],[class*="icon"],[class*="marker"],[class*="map"],[class*="logo"])),
  body .tim-content :is(p,a,span,div,strong,b,small,label,td,th,button,summary)[style*="font-size: 14px"]:not(:is([class*="price"],[class*="prix"],[class*="icon"],[class*="marker"],[class*="map"],[class*="logo"])) {font-size:var(--tim-small) !important;}
  body .tim-content :is(p,a,span,div,strong,b,small,label,td,th,button,summary)[style*="font-size:15px"]:not(:is([class*="price"],[class*="prix"],[class*="icon"],[class*="marker"],[class*="map"],[class*="logo"])),
  body .tim-content :is(p,a,span,div,strong,b,small,label,td,th,button,summary)[style*="font-size: 15px"]:not(:is([class*="price"],[class*="prix"],[class*="icon"],[class*="marker"],[class*="map"],[class*="logo"])) {font-size:var(--tim-small) !important;}
  body .tim-content :is(p,a,span,div,strong,b,small,label,td,th,button,summary)[style*="font-size:16px"]:not(:is([class*="price"],[class*="prix"],[class*="icon"],[class*="marker"],[class*="map"],[class*="logo"])),
  body .tim-content :is(p,a,span,div,strong,b,small,label,td,th,button,summary)[style*="font-size: 16px"]:not(:is([class*="price"],[class*="prix"],[class*="icon"],[class*="marker"],[class*="map"],[class*="logo"])) {font-size:var(--tim-small) !important;}
}


/* Cartes professionnelles et informations immobilières : jaune lisible, bleu foncé et rubriques repliables. */
@layer timUniformReadability {
  body .tim-content .tim-pro-yellow-card {
    background:#fff0a3 !important;color:#082b60 !important;border:1px solid #e8ca45 !important;
    border-radius:14px !important;box-sizing:border-box !important;max-width:100% !important;
    padding:clamp(14px,1.35vw,22px) !important;overflow-wrap:anywhere;line-height:1.5 !important;
  }
  body .tim-content .tim-pro-yellow-card :is(p,small,.seller-hint,span,div:not([class]),label) {
    color:#082b60 !important;font-size:19px !important;line-height:1.45 !important;
  }
  body .tim-content .tim-pro-yellow-card :is(.tim-pro-name,.tim-seller-model) {
    font-size:clamp(23px,2.1vw,30px) !important;line-height:1.22 !important;font-weight:850 !important;
    color:#082b60 !important;overflow-wrap:anywhere;
  }
  body .tim-content .tim-pro-yellow-card .tim-pro-eyebrow {
    display:inline-block !important;background:#082b60 !important;color:#fff !important;
    border-radius:6px;padding:5px 8px;font-size:16px !important;font-weight:800 !important;line-height:1.35 !important;
  }
  body .tim-content .tim-pro-yellow-card img {background:#fff;border-radius:8px;padding:4px;box-sizing:border-box;}
  body .tim-content .tim-pro-yellow-card :is(a,button):not(.tim-pro-yellow-action):not(.demo-contact):not(.demo-phone) {overflow-wrap:anywhere;}
  body .tim-content .tim-pro-yellow-card :is(.tim-pro-yellow-action,.seller-profile-link,.demo-contact) {
    background:#082b60 !important;color:#fff !important;font-weight:850 !important;min-height:44px !important;
    font-size:19px !important;border:1px solid #082b60 !important;white-space:normal !important;
  }
  body .tim-content .tim-pro-yellow-card :is(.tim-pro-yellow-action,.seller-profile-link,.demo-contact) span {color:#fff !important;}
  body .tim-content .tim-pro-yellow-card a:not(:is(.tim-pro-yellow-action,.seller-profile-link,.demo-contact)) {font-size:19px !important;color:#082b60 !important;}
  body .tim-content .tim-pro-yellow-card button.action {background:#fff !important;color:#082b60 !important;font-size:18px !important;white-space:normal !important;}

  body .tim-content :is(.tim-immo-finance,.tim-finance-works,.tim-commune-price) {
    background:#fff0a3 !important;border:1px solid #e8ca45 !important;color:#082b60 !important;
    box-sizing:border-box !important;min-width:0 !important;max-width:100% !important;overflow-wrap:anywhere;
  }
  body .tim-content .tim-finance-works {background:#fff7ce !important;}
  body .tim-content :is(.tim-immo-finance,.tim-finance-works) :is(input:not([type=checkbox]),select) {
    box-sizing:border-box !important;width:100% !important;min-width:0 !important;background:#fff !important;color:#082b60 !important;
    font-size:19px !important;min-height:44px !important;border:1px solid #b4a75d !important;border-radius:8px !important;padding:9px !important;
  }
  body .tim-content :is(.tim-immo-finance,.tim-finance-works) :is(label,dt,dd,small,p) {
    font-size:19px !important;line-height:1.45 !important;
  }
  body .tim-content :is(.tim-immo-finance,.tim-finance-works) dl>div {
    display:grid !important;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) !important;gap:8px !important;
    border-bottom:1px solid #dec76a;padding:8px 0;
  }
  body .tim-content :is(.tim-immo-finance,.tim-finance-works) dd {margin:0 !important;text-align:right;font-weight:850;}
  body .tim-content :is(.tim-immo-finance,.tim-finance-works) [aria-live] strong {font-size:28px !important;}
  body .tim-content .tim-commune-price>div>div>div {font-size:19px !important;line-height:1.35 !important;}
  body .tim-content .tim-commune-price small {color:#082b60 !important;font-size:18px !important;}
  body .tim-content .tim-commune-price>div>div[style*="background"] {background:#fff8d5 !important;}
  body .tim-content .tim-immo-accordion {min-width:0;max-width:100%;margin-block:12px;border:1px solid #d5e0ec;border-radius:11px;}
  body .tim-content .tim-immo-standard-details .tim-immo-accordion {padding:0 !important;background:white !important;}
  body .tim-content .tim-immo-standard-details .tim-immo-accordion dl {padding:0 12px;}
  body .tim-content .tim-immo-accordion>summary {
    display:flex !important;align-items:center;justify-content:space-between;gap:12px;list-style:none !important;
    cursor:pointer;background:#082b60 !important;color:#ffdb00 !important;line-height:1.3 !important;
    font-size:clamp(20px,1.7vw,24px) !important;font-weight:850 !important;padding:13px 15px !important;border-radius:9px;
  }
  body .tim-content .tim-immo-accordion>summary::-webkit-details-marker {display:none;}
  body .tim-content .tim-immo-accordion>summary::after {
    content:"+";display:grid;place-items:center;flex:none;width:29px;height:29px;border:1px solid #ffdb00;
    color:#ffdb00;border-radius:50%;font-size:23px;font-weight:800;line-height:1;
  }
  body .tim-content .tim-immo-accordion[open]>summary::after {content:"−";}
  body .tim-content .tim-immo-accordion>summary:focus-visible {outline:3px solid #174e90;outline-offset:3px;}
  body .tim-content .tim-immo-accordion[open]>summary {margin-bottom:10px;}
  body .tim-content .tim-commune-price>summary {border-radius:0;}
  @media(max-width:600px){
    body .tim-content .tim-pro-yellow-card :is(p,small,.seller-hint,span,div:not([class]),label) {font-size:18px !important;}
    body .tim-content :is(.tim-immo-finance,.tim-finance-works) :is(label,dt,dd,small,p) {font-size:18px !important;}
  }
}


/* Descriptif du bien en tête et dans le détail : présentation commune à toutes les fiches immobilières. */
@layer timUniformReadability {
 body .tim-content .tim-immo-description {
   margin:14px 0 18px !important;min-width:0!important;max-width:100%!important;
   border:1px solid #e8ca45!important;border-radius:13px!important;
   background:#fff0a3!important;color:#082b60!important;padding:0!important;overflow:hidden;
 }
 body .tim-content .tim-immo-description>h2 {
   margin:0!important;padding:13px 18px!important;display:block!important;background:#082b60!important;color:#ffdb00!important;
   font-size:clamp(23px,2.1vw,30px)!important;font-weight:850!important;line-height:1.25!important;
 }
 body .tim-content .tim-immo-description>p {
   margin:0!important;padding:17px 18px!important;color:#082b60!important;
   font-size:clamp(20px,1.55vw,23px)!important;line-height:1.55!important;white-space:pre-wrap;
   overflow-wrap:anywhere!important;
 }
 body .tim-content .tim-credito-novo {
   display:inline!important;font-size:clamp(25px,2.2vw,32px)!important;color:#ffdb00!important;font-weight:950!important;
   letter-spacing:-.3px!important;
 }
 body .tim-content .tim-credito-note {font-size:17px!important;color:#082b60!important;line-height:1.4!important;}
 body .tim-content .tim-immo-demo-note {font-size:18px!important;color:#526781!important;margin:10px 0!important;}
}


/* Vidéo et visite : accès visible dès la galerie sur les fiches immobilières et véhicules. */
@layer timUniformReadability {
 body .tim-content :is(.tim-property-media,.tim-auto-additional-media) {margin:14px 0 !important;min-width:0!important;max-width:100%!important;}
 body .tim-content .tim-media-grid {display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px!important;margin-top:12px!important;}
 body .tim-content :is(.tim-media-feature,.tim-auto-video-feature) {background:#fff0a3!important;color:#082b60!important;border:1px solid #e8ca45!important;border-radius:12px!important;padding:14px 16px!important;min-width:0!important;box-sizing:border-box!important;overflow-wrap:anywhere;}
 body .tim-content .tim-auto-video-feature {margin:12px 0 0!important;}
 body .tim-content :is(.tim-media-feature,.tim-auto-video-feature)>h2 {display:flex!important;align-items:center!important;gap:10px!important;margin:0 0 8px!important;color:#082b60!important;font-size:clamp(22px,1.8vw,27px)!important;font-weight:850!important;line-height:1.3!important;}
 body .tim-content :is(.tim-media-feature,.tim-auto-video-feature) .tim-media-promo {display:block!important;background:#082b60!important;color:#ffdb00!important;border-radius:7px!important;font-weight:850!important;font-size:clamp(19px,1.5vw,23px)!important;padding:9px 13px!important;margin:7px 0 10px!important;line-height:1.4!important;}
 body .tim-content .tim-media-status {font-size:19px!important;line-height:1.45!important;color:#082b60!important;margin:7px 0!important;}
 body .tim-content :is(.tim-media-feature,.tim-auto-video-feature)>video {display:block!important;width:100%!important;max-height:520px!important;object-fit:contain!important;background:#082b60!important;border-radius:9px!important;}
 body .tim-content :is(.tim-media-feature,.tim-auto-video-feature) .tim-media-action {display:inline-flex!important;align-items:center!important;gap:8px!important;background:#082b60!important;color:white!important;border:0!important;border-radius:8px!important;font-size:19px!important;font-weight:850!important;min-height:44px!important;padding:10px 15px!important;cursor:pointer!important;white-space:normal!important;text-align:left!important;}
 body .tim-content .tim-virtual-embedded {border:0!important;background:transparent!important;padding:0!important;margin:8px 0!important;}
 @media(max-width:700px){body .tim-content .tim-media-grid {grid-template-columns:1fr!important;}}

 /* Présentation immobilière compacte, sans réduire les médias eux-mêmes. */
 body .tim-content .tim-property-media {display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px!important;margin:9px 0!important;align-items:start!important;}
 body .tim-content .tim-property-media .tim-media-grid {display:contents!important;}
 body .tim-content .tim-property-media .tim-media-feature {padding:8px 11px!important;border-radius:8px!important;}
 body .tim-content .tim-property-media .tim-media-feature>h2 {font-size:clamp(16px,1.3vw,18px)!important;gap:6px!important;margin:0 0 5px!important;line-height:1.3!important;}
 body .tim-content .tim-property-media .tim-media-promo {font-size:14px!important;padding:5px 8px!important;margin:4px 0!important;line-height:1.35!important;}
 body .tim-content .tim-property-media .tim-media-status {font-size:15px!important;line-height:1.4!important;margin:4px 0!important;}
 body .tim-content .tim-property-media .tim-media-action {font-size:15px!important;padding:7px 10px!important;}
 body .tim-content .tim-property-media>:not(.tim-media-feature):not(.tim-media-grid) {grid-column:1/-1!important;}
 body .tim-content .tim-property-media:has(> .tim-media-feature>video) {grid-template-columns:repeat(2,minmax(0,1fr))!important;}
 body .tim-content .tim-property-media:has(> .tim-media-feature>video)>.tim-media-feature {grid-column:1/-1!important;}
 @media(max-width:700px){body .tim-content .tim-property-media,body .tim-content .tim-property-media:has(> .tim-media-feature>video) {grid-template-columns:minmax(0,1fr)!important;}}
}


/* Alignement de la taille des textes secondaires et de navigation sur tout le site. */
@layer timUniformReadability {
 body .tim-content :is(.breadcrumb,.tim-breadcrumb,.ad-meta,.kicker,.seller-location,.seller-hint,.tim-rating-line,.dealer-overview .action,.tim-pro-eyebrow) {font-size:var(--tim-small)!important;line-height:1.45!important;overflow-wrap:anywhere}
 body .tim-content :is(.tim-universal-identity,.tim-pro-yellow-card,.tim-agency-showcase) :is(p,a,button,label):not(:is([class*="price"],[class*="prix"],[data-price-display],[class*="icon"],[class*="close"],[class*="arrow"])){font-size:var(--tim-label)!important;line-height:1.45!important}
 body .tim-content :is(.tim-universal-identity,.tim-pro-yellow-card) :is(h2,h3){line-height:1.35!important;overflow-wrap:anywhere}
}
`}</style>
    <ExactHomeHeader/>
    <header className="tim-header">
      <a className="tim-logo" href="/" aria-label="Accueil TOUT ICI ANNONCES"><TransparentHeaderLogo/></a>
      <div className="tim-header-search-wrap" style={{display:"contents"}}><GlobalSearch/></div>
      <nav className="tim-premium-home-nav" aria-label="Navigation accueil"><div className="tim-premium-nav-center"><a href="/"><svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2 1 11h3v10h6v-7h4v7h6V11h3Z"/></svg>Accueil</a><details><summary><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m12 2 10 5-10 5L2 7l10-5ZM2 12l10 5 10-5M2 17l10 5 10-5"/></svg>Catégories</summary><div><a href="/immobilier">Immobilier</a>
      <a href="/automobile">Véhicules</a>
      <a href="/emploi">Emploi</a>
      <a href="/materiel-pro">Matériel pro</a>
      <a href="/vacances-loisirs">Voyages &amp; Séjours</a>
      <a href="/maison-jardin">Maison, Bricolage &amp; Jardin</a>
      <a href="/telephones">High-Tech &amp; Électro</a>
      <a href="/loisirs-culture">Loisirs &amp; Culture</a>
      <a href="/mode-famille">Mode & Famille</a>
      <a href="/autres">Autres et bons plans</a>
    </div></details></div><div className="tim-premium-nav-right"><a href="/compte"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="7" r="4"/><path d="M3 22v-2a9 9 0 0 1 18 0v2Z"/></svg>Mon compte</a><a className="tim-premium-post" href="/deposer">＋ Déposer une annonce</a></div></nav>

      <nav className="tim-header-links" aria-label="Espace utilisateur">
        <div className="tim-account-nav">
          <div className="tim-account-nav-top">
            <a href="/compte">♙ Mon compte</a>
            <a href="/favoris">♡ Mes favoris</a>
          </div>
          <a className="tim-trust-link" href="/paiement-confiance">🔒 Paiement Confiance</a>
        </div>
        <a className="tim-post" href="/deposer">＋ Déposer une annonce gratuitement</a>
      </nav>
    </header>
    <nav className="tim-navbar" aria-label="Navigation principale">
      <a href="/" className="tim-home-icon" aria-label="Accueil" title="Accueil"><svg width="23" height="23" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true" focusable="false"><path d="M12 2.5 1.5 11h3v10h5.3v-6.5h4.4V21h5.3V11h3L12 2.5Z"/></svg></a>
      <a href="/immobilier">Immobilier</a>
      <a href="/automobile">Véhicules</a>
      <a href="/emploi">Emploi</a>
      <a href="/materiel-pro">Matériel pro</a>
      <a href="/vacances-loisirs">Voyages &amp; Séjours</a>
      <a href="/maison-jardin">Maison, Bricolage &amp; Jardin</a>
      <a href="/telephones">High-Tech &amp; Électro</a>
      <a href="/loisirs-culture">Loisirs &amp; Culture</a>
      <a href="/mode-famille">Mode & Famille</a>
      <a href="/autres">Autres et bons plans</a>
    </nav>
    <SiteBenefits/>
    <CollapsibleSiteShell>

      {children}
    </CollapsibleSiteShell>
    <PublicationFooter/>
    <MiaChat/>
    <AudienceMeasurement/>
  </body></html>
}
