import {NextRequest,NextResponse} from "next/server";
import {nearbyCategories,nearbyDistance,nearbyRadius,type NearbyCategory,type NearbyPlace} from "../../lib/nearby";
type OsmElement={type?:string;id?:number;lat?:number;lon?:number;center?:{lat:number;lon:number};tags?:Record<string,string>};
const normalize=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function categories(tags:Record<string,string>):NearbyCategory[]{
 const result=new Set<NearbyCategory>(),amenity=tags.amenity,health=tags.healthcare,railway=tags.railway;
 if(amenity==="school"){
  const type=normalize(tags["school:FR"]||""),name=normalize(tags.name||""),level=tags["isced:level"]||"";
  const evidence=type||name;
  if(/maternelle|primaire/.test(evidence)||/(^|[;, -])0($|[;, -])/.test(level))result.add("maternelle");
  if(/elementaire|primaire/.test(evidence)||/(^|[;, -])1($|[;, -])/.test(level))result.add("elementaire");
  if(/college|secondaire/.test(evidence)||/(^|[;, -])2($|[;, -])/.test(level))result.add("college");
  if(/lycee|secondaire/.test(evidence)||/(^|[;, -])3($|[;, -])/.test(level))result.add("lycee");
 }
 if(amenity==="university")result.add("universite");
 if((railway==="station"||railway==="halt")&&tags.station!=="subway"&&tags.station!=="light_rail"&&tags.usage!=="industrial"&&tags.usage!=="freight")result.add("gare");
 if(amenity==="hospital"||health==="hospital")result.add("hopital");
 if(amenity==="doctors"||health==="doctor")result.add("medecin");
 return [...result];
}
export async function GET(req:NextRequest){
 const query=req.nextUrl.searchParams,rawLat=query.get("lat"),rawLon=query.get("lon");
 const lat=Number(rawLat),lon=Number(rawLon);
 if(!rawLat?.trim()||!rawLon?.trim()||!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)return NextResponse.json({error:"Coordonnées invalides"},{status:400});
 // Grille arrondie pour mutualiser le cache des recherches proches. Seul le repère public est utilisé.
 const centerLat=Number(lat.toFixed(4)),centerLon=Number(lon.toFixed(4));
 const around="(around:"+nearbyRadius+","+centerLat+","+centerLon+")";
 const q="[out:json][timeout:12];(nwr"+around+'["amenity"~"^(school|university|hospital|doctors)$"];nwr'+around+'["healthcare"~"^(hospital|doctor)$"];nwr'+around+'["railway"~"^(station|halt)$"];);out center;';
 try{
  const url=new URL("https://overpass.private.coffee/api/interpreter");url.searchParams.set("data",q);
  const response=await fetch(url,{next:{revalidate:86400},signal:AbortSignal.timeout(16000),headers:{"Accept":"application/json"}});
  if(!response.ok){console.warn("property-nearby: source HTTP",response.status);throw Error("Source indisponible");}
  const data=await response.json() as {elements?:OsmElement[];remark?:string};
  if(!Array.isArray(data.elements)||data.remark){console.warn("property-nearby: réponse source incomplète");throw Error("Réponse incomplète");}
  const possible:NearbyPlace[]=[];
  for(const item of data.elements){
   const tags=item.tags||{},types=categories(tags),a=item.lat??item.center?.lat,b=item.lon??item.center?.lon;
   if(!types.length||typeof a!=="number"||typeof b!=="number"||!Number.isFinite(a)||!Number.isFinite(b)||typeof item.id!=="number"||!item.type)continue;
   const meters=nearbyDistance(lat,lon,a,b);if(meters>nearbyRadius)continue;
   const label=nearbyCategories.find(c=>c.id===types[0])?.label||"Établissement";
   const name=String(tags.name||tags["name:fr"]||label+" (nom non renseigné)").slice(0,200);
   possible.push({id:item.type+"/"+item.id,name,categories:types,lat:a,lon:b,meters});
  }
  possible.sort((a,b)=>a.meters-b.meters);
  const items:NearbyPlace[]=[],counts:Partial<Record<NearbyCategory,number>>={};
  for(const item of possible){
   if(items.some(other=>normalize(other.name)===normalize(item.name)&&!item.name.includes("nom non renseigné")&&nearbyDistance(other.lat,other.lon,item.lat,item.lon)<100))continue;
   if(!item.categories.some(c=>(counts[c]||0)<6))continue;
   items.push(item);for(const c of item.categories)counts[c]=(counts[c]||0)+1;
  }
  return NextResponse.json({items,radius:nearbyRadius,source:"OpenStreetMap"},{headers:{"Cache-Control":"public, s-maxage=86400, stale-while-revalidate=3600"}});
 }catch(error){console.warn("property-nearby:",error instanceof Error?error.name:"unknown");return NextResponse.json({error:"Les données de proximité sont temporairement indisponibles."},{status:503,headers:{"Cache-Control":"no-store"}});}
}
