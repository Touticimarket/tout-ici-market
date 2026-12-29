import {NextRequest,NextResponse} from "next/server";
const norm=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"");
type Commune={nom:string;code:string;codesPostaux?:string[];mairie?:{coordinates?:number[]};centre?:{coordinates?:number[]}};
export async function GET(req:NextRequest){
 const q=(req.nextUrl.searchParams.get("locality")||"").trim().slice(0,160);
 const address=(req.nextUrl.searchParams.get("publicAddress")||"").trim().slice(0,250);
 const property=req.nextUrl.searchParams.get("property")==="1";
 const requestedCode=(req.nextUrl.searchParams.get("code")||"").trim().toUpperCase();
 const code=/^[0-9A-Z]{5}$/.test(requestedCode)?requestedCode:"";
 const parts=q.split("·").map(x=>x.trim()).filter(Boolean);
 const postal=parts.find(x=>/^\d{5}$/.test(x))||q.match(/\b\d{5}\b/)?.[0]||"";
 const city=(parts[0]||"").replace(/\b\d{5}\b/g,"").trim();
 const valid=(lat:unknown,lon:unknown)=>typeof lat==="number"&&typeof lon==="number"&&Number.isFinite(lat)&&Number.isFinite(lon)&&Math.abs(lat)<=90&&Math.abs(lon)<=180;
 if(address){
  try{
   const url=new URL("https://data.geopf.fr/geocodage/search");url.searchParams.set("q",property?[address,postal,city].filter(Boolean).join(" "):address);url.searchParams.set("index","address");url.searchParams.set("limit","5");
   if(property&&code)url.searchParams.set("citycode",code);
   const res=await fetch(url,{next:{revalidate:86400},signal:AbortSignal.timeout(7000)});
   if(res.ok){
    const j=await res.json();
    for(const f of j.features||[]){
     const p=f?.properties||{},[lon,lat]=f?.geometry?.coordinates||[];
     const sameTown=!property||(code?String(p.citycode||"")===code:!!city&&norm(String(p.city||""))===norm(city)&&(!postal||String(p.postcode||"")===postal));
     if(sameTown&&p.type==="housenumber"&&p.score>=0.75&&valid(lat,lon))return NextResponse.json({lat,lon,label:p.label,kind:property?"property":"professional"});
    }
   }
  }catch{/* Le service de l'adresse peut être indisponible : conserver le repli communal. */}
 }
 if(!city&&!code&&!postal)return NextResponse.json({error:"Commune non renseignée"},{status:404});
 try{
  const url=new URL("https://geo.api.gouv.fr/communes"+(code?"/"+encodeURIComponent(code):""));
  if(!code){if(city)url.searchParams.set("nom",city);if(postal)url.searchParams.set("codePostal",postal);url.searchParams.set("limit","50")}
  url.searchParams.set("fields","nom,code,codesPostaux,mairie,centre");
  const res=await fetch(url,{next:{revalidate:86400},signal:AbortSignal.timeout(7000)});
  if(res.ok){
   const data=await res.json();
   const list:Commune[]=Array.isArray(data)?data:[data];
   const matches=list.filter(x=>code?x.code===code:(!city||norm(x.nom||"")===norm(city))&&(!postal||x.codesPostaux?.includes(postal)));
   if(matches.length===1){
    const m=matches[0];
    const marker=m.mairie?.coordinates, center=m.centre?.coordinates;
    const mairie=!!marker&&valid(marker[1],marker[0]);
    const coords=mairie?marker:center;
    if(coords&&valid(coords[1],coords[0]))return NextResponse.json({lat:coords[1],lon:coords[0],label:(mairie?"Mairie de ":"Centre de ")+m.nom,kind:mairie?"mairie":"centre"});
   }
  }
 }catch{/* Repli sur le géocodeur communal. */}
 try{
  const url=new URL("https://data.geopf.fr/geocodage/search");url.searchParams.set("q",[city,postal].filter(Boolean).join(" "));url.searchParams.set("index","address");url.searchParams.set("limit","10");
  const res=await fetch(url,{next:{revalidate:86400},signal:AbortSignal.timeout(7000)});
  if(res.ok){
   const j=await res.json();
   const matches=(j.features||[]).filter((f:{properties?:{type?:string;citycode?:string;city?:string;postcode?:string};geometry?:{coordinates?:number[]}})=>{const p=f.properties;return p?.type==="municipality"&&(code?p.citycode===code:!!city&&norm(p.city||"")===norm(city)&&(!postal||p.postcode===postal))&&valid(f.geometry?.coordinates?.[1],f.geometry?.coordinates?.[0])});
   if(matches.length===1){const f=matches[0];return NextResponse.json({lat:f.geometry.coordinates[1],lon:f.geometry.coordinates[0],label:"Centre de "+f.properties.city,kind:"centre"})}
  }
 }catch{}
 return NextResponse.json({error:"Coordonnées de la commune momentanément indisponibles"},{status:503});
}
