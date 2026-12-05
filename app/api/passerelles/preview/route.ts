import {NextRequest, NextResponse} from "next/server";
import {timingSafeEqual} from "node:crypto";
import {normalizeFeed, type Vertical} from "../../../../lib/imports/normalize";
export const runtime = "nodejs";
/**
 * Route serveur de prévalidation pour les partenaires autorisés.
 * Aucun import automatique en base et aucune publication publique.
 * Le token reste uniquement côté serveur (PAS de NEXT_PUBLIC_).
 */
function equalSecret(actual: string, expected: string): boolean {
  const a=Buffer.from(actual);const b=Buffer.from(expected);
  return a.length===b.length && timingSafeEqual(a,b);
}
export async function POST(request: NextRequest) {
  const token=process.env.FEED_IMPORT_PREVIEW_TOKEN;
  if (!token || token.length<32) return NextResponse.json({error:"Passerelle non configurée"},{status:503});
  const auth=request.headers.get("authorization") || "";
  if(!auth.startsWith("Bearer ") || !equalSecret(auth.slice(7),token))
    return NextResponse.json({error:"Non autorisé"},{status:401});
  if(!request.headers.get("content-type")?.toLowerCase().includes("application/json"))
    return NextResponse.json({error:"Content-Type application/json requis"},{status:415});
  const len=Number(request.headers.get("content-length")||"0");
  if(len>1024*1024) return NextResponse.json({error:"Lot supérieur à 1 Mo"},{status:413});
  try {
    const body=await request.text();
    if(Buffer.byteLength(body,"utf8")>1024*1024)return NextResponse.json({error:"Lot supérieur à 1 Mo"},{status:413});
    const parsed=JSON.parse(body);
    const vertical=parsed?.vertical as Vertical;
    if(vertical!=="automobile"&&vertical!=="immobilier")
      return NextResponse.json({error:"Rubrique non prise en charge"},{status:422});
    const result=normalizeFeed(parsed?.listings,parsed?.source_id,vertical);
    return NextResponse.json({mode:"preview_only",published:0,source_id:parsed.source_id,vertical,...result});
  }catch(e){
    return NextResponse.json({error:e instanceof Error?e.message:"Format incorrect"},{status:400});
  }
}
