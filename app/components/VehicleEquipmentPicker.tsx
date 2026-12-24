"use client";
import {vehicleEquipment} from "../lib/vehicleEquipment";
export default function VehicleEquipmentPicker({slug,selected,onChange,exclude=[]}:{slug:string;selected:string[];onChange:(items:string[])=>void;exclude?:readonly string[]}){
 const groups=vehicleEquipment(slug).map(g=>({...g,items:g.items.filter(i=>!exclude.includes(i))})).filter(g=>g.items.length);if(!groups.length)return null;
 return <div className="tim-equip-picker">
 <style>{`
 .tim-equip-picker{display:grid;gap:6px;min-width:0;width:100%}
 .tim-equip-picker .tim-equip-group{border:1px solid #dce5f1;border-radius:8px;background:#fff;margin:0;padding:0;min-width:0}
 .tim-equip-picker .tim-equip-group>summary{cursor:pointer;padding:9px 10px;color:#0a326d;font-size:13px;font-weight:800;line-height:1.35}
 .tim-equip-picker .tim-equip-options{padding:4px 10px 10px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:7px}
 .tim-equip-picker .tim-equip-options>label{display:flex!important;flex-direction:row!important;align-items:flex-start!important;justify-content:flex-start!important;gap:7px!important;font-size:13px!important;font-weight:500!important;line-height:1.35!important;min-width:0}
 .tim-equip-picker .tim-equip-options input[type=checkbox]{appearance:auto!important;width:16px!important;height:16px!important;min-width:16px!important;min-height:16px!important;max-width:16px!important;margin:1px 0 0!important;padding:0!important;accent-color:#174c95;flex:0 0 16px}
 `}</style>
 {groups.map(g=>{const n=g.items.filter(i=>selected.includes(i)).length;return <details key={g.title} className="tim-equip-group"><summary>{g.title}{n?" ("+n+")":""}</summary><div className="tim-equip-options">{g.items.map(i=><label key={i}><input type="checkbox" checked={selected.includes(i)} onChange={()=>onChange(selected.includes(i)?selected.filter(x=>x!==i):[...selected,i])}/>{i}</label>)}</div></details>})}
 </div>;
}