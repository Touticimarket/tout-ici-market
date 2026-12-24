// Référentiel commun au dépôt automobile et à la recherche avancée.
export const automobileCharacteristics={
  "transmission": {
    "label": "Transmission",
    "values": [
      "Traction",
      "Propulsion",
      "Transmission intégrale (4x4 / AWD)"
    ]
  },
  "norme_euro": {
    "label": "Norme Euro",
    "values": [
      "Pré-Euro / aucune",
      "Euro 1",
      "Euro 2",
      "Euro 3",
      "Euro 4",
      "Euro 5",
      "Euro 5a",
      "Euro 5b",
      "Euro 6",
      "Euro 6a",
      "Euro 6b",
      "Euro 6c",
      "Euro 6d-TEMP",
      "Euro 6d-TEMP-EVAP",
      "Euro 6d-TEMP-ISC",
      "Euro 6d-TEMP-EVAP-ISC",
      "Euro 6d",
      "Euro 6d-ISC",
      "Euro 6d-ISC-FCM",
      "Euro 6e",
      "Euro 6e-bis",
      "Euro 6e-bis-FCM",
      "Euro 7",
      "Non applicable (100 % électrique)",
      "Autre norme"
    ]
  },
  "disponibilite": {
    "label": "Disponibilité",
    "values": [
      "Immédiate",
      "Dans une semaine",
      "Dans deux semaines",
      "Dans trois semaines",
      "Dans un mois",
      "Dans deux mois",
      "Sur commande",
      "À convenir"
    ]
  },
  "sellerie": {
    "label": "Sellerie intérieure",
    "values": [
      "Tissu",
      "Velours",
      "Cuir",
      "Similicuir",
      "Semi-cuir (mixte)",
      "Alcantara",
      "Cuir et Alcantara",
      "Tissu et similicuir",
      "Microfibre",
      "Autre"
    ]
  },
  "climatisation": {
    "label": "Climatisation",
    "values": [
      "Sans climatisation",
      "Manuelle",
      "Automatique monozone",
      "Automatique bizone",
      "Automatique trois zones",
      "Automatique quatre zones"
    ]
  }
} as const;
export type AutomobileCharacteristic=keyof typeof automobileCharacteristics;
export type AutomobileFilters=Partial<Record<AutomobileCharacteristic|"puissanceKwMin"|"puissanceKwMax",string>>;
export function readAutomobileFilters(v:unknown):AutomobileFilters {
 const source=v&&typeof v==="object"?v as Record<string,unknown>:{};
 const result:AutomobileFilters={};
 for(const key of Object.keys(automobileCharacteristics) as AutomobileCharacteristic[]){const value=source[key];if(typeof value==="string"&&(automobileCharacteristics[key].values as readonly string[]).includes(value))result[key]=value;}
 for(const key of ["puissanceKwMin","puissanceKwMax"] as const){const value=source[key];if(typeof value==="string"&&value.trim()&&Number.isFinite(Number(value))&&Number(value)>=0)result[key]=value;}
 return result;
}
const normalize=(v:unknown)=>String(v??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim().replace(/\s+/g," ");
export function matchesAutomobileCharacteristics(a:{transmission?:string|null;norme_euro?:string|null;details_complementaires?:unknown;options?:string[]|null},f:AutomobileFilters){
 const d=a.details_complementaires&&typeof a.details_complementaires==="object"?a.details_complementaires as Record<string,unknown>:{};
 const eq=(x:unknown,y:unknown)=>normalize(x)===normalize(y);
 const has=(v:string)=>a.options?.some(o=>eq(o,v))??false;
 for(const key of Object.keys(automobileCharacteristics) as AutomobileCharacteristic[]){
  const wanted=f[key];if(!wanted)continue;
  const actual=key==="transmission"?a.transmission??d[key]:key==="norme_euro"?a.norme_euro??d[key]:d[key];
  if(eq(actual,wanted))continue;
  if(key==="transmission"){
   if(wanted==="Traction"&&["Traction avant","Roues avant","FWD"].some(x=>eq(x,actual)))continue;
   if(wanted==="Propulsion"&&["Propulsion arrière","Roues arrière","RWD"].some(x=>eq(x,actual)))continue;
   if(wanted==="Transmission intégrale (4x4 / AWD)"&&(["4x4","4WD","AWD","Intégrale","Transmission intégrale"].some(x=>eq(x,actual))||(!actual&&has("Transmission intégrale"))))continue;
  }
  if(key==="sellerie"&&wanted==="Semi-cuir (mixte)"&&eq(actual,"Semi-cuir"))continue;
  if(!actual&&key==="sellerie"&&((wanted==="Cuir"&&has("Cuir"))||(wanted==="Semi-cuir (mixte)"&&has("Semi-cuir"))||(wanted==="Alcantara"&&has("Alcantara"))))continue;
  if(key==="climatisation"&&((wanted==="Automatique bizone"&&(eq(actual,"Clim bizone")||(!actual&&has("Clim bizone"))))||(wanted==="Automatique quatre zones"&&(eq(actual,"Clim quatre zones")||(!actual&&has("Clim quatre zones"))))))continue;
  return false;
 }
 if(f.puissanceKwMin||f.puissanceKwMax){const raw=d.puissance_kw;if(raw===null||raw===undefined||String(raw).trim()==="")return false;const kw=Number(raw);if(!Number.isFinite(kw)||(f.puissanceKwMin&&kw<Number(f.puissanceKwMin))||(f.puissanceKwMax&&kw>Number(f.puissanceKwMax)))return false;}
 return true;
}
