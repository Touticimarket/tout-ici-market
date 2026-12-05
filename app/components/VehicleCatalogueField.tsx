"use client";
import {useId,useState} from "react";
import BrandAutocomplete from "./BrandAutocomplete";
export default function VehicleCatalogueField({id,value,options,onChange,placeholder="Tous / indifférent",disabled=false,searchable=false}:{id?:string;value:string;options:string[];onChange:(value:string)=>void;placeholder?:string;disabled?:boolean;searchable?:boolean}){
 const unique=useId();const [manual,setManual]=useState(false);
 const free=manual||Boolean(value&&!options.includes(value));const custom="__tim_saisie_libre__";
 return <div style={{minWidth:0,display:"grid",gap:5}}>
  <select id={id||unique} aria-label={placeholder} disabled={disabled} value={free?custom:value} onChange={e=>{const next=e.target.value;if(next===custom){setManual(true);onChange("");}else{setManual(false);onChange(next);}}}>
   <option value="">{placeholder}</option>
   {options.map(o=><option key={o} value={o}>{o}</option>)}
   <option value={custom}>Autre / saisie libre</option>
  </select>
  {free&&!disabled&&<input aria-label={placeholder+" — saisie libre"} value={value} onChange={e=>onChange(e.target.value)} placeholder="Saisir une valeur"/>}
 </div>;
}