"use client";
import type {ReactNode,FormEvent} from "react";
import {Search,RotateCcw} from "lucide-react";
export default function VehicleQuickSearch({children,onSearch,onReset,count,total,specimens=0,countStatus,notice,advanced,footer}:{children:ReactNode;onSearch:()=>void;onReset?:()=>void;count?:number|null;total?:number;specimens?:number;countStatus?:string;notice?:ReactNode;advanced?:ReactNode;footer?:ReactNode}){
 function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();onSearch();}
 return <section id="tim-vehicle-search" className="tim-vehicle-quick" aria-label="Recherche rapide">
 <style>{`
 html body .tim-vehicle-quick{box-sizing:border-box;position:relative;width:100%;margin:0 0 15px;padding:clamp(14px,1.5vw,22px);border:1px solid #dce5f1;border-radius:16px;background:#fff;box-shadow:0 3px 14px #15365f12;color:#09285a}
 html body .tim-vehicle-quick *{box-sizing:border-box}
 html body .tim-vehicle-quick h2{margin:0 0 14px!important;padding:0!important;color:#09285a!important;font:850 clamp(19px,1.65vw,25px)/1.2 Arial,Helvetica,sans-serif}
 html body .tim-vehicle-quick .tim-quick-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));align-items:start;gap:12px 16px}
 html body .tim-vehicle-quick .tim-quick-grid>label,html body .tim-vehicle-quick .tim-quick-field,html body .tim-vehicle-quick .vs-filter,html body .tim-vehicle-quick .vs-local{display:grid!important;grid-template-columns:1fr!important;gap:6px;min-width:0;margin:0!important;padding:0!important;border:0!important}
 html body .tim-vehicle-quick label{font-size:14px!important;font-weight:800;color:#09285a}
 html body .tim-vehicle-quick input:not([type=checkbox]),html body .tim-vehicle-quick select{width:100%;min-width:0;min-height:43px;padding:9px 10px;border:1px solid #bfcde0;border-radius:8px;background:#fff;color:#10294d;font:14px Arial,Helvetica,sans-serif}
 html body .tim-vehicle-quick .tim-quick-range,html body .tim-vehicle-quick .vs-range{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
 html body .tim-vehicle-quick .tim-quick-actions{display:flex;justify-content:center;align-items:center;gap:10px;flex-wrap:wrap;margin-top:15px}
 html body .tim-vehicle-quick .tim-quick-actions button{min-height:44px;padding:10px 24px;border:1px solid #c7d5e7;border-radius:9px;background:#fff;color:#09285a;font:800 15px Arial,Helvetica,sans-serif;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px}
 html body .tim-vehicle-quick .tim-quick-actions .tim-quick-submit{background:#ffcf06;border-color:#efbd00;min-width:215px}
 html body .tim-vehicle-quick .tim-quick-notice{margin:6px 0;color:#435675;font-size:13px}
 html body .tim-vehicle-quick .tim-quick-advanced{margin-top:16px;padding-top:13px;border-top:1px solid #dce5f1}
 html body .tim-vehicle-quick .tim-quick-advanced>summary{cursor:pointer;padding:12px 10px;border:1px solid #c9d8ec;border-radius:9px;background:#f7faff;color:#09285a;font-size:17px;font-weight:850;margin:0 0 10px}
 html body .tim-vehicle-quick .tim-advanced-groups{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:start;gap:8px}
 html body .tim-vehicle-quick .tim-advanced-groups>details{min-width:0;margin:0!important;border:1px solid #c9d8ec!important;border-radius:9px!important;background:#fff!important}
 html body .tim-vehicle-quick .tim-advanced-groups>details[open]{grid-column:1/-1}
 html body .tim-vehicle-quick .tim-advanced-groups>details>summary{cursor:pointer;min-height:44px;padding:12px!important;font-weight:800;font-size:14px!important;color:#12366d!important;background:#f7faff!important;border-radius:8px}
 html body .tim-vehicle-quick .tim-advanced-groups>details>.filters,html body .tim-vehicle-quick .tim-advanced-groups>details>.vs-advanced-body{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));align-items:start;gap:12px!important;padding:12px!important}
 html body .tim-vehicle-quick .tim-advanced-groups .filters>label{display:grid;gap:5px;min-width:0}
 html body .tim-vehicle-quick .tim-advanced-groups .tim-equip-picker{grid-column:1/-1}
 html body .tim-vehicle-quick .tim-quick-footer{display:flex;justify-content:center;margin-top:12px}
 @media(max-width:950px){html body .tim-vehicle-quick .tim-advanced-groups,html body .tim-vehicle-quick .tim-advanced-groups>details>.filters,html body .tim-vehicle-quick .tim-advanced-groups>details>.vs-advanced-body{grid-template-columns:repeat(2,minmax(0,1fr))}}
 @media(max-width:540px){html body .tim-vehicle-quick .tim-advanced-groups,html body .tim-vehicle-quick .tim-advanced-groups>details>.filters,html body .tim-vehicle-quick .tim-advanced-groups>details>.vs-advanced-body{grid-template-columns:1fr}}
 @media(max-width:950px){html body .tim-vehicle-quick .tim-quick-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
 @media(max-width:540px){html body .tim-vehicle-quick .tim-quick-grid{grid-template-columns:1fr}html body .tim-vehicle-quick .tim-quick-actions button{width:100%}}
 
@media(max-width:760px){html body .tim-vehicle-quick{padding:14px!important;border-radius:12px}html body .tim-vehicle-quick input:not([type=checkbox]),html body .tim-vehicle-quick select{font-size:16px!important;min-height:46px!important}html body .tim-vehicle-quick label{font-size:15px!important}html body .tim-vehicle-quick .tim-quick-actions button{min-height:48px;width:100%}html body .tim-vehicle-quick .tim-quick-actions .tim-quick-submit{min-width:0}}
`}</style>
 <h2>Recherche rapide</h2>
 {(total!==undefined||countStatus)&&<p role="status" aria-live="polite" aria-atomic="true" style={{margin:"0 0 16px",fontWeight:700}}>
   {countStatus || <>
     <strong style={{fontSize:"1.3em"}}>{count?.toLocaleString("fr-FR")} véhicule{count===1?"":"s"} restant{count===1?"":"s"}</strong> sur {total?.toLocaleString("fr-FR")} au départ
     {specimens>0&&<small style={{display:"block",fontWeight:400}}>Dont {specimens.toLocaleString("fr-FR")} spécimen{specimens===1?"":"s"} de démonstration</small>}
   </>}
 </p>}{notice&&<div className="tim-quick-notice" role="status">{notice}</div>}
 <form onSubmit={submit}><div className="tim-quick-grid">{children}</div>{advanced&&<details id="tim-vehicle-more-filters" className="tim-quick-advanced"><summary>Plus de filtres — Affiner votre recherche</summary><div className="tim-advanced-groups">{advanced}</div></details>}<div className="tim-quick-actions"><button type="submit" className="tim-quick-submit"><Search size={19}/> Rechercher{typeof count==="number"?" ("+count.toLocaleString("fr-FR")+")":""}</button>{onReset&&<button type="button" onClick={onReset}><RotateCcw size={17}/> Réinitialiser</button>}</div></form>{footer&&<div className="tim-quick-footer">{footer}</div>}</section>;
}