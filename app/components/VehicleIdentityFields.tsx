"use client";
import {supabase} from "../lib/supabaseClient";
export function identityError(plate:string,chassis:string){
 const norm=(s:string)=>s.toUpperCase().replace(/[^A-Z0-9]/g,"");
 const p=norm(plate),c=norm(chassis);
 if(!p&&!c)return "Renseignez la plaque ou le numéro de châssis / série.";
 if(p&&(p.length<4||p.length>12||!/[0-9]/.test(p)||!/[A-Z]/.test(p)))return "Vérifiez l’immatriculation.";
 if(c&&(c.length<4||c.length>40))return "Vérifiez le numéro de châssis / série.";
 return "";
}
export async function registerVehicleIdentity(id:string,plate:string,chassis:string){
 const message=identityError(plate,chassis);if(message)throw Error(message);
 const {error}=await supabase.rpc("enregistrer_identifiants_vehicule",{p_annonce_id:id,p_plaque:plate||null,p_chassis:chassis||null});
 if(error)throw Error(error.code==="23505"?"Ce véhicule possède déjà une annonce active.":error.message);
}
export default function VehicleIdentityFields({plate,chassis,onPlate,onChassis,serial=false}:{plate:string;chassis:string;onPlate:(v:string)=>void;onChassis:(v:string)=>void;serial?:boolean}){
 return <fieldset style={{gridColumn:"1 / -1",minWidth:0,margin:"14px 0",padding:16,border:"1px solid #d5e0ed",borderRadius:10,background:"#f8fbff"}}><legend style={{fontWeight:700,color:"#102b53"}}>Identification confidentielle — une seule annonce par véhicule</legend><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,210px),1fr))",gap:12}}><label>Immatriculation (si applicable)<input value={plate} maxLength={20} autoComplete="off" placeholder="AA-123-BB" onChange={e=>onPlate(e.target.value.toUpperCase())}/></label><label>{serial?"Numéro de série, de cadre ou de coque":"Numéro de châssis / VIN ou numéro de série"}<input value={chassis} maxLength={50} autoComplete="off" placeholder={serial?"Numéro gravé par le fabricant":"VIN / numéro de châssis"} onChange={e=>onChassis(e.target.value.toUpperCase())}/></label></div><p style={{fontSize:13,marginBottom:0,color:"#536579"}}>Au moins un identifiant est obligatoire. Renseignez les deux si vous les possédez. Ils ne seront pas affichés sur l’annonce. Pour un véhicule non immatriculé, utilisez le numéro de châssis ou de série.</p></fieldset>
}