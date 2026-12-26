import {NextRequest,NextResponse} from "next/server";
type Obj=Record<string,unknown>;
const DVF="03fba98d-885b-43c0-8986-d299cabc29da";
const valid=(s:string)=>/^(?:[0-9]{5}|2[AB][0-9]{3})$/.test(s);
const positive=(v:unknown)=>{if(v===null||v===undefined||v==="")return null;const n=Number(v);return Number.isFinite(n)&&n>0?n:null};
export async function GET(req:NextRequest){
 const code=(req.nextUrl.searchParams.get("code")||"").toUpperCase();
 if(!valid(code))return NextResponse.json({error:"Code INSEE invalide"},{status:400});
 if(/^(57|67|68|976)/.test(code))return NextResponse.json({code,status:"non_couvert",rows:[]},{headers:{"Cache-Control":"public, max-age=3600"}});
 try{
  const url=new URL("https://tabular-api.data.gouv.fr/api/resources/"+DVF+"/data/");
  url.searchParams.set("code_geo__exact",code);url.searchParams.set("echelle_geo__exact","commune");url.searchParams.set("page_size","100");
  const res=await fetch(url,{next:{revalidate:86400},signal:AbortSignal.timeout(12000)});
  if(!res.ok)throw Error();const j=await res.json();if(!Array.isArray(j.data)||j.links?.next)throw Error();
  const raw=(j.data as Obj[]).filter(x=>String(x.code_geo).toUpperCase().padStart(5,"0")===code&&x.echelle_geo==="commune"&&/^\d{4}-(0[1-9]|1[0-2])$/.test(String(x.annee_mois)));
  const rows=raw.flatMap(x=>[["Maison","maison"],["Appartement","appartement"],["Local commercial","local"]].flatMap(([type,key])=>{
   const count=positive(x["nb_ventes_"+key]),mean=positive(x["moy_prix_m2_"+key]),median=positive(x["med_prix_m2_"+key]);
   return count!==null&&count>=5&&mean!==null&&median!==null?[{month:String(x.annee_mois),type,count,mean,median}]:[];
  })).sort((a,b)=>b.month.localeCompare(a.month));
  const latest=raw.map(x=>String(x.annee_mois)).sort().pop()||null;
  return NextResponse.json({code,status:rows.length?"ok":"insuffisant",latest,rows},{headers:{"Cache-Control":"public, max-age=3600, s-maxage=86400"}});
 }catch{return NextResponse.json({code,status:"indisponible",rows:[]},{status:502})}
}
