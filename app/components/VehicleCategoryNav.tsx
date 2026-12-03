"use client";
import {usePathname} from "next/navigation";
import {CarFront,ChevronDown,LayoutGrid} from "lucide-react";
const vehicles=[["voitures","Automobile"],["motos","Motos & Scooters"],["caravaning","Caravaning & Camping-car"],["vans-amenages","Vans aménagés"],["utilitaires","Utilitaires"],["camions","Camions"],["remorques","Remorques"],["velos","Vélos & Trottinettes"],["nautisme","Nautisme"],["autres-vehicules","Autres véhicules"]];
const equipment=[["equipement-auto","Équipement auto"],["equipement-caravaning","Équipement caravaning"],["equipement-nautisme","Équipement nautisme"],["equipement-velos","Équipements vélos"],["pneus-jantes","Pneus & Jantes"],["pieces-accessoires","Pièces & Accessoires auto"],["entretien-consommables","Entretien & Consommables"],["services-mecaniques","Services de réparation mécanique"]];
export default function VehicleCategoryNav(){
 const pathname=usePathname()||"";
 const slug=pathname.split("/")[2]||"";
 const current=[...vehicles,...equipment].some(x=>x[0]===slug)?slug:"";
 return <nav className="tim-vehicle-nav" aria-label="Navigation Automobile et Véhicules">
 <style>{`
 .tim-vehicle-nav{box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;width:100%;margin:0 0 14px;padding:12px 16px;background:#fff;border:1px solid #d5e0ed;border-radius:12px;color:#0b285a;box-shadow:0 2px 8px #1831520b;font-family:Arial,Helvetica,sans-serif}
 .tim-vehicle-nav *{box-sizing:border-box}
 .tim-vehicle-nav .tim-vehicle-picker{display:flex;align-items:center;flex-wrap:wrap;gap:12px;min-width:0;flex:1}
 .tim-vehicle-nav .tim-vehicle-label{display:flex;align-items:center;gap:8px;font-size:clamp(17px,1.3vw,21px);font-weight:850;white-space:nowrap}
 .tim-vehicle-nav .tim-vehicle-select{position:relative;min-width:210px;max-width:380px;flex:1}
 .tim-vehicle-nav .tim-vehicle-select select{display:block;width:100%;min-height:44px;padding:10px 38px 10px 12px;border:1px solid #aebfd8;border-radius:9px;background:#f8fbff;color:#09285a;font:700 16px Arial,Helvetica,sans-serif;appearance:none;cursor:pointer;text-overflow:ellipsis}
 .tim-vehicle-nav .tim-vehicle-select>svg{position:absolute;right:12px;top:50%;transform:translateY(-50%);pointer-events:none}
 .tim-vehicle-nav .tim-vehicle-all{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:10px 18px;background:#ffcf06;color:#09285a;border:1px solid #ebbd00;border-radius:9px;font-size:16px;font-weight:850;text-decoration:none;white-space:nowrap}
 .tim-vehicle-nav .tim-vehicle-all:hover{background:#ffe575}
 .tim-vehicle-nav :focus-visible{outline:2px solid #1c68b6;outline-offset:3px}
 @media(max-width:650px){.tim-vehicle-nav{padding:10px;gap:9px}.tim-vehicle-nav .tim-vehicle-picker{flex:1 1 100%;gap:8px}.tim-vehicle-nav .tim-vehicle-label{white-space:normal;width:100%;font-size:17px}.tim-vehicle-nav .tim-vehicle-select{min-width:0;max-width:none;flex:1 1 100%}.tim-vehicle-nav .tim-vehicle-all{width:100%;white-space:normal}}
 `}</style>
 <div className="tim-vehicle-picker"><label className="tim-vehicle-label" htmlFor="tim-vehicle-choice"><CarFront size={24} aria-hidden="true"/>Automobile &amp; Véhicules</label><div className="tim-vehicle-select"><select id="tim-vehicle-choice" value={current} onChange={e=>{window.location.assign(e.target.value?"/automobile/"+e.target.value:"/automobile")}}><option value="">Choisir une catégorie</option><optgroup label="Véhicules">{vehicles.map(([id,label])=><option key={id} value={id}>{label}</option>)}</optgroup><optgroup label="Équipements et services">{equipment.map(([id,label])=><option key={id} value={id}>{label}</option>)}</optgroup></select><ChevronDown size={20} aria-hidden="true"/></div></div>
 <a className="tim-vehicle-all" href="/automobile"><LayoutGrid size={20} aria-hidden="true"/>Voir toutes les catégories</a></nav>;
}