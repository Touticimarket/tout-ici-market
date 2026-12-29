import type {ReactNode} from "react";
import {Film,Scan,FileText} from "lucide-react";
function safeUrl(value?:string|null){try{const u=new URL(value||"");return u.protocol==="https:"&&!u.username&&!u.password?u.href:""}catch{return ""}}
export default function PropertyMedia({videoUrl,tourUrl,planUrl,virtualTour,videoEditor,guidedTour}:{videoUrl?:string|null;tourUrl?:string|null;planUrl?:string|null;virtualTour?:ReactNode;videoEditor?:ReactNode;guidedTour?:ReactNode}){
 const video=safeUrl(videoUrl),tour=safeUrl(tourUrl),plan=safeUrl(planUrl);
 return <div className="tim-property-media" aria-label="Vidéo, visite virtuelle et plan du logement">
  <section className="tim-media-feature" id="annonce-video"><h2><Film size={18} aria-hidden="true"/> Vidéo du bien</h2><p className="tim-media-promo">Offre de lancement — 1 minute de vidéo gratuite pour présenter votre bien.</p>{video?<video controls preload="metadata" playsInline src={video}>Votre navigateur ne prend pas en charge les vidéos.</video>:<p className="tim-media-status">Aucune vidéo publiée pour ce bien.</p>}{videoEditor}</section>
  <div className="tim-media-grid">
    <section className="tim-media-feature"><h2><Scan size={18} aria-hidden="true"/> Visite virtuelle 360°</h2>{tour&&<a className="tim-media-action" href={tour} target="_blank" rel="noopener noreferrer">Ouvrir la visite virtuelle ↗</a>}{virtualTour??(!tour?<p className="tim-media-status">Visite virtuelle non publiée.</p>:null)}</section>
    <section className="tim-media-feature"><h2><FileText size={18} aria-hidden="true"/> Plan du logement</h2>{plan?<a className="tim-media-action" href={plan} target="_blank" rel="noopener noreferrer">Consulter le plan du logement ↗</a>:<p className="tim-media-status">Plan non fourni.</p>}</section>
  </div>
  {guidedTour}
 </div>;
}
