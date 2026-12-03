export const PHOTO_MAX_BYTES=10*1024*1024;
export const PHOTO_MAX_COUNT=10;
export const PHOTO_TYPES=["image/jpeg","image/png","image/webp"];
export type PhotoDimensions={width:number;height:number};
export function photoQuality(width:number,height:number){
 const longer=Math.max(width,height),shorter=Math.min(width,height);
 if(!width||!height)return {label:"Définition inconnue",level:"unknown"};
 if(longer>=3840&&shorter>=2160)return {label:"Ultra HD — définition 4K ou supérieure",level:"uhd"};
 if(longer>=1920&&shorter>=1080)return {label:"Haute définition — Full HD ou supérieure",level:"hd"};
 if(longer>=1280&&shorter>=720)return {label:"Définition correcte",level:"standard"};
 return {label:"Faible définition — photo plus grande conseillée",level:"low"};
}
export async function inspectPhoto(file:File):Promise<PhotoDimensions>{
 if(!PHOTO_TYPES.includes(file.type)||file.size>PHOTO_MAX_BYTES||file.size===0)throw Error("JPG, PNG ou WebP, 10 Mo maximum.");
 const url=URL.createObjectURL(file);
 try{return await new Promise<PhotoDimensions>((resolve,reject)=>{
  const image=new Image();
  image.onload=()=>{const width=image.naturalWidth,height=image.naturalHeight;if(width>0&&height>0)resolve({width,height});else reject(Error("Dimensions de photo invalides."))};
  image.onerror=()=>reject(Error("Image illisible."));
  image.src=url;
 })}finally{URL.revokeObjectURL(url)}
}
export async function checkPhotos(files:File[]){
 const accepted:File[]=[],rejected:string[]=[],warnings:string[]=[];
 for(const file of files){try{const d=await inspectPhoto(file);accepted.push(file);if(photoQuality(d.width,d.height).level==="low")warnings.push(file.name)}catch{rejected.push(file.name)}}
 return {accepted,rejected,warnings};
}
