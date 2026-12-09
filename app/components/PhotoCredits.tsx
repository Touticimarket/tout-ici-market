import type {PhotoCredit} from "../lib/specimenPhotos";

export default function PhotoCredits({credits}:{credits:PhotoCredit[]}){
  if(!credits.length)return null;
  return <details style={{margin:"16px auto",maxWidth:1200,padding:"0 16px"}}>
    <summary>Crédits des photos spécimens</summary>
    <ul>{credits.map(photo=><li key={photo.source}>
      <a href={photo.source}>{photo.title}</a> · {photo.author}{photo.licence&&<> · {photo.licenseUrl?<a href={photo.licenseUrl}>{photo.licence}</a>:photo.licence} · Format WebP</>}
    </li>)}</ul>
  </details>;
}
