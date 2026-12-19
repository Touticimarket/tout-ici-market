import type {CSSProperties} from "react";
import GlobalSearch from "./GlobalSearch";

// Visuels de référence fournis par le propriétaire. Les fichiers restent intacts.
const banners:Record<string,{label:string;asset:string;w:number;h:number;top:number;left:number;right:number;bottom:number}>={
  "tv-telephonie-informatique": {
    "label": "High-Tech & Électro",
    "asset": "/accueil-valide/high-tech-reference-17dec.webp",
    "w": 1601,
    "h": 777,
    "top": 588,
    "left": 49,
    "right": 1554,
    "bottom": 762
  },
  "loisirs-culture": {
    "label": "Loisirs & Culture",
    "asset": "/accueil-valide/loisirs-v2-reference-17dec.webp",
    "w": 1794,
    "h": 877,
    "top": 648,
    "left": 58,
    "right": 1734,
    "bottom": 849
  },
  "loisirs-voyages": {
    "label": "Voyages & Séjours",
    "asset": "/accueil-valide/voyages-sejours-reference-17dec.webp",
    "w": 1597,
    "h": 781,
    "top": 591,
    "left": 54,
    "right": 1547,
    "bottom": 768
  },
  "mode-famille": {
    "label": "Mode & Famille",
    "asset": "/accueil-valide/mode-famille-reference-17dec.webp",
    "w": 1597,
    "h": 787,
    "top": 595,
    "left": 43,
    "right": 1554,
    "bottom": 769
  },
  "materiel-pro": {
    "label": "Matériel Pro",
    "asset": "/accueil-valide/materiel-pro-reference-17dec.webp",
    "w": 1596,
    "h": 780,
    "top": 589,
    "left": 47,
    "right": 1550,
    "bottom": 766
  },
  "maison-bricolage-jardin": {
    "label": "Maison & Bricolage",
    "asset": "/accueil-valide/maison-bricolage-reference-17dec.webp",
    "w": 1600,
    "h": 780,
    "top": 588,
    "left": 53,
    "right": 1549,
    "bottom": 765
  },
  "emploi-services": {
    "label": "Emploi",
    "asset": "/accueil-valide/emploi-reference-17dec.webp",
    "w": 1595,
    "h": 775,
    "top": 583,
    "left": 51,
    "right": 1545,
    "bottom": 759
  },
  "autres": {
    "label": "Autres et bons plans",
    "asset": "/autres-et-bons-plans-final.png.png",
    "w": 2112, "h": 704, "top": 501, "left": 34, "right": 2079, "bottom": 698
  },
  "bons-plans": {
    "label": "Bons plans",
    "asset": "/accueil-valide/bons-plans-reference-17dec.webp",
    "w": 1796,
    "h": 876,
    "top": 647,
    "left": 58,
    "right": 1737,
    "bottom": 847
  }
};
export function hasCategoryReference(slug:string){return Object.prototype.hasOwnProperty.call(banners,slug)}
export default function CategoryReferenceHero({slug}:{slug:string}){
 const b=banners[slug];if(!b)return null;
 const pct=(n:number,d:number)=>(n/d*100).toFixed(4)+"%";
 const inset=[pct(b.top,b.h),pct(b.w-b.right,b.w),pct(b.h-b.bottom,b.h),pct(b.left,b.w)].join(" ");
 const heroStyle={"--tim-reference-search-inset":inset} as CSSProperties;
 return <header className="tim-category-reference-hero" style={heroStyle} aria-label={b.label}>
 <style>{`
 html body #tim-category-shell main.marketplace-category:has(>.tim-category-reference-hero){box-sizing:border-box!important;width:100%!important;max-width:100%!important;margin:0 auto!important;padding:0 0 28px!important}
 html body #tim-category-shell .tim-category-reference-hero{position:relative;container-type:inline-size;width:100%;max-width:100%;margin:0 0 16px;box-sizing:border-box;border-radius:12px;overflow:visible;background:transparent}
 .tim-category-reference-hero>svg{display:block;width:100%;height:auto;border-radius:12px;overflow:hidden}
 .tim-category-reference-hero>.tim-reference-mobile{display:none}
 .tim-category-reference-hero .tim-premium-search{position:relative;z-index:3;box-sizing:border-box;background:#062c66;color:white;border:1px solid #d5e0ec;border-radius:20px;padding:14px 12px 16px;width:94%;max-width:94%;margin:0 auto}
 .tim-category-reference-hero .tim-premium-search h2{color:white;display:flex;align-items:center;justify-content:center;text-align:center;gap:10px;font:850 italic clamp(18px,3vw,24px)/1.2 Arial,Helvetica,sans-serif;margin:0 0 10px}
 .tim-category-reference-hero .tim-premium-search h2 span{width:clamp(12px,6vw,80px);height:4px;background:#fef30e;border-radius:4px;flex-shrink:0}
 .tim-category-reference-hero .tim-premium-search form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
 .tim-category-reference-hero .tim-premium-search form :is(input,select,button){box-sizing:border-box;min-width:0;min-height:48px;color:#174e90;border:1px solid #d5e0ec;border-radius:12px;background:#fff;font:600 14px/1.15 Arial,Helvetica,sans-serif;padding:6px 9px}
 .tim-category-reference-hero .tim-premium-keyword{display:flex;min-width:0;align-items:stretch;background:#fff;border-radius:12px;overflow:hidden}
 .tim-category-reference-hero .tim-premium-keyword input{flex:1;width:0;border:0!important;padding-left:4px}
 .tim-category-reference-hero .tim-premium-field{display:flex;align-items:center;gap:6px;min-width:0;background:#fff;color:#174e90;border-radius:12px;padding-left:12px}
 .tim-category-reference-hero .tim-premium-field>svg,.tim-category-reference-hero .tim-premium-mic>svg{color:#174e90;flex-shrink:0}
 .tim-category-reference-hero .tim-premium-field input,.tim-category-reference-hero .tim-premium-field select{flex:1;width:0;border:0!important;padding-left:3px;background:transparent}
 .tim-category-reference-hero .tim-premium-mic:not([aria-pressed=true]){background:white!important;border:0!important}
 .tim-category-reference-hero .tim-premium-mic[aria-pressed=true]{background:#b91c1c!important}
 .tim-category-reference-hero .tim-premium-mic[aria-pressed=true]>svg{color:white}
 .tim-category-reference-hero .tim-premium-search .tim-premium-submit{display:flex;align-items:center;justify-content:center;gap:10px;background:#fef30e;color:#174e90;font-weight:850;cursor:pointer;border:0}
 .tim-category-reference-hero .tim-premium-search p{color:white;margin:8px 0 0}
 .tim-category-reference-hero .tim-premium-search form svg{width:24px;height:24px;flex-shrink:0}
 @media(min-width:901px){
  html body #tim-category-shell .tim-category-reference-hero>.tim-premium-search{position:absolute;inset:var(--tim-reference-search-inset);width:auto;max-width:none;min-height:0;margin:0;padding:1.05cqw 1.65cqw 1.35cqw;border-radius:2cqw;display:flex;flex-direction:column;justify-content:space-between}
  html:root body #tim-category-shell .tim-category-reference-hero .tim-premium-search h2{font-size:clamp(20px,2.1cqw,33px)!important;line-height:1.12!important;gap:3.2cqw;margin:0;text-align:center;white-space:nowrap;font-weight:850;font-style:italic}
  .tim-category-reference-hero .tim-premium-search h2 span{width:16cqw;height:.28cqw}
  .tim-category-reference-hero .tim-premium-search form{grid-template-columns:362fr 339fr 383fr 294fr;gap:1.15cqw;min-height:0;height:4.15cqw;flex-shrink:0}
  html:root body #tim-category-shell .tim-category-reference-hero .tim-premium-search form :is(input,select,button){font-size:clamp(12px,1.18cqw,19px)!important;font-weight:600!important;line-height:1.15!important;min-height:0;height:100%}
  html:root body #tim-category-shell .tim-category-reference-hero .tim-premium-search form .tim-premium-submit{font-size:clamp(13px,1.28cqw,21px)!important;font-weight:850!important}
  .tim-category-reference-hero .tim-premium-keyword,.tim-category-reference-hero .tim-premium-field{border-radius:1cqw;min-height:0;box-sizing:border-box}
  .tim-category-reference-hero .tim-premium-keyword input,.tim-category-reference-hero .tim-premium-field input,.tim-category-reference-hero .tim-premium-field select{padding:0 .4cqw}
  .tim-category-reference-hero .tim-premium-keyword input::placeholder,.tim-category-reference-hero .tim-premium-field input::placeholder{color:#454b55;opacity:1;font-weight:500}
  .tim-category-reference-hero .tim-premium-mic{min-width:3cqw!important;width:3cqw!important;min-height:0!important;height:100%!important;margin:0!important;padding:.3cqw!important}
  .tim-category-reference-hero .tim-premium-search form svg{width:2cqw;height:2cqw}
  .tim-category-reference-hero .tim-premium-field{padding-left:1cqw;gap:.45cqw}
  .tim-category-reference-hero .tim-premium-submit{border-radius:1cqw;padding:0 .7cqw;gap:.6cqw}
  .tim-category-reference-hero .tim-premium-search p[role=status]{position:absolute;top:100%;left:0;right:0;margin:0;padding:8px 12px;background:#062c66;border-radius:0 0 10px 10px;z-index:5}
 }
 html:root body #tim-category-shell .tim-category-reference-hero>.tim-premium-search.tim-employment-search form{display:grid!important;grid-template-columns:minmax(0,1.35fr) repeat(3,minmax(0,1fr)) minmax(0,.85fr)!important;grid-auto-rows:minmax(44px,auto)!important;height:auto!important;min-height:44px!important;gap:8px!important;align-items:stretch!important}
 html:root body #tim-category-shell .tim-category-reference-hero>.tim-employment-search form>*{grid-column:auto!important;min-height:44px!important;height:auto!important;min-width:0!important}
 html:root body #tim-category-shell .tim-category-reference-hero>.tim-employment-search form :is(input,select,button){min-height:44px!important;height:auto!important;line-height:1.2!important}
 html:root body #tim-category-shell .tim-category-reference-hero>.tim-employment-search .tim-premium-mic{min-height:44px!important}
 @media(max-width:900px){
 html:root body #tim-category-shell .tim-category-reference-hero>.tim-premium-search.tim-employment-search form{grid-template-columns:repeat(2,minmax(0,1fr))!important}
 html:root body #tim-category-shell .tim-category-reference-hero>.tim-employment-search form>.tim-premium-keyword,html:root body #tim-category-shell .tim-category-reference-hero>.tim-employment-search form>.tim-premium-submit{grid-column:1 / -1!important}

  .tim-category-reference-hero>.tim-reference-desktop{display:none}
  .tim-category-reference-hero>.tim-reference-mobile{display:block}
  .tim-category-reference-hero>.tim-premium-search{position:relative;margin:-18px auto 0}
 }
 @media(max-width:560px){.tim-category-reference-hero .tim-premium-search form{grid-template-columns:1fr}.tim-category-reference-hero .tim-premium-search h2{gap:6px}.tim-category-reference-hero .tim-premium-search h2 span{width:18px}}
 `}</style>
 <svg className="tim-reference-desktop" preserveAspectRatio="xMidYMid slice" width={b.w} height={b.h} viewBox={`0 0 ${b.w} ${b.h}`} role="img" aria-label={b.label}><image href={b.asset} width={b.w} height={b.h}/></svg>
 <svg className="tim-reference-mobile" width={b.w} height={b.top} viewBox={`0 0 ${b.w} ${b.top}`} role="img" aria-label={b.label}><image href={b.asset} width={b.w} height={b.h}/></svg>
 <GlobalSearch home initialCategory={slug} initialCategoryLabel={b.label}/>
 </header>;
}
