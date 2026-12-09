import {specimenPhotos} from "../lib/specimenPhotos";
import VehicleCover from "./VehicleCover";

export default function SpecimenCover({id,title,labelClass}: {id:string;title:string;labelClass?:string}){
  const gallery=specimenPhotos(id);
  const label=gallery.specimen?"Photo spécimen":"Photo du vendeur";
  return <VehicleCover photos={gallery.photos} title={title+" — "+label}
    style={{display:"block",width:"100%",aspectRatio:"4 / 3",objectFit:"contain"}}
    sellerLabel={(gallery.specimen||labelClass)?<span className={labelClass} style={{position:"absolute",top:8,left:8,zIndex:1,background:"#ffcf06",color:"#082b60",padding:"4px 8px",borderRadius:5,fontSize:12,fontWeight:800}}>{label}</span>:undefined}
    fallback={<span>Photo momentanément indisponible</span>}/>;
}
