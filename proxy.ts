import {NextRequest,NextResponse} from "next/server";
import {timingSafeEqual} from "node:crypto";
export function proxy(req:NextRequest){
 const password=process.env.IMMO_TEST_PASSWORD;
 const expected=Buffer.from("Basic "+Buffer.from("toutici:"+ (password||"")).toString("base64"));
 const received=Buffer.from(req.headers.get("authorization")||"");
 if(password&&received.length===expected.length&&timingSafeEqual(received,expected)){
 const response=NextResponse.next();response.headers.set("Cache-Control","private, no-store");response.headers.set("X-Robots-Tag","noindex, nofollow");return response;
 }
 return new NextResponse("Espace privé de démonstration immobilière.",{status:401,headers:{"WWW-Authenticate":'Basic realm="Immobilier test", charset="UTF-8"',"Cache-Control":"private, no-store","X-Robots-Tag":"noindex, nofollow"}});
}
export const config={matcher:["/immobilier/specimens/:path*"]};
