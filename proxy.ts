import {NextResponse} from "next/server";
// Accès libre temporaire au catalogue de démonstration.
export function proxy(){
 const response=NextResponse.next();
 response.headers.set("Cache-Control","private, no-store");
 response.headers.set("X-Robots-Tag","noindex, nofollow");
 return response;
}
export const config={matcher:["/immobilier/specimens/:path*"]};
