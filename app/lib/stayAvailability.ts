export type StayUnit="nuit"|"semaine"|"sejour"|"voyageur";
export type StayPeriod={arrival:string;departure:string};
export type StaySettings={unit:StayUnit;fees:string;capacity:string;periods:StayPeriod[]};
export const units:Record<StayUnit,string>={nuit:"par nuit",semaine:"par semaine (au prorata)",sejour:"par séjour",voyageur:"par voyageur et par séjour"};
export const emptyStay:StaySettings={unit:"nuit",fees:"",capacity:"",periods:[]};
export function isStay(category:string,sub:string,transaction?:unknown){
 return (category==="loisirs-voyages"&&[...["Location saisonnière","Voyages","Camping","Maisons et villas de vacances","Appartements de vacances","Chalets","Gîtes et chambres d’hôtes","Hôtels et résidences de tourisme","Croisières","Locations de bateaux","Week-ends et courts séjours","Séjours insolites","Montagne et randonnée","Séjours tout compris","Circuits touristiques","Séjours bien-être et thalassothérapie","Parcs de loisirs et séjours en famille","Séjours au ski","Dernière minute"],"Vacances & Locations"].includes(sub))||(category==="immobilier"&&transaction==="Location saisonnière");
}
export function localToday(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-")}
export function dateNumber(s:string){if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return NaN;const n=Date.parse(s+"T00:00:00Z");return Number.isFinite(n)&&new Date(n).toISOString().slice(0,10)===s?n/86400000:NaN}
export function dateKey(n:number){return new Date(n*86400000).toISOString().slice(0,10)}
export function validPeriod(p:StayPeriod){return Number.isFinite(dateNumber(p.arrival))&&Number.isFinite(dateNumber(p.departure))&&dateNumber(p.departure)>dateNumber(p.arrival)}
export function parseStay(raw:unknown):StaySettings|null{
 if(!raw||typeof raw!=="object")return null;
 const x=raw as Record<string,unknown>;if(typeof x.unit!=="string"||!Object.prototype.hasOwnProperty.call(units,x.unit))return null;
 const periods=Array.isArray(x.periods)?x.periods.slice(0,100).filter((p):p is StayPeriod=>Boolean(p&&typeof p.arrival==="string"&&typeof p.departure==="string"&&validPeriod(p))):[];
 return {unit:x.unit as StayUnit,fees:typeof x.fees==="string"?x.fees:"",capacity:typeof x.capacity==="string"?x.capacity:"",periods};
}
export function validateStay(x:StaySettings){
 if(!Object.prototype.hasOwnProperty.call(units,x.unit))return "Choisissez une unité de prix.";
 if(x.fees!==""&&(!Number.isFinite(Number(x.fees))||Number(x.fees)<0))return "Renseignez des frais valides.";
 if(x.capacity!==""&&(!Number.isInteger(Number(x.capacity))||Number(x.capacity)<1||Number(x.capacity)>1000))return "Indiquez un nombre de voyageurs valide.";
 if(x.periods.length>100||x.periods.some(p=>!validPeriod(p)))return "Chaque période doit comporter une arrivée et un départ postérieur.";
 return "";
}
export function availableNight(day:string,periods:StayPeriod[]){return periods.some(p=>day>=p.arrival&&day<p.departure)}
export function stayQuote(price:number|null,settings:StaySettings|null,arrival:string,departure:string,guests:number){
 const nights=dateNumber(departure)-dateNumber(arrival);
 const valid=Number.isInteger(nights)&&nights>0&&nights<=366&&Number.isInteger(guests)&&guests>=1&&guests<=1000&&(!settings?.capacity||guests<=Number(settings.capacity));
 const known=Boolean(settings&&settings.periods.length);
 const available=valid&&known&&Array.from({length:nights},(_,i)=>dateKey(dateNumber(arrival)+i)).every(d=>availableNight(d,settings!.periods));
 const base=valid&&settings&&price!==null&&Number.isFinite(price)&&price>=0?Math.round(price*(settings.unit==="nuit"?nights:settings.unit==="semaine"?nights/7:settings.unit==="voyageur"?guests:1)*100)/100:null;
 const fees= settings&&settings.fees!==""&&Number.isFinite(Number(settings.fees))&&Number(settings.fees)>=0?Number(settings.fees):null;
 return {valid,nights,known,available,base,fees,total:base===null?null:Math.round((base+(fees??0))*100)/100};
}
