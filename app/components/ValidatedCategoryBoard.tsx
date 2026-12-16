"use client";
import {useState,type ReactNode} from "react";
const W=1092,H=232;
const tiles=[
["Immobilier","/immobilier",29,10,208,100],
["Véhicules","/automobile",249,10,199,100],
["Emploi","/emploi",461,10,190,100],
["Matériel pro","/materiel-pro",662,10,198,100],
["Voyage & Séjour","/vacances-loisirs",873,10,207,100],
["Maison, Bricolage & Jardin","/maison-jardin",29,122,175,84],
["High-Tech & Électro","/telephones",215,122,166,84],
["Loisirs & Culture","/loisirs-culture",392,122,162,84],
["Mode & Famille","/mode-famille",565,122,161,84],
["Bons plans","/bon-plan",737,122,167,84],
["Autres","/autres",915,122,164,84],
] as const;
export default function ValidatedCategoryBoard({children}:{children:ReactNode}){
const [loaded,setLoaded]=useState(false),[failed,setFailed]=useState(false);
return <><style>{`
#tim-exact-category-board{position:relative;width:100%;margin:0 0 24px;aspect-ratio:1092/232}
#tim-exact-category-board>img{display:block;width:100%;height:auto;max-height:none;object-fit:contain}
#tim-exact-category-board>a{position:absolute;display:block;border-radius:8px;outline-offset:2px;text-decoration:none}
#tim-exact-category-board>a:focus-visible{outline:3px solid #ffcf06}
@media(max-width:760px){#tim-exact-category-board{display:none!important}.tim-board-fallback{display:block!important}}
`}</style>
{!failed&&<div id="tim-exact-category-board" style={{display:loaded?"block":"none"}}><img src="/accueil-valide/vignettes-originales.webp" alt="" onLoad={()=>setLoaded(true)} onError={()=>setFailed(true)}/>{tiles.map(([label,href,x,y,w,h])=><a key={href} href={href} aria-label={label} title={label} style={{left:x/W*100+"%",top:y/H*100+"%",width:w/W*100+"%",height:h/H*100+"%"}}/>)}</div>}
<div className="tim-board-fallback" style={{display:loaded&&!failed?"none":"block"}}>{children}</div></>;
}
