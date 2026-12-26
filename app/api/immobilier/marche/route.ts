import {NextRequest,NextResponse} from "next/server";
type Obj=Record<string,unknown>;
const DVF="851d342f-9c96-41c1-924a-11a7a7aae8a6";
const RENT=[["Appartement","55b34088-0964-415f-9df7-d87dd98a09be"],["Maison","129f764d-b613-44e4-952c-5ff50a8c9b73"]] as const;
const value=(v:unknown)=>{if(v===null||v===undefined||v==="")return null;const n=Number(String(v).replace(",","."));return Number.isFinite(n)&&n>=0?n:null};
const matches=(v:unknown,code:string)=>String(v??"").toUpperCase().padStart(5,"0")===code;
async function rows(id:string,field:string,code:string){const url=new URL("https://tabular-api.data.gouv.fr/api/resources/"+id+"/data/");url.searchParams.set(field+"__exact",code);url.searchParams.set("page_size","10");const r=await fetch(url,{next:{revalidate:604800},signal:AbortSignal.timeout(9000)});if(!r.ok)throw Error("Source indisponible");const j=await r.json();if(!Array.isArray(j.data))throw Error("Format inattendu");return (j.data as Obj[]).filter(x=>matches(x[field],code))}
export async function GET(req:NextRequest){
 const code=(req.nextUrl.searchParams.get("code")||"").toUpperCase();if(!/^(?:[0-9]{5}|2[AB][0-9]{3})$/.test(code))return NextResponse.json({error:"Code INSEE invalide"},{status:400});
 const covered=!/^(57|67|68|976)/.test(code);
 const results=await Promise.allSettled([covered?rows(DVF,"code_geo",code):Promise.resolve([]),...RENT.map(([,id])=>rows(id,"INSEE_C",code))]);
 const dvf=results[0].status==="fulfilled"?results[0].value.find(x=>x.echelle_geo==="commune"):undefined;
 const sales=dvf?[["Appartement","appartement"],["Maison","maison"]].map(([type,key])=>({type,median:value(dvf["med_prix_m2_whole_"+key]),mean:value(dvf["moy_prix_m2_whole_"+key]),count:value(dvf["nb_ventes_whole_"+key])})).filter(x=>x.median!==null&&x.median>0&&x.count!==null&&x.count>=5):[];
 const rents=RENT.flatMap(([type],i)=>{const r=results[i+1];if(r.status!=="fulfilled"||!r.value[0])return [];const x=r.value[0],median=value(x.loypredm2);return median!==null&&median>0?[{type,median,lower:value(x["lwr.IPm2"]),upper:value(x["upr.IPm2"]),count:value(x.nbobs_com),r2:value(x.R2_adj)}]:[]});
 return NextResponse.json({code,covered,sales,rents,salesStatus:!covered?"non_couvert":results[0].status==="rejected"?"indisponible":sales.length?"ok":"insuffisant",rentsStatus:results.slice(1).some(r=>r.status==="rejected")?"partiel":rents.length?"ok":"absent",sourceDate:new Date().toISOString()},{headers:{"Cache-Control":sales.length||rents.length?"public, max-age=3600, s-maxage=86400":"no-store"}});
}
