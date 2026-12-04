export const PHOTO_MAX_BYTES=10*1024*1024;
export const PHOTO_MAX_COUNT=20;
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

/** Resize without cropping, stretching or artificial enlargement. Keep the original if encoding fails. */
export async function optimizeListingPhoto(file:File):Promise<File>{
 let url="";
 try{
  await inspectPhoto(file);
  url=URL.createObjectURL(file);
  const image=await new Promise<HTMLImageElement>((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(Error("Image illisible"));img.src=url});
  const w=image.naturalWidth,h=image.naturalHeight,scale=Math.min(1,2560/Math.max(w,h));
  const canvas=document.createElement("canvas");canvas.width=Math.max(1,Math.round(w*scale));canvas.height=Math.max(1,Math.round(h*scale));
  const ctx=canvas.getContext("2d");if(!ctx)return file;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";ctx.drawImage(image,0,0,canvas.width,canvas.height);
  const blob=await new Promise<Blob|null>(resolve=>canvas.toBlob(resolve,"image/webp",0.9));
  if(!blob||blob.type!=="image/webp"||blob.size>PHOTO_MAX_BYTES||blob.size===0)return file;
  if(scale===1&&blob.size>=file.size)return file;
  return new File([blob],file.name.replace(/\.[^.]+$/,"")+".webp",{type:"image/webp",lastModified:file.lastModified});
 }catch{return file}finally{if(url)URL.revokeObjectURL(url)}
}
