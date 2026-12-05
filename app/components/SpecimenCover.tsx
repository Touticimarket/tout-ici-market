import {colmarDetail} from "../lib/colmarDetails";
import {colmarReference} from "../lib/colmarStock";
import {dealerMatch} from "../lib/dealerMatches";
import {specimenVisual} from "../lib/specimenVisuals";
import {SpecimenVisual} from "./SpecimenGallery";
import VehicleCover from "./VehicleCover";

export default function SpecimenCover({id, title, labelClass}: {id: string; title: string; labelClass?: string}) {
  const colmar = colmarDetail(id);
  const reference = colmarReference(id);
  const photos = colmar?.photos ?? (reference ? [reference.cover] : dealerMatch(id)?.photos ?? []);
  const illustration = specimenVisual(id);
  return <VehicleCover photos={photos} title={title}
    style={{display:"block", width:"100%", aspectRatio:"4 / 3", objectFit:"contain"}}
    sellerLabel={labelClass && <span className={labelClass}>PHOTO DU VENDEUR</span>}
    fallback={illustration ? <>
      {labelClass && <span className={labelClass}>ILLUSTRATION</span>}
      <SpecimenVisual id={id} title={title}/>
    </> : <div className="placeholder-photo" role="img" aria-label={`${title} · photo à consulter chez le vendeur`}>
      Photo disponible sur le catalogue source
    </div>}/>;
}
