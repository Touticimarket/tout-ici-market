import galleries from "./modelPhotoGalleries.json";
import references from "./specimenPhotoReferences.json";
import {colmarDetail} from "./colmarDetails";
import {colmarReference} from "./colmarStock";
import {dealerMatch} from "./dealerMatches";

export type PhotoCredit={title:string;author:string;licence:string;licenseUrl:string;source:string};
type ModelPhoto=PhotoCredit & {src:string};
export function modelPhotoGallery(key:string):ModelPhoto[]{
  return (galleries as Record<string,ModelPhoto[]>)[key]??[];
}
export function specimenPhotos(id:string){
  const listing=colmarReference(id);
  const own=colmarDetail(id)?.photos??(listing?[listing.cover]:dealerMatch(id)?.photos??[]);
  if(own.length)return {photos:own,specimen:false,credits:[] as PhotoCredit[]};
  const key=(references as Record<string,string>)[id];
  const models=modelPhotoGallery(key);
  const credits=[...new Map(models.map(p=>[p.source,p])).values()];
  return {photos:models.map(p=>p.src),specimen:true,credits};
}
