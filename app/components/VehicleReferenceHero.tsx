import GlobalSearch from "./GlobalSearch";
function VehicleArt({mobile=false}:{mobile?:boolean}){
 const height=mobile?592:775;
 const id=mobile?"tim-title-mobile":"tim-title-desktop";
 return <svg className={mobile?"tim-auto-visual-mobile":"tim-auto-visual-desktop"} width="1587" height={height} viewBox={`0 0 1587 ${height}`} role="img" aria-label="Automobiles & Véhicules — concession et véhicules" preserveAspectRatio="xMidYMid meet"><defs><filter id={id+"-blur"}><feGaussianBlur stdDeviation="3"/></filter><mask id={id} maskUnits="userSpaceOnUse" x="335" y="88" width="805" height="80"><rect x="341" y="94" width="793" height="68" fill="white" filter={`url(#${id}-blur)`}/></mask></defs><image href="/accueil-valide/vehicules-reference-17dec.webp" width="1587" height="775"/><image href="/accueil-valide/vehicules-titre-pluriel.webp" x="335" y="88" width="805" height="80" mask={`url(#${id})`}/></svg>;
}
export default function VehicleReferenceHero(){
 return <header className="tim-auto-reference-hero" aria-label="Automobiles & Véhicules"><style>{` .auto-home .tim-auto-reference-hero{position:relative;width:100%;margin:0 auto 0;border-radius:12px 12px 0 0;overflow:hidden;background:#d5e9f4}
 .auto-home .tim-auto-reference-hero>svg{display:block;width:100%;height:auto;aspect-ratio:1587/592}
 .auto-home .tim-premium-search{position:relative;z-index:3;background:#082c68;color:white;border-radius:20px;padding:20px 24px 24px;margin:0 0 16px;box-sizing:border-box;width:100%;max-width:100%}
 .auto-home .tim-premium-search h2{color:white;font-size:clamp(23px,3vw,40px);font-weight:850;font-style:italic;display:flex;align-items:center;justify-content:center;gap:22px;margin:0 0 18px;text-align:center}
 .auto-home .tim-premium-search h2 span{width:clamp(20px,12vw,200px);height:4px;background:#ffcf06;border-radius:4px;flex-shrink:0}
 .auto-home .tim-premium-search form{display:grid;grid-template-columns:1.35fr 1fr 1.15fr auto;gap:clamp(12px,1.6vw,26px)}
 .auto-home .tim-premium-search input,.auto-home .tim-premium-search select,.auto-home .tim-premium-search button{min-width:0;min-height:54px;font:700 clamp(16px,1.3vw,20px) Arial,sans-serif;border:1px solid #d5e0ec;border-radius:12px;padding:12px;color:#09285a;background:#fff}
 .auto-home .tim-premium-keyword{display:flex;min-width:0;background:#fff;border-radius:12px;overflow:hidden}
 .auto-home .tim-premium-keyword input{flex:1;width:0;border:0!important;padding-left:4px}
 .auto-home .tim-premium-keyword button{border:0!important;cursor:pointer;padding:8px 12px;width:auto}
 .auto-home .tim-premium-field{display:flex;align-items:center;gap:6px;min-width:0;background:#fff;color:#09285a;border-radius:12px;padding-left:12px}
 .auto-home .tim-premium-field>svg{flex-shrink:0}
 .auto-home .tim-premium-field input,.auto-home .tim-premium-field select{flex:1;width:0;border:0;padding-left:3px;background:transparent}
 .auto-home .tim-premium-search .tim-premium-submit{display:flex;align-items:center;justify-content:center;gap:10px;background:#ffcf06;color:#09285a;font-weight:850;cursor:pointer;border:0;padding:12px 23px}
 .auto-home .tim-premium-search p{color:white;margin:10px 0 0}
 .auto-home .tim-premium-field>svg,.auto-home .tim-premium-mic>svg{color:#e8ae00}
 .auto-home .tim-premium-search .tim-premium-mic[aria-pressed=true]{background:#b91c1c!important}
 .auto-home .tim-premium-search .tim-premium-mic[aria-pressed=true]>svg{color:white}
 @media(max-width:900px){.auto-home .tim-premium-search form{grid-template-columns:1fr 1fr}}
 @media(max-width:560px){.auto-home .tim-premium-search{padding:14px 10px;margin:0 0 12px}.auto-home .tim-premium-search h2{gap:8px}.auto-home .tim-premium-search form{grid-template-columns:1fr}.auto-home .tim-premium-search h2 span{width:20px}}
 /* La recherche est superposée à son emplacement exact dans le visuel validé.
    Les champs restent de vrais contrôles accessibles et modifiables. */
 .auto-home .tim-auto-reference-hero{position:relative;overflow:visible;background:transparent;border-radius:12px;margin:0 0 16px}
 .auto-home .tim-auto-reference-hero>svg{display:block;width:100%;height:auto;border-radius:12px;overflow:hidden}
 .auto-home .tim-auto-reference-hero>.tim-auto-visual-desktop{aspect-ratio:1587/775}
 .auto-home .tim-auto-reference-hero>.tim-auto-visual-mobile{display:none;aspect-ratio:1587/592}
 .auto-home .tim-auto-reference-hero .tim-premium-search{background:#062c66;color:white}
 .auto-home .tim-auto-reference-hero .tim-premium-search .tim-premium-mic:not([aria-pressed=true]){background:white!important}
 .auto-home .tim-auto-reference-hero .tim-premium-field>svg,.auto-home .tim-auto-reference-hero .tim-premium-mic:not([aria-pressed=true])>svg{color:#09285a!important}
 @media(min-width:901px){
  html body #tim-category-shell .auto-home .tim-auto-reference-hero>.tim-premium-search{position:absolute;inset:76.38% 2.7% 1.45% 3.28%;width:auto;max-width:none;min-height:0;margin:0;box-sizing:border-box;padding:1.05cqw 1.65cqw 1.35cqw;border-radius:2cqw;display:flex;flex-direction:column;justify-content:space-between}
  html body #tim-category-shell .auto-home .tim-auto-reference-hero .tim-premium-search h2{font-size:3.15cqw!important;line-height:1.12!important;gap:3.2cqw;margin:0;text-align:center;white-space:nowrap;font-weight:850;font-style:italic}
  .auto-home .tim-auto-reference-hero .tim-premium-search h2 span{width:16cqw;height:.28cqw}
  .auto-home .tim-auto-reference-hero .tim-premium-search form{grid-template-columns:362fr 339fr 383fr 294fr;gap:1.15cqw;min-height:0;height:4.15cqw;flex-shrink:0}
  html body #tim-category-shell main.auto-home .tim-auto-reference-hero .tim-premium-search form :is(input,select,button){font-size:clamp(12px,1.50cqw,25px)!important;line-height:1.15!important;min-height:0;height:100%;box-sizing:border-box}
  .auto-home .tim-auto-reference-hero .tim-premium-keyword,.auto-home .tim-auto-reference-hero .tim-premium-field{border-radius:1cqw;min-height:0;box-sizing:border-box}
  .auto-home .tim-auto-reference-hero .tim-premium-keyword input,.auto-home .tim-auto-reference-hero .tim-premium-field input,.auto-home .tim-auto-reference-hero .tim-premium-field select{font-weight:500;padding:0 .4cqw}
  .auto-home .tim-auto-reference-hero .tim-premium-keyword input::placeholder,.auto-home .tim-auto-reference-hero .tim-premium-field input::placeholder{color:#454b55;opacity:1;font-weight:500}
  .auto-home .tim-auto-reference-hero .tim-premium-mic{min-width:3cqw!important;width:3cqw!important;min-height:0!important;height:100%!important;margin:0!important;padding:.3cqw!important}
  .auto-home .tim-auto-reference-hero .tim-premium-search form svg{width:2cqw;height:2cqw;flex-shrink:0}
  .auto-home .tim-auto-reference-hero .tim-premium-field{padding-left:1cqw;gap:.45cqw}
  .auto-home .tim-auto-reference-hero .tim-premium-submit{border-radius:1cqw;padding:0 .7cqw;gap:.6cqw}
  html body #tim-category-shell main.auto-home .tim-auto-reference-hero .tim-premium-search form button.tim-premium-submit{font-size:clamp(15px,1.8cqw,30px)!important}
  .auto-home .tim-auto-reference-hero .tim-premium-search p[role=status]{position:absolute;top:100%;left:0;right:0;margin:0;padding:8px 12px;background:#062c66;border-radius:0 0 10px 10px;z-index:5}
 }
 @media(max-width:900px){
  .auto-home .tim-auto-reference-hero>.tim-auto-visual-desktop{display:none}
  .auto-home .tim-auto-reference-hero>.tim-auto-visual-mobile{display:block}
  .auto-home .tim-auto-reference-hero>.tim-premium-search{position:relative;margin:-18px auto 0;width:94%;max-width:94%;padding:14px 12px 16px;border-radius:15px}
  .auto-home .tim-auto-reference-hero .tim-premium-search h2{font-size:clamp(20px,4vw,32px);gap:10px;line-height:1.2}
  .auto-home .tim-auto-reference-hero .tim-premium-search h2 span{width:clamp(12px,6vw,80px)}
 }

  
 .tim-auto-reference-hero{container-type:inline-size}
 .tim-auto-reference-hero .tim-premium-search{border:1px solid #d5e0ec}
 @media(min-width:901px){.tim-auto-reference-hero .tim-premium-field select{font-size:clamp(12px,1.45cqw,24px)!important}}
 `}</style><h1 style={{position:"absolute",width:1,height:1,overflow:"hidden",clipPath:"inset(50%)"}}>Automobiles &amp; Véhicules</h1><VehicleArt/><VehicleArt mobile/><GlobalSearch home initialCategory="automobile" initialCategoryLabel="Automobiles & Véhicules"/></header>
}
