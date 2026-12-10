"use client";
import {useState} from "react";
import {carrierIds,parcelCarriers,readParcel,parcelError,type ParcelDraft} from "../lib/parcelDelivery";

export function ParcelFields({value,onChange}:{value:ParcelDraft;onChange:(draft:ParcelDraft)=>void}){
 const active=carrierIds.some(id=>value.rates[id]!==undefined);
 return <fieldset style={{margin:"16px 0",padding:16,border:"1px solid #cad6e5",borderRadius:10}}>
  <legend>Livraison en France métropolitaine</legend>
  <p>Pour proposer un envoi, choisissez les transporteurs qui acceptent votre article.</p>
  {carrierIds.map(id=><div key={id}><label><input type="checkbox" checked={value.rates[id]!==undefined} onChange={e=>{
    const rates={...value.rates};
    if(e.target.checked)rates[id]="";else delete rates[id];
    onChange({...value,rates});
  }}/> {parcelCarriers[id].name}</label>
  {value.rates[id]!==undefined&&<label>Port demandé avec {parcelCarriers[id].name} (€)
    <input type="number" min="0" step=".01" value={value.rates[id]} onChange={e=>onChange({...value,rates:{...value.rates,[id]:e.target.value}})}/>
    <a target="_blank" rel="noreferrer" href={parcelCarriers[id].url}>Vérifier le tarif et les conditions du transporteur ↗</a>
  </label>}</div>)}
  {active&&<><p>Mesures du colis emballé</p><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(125px,1fr))",gap:10}}>
   {([["weight","Poids (kg)"],["length","Longueur (cm)"],["width","Largeur (cm)"],["height","Hauteur (cm)"]] as const).map(([key,label])=><label key={key}>{label}<input type="number" min=".01" step="any" value={value[key]} onChange={e=>onChange({...value,[key]:e.target.value})}/></label>)}
  </div>{parcelError(value)&&<small>{parcelError(value)}</small>}</>}
 </fieldset>;
}

export function ParcelOffer({value,price}:{value:unknown;price:number|null}){
 const [choice,setChoice]=useState("");
 const parcel=readParcel(value);
 if(!parcel)return null;
 const choices=carrierIds.filter(id=>parcel.rates[id]!==undefined);
 const id=choices.find(key=>key===choice)??choices[0];
 const fee=Number(parcel.rates[id]!.replace(",","."));
 const money=(n:number)=>n.toLocaleString("fr-FR",{style:"currency",currency:"EUR"});
 return <section aria-label="Livraison du colis" style={{padding:18,margin:"14px auto",maxWidth:1200,border:"1px solid #cbd9e7",borderRadius:12,background:"white",color:"#102b49"}}>
  <h2>Livraison du colis</h2><p>En France métropolitaine, selon les conditions proposées par le vendeur.</p>
  <label>Mode de livraison <select value={id} onChange={e=>setChoice(e.target.value)}>{choices.map(key=><option key={key} value={key}>{parcelCarriers[key].name}</option>)}</select></label>
  <p>{fee===0?"Port offert":"Frais de port : "+money(fee)}{price!=null&&<> · <strong>Total avec livraison : {money(price+fee)}</strong></>}</p>
  <p>Colis emballé : {parcel.weight} kg · {parcel.length} × {parcel.width} × {parcel.height} cm</p>
  <a href={parcelCarriers[id].url} target="_blank" rel="noreferrer">Préparer l’envoi sur le site {id==="mondial"?"Mondial Relay":"de La Poste"} ↗</a>
 </section>;
}
