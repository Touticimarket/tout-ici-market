export const nearbyCategories = [
  {id:"maternelle",label:"Écoles maternelles",short:"M",color:"#7e22ce"},
  {id:"elementaire",label:"Écoles élémentaires",short:"E",color:"#1d4ed8"},
  {id:"college",label:"Collèges",short:"C",color:"#0f766e"},
  {id:"lycee",label:"Lycées",short:"L",color:"#a16207"},
  {id:"universite",label:"Universités",short:"U",color:"#4338ca"},
  {id:"gare",label:"Gares",short:"G",color:"#334155"},
  {id:"hopital",label:"Hôpitaux",short:"H",color:"#b91c1c"},
  {id:"medecin",label:"Médecins",short:"+",color:"#047857"}
] as const;
export type NearbyCategory = typeof nearbyCategories[number]["id"];
export type NearbyPlace={id:string;name:string;categories:NearbyCategory[];lat:number;lon:number;meters:number};
export const nearbyRadius=5000;
export function nearbyDistance(lat:number,lon:number,toLat:number,toLon:number){
 const rad=Math.PI/180,deltaLat=(toLat-lat)*rad,deltaLon=(toLon-lon)*rad;
 const a=Math.sin(deltaLat/2)**2+Math.cos(lat*rad)*Math.cos(toLat*rad)*Math.sin(deltaLon/2)**2;
 return Math.round(6371000*2*Math.asin(Math.sqrt(Math.min(1,Math.max(0,a)))));
}
export function nearbyFormat(m:number){return m<1000?Math.round(m/10)*10+" m":(m/1000).toLocaleString("fr-FR",{maximumFractionDigits:1})+" km";}
