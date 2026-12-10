export const parcelCarriers = {
  mondial: {name:"Mondial Relay · Point Relais", url:"https://www.mondialrelay.fr/envoi-de-colis/", maxKg:25, maxSide:120},
  colissimo: {name:"Colissimo · Domicile", url:"https://www.laposte.fr/colissimo-en-ligne", maxKg:30, maxSide:100},
};
export type Carrier = keyof typeof parcelCarriers;
export const carrierIds:Carrier[]=["mondial","colissimo"];
export type ParcelDraft={weight:string; length:string; width:string; height:string; rates:Partial<Record<Carrier,string>>};
export const emptyParcel:ParcelDraft={weight:"",length:"",width:"",height:"",rates:{}};
export const accessoryTypes=["pieces-accessoires","equipement-auto","equipement-caravaning","equipement-nautisme","equipement-velos","pneus-jantes"];

const goods:Record<string,string[]>={
 "loisirs-culture":["CD - Musique","DVD - Films","Instruments de musique","Livres","Modélisme","Collection","Jeux & Jouets","Jeux de société","Poupées et accessoires","Jouets d’éveil","Jeux de construction","Voitures et circuits","Puzzle","Loisirs créatifs","Livres & Musique"],
 "maison-bricolage-jardin":["Papeterie & Fournitures scolaires","Arts de la table","Décoration","Linge de maison","Bricolage","Outillage & Bricolage"],
 "materiel-pro":["Informatique professionnelle"],
 "animaux":["Accessoires pour animaux"],
 "autres":["Accessoires pour animaux","Collections","Art & Antiquités"],
 "automobile":["Équipements",...accessoryTypes],
};
export function acceptsParcel(category:string,sub:string){
 if(!sub)return false;
 if(["mode-famille","mode-accessoires","famille"].includes(category))return !["Baby-sitting","Mobilier enfant"].includes(sub);
 if(category==="tv-telephonie-informatique")return sub!=="Réparations électroniques";
 return goods[category==="loisirs-voyages"?"loisirs-culture":category]?.includes(sub)??false;
}
export function parcelError(d:ParcelDraft){
 const selected=carrierIds.filter(id=>d.rates[id]!==undefined);
 if(!selected.length)return "";
 const sides=[Number(d.length),Number(d.width),Number(d.height)];
 const kg=Number(d.weight);
 if(![kg,...sides].every(n=>Number.isFinite(n)&&n>0))return "Renseignez le poids et les trois dimensions du colis emballé.";
 for(const id of selected){
  const c=parcelCarriers[id],fee=d.rates[id]??"";
  if(kg>c.maxKg||Math.max(...sides)>c.maxSide||sides.reduce((a,b)=>a+b,0)>150)return c.name+" : le colis dépasse le format standard proposé. Modifiez le colis ou décochez ce transporteur.";
  if(!/^\d+(?:[.,]\d{1,2})?$/.test(fee)||!Number.isFinite(Number(fee.replace(",","."))))return "Indiquez les frais de port pour "+c.name+" (0 € si offerts).";
 }
 return "";
}
export function readParcel(value:unknown):ParcelDraft|null{
 if(!value||typeof value!=="object")return null;
 const d=value as ParcelDraft;
 if(!d.rates||typeof d.rates!=="object"||!carrierIds.some(id=>id in d.rates))return null;
 if(![d.weight,d.length,d.width,d.height].every(v=>typeof v==="string")||!carrierIds.every(id=>d.rates[id]===undefined||typeof d.rates[id]==="string"))return null;
 return parcelError(d)?null:d;
}
