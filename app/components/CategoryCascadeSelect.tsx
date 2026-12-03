"use client";
import {byUniverse,type Taxon} from "../lib/marketplaceTaxonomy";
type Props={slug:string;value:string;onChange:(value:string)=>void};
const universeByDeposit:Record<string,string>={
 "mode-accessoires":"mode","famille":"famille",
 "tv-telephonie-informatique":"electronique","loisirs-voyages":"loisirs",
 "maison-bricolage-jardin":"maison","materiel-pro":"materiel-pro",
 "bons-plans":"bons-plans","autres":"services","animaux":"animaux"
};
export function taxonomyForDeposit(slug:string){
 const key=universeByDeposit[slug];
 return key?byUniverse(key):undefined;
}
export function isSelectableLeaf(slug:string,value:string):boolean{
 const taxonomy=taxonomyForDeposit(slug);
 if(!taxonomy)return Boolean(value);
 const parts=value.split(" — ").filter(Boolean);
 let nodes:Taxon[]=taxonomy.groups;let current:Taxon|undefined;
 for(const part of parts){current=nodes.find(x=>x.name===part);if(!current)return false;nodes=current.children??[];}
 return Boolean(current&&!current.children?.length);
}
export default function CategoryCascadeSelect({slug,value,onChange}:Props){
 const taxonomy=taxonomyForDeposit(slug);
 if(!taxonomy)return null;
 const parts=value?value.split(" — "):[];
 const layers:{options:Taxon[];index:number;label:string}[]=[];
 let options=taxonomy.groups;
 for(let level=0;level<8&&options.length;level++){
  const index=level;
  layers.push({options,index,label:level===0?"Sous-catégorie":level===1?"Type":level===2?"Détail":`Précision ${level-1}`});
  const node=options.find(x=>x.name===parts[level]);
  if(!node)break;
  options=node.children??[];
 }
 return <div className="category-cascade" aria-label="Choix détaillé de la catégorie">
  {layers.map(({options,index,label})=><label key={index}>{label}
   <select required value={parts[index]||""} onChange={e=>onChange([...parts.slice(0,index),e.target.value].filter(Boolean).join(" — "))}>
    <option value="">Choisir</option>
    {options.map(o=><option key={o.name} value={o.name}>{o.name}</option>)}
   </select>
  </label>)}
  <p className="caption">Sélectionnez le dernier niveau disponible pour classer précisément votre annonce.</p>
 </div>;
}
