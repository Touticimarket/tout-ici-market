"use client";
import {vehicleEquipment,ALLOY_WHEEL_OPTION,alloyWheelSizes,heavyAlloyWheelSizes,selectedAlloyWheelSize,setAlloyWheelSize,toggleEquipmentChoice,isAlloyWheelSizeTag} from "../lib/vehicleEquipment";
export default function VehicleEquipmentPicker({slug,selected,onChange,exclude=[]}:{slug:string;selected:string[];onChange:(items:string[])=>void;exclude?:readonly string[]}){
 const wheelSize=selectedAlloyWheelSize(selected);const wheelsChecked=selected.includes(ALLOY_WHEEL_OPTION)||selected.some(isAlloyWheelSizeTag);const sizes=slug==="camions"?[...alloyWheelSizes,...heavyAlloyWheelSizes].sort((a,b)=>(Number(a)||Infinity)-(Number(b)||Infinity)):alloyWheelSizes;
 const groups=vehicleEquipment(slug).map(g=>({...g,items:g.items.filter(i=>!exclude.includes(i))})).filter(g=>g.items.length);if(!groups.length)return null;
 return <div className="tim-equip-picker">
 <style>{`
 .tim-equip-picker{display:grid;gap:6px;min-width:0;width:100%}
 .tim-equip-picker .tim-equip-group{border:1px solid #dce5f1;border-radius:8px;background:#fff;margin:0;padding:0;min-width:0}
 .tim-equip-picker .tim-equip-group>summary{cursor:pointer;padding:9px 10px;color:#0a326d;font-size:13px;font-weight:800;line-height:1.35}
 .tim-equip-picker .tim-equip-options{padding:4px 10px 10px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:7px}
 .tim-equip-picker .tim-equip-options>label{display:flex!important;flex-direction:row!important;align-items:flex-start!important;justify-content:flex-start!important;gap:7px!important;font-size:13px!important;font-weight:500!important;line-height:1.35!important;min-width:0}
 .tim-equip-picker .tim-equip-options input[type=checkbox]{appearance:auto!important;width:16px!important;height:16px!important;min-width:16px!important;min-height:16px!important;max-width:16px!important;margin:1px 0 0!important;padding:0!important;accent-color:#174c95;flex:0 0 16px}
 .tim-equip-picker .tim-alloy-size{grid-column:1/-1;background:#f4f8ff;border:1px solid #c7d8ed;border-radius:9px;padding:10px;display:grid;gap:7px;min-width:0}
 .tim-equip-picker .tim-alloy-size label{font-size:18px!important;font-weight:800!important;color:#082b60;display:grid!important;gap:7px!important;min-width:0}
 .tim-equip-picker .tim-alloy-size select{width:100%;min-width:0;max-width:100%;font-size:18px!important;min-height:44px;padding:8px;border:1px solid #aebfd8;border-radius:7px;background:white;color:#082b60}
 `}</style>
 {groups.map(g=>{const n=g.items.filter(i=>i===ALLOY_WHEEL_OPTION?wheelsChecked:selected.includes(i)).length;return <details key={g.title} className="tim-equip-group"><summary>{g.title}{n?" ("+n+")":""}</summary><div className="tim-equip-options">{g.items.flatMap(i=>[<label key={i}><input type="checkbox" checked={i===ALLOY_WHEEL_OPTION?wheelsChecked:selected.includes(i)} onChange={()=>onChange(toggleEquipmentChoice(selected,i))}/>{i}</label>,...(i===ALLOY_WHEEL_OPTION&&wheelsChecked?[<div key="alloy-size" className="tim-alloy-size"><label>Diamètre des jantes alu (pouces)<select value={wheelSize} onChange={e=>onChange(setAlloyWheelSize(selected,e.target.value))}><option value="">Tous diamètres / sans précision</option>{sizes.map(size=><option key={size} value={size}>{size.replace(".",",")} pouces</option>)}</select></label></div>]:[])])}</div></details>})}
 </div>;
}