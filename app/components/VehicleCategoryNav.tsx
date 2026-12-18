"use client";
import {usePathname} from "next/navigation";
import {ChevronDown,Mic,Search} from "lucide-react";
import {useEffect,useRef,useState} from "react";
type Recognition={lang:string;interimResults:boolean;onresult:((e:{results:ArrayLike<ArrayLike<{transcript:string}>>})=>void)|null;onerror:((e:{error:string})=>void)|null;onend:(()=>void)|null;start:()=>void;stop:()=>void};
const vehicles=[["voitures","Automobile"],["motos","Motos & Scooters"],["caravaning","Caravaning & Camping-car"],["utilitaires","Utilitaires"],["camions","Camions"],["remorques","Remorques"],["velos","Vélos & Trottinettes"],["nautisme","Nautisme"],["autres-vehicules","Autres véhicules"]];
const equipment=[["equipement-auto","Équipement auto"],["equipement-caravaning","Équipement caravaning"],["equipement-nautisme","Équipement nautisme"],["equipement-velos","Équipements vélos"],["pneus-jantes","Pneus & Jantes"],["pieces-accessoires","Pièces & Accessoires auto"],["entretien-consommables","Entretien & Consommables"],["services-mecaniques","Services de réparation mécanique"]];
export default function VehicleCategoryNav({query,onQueryChange,onSearch}:{query?:string;onQueryChange?:(value:string)=>void;onSearch?:()=>void}={}){
 const pathname=usePathname()||"";
 const rawSlug=pathname.split("/")[2]||"";
 const isVehicleHome=rawSlug===""||rawSlug==="vehicules";
 const slug=rawSlug==="vans-amenages"?"caravaning":rawSlug;
 const current=[...vehicles,...equipment].some(x=>x[0]===slug)?slug:"";
 const [local,setLocal]=useState(""),[listening,setListening]=useState(false),[notice,setNotice]=useState("");
 const recognition=useRef<Recognition|null>(null);
 const value=query??local;
 const change=onQueryChange??setLocal;
 useEffect(()=>()=>{const r=recognition.current;if(r){r.onresult=null;r.onerror=null;r.onend=null;try{r.stop()}catch{}}},[]);
 function voice(){if(listening){recognition.current?.stop();return}const w=window as unknown as {SpeechRecognition?:new()=>Recognition;webkitSpeechRecognition?:new()=>Recognition};const C=w.SpeechRecognition||w.webkitSpeechRecognition;if(!C){setNotice("Recherche vocale indisponible sur ce navigateur. Utilisez le clavier.");return}try{const r=new C();recognition.current=r;r.lang="fr-FR";r.interimResults=false;r.onresult=e=>{change(Array.from(e.results).map(x=>x[0].transcript).join(" ").trim().slice(0,200));setNotice("Vérifiez votre texte puis cliquez sur Rechercher.")};r.onerror=e=>{setListening(false);setNotice(e.error==="not-allowed"?"Autorisez le microphone dans votre navigateur.":"Reconnaissance vocale indisponible. Réessayez ou écrivez votre recherche.")};r.onend=()=>setListening(false);r.start();setListening(true);setNotice("Écoute en cours…")}catch{setListening(false);setNotice("Microphone indisponible.")}}
 function submit(){if(onSearch){onSearch();return}const q=value.trim();if(rawSlug){window.location.assign("/automobile/"+rawSlug+"?q="+encodeURIComponent(q));return}window.location.assign("/recherche?categorie=automobile&q="+encodeURIComponent(q))}
 return <nav className="tim-vehicle-nav" aria-label="Navigation Automobiles et Véhicules">
 <style>{`
 .tim-vehicle-nav{box-sizing:border-box;display:flex;flex-direction:column;align-items:flex-start;gap:10px;width:100%;margin:0 0 14px;padding:12px 16px;background:#fff;border:1px solid #d5e0ed;border-radius:12px;color:#0b285a;box-shadow:0 2px 8px #1831520b;font-family:Arial,Helvetica,sans-serif}
 .tim-vehicle-nav *{box-sizing:border-box}
 .tim-vehicle-nav .tim-vehicle-picker{display:flex;align-items:center;flex-wrap:wrap;gap:10px;min-width:0;width:100%;max-width:none;flex:none;background:#082c68;padding:14px;border-radius:12px;box-sizing:border-box}
 .tim-vehicle-nav .tim-vehicle-label{display:flex;align-items:center;gap:8px;font-size:clamp(23px,2.2vw,30px);font-weight:900;white-space:normal;width:100%;color:#fef30e;padding:0}
 .tim-vehicle-nav .tim-vehicle-select{position:relative;min-width:180px;max-width:none;flex:1}
 .tim-vehicle-nav .tim-vehicle-select select{display:block;width:100%;min-height:44px;padding:10px 38px 10px 12px;border:1px solid #aebfd8;border-radius:9px;background:#f8fbff;color:#09285a;font:850 clamp(19px,1.8vw,24px) Arial,Helvetica,sans-serif;appearance:none;cursor:pointer;text-overflow:ellipsis}
 .tim-vehicle-nav .tim-vehicle-select>svg{position:absolute;right:12px;top:50%;transform:translateY(-50%);pointer-events:none}
 .tim-vehicle-nav .tim-vehicle-all{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:10px 18px;background:#fef30e;color:#09285a;border:1px solid #ebbd00;border-radius:9px;font-size:16px;font-weight:850;text-decoration:none;white-space:nowrap}
 .tim-vehicle-nav .tim-vehicle-all:hover{background:#ffe575}
 .tim-vehicle-nav .tim-vehicle-text-search{display:flex;flex:none;width:100%;max-width:740px;align-items:center;gap:7px;flex-wrap:wrap;margin:0;padding:0;background:transparent;border-radius:9px}
 .tim-vehicle-nav .tim-vehicle-text-search input{flex:1;min-width:100px;min-height:48px;padding:10px 12px;border:1px solid #aebfd8;border-radius:9px;color:#09285a;font:16px Arial,Helvetica,sans-serif;background:#edf5fc}
 .tim-vehicle-nav .tim-vehicle-text-search button{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:48px;border:1px solid #c9d8ec;border-radius:8px;padding:9px 14px;background:#eef4fc;color:#09285a;font-weight:800;cursor:pointer}
 .tim-vehicle-nav .tim-vehicle-text-search button[type=submit]{background:#174a86;color:white;border-color:#174a86}
 .tim-vehicle-nav .tim-vehicle-text-search button[aria-pressed=true]{background:#b91c1c;color:white}
 html body #tim-category-shell .tim-vehicle-nav form.tim-vehicle-text-search{display:grid!important;grid-template-columns:minmax(0,1fr) 56px max-content!important;align-items:center!important;gap:7px!important;width:100%!important;max-width:740px!important}
 html body #tim-category-shell .tim-vehicle-nav form.tim-vehicle-text-search>input{width:100%!important;min-width:0!important;min-height:54px!important;margin:0!important;font-size:17px!important}
 html body #tim-category-shell .tim-vehicle-nav form.tim-vehicle-text-search>button{width:auto!important;min-width:0!important;min-height:54px!important;margin:0!important;white-space:nowrap!important;font-size:17px!important;padding:10px 15px!important}
 html body #tim-category-shell .tim-vehicle-nav form.tim-vehicle-text-search>button[type=button]{width:56px!important;padding:8px!important}
 .tim-vehicle-nav .tim-vehicle-search-notice{grid-column:1/-1;margin:0;font-size:13px}
 @media(max-width:650px){html body #tim-category-shell .tim-vehicle-nav form.tim-vehicle-text-search{grid-template-columns:minmax(0,1fr) 44px max-content!important;gap:5px!important}html body #tim-category-shell .tim-vehicle-nav form.tim-vehicle-text-search>button{font-size:14px!important;padding:8px!important}html body #tim-category-shell .tim-vehicle-nav form.tim-vehicle-text-search>button[type=button]{width:44px!important}html body #tim-category-shell .tim-vehicle-nav form.tim-vehicle-text-search>input{font-size:16px!important}}
 html body #tim-category-shell .tim-vehicle-nav .tim-vehicle-select{max-width:none!important}
 html body #tim-category-shell .tim-vehicle-nav .tim-vehicle-select select{min-height:48px!important}
 @media(max-width:650px){.tim-vehicle-nav .tim-vehicle-text-search input{font-size:16px}.tim-vehicle-nav .tim-vehicle-text-search button{padding:9px 10px}}
 .tim-vehicle-nav :focus-visible{outline:2px solid #1c68b6;outline-offset:3px}
 @media(max-width:650px){.tim-vehicle-nav{padding:10px;gap:9px}.tim-vehicle-nav .tim-vehicle-picker{flex:none;gap:8px}.tim-vehicle-nav .tim-vehicle-label{white-space:normal;width:100%;font-size:23px}.tim-vehicle-nav .tim-vehicle-select{min-width:0;max-width:none;flex:1 1 100%}.tim-vehicle-nav .tim-vehicle-all{width:100%;white-space:normal}}
 `}</style>
 <div className="tim-vehicle-picker"><label className="tim-vehicle-label" htmlFor="tim-vehicle-choice">Choisissez votre sous-catégorie</label><div className="tim-vehicle-select"><select id="tim-vehicle-choice" value={current} onChange={e=>{window.location.assign(e.target.value?"/automobile/"+e.target.value:"/automobile")}}><option value="">Choisir une catégorie</option><optgroup label="Véhicules">{vehicles.map(([id,label])=><option key={id} value={id}>{label}</option>)}</optgroup><optgroup label="Équipements et services">{equipment.map(([id,label])=><option key={id} value={id}>{label}</option>)}</optgroup></select><ChevronDown size={20} aria-hidden="true"/></div></div>
 {!isVehicleHome&&<form className="tim-vehicle-text-search" role="search" aria-label="Recherche dans les véhicules" onSubmit={e=>{e.preventDefault();submit()}}>
 <input type="search" aria-label="Que recherchez-vous dans cette catégorie ?" placeholder="Écrivez ou parlez…" maxLength={200} value={value} onChange={e=>change(e.target.value)}/>
 <button type="button" onClick={voice} aria-pressed={listening} aria-label={listening?"Arrêter le microphone":"Dicter votre recherche"} title="Recherche vocale"><Mic size={18}/></button>
 <button type="submit"><Search size={16}/>Rechercher</button>
 {notice&&<p className="tim-vehicle-search-notice" role="status">{notice}</p>}
 </form>}
 </nav>;
}