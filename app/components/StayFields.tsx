"use client";
import {emptyStay,units,type StaySettings,type StayUnit} from "../lib/stayAvailability";
export default function StayFields({value,onChange,travel=false}:{value:StaySettings;onChange:(x:StaySettings)=>void;travel?:boolean}){
 const options=Object.entries(units).filter(([k])=>travel||k!=="voyageur");
 return <div className="tim-stay-fields">
 <style>{`
 .tim-stay-fields{min-width:0;color:#092451;font-size:15px}.tim-stay-fields label{display:grid!important;gap:6px;min-width:0;font-size:14px;font-weight:650;margin:8px 0}.tim-stay-fields input,.tim-stay-fields select{box-sizing:border-box;width:100%;min-width:0;min-height:44px;border:1px solid #b9c9dc;border-radius:8px;padding:9px;color:#092451;background:white;font-size:16px}.tim-stay-fields .stay-period{display:grid;grid-template-columns:1fr 1fr auto;gap:8px;align-items:end;border-bottom:1px solid #e0e8f2;padding:5px 0}.tim-stay-fields button{border:1px solid #b9c9dc;border-radius:8px;background:#fff;color:#092451;font-weight:700;min-height:44px;padding:8px 12px}.tim-stay-fields .stay-add{margin-top:12px;background:#ffcf06;border-color:#e4b900}.tim-stay-fields p{font-size:14px;line-height:1.55}.tim-stay-fields .stay-remove{margin-bottom:8px}@media(max-width:600px){.tim-stay-fields .stay-period{grid-template-columns:1fr 1fr}.tim-stay-fields .stay-remove{grid-column:1/-1;margin:0 0 8px}}
 `}</style>
 <label>Unité du tarif<select value={value.unit} onChange={e=>onChange({...value,unit:e.target.value as StayUnit})}>{options.map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label>
 <label>Frais obligatoires supplémentaires pour le séjour (€)<input type="number" min="0" step="0.01" value={value.fees} onChange={e=>onChange({...value,fees:e.target.value})} placeholder="0 si aucun ; vide si non renseigné"/></label>
 <label>Nombre maximum de voyageurs<input type="number" min="1" max="1000" step="1" value={value.capacity} onChange={e=>onChange({...value,capacity:e.target.value})} placeholder="Facultatif"/></label>
 <h3>Périodes disponibles</h3><p>Ajoutez uniquement les périodes réellement libres. Le jour du départ n’est pas une nuit facturée. Vous pourrez actualiser ces dates depuis votre fiche publiée.</p>
 {value.periods.map((p,i)=><div className="stay-period" key={i}><label>Arrivée possible<input type="date" value={p.arrival} onChange={e=>onChange({...value,periods:value.periods.map((v,j)=>j===i?{...v,arrival:e.target.value}:v)})}/></label><label>Départ au plus tard<input type="date" min={p.arrival||undefined} value={p.departure} onChange={e=>onChange({...value,periods:value.periods.map((v,j)=>j===i?{...v,departure:e.target.value}:v)})}/></label><button className="stay-remove" type="button" onClick={()=>onChange({...value,periods:value.periods.filter((_,j)=>j!==i)})}>Retirer</button></div>)}
 <button className="stay-add" type="button" disabled={value.periods.length>=100} onClick={()=>onChange({...value,periods:[...value.periods,{arrival:"",departure:""}]})}>+ Ajouter une période libre</button>
 </div>;
}
