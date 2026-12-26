import {NextRequest,NextResponse} from "next/server";
type Obj=Record<string,unknown>;
const obj=(x:unknown):Obj=>x&&typeof x==="object"&&!Array.isArray(x)?x as Obj:{};
const arr=(x:unknown):unknown[]=>Array.isArray(x)?x:[];
const str=(x:unknown)=>typeof x==="string"?x:"";
const num=(x:unknown)=>typeof x==="number"&&Number.isFinite(x)?x:null;
async function get(url:string,ttl=86400):Promise<unknown>{const r=await fetch(url,{next:{revalidate:ttl},signal:AbortSignal.timeout(7000),headers:{Accept:"application/json"}});if(!r.ok)throw Error("Source indisponible");return r.json()}
export async function GET(req:NextRequest){
 const code=(req.nextUrl.searchParams.get("code")||"").toUpperCase();
 if(!/^(?:[0-9]{5}|2[AB][0-9]{3})$/.test(code))return NextResponse.json({error:"Code INSEE invalide"},{status:400});
 try{
 const c=obj(await get("https://geo.api.gouv.fr/communes/"+code+"?fields=nom,code,codeDepartement,codeRegion,population,centre,departement,region,codesPostaux"));
 if(str(c.code)!==code||!str(c.nom))return NextResponse.json({error:"Commune non confirmée"},{status:404});
 const schoolUrl=new URL("https://data.education.gouv.fr/api/explore/v2.1/catalog/datasets/fr-en-annuaire-education/records");
 schoolUrl.searchParams.set("where",'code_commune="'+code+'" AND etat="OUVERT"');
 schoolUrl.searchParams.set("select","nom_etablissement,type_etablissement,statut_public_prive,identifiant_de_l_etablissement");
 schoolUrl.searchParams.set("order_by","type_etablissement,nom_etablissement");schoolUrl.searchParams.set("limit","20");
 const [risk,urban,education]=await Promise.allSettled([get("https://www.georisques.gouv.fr/api/v1/gaspar/risques?code_insee="+code),get("https://apicarto.ign.fr/api/gpu/municipality?insee="+code),get(schoolUrl.toString())]);
 const risks:string[]=[];let riskAvailable=false;
 if(risk.status==="fulfilled"){const body=obj(risk.value);if(Array.isArray(body.data)){riskAvailable=true;for(const item of arr(body.data)){const row=obj(item);for(const val of arr(row.risques_detail)){const item=obj(val);const label=typeof val==="string"?val:str(item.libelle_risque)||str(item.libelle)||str(item.risque);if(label&&label.length<=200&&!risks.includes(label))risks.push(label)}}}}
 const urbanRow=urban.status==="fulfilled"?arr(obj(urban.value).features).map(x=>obj(obj(x).properties)).find(x=>str(x.insee)===code):undefined;
 const schoolBody=education.status==="fulfilled"?obj(education.value):{};
 const schools={available:Array.isArray(schoolBody.results)&&num(schoolBody.total_count)!==null,total:num(schoolBody.total_count),items:arr(schoolBody.results).map(obj).map(x=>({name:str(x.nom_etablissement),type:str(x.type_etablissement),status:str(x.statut_public_prive),id:str(x.identifiant_de_l_etablissement)})).filter(x=>x.name&&x.id)};
 const center=arr(obj(c.centre).coordinates);const lon=num(center[0]),lat=num(center[1]);const dep=str(c.codeDepartement);
 return NextResponse.json({commune:{code,nom:str(c.nom),departement:str(obj(c.departement).nom)||dep,region:str(obj(c.region).nom)||str(c.codeRegion),population:num(c.population),lat,lon},risques:{available:riskAvailable,labels:risks.slice(0,40)},urbanisme:{available:!!urbanRow,rnu:typeof urbanRow?.is_rnu==="boolean"?urbanRow.is_rnu:null},schools,dvf:{covered:!["57","67","68","976"].includes(dep),url:"https://explore.data.gouv.fr/fr/immobilier"},sourceDate:new Date().toISOString()},{headers:{"Cache-Control":"public, max-age=3600, s-maxage=86400, stale-while-revalidate=3600"}});
 }catch{return NextResponse.json({error:"Annuaire officiel des communes temporairement indisponible"},{status:502})}
}
