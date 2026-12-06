import {NextRequest,NextResponse} from "next/server";
const norm=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"");
export async function GET(req:NextRequest){
 const q=(req.nextUrl.searchParams.get("locality")||"").trim().slice(0,160);
 const address=(req.nextUrl.searchParams.get("publicAddress")||"").trim().slice(0,250);
 try{
 if(address){
 const url=new URL("https://data.geopf.fr/geocodage/search");url.searchParams.set("q",address);url.searchParams.set("index","address");url.searchParams.set("limit","1");
 const res=await fetch(url,{next:{revalidate:86400},signal:AbortSignal.timeout(7000)});if(res.ok){const j=await res.json();const f=j.features?.[0];const [lon,lat]=f?.geometry?.coordinates||[];if(f?.properties?.type==="housenumber"&&f.properties.score>=0.75&&Number.isFinite(lat)&&Number.isFinite(lon))return NextResponse.json({lat,lon,label:f.properties.label,kind:"professional"});}
 }
 const parts=q.split("·").map(x=>x.trim()).filter(Boolean);const postal=parts.find(x=>/^\d{5}$/.test(x))||q.match(/\b\d{5}\b/)?.[0];const city=(parts[0]||"").replace(/\b\d{5}\b/g,"").trim();if(!city)return NextResponse.json({error:"Commune non renseignée"},{status:404});
 const url=new URL("https://geo.api.gouv.fr/communes");url.searchParams.set("nom",city);if(postal)url.searchParams.set("codePostal",postal);url.searchParams.set("fields","nom,code,codesPostaux,mairie");url.searchParams.set("limit","30");
 const res=await fetch(url,{next:{revalidate:86400},signal:AbortSignal.timeout(7000)});if(!res.ok)throw Error();const list=await res.json();const matches=Array.isArray(list)?list.filter(x=>norm(x.nom||"")===norm(city)&&(!postal||x.codesPostaux?.includes(postal))):[];if(matches.length!==1)return NextResponse.json({error:"Commune non identifiée de manière certaine"},{status:404});
 const m=matches[0];const [lon,lat]=m.mairie?.coordinates||[];if(!Number.isFinite(lat)||!Number.isFinite(lon))return NextResponse.json({error:"Coordonnées de la mairie indisponibles"},{status:404});return NextResponse.json({lat,lon,label:"Mairie de "+m.nom,kind:"mairie"});
 }catch{return NextResponse.json({error:"Service de cartographie indisponible"},{status:503})}
}
