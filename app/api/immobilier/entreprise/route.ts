import {NextRequest,NextResponse} from "next/server";
export async function GET(req:NextRequest){
 const id=(req.nextUrl.searchParams.get("id")||"").trim();
 if(!/^(\d{9}|\d{14})$/.test(id))return NextResponse.json({error:"SIREN ou SIRET invalide"},{status:400});
 try{const response=await fetch("https://recherche-entreprises.api.gouv.fr/search?q="+id,{next:{revalidate:86400},signal:AbortSignal.timeout(7000)});
 if(!response.ok)throw Error("Source indisponible");const data=await response.json();const rows=Array.isArray(data.results)?data.results:[];const r=rows.find((x:Record<string,unknown>)=>x.siren===id.slice(0,9));
 if(!r)return NextResponse.json({error:"Entreprise non trouvée dans le registre public"},{status:404});
 const siege=r.siege||{};const exact=id.length===9||siege.siret===id||(Array.isArray(r.matching_etablissements)&&r.matching_etablissements.some((e:Record<string,unknown>)=>e.siret===id));
 return NextResponse.json({siren:r.siren,nom:r.nom_complet,etat:r.etat_administratif,activite:r.activite_principale,siretCorrespondant:exact,source:"https://annuaire-entreprises.data.gouv.fr/entreprise/"+r.siren});
 }catch{return NextResponse.json({error:"Registre temporairement indisponible"},{status:502})}
}
