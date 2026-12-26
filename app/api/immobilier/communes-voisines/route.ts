import {NextRequest,NextResponse} from "next/server";
type Obj=Record<string,unknown>;
type Commune={code:string;nom:string;centre?:{coordinates?:number[]}};
const DVF="851d342f-9c96-41c1-924a-11a7a7aae8a6";
const n=(x:unknown)=>x===null||x===undefined||x===""?NaN:Number(x);
const covered=(code:string)=>!/^(57|67|68|976)/.test(code);
async function get(url:string){const r=await fetch(url,{next:{revalidate:86400},signal:AbortSignal.timeout(9000)});if(!r.ok)throw Error();return r.json()}
function center(c:Commune){const a=c.centre?.coordinates;return a?.length===2&&a.every(Number.isFinite)?a:null}
function distance(a:number[],b:number[]){const rad=Math.PI/180;const dlat=(b[1]-a[1])*rad,dlon=(b[0]-a[0])*rad;return 6371*2*Math.asin(Math.min(1,Math.sqrt(Math.sin(dlat/2)**2+Math.cos(a[1]*rad)*Math.cos(b[1]*rad)*Math.sin(dlon/2)**2)))}
export async function GET(req:NextRequest){
 const code=(req.nextUrl.searchParams.get("code")||"").toUpperCase(),radius=Number(req.nextUrl.searchParams.get("radius")||10),type=req.nextUrl.searchParams.get("type")||"Appartement";
 if(!/^(?:[0-9]{5}|2[AB][0-9]{3})$/.test(code)||![5,10,20].includes(radius)||!["Maison","Appartement","Local commercial"].includes(type))return NextResponse.json({error:"Paramètres invalides"},{status:400});
 if(!covered(code))return NextResponse.json({status:"non_couvert",rows:[]});
 try{
 const dep=code.startsWith("97")?code.slice(0,3):code.slice(0,2);
 const communes=await get("https://geo.api.gouv.fr/departements/"+dep+"/communes?fields=nom,code,centre") as Commune[];
 const origin=communes.find(c=>c.code===code),a=origin?center(origin):null;
 if(!a)throw Error();
 const nearby=communes.flatMap(c=>{const b=center(c);return c.code!==code&&b?[{c,km:distance(a,b)}]:[]}).filter(x=>x.km<=radius).sort((a,b)=>a.km-b.km).slice(0,5);
 const key=type==="Maison"?"maison":type==="Appartement"?"appartement":"local";
 const results=await Promise.allSettled(nearby.map(async ({c,km})=>{
  const u=new URL("https://tabular-api.data.gouv.fr/api/resources/"+DVF+"/data/");u.searchParams.set("code_geo__exact",c.code);u.searchParams.set("echelle_geo__exact","commune");u.searchParams.set("page_size","10");
  const j=await get(u.toString());if(!Array.isArray(j.data))throw Error();
  const x=(j.data as Obj[]).find(x=>String(x.code_geo).toUpperCase().padStart(5,"0")===c.code&&x.echelle_geo==="commune");
  if(!x)return null;
  const count=n(x["nb_ventes_whole_"+key]),median=n(x["med_prix_m2_whole_"+key]),mean=n(x["moy_prix_m2_whole_"+key]);
  return Number.isFinite(count)&&count>=5&&Number.isFinite(median)&&median>0&&Number.isFinite(mean)&&mean>0?{name:c.nom,km:Math.round(km*10)/10,count,median,mean}:null;
 }));
 const rows=results.flatMap(r=>r.status==="fulfilled"&&r.value?[r.value]:[]);
 return NextResponse.json({status:results.some(r=>r.status==="rejected")?"partiel":rows.length?"ok":"insuffisant",rows},{headers:{"Cache-Control":"public, max-age=3600, s-maxage=86400"}});
 }catch{return NextResponse.json({status:"indisponible",rows:[]},{status:502})}
}
