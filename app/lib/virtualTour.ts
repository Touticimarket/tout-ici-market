import {supabase} from "./supabaseClient";
export type TourTarget="auto"|"market"|"pro";
export type TourInput={file:File;title:string};
export type TourRow={id:string;position:number;titre:string;chemin:string};
export const TOUR_BUCKET="tim-visites-360";
export const TOUR_MAX=8;
export async function preparePanorama(file:File):Promise<File>{
 if(!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>10*1024*1024)throw Error("Panorama JPG, PNG ou WEBP, 10 Mo maximum.");
 const bitmap=await createImageBitmap(file);
 try{if(bitmap.width<1600||Math.abs(bitmap.width/bitmap.height-2)>.035)throw Error("Une véritable photo panoramique 360° au format 2:1, d’au moins 1600 × 800 pixels, est nécessaire.");
 const width=Math.min(4096,bitmap.width),height=Math.round(width/2);const canvas=document.createElement("canvas");canvas.width=width;canvas.height=height;const ctx=canvas.getContext("2d");if(!ctx)throw Error("Traitement photo indisponible.");ctx.drawImage(bitmap,0,0,width,height);const blob=await new Promise<Blob|null>(resolve=>canvas.toBlob(resolve,"image/jpeg",.9));if(!blob||blob.size>10*1024*1024)throw Error("Impossible de préparer le panorama.");return new File([blob],"panorama.jpg",{type:"image/jpeg"})}finally{bitmap.close()}
}
export async function listTour(type:TourTarget,id:string){const {data,error}=await supabase.from("tim_visites_360").select("id,position,titre,chemin").eq("target_type",type).eq("target_id",id).order("position");if(error)throw error;return (data||[]) as TourRow[]}
export async function addTour(type:TourTarget,id:string,inputs:TourInput[]){
 if(!inputs.length)return;
 const {data:{user}}=await supabase.auth.getUser();if(!user)throw Error("Connexion nécessaire.");
 const rows=await listTour(type,id);const free=Array.from({length:TOUR_MAX},(_,i)=>i+1).filter(n=>!rows.some(r=>r.position===n));if(inputs.length>free.length)throw Error("Maximum 8 panoramas par visite.");
 for(let i=0;i<inputs.length;i++){
 const file=await preparePanorama(inputs[i].file),title=inputs[i].title.trim().slice(0,70)||"Panorama "+free[i];const path=user.id+"/"+type+"/"+id+"/"+crypto.randomUUID()+".jpg";
 const up=await supabase.storage.from(TOUR_BUCKET).upload(path,file,{contentType:"image/jpeg",upsert:false});if(up.error)throw up.error;
 const row=await supabase.from("tim_visites_360").insert({owner_id:user.id,target_type:type,target_id:id,position:free[i],titre:title,chemin:path});
 if(row.error){await supabase.storage.from(TOUR_BUCKET).remove([path]);throw row.error}
 }
}
export async function removeTour(row:TourRow){const d=await supabase.from("tim_visites_360").delete().eq("id",row.id).select("id").maybeSingle();if(d.error||!d.data)throw Error("Suppression non autorisée.");const r=await supabase.storage.from(TOUR_BUCKET).remove([row.chemin]);if(r.error)throw r.error}
