import {readEquipment} from "./vehicleEquipment";
import {matchesVehicleColor,recordedVehicleColor,vehicleColors} from "./vehicleColors";
export const accidentLabels=["Accidenté déclaré","Non accidenté déclaré","Historique non renseigné"];
export function accidentStatus(a:{titre?:string|null;description?:string|null;non_accidente?:boolean|null}){
 if(/^Historique accident\s*:\s*Accidenté déclaré\s*$/im.test(a.description??""))return accidentLabels[0];
 if(a.non_accidente===true)return accidentLabels[1];
 if(/\bnon[- ]accident[ée]/i.test(a.titre??""))return accidentLabels[1];
 if(/\baccident[ée]/i.test(a.titre??""))return accidentLabels[0];
 return accidentLabels[2];
}
export type VehicleHistory = {
 non_accidente?:boolean|null;
 vehicule_importe?:boolean|null;
 premiere_main?:boolean|null;
 details_complementaires?:unknown;
};
export const origins=['National (France)','Importé'];
export const ownerCounts=['0','1','2','3','4','5 ou plus'];
export function historyValue(a:VehicleHistory,key:'origineVehicule'|'proprietaires'){
 const details=(a.details_complementaires??{}) as Record<string,unknown>;
 if(key==='origineVehicule'){
  if(a.vehicule_importe===true)return origins[1];
  return details.origine_vehicule===origins[0]||details.origine_vehicule===origins[1]?String(details.origine_vehicule):null;
 }
 const count=details.nombre_proprietaires;
 if(typeof count==='string'&&/^\d+$/.test(count))return Number(count)>=5?'5 ou plus':String(Number(count));
 return a.premiere_main===true?'1':null;
}
export type Listing = VehicleHistory & {
 statut?:string; id:string; type_vehicule:string|null; titre:string|null; marque:string|null; modele:string|null; finition:string|null; prix:number|null; annee:number|null; kilometrage:number|null; ville:string|null; departement:string|null; code_postal:string|null; carburant:string|null; boite:string|null; puissance_ch:number|null; nombre_places:number|null; etat_vehicule:string|null; carrosserie:string|null; description:string|null; photos:string[]|null; latitude:number|null; longitude:number|null; created_at:string; type_vendeur:string|null; couleur?:string|null; options?:string[]|null;
};
export type Filter = {key:string;label:string;kind:'text'|'select'|'range';options?:string[];unit?:string};
export type VehiclePageConfig = {title:string;subtitle:string;icon:string;types:string[];fields:Filter[]};
const text=(key:string,label:string):Filter=>({key,label,kind:'text'});
const select=(key:string,label:string,options:string[]):Filter=>({key,label,kind:'select',options});
const range=(key:string,label:string,unit?:string):Filter=>({key,label,kind:'range',unit});
const brand=text('marque','Marque'), model=text('modele','Modèle'), finish=text('finition','Version / finition'), motor=text('motorisation','Motorisation'), year=range('annee','Année'), km=range('kilometrage','Kilométrage','km'), price=range('prix','Prix','€'), power=range('puissance_ch','Puissance','ch'), length=range('longueur','Longueur','m'), beds=range('couchages','Couchages'), ptac=range('ptac','PTAC','kg'), load=range('charge','Charge utile','kg');
const energy=select('carburant','Carburant',['Essence','Diesel','Hybride','Hybride rechargeable','Électrique','GPL','Autre','Sans objet']);
const gearbox=select('boite','Boîte',['Manuelle','Automatique','Autre','Sans objet']);
const condition=select('etat_vehicule','État',['0 km','Neuf','Occasion','Reconditionné','À réparer','Non roulant','Pour pièces','Très bon état','Bon état','Excellent état']);
const color=select('couleur','Couleur',vehicleColors);
const seller=select('type_vendeur','Vendeur',['Particulier','Professionnel']);
const historyFilters=[select('origineVehicule','Origine du véhicule',origins),select('proprietaires','Nombre de propriétaires',ownerCounts)];
export const configs:Record<string,VehiclePageConfig>={
 motos:{title:'Motos & Scooters',subtitle:'Motos, scooters, trois-roues et quads',icon:'🏍️',types:['moto','motos','scooter','scooters','quad','quads'],fields:[brand,model,finish,motor,range('cylindree','Cylindrée','cm³'),select('type','Type',['Roadster','Sportive','Trail / Adventure','Custom','GT / Routière','Enduro','Cross','Trike','Trois-roues','Scooter','Quad','Moto','Autre']),select('permis','Permis',['AM','A1','A2','A','B','Sans permis']),{...energy,label:'Énergie'},year,km,price,condition,power,color,seller,...historyFilters]},
 utilitaires:{title:'Utilitaires',subtitle:'Fourgons, fourgonnettes, camionnettes, pick-up',icon:'🚐',types:['utilitaire','utilitaires'],fields:[brand,model,finish,select('historiqueAccident','Historique accident',accidentLabels),motor,select('type','Type',['Fourgon','Fourgonnette','Pick-up','Camionnette','Benne','Châssis cabine','Autre utilitaire']),year,km,price,energy,gearbox,length,range('volume','Volume utile','m³'),range('nombre_places','Places'),load,condition,color,seller,...historyFilters]},
 'vans-amenages':{title:'Vans aménagés',subtitle:'Vans, fourgons aménagés, minibus et loisirs',icon:'🚐',types:['van','van-amenage','vans-amenages','fourgon-amenage'],fields:[select('type','Type',['Van aménagé','Fourgon aménagé','Minibus aménagé']),brand,model,finish,motor,beds,length,gearbox,energy,year,km,price,condition,color,seller,...historyFilters]},
 caravaning:{title:'Caravaning & Camping-car',subtitle:'Camping-cars, caravanes, vans et fourgons aménagés',icon:'🚍',types:['caravaning','camping-car','camping-cars','caravane','van','van-amenage','vans-amenages','fourgon-amenage'],fields:[select('type','Type',['Camping-car','Camping-car profilé','Camping-car intégral','Camping-car capucine','Caravane','Caravane pliante','Cellule','Van aménagé','Fourgon aménagé','Minibus aménagé']),brand,model,finish,motor,beds,range('nombre_places','Places'),length,gearbox,energy,year,km,price,condition,ptac,color,seller,...historyFilters]},
 remorques:{title:'Remorques',subtitle:'Bagagères, plateaux, porte-voitures, bennes et remorques spécialisées',icon:'🛻',types:['remorque','remorques'],fields:[select('type','Type',['Bagagère','Plateau','Porte-voiture','Porte-moto','Porte-bateau','Benne','Fourgon fermé','Van à chevaux','Remorque frigorifique','Autre remorque']),brand,model,finish,year,price,ptac,load,length,range('largeur','Largeur utile','m'),range('essieux','Nombre d’essieux'),select('freinee','Freinage',['Freinée','Non freinée']),condition,color,seller,...historyFilters]},
 velos:{title:'Vélos & Trottinettes',subtitle:'Vélos, VAE, VTT, route, enfants et accessoires',icon:'🚲',types:['velo','velos','vélo','vélos','vae'],fields:[select('type','Type',['Vélo de route','VTT','Vélo électrique','Vélo de ville','VTC','Gravel','Vélo enfant','Vélo pliant','BMX','Vélo cargo','Autre vélo']),brand,model,finish,{...motor,label:'Moteur électrique (VAE)'},text('taille','Taille du cadre'),select('assistance','Assistance électrique',['Oui','Non']),select('suspension','Suspension',['Rigide','Semi-rigide','Tout-suspendu']),select('materiau','Matériau',['Aluminium','Carbone','Acier','Titane','Autre']),price,condition,color,seller,...historyFilters]},
 nautisme:{title:'Nautisme',subtitle:'Bateaux, jet-skis, voiliers et remorques bateau',icon:'⛵',types:['nautisme','bateau','bateaux','jet-ski','voilier'],fields:[select('type','Type',['Bateau à moteur','Voilier','Jet-ski','Semi-rigide','Yacht','Catamaran','Remorque bateau']),brand,model,finish,motor,length,select('moteur','Motorisation',['Hors-bord','In-bord','Z-drive','Jet','Électrique','Voile','Sans moteur','Autre']),power,range('heures','Heures moteur','h'),year,price,condition,color,seller,...historyFilters]}
};
export function norm(v:unknown){return String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim().replace(/\s+/g,' ');}
const brandAliases:Record<string,string>={bmwmotorrad:'bmw',mercedes:'mercedesbenz',volkswagenutilitaires:'volkswagen',vw:'volkswagen',vwutilitaires:'volkswagen'};
export function brandKey(value:unknown){
 const key=norm(value).replace(/[^a-z0-9]/g,'');
 return brandAliases[key]??key;
}
export function sameBrand(a:unknown,b:unknown){return brandKey(a)===brandKey(b);}
export function matchesModel(value:unknown,selected:unknown){
 const model=norm(value).replace(/[^a-z0-9]/g,'');
 const wanted=norm(selected).replace(/[^a-z0-9]/g,'');
 return wanted?model.includes(wanted):norm(value).includes(norm(selected));
}

const aliases:Record<string,string[]>={motorisation:['Motorisation','Moteur','Nom du moteur'],type:['Type de véhicule','Type de moto','Type'],cylindree:['Cylindrée (cm³)','Cylindrée'],permis:['Permis nécessaire','Permis'],longueur:['Longueur (m)','Longueur utile (m)','Longueur'],largeur:['Largeur utile (m)','Largeur (m)','Largeur'],couchages:['Nombre de couchages','Couchages'],ptac:['PTAC (kg)','PTAC'],charge:['Charge utile (kg)','Charge utile'],volume:['Volume utile (m³)','Volume utile'],nombre_places:['Nombre de places','Places'],taille:['Taille du cadre','Taille'],assistance:['Assistance électrique'],suspension:['Suspension'],materiau:['Matériau'],moteur:['Type de moteur','Motorisation'],heures:['Heures moteur'],essieux:['Nombre d’essieux','Nombre d\'essieux'],freinee:['Freinage','Remorque freinée']};
export function fieldValue(a:Listing,key:string):string|number|null{
 if(key==='origineVehicule'||key==='proprietaires')return historyValue(a,key);
 if(key==='historiqueAccident')return accidentStatus(a);
 if(key==='couleur')return recordedVehicleColor(a.couleur,a.description)||null;
 const desc=new Map<string,string>();for(const line of (a.description??'').split(/\r?\n/)){const i=line.indexOf(':');if(i>0)desc.set(norm(line.slice(0,i)),line.slice(i+1).trim());}
 if(key==='type'){for(const k of aliases.type){const v=desc.get(norm(k));if(v)return v;}return a.carrosserie||a.type_vehicule;}
 if(key==='assistance'){const v=desc.get(norm('Assistance électrique'));if(v)return v;if(norm(a.type_vehicule)==='vae'||norm(a.carburant)==='electrique')return 'Oui';return null;}
 const direct=(a as unknown as Record<string,unknown>)[key];if(typeof direct==='number'||(typeof direct==='string'&&direct.trim()))return direct;
 for(const k of aliases[key]??[]){const v=desc.get(norm(k));if(v)return v;}return null;
}
export function numeric(v:unknown){if(v===null||v===undefined||v==='')return null;if(typeof v==='number')return Number.isFinite(v)?v:null;const s=String(v).trim().replace(/(?<=\d)[\s\u00a0\u202f](?=\d)/g,'').replace(',','.');const m=s.match(/^(-?\d+(?:\.\d+)?)/);return m?Number(m[1]):null;}
export type Criteria=Record<string,string>;
const typeAliases:Record<string,string[]>={moto:['motos'],scooter:['scooters'],quad:['quads'],'camping-car':['camping-cars','caravaning'],'van amenage':['van','van-amenage'],'minibus amenage':['vans-amenages'],'fourgon amenage':['fourgon-amenage'],'velo electrique':['vae'],'bateau a moteur':['bateau','bateaux'],'jet-ski':['jet ski'],'autre remorque':['remorques']};
export function matches(a:Listing,fields:Filter[],f:Criteria){
 for(const x of fields){const val=fieldValue(a,x.key);if(x.kind==='range'){const min=f[x.key+'Min'],max=f[x.key+'Max'];if(min||max){const n=numeric(val);if(n===null||(min&&n<Number(min))||(max&&n>Number(max)))return false;}}else if(f[x.key]){const wanted=norm(f[x.key]),actual=norm(val);if(x.kind==='text'){if(x.key==='marque'){if(!sameBrand(actual,wanted))return false;}else if(x.key==='modele'?!matchesModel(actual,wanted):!actual.includes(wanted))return false;}else if(x.key==='couleur'){if(!matchesVehicleColor(String(val??''),f.couleur))return false;}else if(x.key==='type'){if(actual!==wanted&&!(typeAliases[wanted]??[]).includes(actual)&&!(wanted==='camping-car'&&actual.startsWith('camping-car ')))return false;}else if(actual!==wanted)return false;}}
 const wantedEquipment=readEquipment(f.equipements);if(wantedEquipment.length&&!wantedEquipment.every(e=>a.options?.some(o=>norm(o)===norm(e))))return false;
 const q=norm(f.q);const words=q.split(/\s+/).filter(Boolean);const searchable=norm([a.titre,a.marque,a.modele,a.finition,a.description,...(a.options??[]),...fields.map(field=>fieldValue(a,field.key))].join(' '));if(q&&!words.every(word=>searchable.includes(word)))return false;
 const city=norm(f.ville);if(city&&!norm([a.ville,a.code_postal,a.departement].join(' ')).includes(city))return false;
 return true;
}
