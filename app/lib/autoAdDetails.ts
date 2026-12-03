import {configs,norm} from "./vehicleSearchFilters";
import {technicalSpecs,batterySpecs,additionalPairs} from "./vehicleAdditionalSpecs";
export const autoAdSelect="id,user_id,titre,marque,modele,finition,prix,annee,kilometrage,carburant,boite,ville,departement,description,photos,code_postal,puissance_ch,type_vehicule,couleur,carrosserie,options,video_url,etat_vehicule,version_text,nombre_portes,nombre_places,critair,co2,premiere_main,carnet_entretien,garantie,garantie_duree_mois,controle_technique_ok,non_accidente,tva_recuperable,factures_entretien,vehicule_importe,type_vendeur,created_at,taux_tva,prix_ttc_confirme,premiere_immatriculation,batterie_capacite_kwh,batterie_soh,autonomie_km,batterie_garantie_mois,recharge_ac_kw,recharge_dc_kw,batterie_certificat,transmission,consommation,norme_euro,details_complementaires";
export type AutoAd={
 id:string;user_id:string|null;titre:string|null;marque:string|null;modele:string|null;finition:string|null;prix:number|null;annee:number|null;kilometrage:number|null;carburant:string|null;boite:string|null;ville:string|null;departement:string|null;description:string|null;photos:string[]|null;code_postal:string|null;puissance_ch:number|null;type_vehicule:string|null;couleur:string|null;carrosserie:string|null;options:string[]|null;video_url:string|null;etat_vehicule:string|null;version_text:string|null;nombre_portes:number|null;nombre_places:number|null;critair:string|null;co2:number|null;premiere_main:boolean|null;carnet_entretien:boolean|null;garantie:boolean|null;garantie_duree_mois:number|null;controle_technique_ok:boolean|null;non_accidente:boolean|null;tva_recuperable:boolean|null;factures_entretien:boolean|null;vehicule_importe:boolean|null;type_vendeur:string|null;created_at:string|null;taux_tva:number|null;prix_ttc_confirme:boolean;premiere_immatriculation:string|null;batterie_capacite_kwh:number|null;batterie_soh:number|null;autonomie_km:number|null;batterie_garantie_mois:number|null;recharge_ac_kw:number|null;recharge_dc_kw:number|null;batterie_certificat:boolean|null;transmission:string|null;consommation:string|null;norme_euro:string|null;details_complementaires:Record<string,unknown>|null;
};
export function categoryOf(type:string|null){
 const t=norm(type);
 for(const [slug,c] of Object.entries(configs))if(c.types.some(x=>norm(x)===t))return {slug,title:c.title};
 if(["camion","camions","poids lourd","tracteur routier"].includes(t))return {slug:"camions",title:"Camions"};
 if(["voiture","voitures","auto","automobile",""].includes(t))return {slug:"voitures",title:"Voitures"};
 return {slug:"autres-vehicules",title:"Autres véhicules"};
}
type Pair=[string,string];
const pairs=(rows:[string,string|number|null|undefined][]):Pair[]=>rows.filter((x):x is [string,string|number]=>x[1]!==null&&x[1]!==undefined&&String(x[1]).trim()!=="").map(([k,v])=>[k,String(v)]);
const num=(v:number|null,u:string)=>v==null?null:v.toLocaleString("fr-FR")+(u?" "+u:"");
const yes=(v:boolean|null)=>v===true?"Oui — déclaré par le vendeur":null;
const boolean=(v:boolean|null)=>v==null?null:v===true?"Oui":"Non";
const extraKeys=["Type de véhicule","Type de moto","Cylindrée (cm³)","Cylindrée","Permis","Permis nécessaire","Version","Motorisation","Type de moteur","Longueur (m)","Longueur utile (m)","Largeur utile (m)","Volume utile (m³)","Charge utile (kg)","Nombre de places","Nombre de couchages","Couchages","PTAC (kg)","Nombre d’essieux","Freinage","Dimensions utiles","Taille du cadre","Taille des roues","Assistance électrique","Suspension","Matériau","Batterie et autonomie (si électrique)","Heures moteur","Cabines","Nombre de cabines","Hauteur (m)","Configuration des essieux","Norme Euro"];
export function buildAutoAdDetails(a:AutoAd){
 const category=categoryOf(a.type_vehicule);
 const supplemental=additionalPairs(a.details_complementaires,technicalSpecs);
 const extraBattery=additionalPairs(a.details_complementaires,batterySpecs);
 const primary=pairs([["Kilométrage",num(a.kilometrage,"km")],["Première immatriculation",a.premiere_immatriculation?new Date(a.premiere_immatriculation+"T12:00:00").toLocaleDateString("fr-FR"):null],["Année",a.annee],["Énergie",a.carburant==="Sans objet"?null:a.carburant],["Boîte de vitesses",a.boite==="Sans objet"?null:a.boite],["Puissance",num(a.puissance_ch,"ch")],["Anciens propriétaires",typeof a.details_complementaires?.anciens_proprietaires==="string"?a.details_complementaires.anciens_proprietaires:null],["État",a.etat_vehicule]]);
 const details=pairs([["Marque",a.marque],["Modèle",a.modele],["Finition",a.finition],["Version",a.version_text&&a.version_text!==a.finition?a.version_text:null],...primary,["Couleur",a.couleur],["Carrosserie",a.carrosserie],["Nombre de portes",a.nombre_portes],["Nombre de places",a.nombre_places],["Crit’Air",a.critair],["Émissions de CO₂",num(a.co2,"g/km")],["Transmission",a.transmission],["Consommation",a.consommation],["Norme Euro",a.norme_euro]]);
 for(const entry of supplemental)if(!details.some(([k])=>norm(k)===norm(entry[0])))details.push(entry);
 const allowed=new Map(extraKeys.map(k=>[norm(k),k]));
 for(const line of (a.description||"").split(/\r?\n/)){const i=line.indexOf(":");if(i<1)continue;const label=allowed.get(norm(line.slice(0,i)));const value=line.slice(i+1).trim();if(label&&value&&!details.some(([k])=>norm(k)===norm(label)))details.push([label,value]);}
 const history=pairs([["Première main",yes(a.premiere_main)],["Carnet d’entretien",yes(a.carnet_entretien)],["Factures d’entretien",boolean(a.factures_entretien)],["Contrôle technique déclaré valide",yes(a.controle_technique_ok)],["Véhicule déclaré non accidenté",yes(a.non_accidente)],["Véhicule importé",boolean(a.vehicule_importe)],["Garantie",a.garantie_duree_mois!=null&&a.garantie_duree_mois>0?num(a.garantie_duree_mois,"mois"):yes(a.garantie)],["TVA récupérable",boolean(a.tva_recuperable)]]);
 const battery=pairs([["Capacité",num(a.batterie_capacite_kwh,"kWh")],["État de santé (SOH)",num(a.batterie_soh,"%")],["Autonomie déclarée",num(a.autonomie_km,"km")],["Garantie batterie",num(a.batterie_garantie_mois,"mois")],["Recharge AC",num(a.recharge_ac_kw,"kW")],["Recharge DC",num(a.recharge_dc_kw,"kW")],["Certificat disponible",boolean(a.batterie_certificat)]]);
 battery.push(...extraBattery);
 const reference=typeof a.details_complementaires?.reference_stock==="string"?a.details_complementaires.reference_stock:null;
 const tax={confirmed:a.prix_ttc_confirme===true,rate:a.taux_tva,recuperable:a.tva_recuperable};
 return {category,primary,details,history,battery,tax,reference,sellerType:a.type_vendeur==="professionnel"?"Professionnel":a.type_vendeur==="particulier"?"Particulier":null,createdAt:a.created_at};
}
