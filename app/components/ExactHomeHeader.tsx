"use client";
import {usePathname} from "next/navigation";
import {useAccueilReference,ExactCrop} from "./AccueilReference";
const links=[["Immobilier","/immobilier"],["Véhicules","/automobile"],["Emploi","/emploi"],["Matériel pro","/materiel-pro"],["Voyages & Séjours","/vacances-loisirs"],["Maison, Bricolage & Jardin","/maison-jardin"],["High-Tech & Électro","/telephones"],["Loisirs & Culture","/loisirs-culture"],["Mode & Famille","/mode-famille"],["Bons plans","/bon-plan"],["Autres","/autres"]];
export default function ExactHomeHeader(){
const pathname=usePathname(),ready=useAccueilReference();
if(pathname!=="/"||!ready)return null;
return <header id="tim-exact-header"><style>{`
#tim-exact-header{display:none}
@media(min-width:1000px){
body:has(#tim-exact-header) header.tim-header{display:none!important}

#tim-exact-header{display:block;position:relative;width:100%;z-index:100;background:#ffd000}
#tim-exact-header .tim-header-inner{position:relative;width:calc(min(100%, 1600px) - 2 * clamp(8px,1.5vw,24px));margin:0 auto}
#tim-exact-header .tim-header-frame{position:relative;aspect-ratio:1648/124;width:100%}
#tim-exact-header .tim-header-logo{position:absolute;left:0;top:50%;width:17%;transform:translateY(-50%)}
#tim-exact-header .tim-header-deposit{position:absolute;right:0;top:50%;width:20.5%;transform:translateY(-50%)}
#tim-exact-header .tim-header-separator{position:absolute;left:23.5%;top:19%;height:62%;width:1px;background:#09285a55}
#tim-exact-header .tim-white-label{position:absolute;pointer-events:none;display:block;overflow:hidden}
#tim-exact-header .tim-white-label svg{display:block;width:100%;height:100%}
#tim-exact-header .tim-menu-clean{position:absolute;top:15%;height:70%;display:flex;align-items:center;justify-content:center;pointer-events:none;background:#ffd000}
#tim-exact-header .tim-menu-clean-inner{display:flex;align-items:center;justify-content:center;gap:clamp(7px,.65vw,11px);font-size:clamp(19px,1.45vw,25px);font-weight:850;white-space:nowrap;color:white;text-shadow:0 1px 2px #09285a44}
#tim-exact-header .tim-menu-clean-inner svg{width:clamp(24px,1.8vw,31px);height:clamp(24px,1.8vw,31px);flex-shrink:0}
#tim-exact-header .tim-header-hit{position:absolute;display:block;top:0;height:100%;border-radius:8px;cursor:pointer}
#tim-exact-header .tim-header-hit:focus-visible,#tim-exact-header summary:focus-visible{outline:3px solid #082c68;outline-offset:-3px}
#tim-exact-header details{position:absolute;left:42%;top:0;width:17%;height:100%}
#tim-exact-header summary{display:block;width:100%;height:100%;cursor:pointer;list-style:none}
#tim-exact-header summary::-webkit-details-marker{display:none}
#tim-exact-header .tim-exact-menu{position:absolute;top:100%;left:0;width: min(540px,50vw);display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;background:white;padding:14px;border:1px solid #d5e0ec;border-top:4px solid #ffcf06;border-radius:12px;box-shadow:0 10px 24px #09285a33}
#tim-exact-header .tim-exact-menu a{display:block;padding:13px;font-size:18px;font-weight:800;color:#09285a;background:#f4f7fc;border-radius:8px;text-decoration:none}
#tim-exact-header .tim-exact-menu a:hover{background:#ffefb0}
}
`}</style><div className="tim-header-inner"><div className="tim-header-frame"><div className="tim-header-logo"><ExactCrop crop={[52,0,305,122]} alt="Tout Ici Annonces"/></div><span className="tim-header-separator" aria-hidden="true"/><div className="tim-header-deposit"><ExactCrop crop={[1280,0,368,124]} alt="Déposer une annonce"/></div></div>{[{x:455,w:215,label:"Accueil",icon:"home"},{x:690,w:285,label:"Catégories",icon:"books"},{x:990,w:290,label:"Mon compte",icon:"user"}].map(({x,w,label,icon})=><span className="tim-menu-clean" key={label} style={{left:x/1648*100+"%",width:w/1648*100+"%"}}><span className="tim-menu-clean-inner"><svg viewBox="0 0 24 24" fill="none" stroke="#09285a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icon==="home"?<path fill="#09285a" stroke="none" d="M12 2 1 11h3v10h6v-7h4v7h6V11h3Z"/>:icon==="books"?<><path d="M3 4h5v16H3zM10 4h5v16h-5zM17 5l4-1 3 15-4 1z"/></>:<><circle cx="12" cy="7" r="4"/><path d="M3 22v-2a9 9 0 0 1 18 0v2Z"/></>}</svg>{label}{icon==="books"&&<span style={{color:"#09285a",fontSize:"0.65em"}}>⌄</span>}</span></span>)}<a className="tim-header-hit" href="/" aria-label="Tout Ici Annonces" style={{left:"0%",width:"20%"}}/><a className="tim-header-hit" href="/" aria-label="Accueil" style={{left:"28%",width:"12%"}}/><details><summary aria-label="Catégories"/><nav className="tim-exact-menu" aria-label="Catégories">{links.map(([label,href])=><a href={href} key={href}>{label}</a>)}</nav></details><a className="tim-header-hit" href="/compte" aria-label="Mon compte" style={{left:"60%",width:"17%"}}/><a className="tim-header-hit" href="/deposer" aria-label="Déposer une annonce" style={{left:"79.5%",width:"20.5%"}}/></div></header>;
}
