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

const ignQueries:Record<NearbyCategory,string>={
 maternelle:"école maternelle,ecole maternelle,école primaire,ecole primaire",
 elementaire:"école élémentaire,ecole élémentaire,école primaire,ecole primaire",
 college:"collège,college",
 lycee:"lycée,lycee,lycée professionnel,lycée agricole",
 universite:"université,universite",
 gare:"gare ferroviaire,gare voyageurs,gare",
 hopital:"hôpital,hopital,établissement hospitalier,hôpital spécialisé",
 medecin:"médecin,medecin,cabinet médical"
};
type IgnFeature={id?:string;geometry?:{coordinates?:number[]};properties?:{id?:string;label?:string;name?:string;toponym?:string;category?:string|string[];type?:string}};
async function ignNearby(lat:number,lon:number){
 const rows=await Promise.all(nearbyCategories.map(async category=>{
  try{
   const url=new URL("https://data.geopf.fr/geocodage/reverse");url.searchParams.set("index","poi");url.searchParams.set("lat",lat.toFixed(4));url.searchParams.set("lon",lon.toFixed(4));url.searchParams.set("category",ignQueries[category.id]);url.searchParams.set("limit","6");
   const r=await fetch(url,{next:{revalidate:86400},signal:AbortSignal.timeout(8000),headers:{"Accept":"application/json"}});
   if(!r.ok)throw Error("IGN HTTP "+r.status);
   const json=await r.json() as {features?:IgnFeature[]};if(!Array.isArray(json.features))throw Error("Réponse IGN invalide");
   const items:NearbyPlace[]=[];
   for(const f of json.features){
    const p=f.properties||{},[b,a]=f.geometry?.coordinates||[];
    if(typeof a!=="number"||typeof b!=="number"||!Number.isFinite(a)||!Number.isFinite(b))continue;
    const meters=nearbyDistance(lat,lon,a,b);if(meters>nearbyRadius)continue;
    const name=String(p.name||p.label||p.toponym||category.label+" (nom non renseigné)").slice(0,200);
    if(category.id==="gare"&&/routiere|bus|tramway|metro/i.test(normalize(name)))continue;
    const id="ign/"+(p.id||f.id||a.toFixed(5)+"/"+b.toFixed(5)+"/"+normalize(name));
    items.push({id,name,categories:[category.id],lat:a,lon:b,meters});
   }
   return {ok:true,items};
  }catch{return {ok:false,items:[] as NearbyPlace[]};}
 }));
 const ok=rows.filter(x=>x.ok).length;
 if(!ok)return null;
 const merged=new Map<string,NearbyPlace>();for(const row of rows)for(const p of row.items){const existing=merged.get(p.id);if(existing){existing.categories=[...new Set([...existing.categories,...p.categories])];}else merged.set(p.id,p);}
 return {items:[...merged.values()].sort((a,b)=>a.meters-b.meters),radius:nearbyRadius,source:"IGN – Géoplateforme / BD TOPO",partial:ok<nearbyCategories.length};
}


type OdsRow=Record<string,unknown>;
async function odsNearby(host:string,dataset:string,field:string,lat:number,lon:number,select:string,extra=""){
 const url=new URL("https://"+host+"/api/explore/v2.1/catalog/datasets/"+dataset+"/records"),geom="geom'POINT("+lon.toFixed(5)+" "+lat.toFixed(5)+")'";
 url.searchParams.set("where","within_distance("+field+", "+geom+", 5 km)"+extra);
 url.searchParams.set("order_by","distance("+field+", "+geom+")");
 url.searchParams.set("select",select);url.searchParams.set("limit","100");
 const r=await fetch(url,{next:{revalidate:86400},signal:AbortSignal.timeout(8000)});
 if(!r.ok)throw Error("Source ODS HTTP "+r.status);
 const j=await r.json() as {results?:OdsRow[]};if(!Array.isArray(j.results))throw Error("Source ODS invalide");return j.results;
}
async function officialNearby(lat:number,lon:number){
 const rows:NearbyPlace[]=[],sources:string[]=[];
 await Promise.all([
  (async()=>{try{
   const data=await odsNearby("data.education.gouv.fr","fr-en-annuaire-education","position",lat,lon,"identifiant_de_l_etablissement,nom_etablissement,type_etablissement,ecole_maternelle,ecole_elementaire,position"," and etat='OUVERT'");
   for(const x of data){
    const p=x.position as {lat?:number;lon?:number}|undefined,types:NearbyCategory[]=[],type=normalize(String(x.type_etablissement||""));
    if(String(x.ecole_maternelle)==="1")types.push("maternelle");if(String(x.ecole_elementaire)==="1")types.push("elementaire");
    if(type==="college")types.push("college");if(type==="lycee")types.push("lycee");
    if(!types.length||typeof p?.lat!=="number"||typeof p.lon!=="number"||!x.nom_etablissement)continue;
    const meters=nearbyDistance(lat,lon,p.lat,p.lon);if(meters>nearbyRadius)continue;
    rows.push({id:"education/"+String(x.identifiant_de_l_etablissement),name:String(x.nom_etablissement).slice(0,200),categories:types,lat:p.lat,lon:p.lon,meters});
   }sources.push("Annuaire de l’Éducation nationale");
  }catch{console.warn("property-nearby: annuaire éducation indisponible");}})(),
  (async()=>{try{
   const data=await odsNearby("data.sncf.com","liste-des-gares","geo_point_2d",lat,lon,"code_uic,libelle,geo_point_2d"," and voyageurs='O'");
   for(const x of data){
    const p=x.geo_point_2d as {lat?:number;lon?:number}|undefined;
    if(typeof p?.lat!=="number"||typeof p.lon!=="number"||!x.libelle)continue;
    const meters=nearbyDistance(lat,lon,p.lat,p.lon);if(meters>nearbyRadius)continue;
    if(rows.some(y=>y.id==="sncf/"+String(x.code_uic)))continue;
    rows.push({id:"sncf/"+String(x.code_uic),name:"Gare de "+String(x.libelle),categories:["gare"],lat:p.lat,lon:p.lon,meters});
   }sources.push("SNCF Open Data (ODbL)");
  }catch{console.warn("property-nearby: source SNCF indisponible");}})()
 ]);
 return {rows,sources};
}
function limitResults(possible:NearbyPlace[]){
 const sorted=[...possible].sort((a,b)=>a.meters-b.meters),items:NearbyPlace[]=[],counts:Partial<Record<NearbyCategory,number>>={};
 for(const item of sorted){
  const existing=items.find(other=>normalize(other.name)===normalize(item.name)&&nearbyDistance(other.lat,other.lon,item.lat,item.lon)<100);
  if(existing){existing.categories=[...new Set([...existing.categories,...item.categories])];continue;}
  if(!item.categories.some(c=>(counts[c]||0)<6))continue;
  items.push(item);for(const c of item.categories)counts[c]=(counts[c]||0)+1;
 }return items;
}

export async function GET(req:NextRequest){
 const query=req.nextUrl.searchParams,rawLat=query.get("lat"),rawLon=query.get("lon");
 const lat=Number(rawLat),lon=Number(rawLon);
 if(!rawLat?.trim()||!rawLon?.trim()||!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)return NextResponse.json({error:"Coordonnées invalides"},{status:400});
 // La source publique IGN est prioritaire pour éviter les limitations des instances Overpass.
 const [ign,official]=await Promise.all([ignNearby(lat,lon),officialNearby(lat,lon)]);
 const verifiedCategories=new Set(official.rows.flatMap(x=>x.categories));
 const combined=limitResults([...official.rows,...(ign?.items||[]).filter(x=>!x.categories.every(c=>verifiedCategories.has(c)))]);
 const source=[...official.sources,...(ign?["IGN – Géoplateforme / BD TOPO"]:[])].join(" · ");
 if(combined.length>0)return NextResponse.json({items:combined,radius:nearbyRadius,source,partial:!ign||ign.partial||official.sources.length<2},{headers:{"Cache-Control":!ign||ign.partial||official.sources.length<2?"no-store":"public, s-maxage=86400, stale-while-revalidate=3600"}});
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
 }catch(error){console.warn("property-nearby:",error instanceof Error?error.name:"unknown");if(ign)return NextResponse.json(ign,{headers:{"Cache-Control":"no-store"}});return NextResponse.json({error:"Les données de proximité sont temporairement indisponibles."},{status:503,headers:{"Cache-Control":"no-store"}});}
}
