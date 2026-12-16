"use client";
import type {ReactNode} from "react";
import {useAccueilReference,ExactCrop,type Crop} from "./AccueilReference";
const tiles:{label:string;href:string;crop:Crop}[]=[
{label:"Immobilier",href:"/immobilier",crop:[25,615,319,171]},
{label:"Véhicules",href:"/automobile",crop:[354,615,314,171]},
{label:"Emploi",href:"/emploi",crop:[678,615,309,171]},
{label:"Matériel pro",href:"/materiel-pro",crop:[997,615,299,171]},
{label:"Voyage & Séjour",href:"/vacances-loisirs",crop:[1306,615,324,171]},
{label:"Maison, Bricolage & Jardin",href:"/maison-jardin",crop:[17,792,279,131]},
{label:"High-Tech & Électro",href:"/telephones",crop:[306,792,272,131]},
{label:"Loisirs & Culture",href:"/loisirs-culture",crop:[589,792,245,131]},
{label:"Mode & Famille",href:"/mode-famille",crop:[844,792,240,131]},
{label:"Bons plans",href:"/bon-plan",crop:[1094,792,267,131]},
{label:"Autres",href:"/autres",crop:[1371,792,263,131]},
];
export default function ValidatedCategoryBoard({children}:{children:ReactNode}){
const ready=useAccueilReference();
if(!ready)return <>{children}</>;
return <div id="tim-exact-category-board"><style>{`
#tim-exact-category-board{display:flex;flex-direction:column;gap:14px;width:100%;margin:0 0 24px}
#tim-exact-category-board .tim-exact-row{display:flex;gap:12px;width:100%;align-items:stretch}
#tim-exact-category-board a{display:block;min-width:0;overflow:hidden;border-radius:12px;text-decoration:none}
#tim-exact-category-board a:focus-visible{outline:3px solid #ffcf06;outline-offset:3px}
#tim-exact-category-board .tim-exact-crop{width:100%;height:auto}
@media(max-width:760px){#tim-exact-category-board .tim-exact-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}#tim-exact-category-board a{width:100%}}
`}</style>{[tiles.slice(0,5),tiles.slice(5)].map((row,i)=><div className="tim-exact-row" key={i}>{row.map(tile=><a href={tile.href} key={tile.href} aria-label={tile.label} style={{flex:tile.crop[2]+" 1 0"}}><ExactCrop crop={tile.crop}/></a>)}</div>)}</div>;
}
