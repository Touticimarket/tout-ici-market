"use client";
import type {ReactNode} from "react";
import {SlidersHorizontal,RotateCcw} from "lucide-react";
export type SelectedCriterion={label:string;value:string};
export default function VehicleResultsLayout({children,criteria,onReset,filters,onRemove}:{children:ReactNode;filters?:ReactNode;criteria:SelectedCriterion[];onReset:()=>void;onRemove?:(label:string)=>void}){
 function showFilters(advanced=false){
  const target=document.getElementById(advanced?"tim-vehicle-more-filters":"tim-vehicle-search");
  if(target instanceof HTMLDetailsElement)target.open=true;
  target?.scrollIntoView({behavior:"smooth",block:"start"});
  if(advanced)target?.querySelector("summary")?.focus({preventScroll:true});
  else target?.querySelector<HTMLElement>("input,select,button")?.focus({preventScroll:true});
 }
 return <div className={"tim-vehicle-results-frame"+(filters?" cars-filter-layout":"")}>
 <style>{`
 html body #tim-category-shell .tim-vehicle-results-frame{display:grid!important;grid-template-columns:245px minmax(0,1fr)!important;align-items:start;gap:14px;width:100%;min-width:0}
 html body #tim-category-shell .tim-vehicle-results-frame>.tim-results-main{width:100%;min-width:0}
 html body #tim-category-shell .tim-vehicle-results-frame .tim-search-summary{min-width:0;background:#fff;border:1px solid #d5e0ed;border-radius:12px;padding:12px;color:#09285a}
 html body #tim-category-shell .tim-search-summary h2{font-size:19px;font-weight:850;margin:0 0 12px;line-height:1.3}
 html body #tim-category-shell .tim-search-summary dl{margin:0 0 12px}
 html body #tim-category-shell .tim-search-summary dl>div{border-bottom:1px solid #e6edf5;padding:7px 0;overflow-wrap:anywhere}
 html body #tim-category-shell .tim-search-summary dt{font-size:14px;font-weight:700;color:#09285a}
 html body #tim-category-shell .tim-search-summary dd{font-size:15px;font-weight:800;margin:3px 0 0}
 html body #tim-category-shell .tim-search-summary p{font-size:13px;color:#52637d;line-height:1.45}
 html body #tim-category-shell .tim-search-summary button{display:flex;align-items:center;justify-content:center;gap:6px;min-height:40px;width:100%;margin:7px 0 0;padding:8px 6px;border:1px solid #c7d5e7;border-radius:8px;background:#fff;color:#09285a;font:700 13px Arial,Helvetica,sans-serif;cursor:pointer}
 html body #tim-category-shell .tim-search-summary .tim-more-filter{background:#ffdb00;border-color:#ffdb00}
 html body #tim-category-shell .tim-results-main .vs-content{margin:0!important;padding:14px!important}
 html body #tim-category-shell .tim-results-main .vs-grid:not(.vs-list){grid-template-columns:repeat(2,minmax(0,1fr))!important}
 html body #tim-category-shell .tim-results-main .vs-grid.vs-list{grid-template-columns:1fr!important}
 html body #tim-category-shell .tim-results-main .vs-list .vs-card{grid-template-columns:minmax(155px,36%) minmax(0,1fr)}
 html body #tim-category-shell .tim-results-main .cars-ads:not(.cars-list-mode){grid-template-columns:repeat(2,minmax(0,1fr))!important}
 html body #tim-category-shell .tim-results-main .cars-ads.cars-list-mode{grid-template-columns:minmax(0,1fr)!important}
 html body #tim-category-shell .tim-results-main .tim-legacy-list{grid-template-columns:minmax(0,1fr)!important}
 html body #tim-category-shell .tim-results-main .tim-legacy-list article{display:grid;grid-template-columns:minmax(150px,34%) minmax(0,1fr);gap:8px 14px;align-items:start}
 html body #tim-category-shell .tim-results-main .tim-legacy-list article>img,html body #tim-category-shell .tim-results-main .tim-legacy-list article>.placeholder-photo{grid-row:1/span 5;height:auto!important;aspect-ratio:16/10;object-fit:contain!important}
 html body #tim-category-shell .tim-results-main .tim-legacy-list article>h3{margin:0}
 @media(max-width:850px){html body #tim-category-shell .tim-vehicle-results-frame{grid-template-columns:1fr!important}}
 @media(max-width:540px){html body #tim-category-shell .tim-results-main .vs-grid:not(.vs-list),html body #tim-category-shell .tim-results-main .cars-ads:not(.cars-list-mode){grid-template-columns:1fr!important}html body #tim-category-shell .tim-results-main .vs-list .vs-card,html body #tim-category-shell .tim-results-main .tim-legacy-list article{grid-template-columns:1fr!important}html body #tim-category-shell .tim-results-main .tim-legacy-list article>img,html body #tim-category-shell .tim-results-main .tim-legacy-list article>.placeholder-photo{grid-row:auto}}
 
@media(max-width:760px){html body #tim-category-shell .tim-results-main{min-width:0!important;width:100%!important}html body #tim-category-shell .tim-results-main .vs-content{padding:10px!important}html body #tim-category-shell .tim-results-main .vs-grid,html body #tim-category-shell .tim-results-main .cars-ads{grid-template-columns:1fr!important}html body #tim-category-shell .tim-results-main .vs-list .vs-card,html body #tim-category-shell .tim-results-main .cars-ad-card{min-width:0!important;grid-template-columns:1fr!important}html body #tim-category-shell .tim-results-main .vs-photo img,html body #tim-category-shell .tim-results-main .cars-photo-frame img{object-fit:contain!important;object-position:center!important}html body #tim-category-shell .tim-results-main .vs-toolbar,html body #tim-category-shell .tim-results-main .vs-tools{flex-wrap:wrap!important;gap:8px}html body #tim-category-shell .tim-search-summary button{min-height:44px;font-size:15px!important}}

 html body #tim-category-shell .cars-filter-layout .cars-filter-panel{min-width:0}
 html body #tim-category-shell .tim-model-finish{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:start;gap:8px}
 html body #tim-category-shell .tim-model-finish>label{display:grid;gap:6px;min-width:0}
 html body #tim-category-shell .tim-model-finish input,html body #tim-category-shell .tim-model-finish select{width:100%;min-width:0;box-sizing:border-box}
 html body #tim-category-shell .cars-filter-panel .tim-advanced-groups>details>.vs-advanced-body{grid-template-columns:minmax(0,1fr)!important}
 html body #tim-category-shell .cars-filter-panel>summary{cursor:pointer;background:#09285a;color:white;font-weight:750;padding:12px 16px;border-radius:10px}
 html body #tim-category-shell .cars-filter-panel .tim-quick-grid,
 html body #tim-category-shell .cars-filter-panel .tim-advanced-groups,
 html body #tim-category-shell .cars-filter-panel .tim-advanced-groups>details>.filters{grid-template-columns:minmax(0,1fr)!important}
 html body #tim-category-shell .cars-filter-panel .tim-vehicle-quick{padding:14px!important;margin:6px 0 0!important}
 html body #tim-category-shell .cars-filter-panel .tim-quick-actions{display:grid!important;grid-template-columns:minmax(0,1fr)!important}
 html body #tim-category-shell .cars-filter-panel .tim-quick-actions button{width:100%;min-width:0!important}
 html body #tim-category-shell .cars-filter-panel>summary{font-size:17px!important;font-weight:850!important}
 html body #tim-category-shell .cars-filter-panel .tim-more-filter-link{font-size:16px!important;font-weight:800!important}
 html body #tim-category-shell .cars-filter-panel .tim-vehicle-quick label,html body #tim-category-shell .cars-filter-panel .tim-vehicle-quick .vs-filter label{font-size:16px!important;font-weight:800!important;color:#09285a!important}
 html body #tim-category-shell .cars-filter-panel .tim-vehicle-quick input:not([type=checkbox]),html body #tim-category-shell .cars-filter-panel .tim-vehicle-quick select{font-size:15px!important;font-weight:600!important}
 html body #tim-category-shell .cars-filter-panel .tim-advanced-groups>details>summary{font-size:16px!important;font-weight:800!important}
 @media(min-width:851px){
   html body #tim-category-shell .tim-vehicle-results-frame.cars-filter-layout{grid-template-columns:clamp(305px,27vw,370px) minmax(0,1fr)!important;gap:18px}
   html body #tim-category-shell .cars-filter-panel{position:sticky;top:10px;max-height:calc(100dvh - 20px);overflow-y:auto;scrollbar-gutter:stable}
 }
`}</style><style>{`.tim-active-criteria{background:white;border:1px solid #d5e0ed;border-radius:12px;padding:14px;margin-bottom:12px;color:#09285a}.tim-active-criteria>div{display:flex;flex-wrap:wrap;gap:7px;margin:9px 0}.tim-active-criteria button{font:700 15px Arial,sans-serif;color:#09285a;background:#edf2f9;border:1px solid #d5e0ed;border-radius:7px;padding:8px 10px;cursor:pointer;text-align:left}.tim-active-criteria button span{font-size:19px;margin-left:5px}.tim-active-criteria .tim-clear-criteria{background:none;border:0;text-decoration:underline;padding:4px 0}.tim-more-filter-link{display:flex;align-items:center;justify-content:center;gap:7px;width:100%;margin:8px 0;padding:10px;background:#ffdb00;color:#09285a;border:1px solid #ffdb00;border-radius:8px;font-weight:800;cursor:pointer}`}</style>
 {filters?<details open className="cars-filter-panel tim-filter-surface"><summary className="tim-filter-title">Recherche rapide</summary><button type="button" className="tim-more-filter-link" onClick={()=>showFilters(true)}><SlidersHorizontal size={17}/> Plus de filtres</button>{filters}</details>:<aside className="tim-search-summary tim-filter-surface" aria-label="Recherche rapide"><h2 className="tim-filter-title">Recherche rapide</h2>{criteria.length?<dl>{criteria.map((c,i)=><div key={c.label+":"+i}><dt>{c.label}</dt><dd>{c.value}</dd></div>)}</dl>:<p>Tous les véhicules de cette catégorie, sans filtre supplémentaire.</p>}<button type="button" onClick={()=>showFilters()}>Modifier ma recherche</button><button type="button" className="tim-more-filter" onClick={()=>showFilters(true)}><SlidersHorizontal size={17}/> Plus de filtres</button><button type="button" onClick={onReset}><RotateCcw size={15}/> Réinitialiser</button></aside>}
 <div className="tim-results-main">{onRemove&&criteria.length>0&&<section className="tim-active-criteria" aria-label="Critères actifs"><strong>Votre recherche</strong><div>{criteria.map((c,i)=><button type="button" key={c.label+":"+i} onClick={()=>onRemove(c.label)} aria-label={"Retirer "+c.label}>{c.label} : {c.value} <span aria-hidden="true">×</span></button>)}</div><button className="tim-clear-criteria" type="button" onClick={onReset}>Réinitialiser les filtres</button></section>}{children}</div></div>;
}