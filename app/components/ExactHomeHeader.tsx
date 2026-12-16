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
#tim-exact-header .tim-header-inner{position:relative;width:94%;margin:0 auto}
#tim-exact-header .tim-white-label{position:absolute;pointer-events:none;display:block;overflow:hidden}
#tim-exact-header .tim-white-label svg{display:block;width:100%;height:100%}
#tim-exact-header .tim-header-hit{position:absolute;display:block;top:0;height:100%;border-radius:8px;cursor:pointer}
#tim-exact-header .tim-header-hit:focus-visible,#tim-exact-header summary:focus-visible{outline:3px solid #082c68;outline-offset:-3px}
#tim-exact-header details{position:absolute;left:42%;top:0;width:17%;height:100%}
#tim-exact-header summary{display:block;width:100%;height:100%;cursor:pointer;list-style:none}
#tim-exact-header summary::-webkit-details-marker{display:none}
#tim-exact-header .tim-exact-menu{position:absolute;top:100%;left:0;width: min(540px,50vw);display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;background:white;padding:14px;border:1px solid #d5e0ec;border-top:4px solid #ffcf06;border-radius:12px;box-shadow:0 10px 24px #09285a33}
#tim-exact-header .tim-exact-menu a{display:block;padding:13px;font-size:18px;font-weight:800;color:#09285a;background:#f4f7fc;border-radius:8px;text-decoration:none}
#tim-exact-header .tim-exact-menu a:hover{background:#ffefb0}
}
`}</style><div className="tim-header-inner"><ExactCrop crop={[0,0,1648,124]} alt="Tout Ici Annonces"/>{[[532,29,116,43],[765,29,166,43],[1070,29,166,43]].map(([x,y,w,h],i)=><span className="tim-white-label" key={i} style={{left:x/1648*100+"%",top:y/124*100+"%",width:w/1648*100+"%",height:h/124*100+"%"}}><svg viewBox={x+" "+y+" "+w+" "+h} aria-hidden="true"><defs><filter id={"tim-white-text-"+i} colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -4 0 0 0 3"/><feComposite in2="SourceAlpha" operator="in"/></filter></defs><image href="/accueil-valide/ACCUEIL%20OK%202.png" width="1648" height="928" preserveAspectRatio="none" filter={"url(#tim-white-text-"+i+")"}/></svg></span>)}<a className="tim-header-hit" href="/" aria-label="Tout Ici Annonces" style={{left:"2%",width:"22%"}}/><a className="tim-header-hit" href="/" aria-label="Accueil" style={{left:"28%",width:"12%"}}/><details><summary aria-label="Catégories"/><nav className="tim-exact-menu" aria-label="Catégories">{links.map(([label,href])=><a href={href} key={href}>{label}</a>)}</nav></details><a className="tim-header-hit" href="/compte" aria-label="Mon compte" style={{left:"60%",width:"17%"}}/><a className="tim-header-hit" href="/deposer" aria-label="Déposer une annonce" style={{left:"78%",width:"21%"}}/></div></header>;
}
