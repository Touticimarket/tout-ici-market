"use client";
import ListingPriceInfo from "./ListingPriceInfo";
import PublicLocationMap from "./PublicLocationMap";
import {Breadcrumbs} from "./SiteBackLink";
import {useEffect,useState} from "react";
import {supabase} from "../lib/supabaseClient";
import FavoriteAnnonceButton from "./FavoriteAnnonceButton";
import ListingVideoEditor from "./ListingVideoEditor";
import GuidedPhotoTour from "./GuidedPhotoTour";
import ShareLinks from "./ShareLinks";
import ContacterVendeur from "./ContacterVendeur";
import UniversalListingStyle from "./UniversalListingStyle";
import DealerShowcase,{ShowroomGallery} from "./DealerShowcase";
import {SellerStars} from "./ProfessionalSellerCard";
import {checkPhotos,photoQuality,type PhotoDimensions} from "../lib/photoQuality";
import VehicleIdentityFields,{registerVehicleIdentity} from "./VehicleIdentityFields";
import {vehicleEquipment} from "../lib/vehicleEquipment";
import {norm} from "../lib/vehicleSearchFilters";
import {ChevronLeft,ChevronRight,Play,Image as ImageIcon,Camera,ShieldCheck,ArrowLeft,MapPin,Printer,Link2,Pencil,LockKeyhole,Maximize2,Check,BatteryCharging,Gauge,CalendarDays,Fuel,Settings2,Zap,CarFront,UsersRound,ChevronDown} from "lucide-react";

// Barème indicatif interne, non contractuel. Modifier uniquement dans le code administré.
const AUTO_CREDIT_DURATIONS=[12,24,36,48,60,72,84] as const;
const AUTO_CREDIT_GRID=[
 {min:3000,max:5000,rates:[5.99,6.49,6.49,6.79,6.99,7.19,7.49]},
 {min:5000,max:10000,rates:[5.99,6.49,6.49,6.79,6.99,7.19,7.49]},
 {min:10000,max:15000,rates:[5.49,5.99,5.99,6.49,6.49,6.79,6.99]},
 {min:15000,max:20000,rates:[5.49,5.79,5.79,5.49,5.99,6.49,6.79]},
 {min:20000,max:30000,rates:[5.49,5.79,5.79,5.99,5.99,6.49,6.79]},
 {min:30000,max:40000,rates:[5.49,5.79,5.79,5.99,5.99,6.49,6.79]},
 {min:40000,max:50000,rates:[5.49,5.79,5.79,5.99,5.99,6.49,6.79]},
 {min:50000,max:75000.01,rates:[5.49,5.79,5.79,5.99,5.99,6.49,6.79]}
];
function CreditSimulator({price}:{price:number|null}){
 const [amount,setAmount]=useState(price!=null&&price>0?String(price):"");
 const [deposit,setDeposit]=useState("0");
 const [months,setMonths]=useState(60);
 const value=(v:string)=>v.trim()===""?NaN:Number(v);
 const purchase=value(amount),cash=value(deposit);
 const capital=purchase-cash;
 const band=AUTO_CREDIT_GRID.find(x=>capital>=x.min&&capital<x.max);
 const annual=capital===0?0:band?.rates[AUTO_CREDIT_DURATIONS.findIndex(n=>n===months)]??NaN;
 const valid=Number.isFinite(purchase)&&purchase>0&&purchase<=100000000&&Number.isFinite(cash)&&cash>=0&&cash<=purchase&&Number.isFinite(annual)&&annual>=0&&annual<=100;
 const principal=valid?purchase-cash:0;
 const r=valid?Math.expm1(Math.log1p(annual/100)/12):0;
 const monthly=principal===0?0:r===0?principal/months:principal*r/(-Math.expm1(-months*Math.log1p(r)));
 const total=monthly*months;
 const euros=(n:number)=>n.toLocaleString("fr-FR",{style:"currency",currency:"EUR",minimumFractionDigits:2,maximumFractionDigits:2});
 const durations=AUTO_CREDIT_DURATIONS;
 return <section className="panel tim-credit" id="ad-financement" aria-label="Simulation de crédit">
  <h2><Gauge size={20} strokeWidth={1.8}/> Financer mon véhicule</h2>
  <div className="tim-credit-intro">Calculez votre budget en quelques secondes.</div>
  <div className="tim-credit-fields">
   <label>Prix de l’annonce <span className="tim-credit-input"><input type="number" min="0" max="100000000" step="0.01" value={amount} onChange={e=>setAmount(e.target.value)} inputMode="decimal"/><span>€</span></span></label>
   <label>Apport personnel <span className="tim-credit-input"><input type="number" min="0" max={Number.isFinite(purchase)?purchase:undefined} step="0.01" value={deposit} onChange={e=>setDeposit(e.target.value)} inputMode="decimal"/><span>€</span></span></label>
   <label>TAEG fixe indicatif <span className="tim-credit-input"><LockKeyhole size={15}/><output aria-live="polite">{Number.isFinite(annual)?annual.toLocaleString("fr-FR",{minimumFractionDigits:2,maximumFractionDigits:2})+" %":"—"}</output></span></label>
  </div>
  <div className="tim-credit-duration"><strong>Durée du crédit</strong><span>{months} mois</span></div>
  <input aria-label="Durée du crédit en mois" type="range" min={12} max={84} step={12} value={months} onChange={e=>setMonths(Number(e.target.value))} style={{width:"100%",accentColor:"#174e90"}}/><div className="tim-credit-options" role="group" aria-label="Durée en mois">{durations.map(n=><button key={n} type="button" aria-pressed={months===n} onClick={()=>setMonths(n)}>{n}</button>)}</div>
  {valid?<div aria-live="polite">
   <div className="tim-credit-payment"><small>Mensualité estimée</small><strong>{euros(monthly)}<span> / mois</span></strong><div>{months} mensualités · taux annuel {annual.toLocaleString("fr-FR")} %</div></div>
   <dl className="tim-credit-totals"><div><dt>Montant emprunté</dt><dd>{euros(principal)}</dd></div><div><dt>Coût estimé des intérêts</dt><dd>{euros(Math.max(0,total-principal))}</dd></div><div><dt>Total des remboursements</dt><dd>{euros(total)}</dd></div><div><dt>Coût total avec apport</dt><dd>{euros(total+cash)}</dd></div></dl>
  </div>:<p className="tim-credit-error" role="status">Renseignez un prix positif et un apport valide. Le barème couvre un capital emprunté de 3 000 à 75 000 € (ou un achat sans crédit).</p>}
  <button type="button" className="tim-credit-reset" onClick={()=>{setAmount(price!=null&&price>0?String(price):"");setDeposit("0");setMonths(60)}}>Réinitialiser la simulation</button>
  <p className="tim-credit-note">Simulation indicative, sans engagement, à échéances constantes, hors frais et assurance. Le TAEG indicatif est issu d’un barème interne provisoire selon le capital et la durée, et ne constitue pas un taux contractuel ni une offre de crédit. Aucun financement n’est proposé par TOUT ICI ANNONCES.</p>
  <p className="tim-credit-warning">Un crédit vous engage et doit être remboursé. Vérifiez vos capacités de remboursement avant de vous engager.</p>
 </section>;
}
type DemoSeller={name:string;rating:number;reviews:number;years:number;count:number;recommendation:number;conformity:number;address:string;showroom:string[]};
type CatalogueSeller={
 name:string;group:string;address:string;phone:string|null;
 showroom:string|null;showroomHref:string;sourceHref:string;sourceLabel:string;officialWebsite?:string;hours?:string;groupHref?:string;
};
type Props={
 catalogue?:CatalogueSeller;
 panoramaUrls?:string[];
 demo?:DemoSeller;
 photoCredit?:string;
 marketplace?:boolean;
 id:string;ownerId:string;title:string;price:number|null;previousPrice?:number|null;location:string;
 photos:string[];description:string|null;details:[string,string][];
 options:string[];videoUrl:string|null;category:{slug:string;title:string};primary:[string,string][];history:[string,string][];sellerType:string|null;createdAt:string|null;reference:string|null;battery:[string,string][];tax:{confirmed:boolean;rate:number|null;recuperable:boolean|null};
};
export default function PremiumAutoAnnonce(p:Props){
 const facts=[...p.primary,...p.history,...p.details];
 const fact=(pattern:RegExp)=>facts.find(([label,value])=>pattern.test(norm(label))&&value.trim()&&!/^(non renseignee?|inconnue?|—|-|n\/a)$/i.test(norm(value)))?.[1];
 const modelYear=fact(/^(annee modele|annee du modele|millesime)$/);
 const vehicleYear=fact(/^(annee|annee du vehicule|annee de fabrication)$/);
 const registration=fact(/^(premiere mise en circulation|date de premiere immatriculation|premiere immatriculation|mise en circulation|1ere mise en circulation|date de mise en circulation)$/);
 const yearValue=(v:string|undefined)=>v?.match(/\b(?:18|19|20|21)\d{2}\b/)?.[0];
 const year=yearValue(modelYear)||yearValue(vehicleYear)||yearValue(registration);
 const yearLabel=yearValue(modelYear)?"Année modèle":!yearValue(vehicleYear)&&yearValue(registration)?"Année de mise en circulation":"Année du véhicule";
 const mileage=fact(/^(kilometrage|kilometrage km|km|kilometres)$/);
 const firstHand=fact(/^(premiere main|1ere main|1re main)$/);
 const owners=fact(/^(nombre de proprietaires(?: \(titulaire actuel compris\))?|nb proprietaires|proprietaires)$/);
 const ownerMatch=norm(owners).match(/^(\d+)(?:\s*(?:proprietaires?|ou plus|\+))?$/);
 const ownerCount=ownerMatch?Number(ownerMatch[1]):null;
 const explicitFirstHand=/^(?:oui|true|1)(?:$|\s|—|-)/.test(norm(firstHand))?true:/^(?:non|false|0)(?:$|\s|—|-)/.test(norm(firstHand))?false:null;
 const countFirstHand=ownerCount===1?true:ownerCount!==null&&ownerCount>1?false:null;
 const firstHandStatus=explicitFirstHand!==null&&countFirstHand!==null&&explicitFirstHand!==countFirstHand?"À confirmer":(explicitFirstHand??countFirstHand)===true?"Oui":(explicitFirstHand??countFirstHand)===false?"Non":"Non renseignée";
 const warrantyDuration=fact(/^duree (?:de |du )?garantie$/);
 const warranty=fact(/^(garantie|garantie commerciale|garantie constructeur|garantie concessionnaire|garantie du concessionnaire)$/)||warrantyDuration;
 const certified=fact(/^kilometrage (?:certifie|garanti)$/);
 const yes=(v:string|undefined)=>!!v&&/^(?:oui|true|1|certifie|garanti)(?:$|\s|—|-)/i.test(norm(v));
 const warrantyShown=!!warranty&&(yes(warranty)||/^[1-9]\d*\s*(mois|ans?|annees?)$/i.test(norm(warranty)));
 const [photos,setPhotos]=useState(p.photos);
 const catalogue=p.catalogue;
 const photoCount=photos.length;
 const photoIndices=Array.from({length:photoCount},(_,index)=>index);
 const usesDemo=Boolean(p.demo||catalogue);
 const primaryIcon=(label:string)=>label.includes("Kilométrage")?Gauge:label.includes("Année")||label.includes("immatriculation")?CalendarDays:label.includes("Énergie")?Fuel:label.includes("Boîte")?Settings2:label.includes("Puissance")?Zap:label.includes("propriétaires")?UsersRound:CarFront;
 const [selected,setSelected]=useState(0);
 const [photoDimensions,setPhotoDimensions]=useState<Record<string,PhotoDimensions>>({});
 const [zoom,setZoom]=useState(false);
 const [media,setMedia]=useState<"photo"|"video">("photo");
 const [videoError,setVideoError]=useState(false);
 const [isOwner,setIsOwner]=useState(false);
 const [editor,setEditor]=useState(false);
 const [busy,setBusy]=useState(false);
 const [notice,setNotice]=useState("");
 const [allTechnical,setAllTechnical]=useState(true),[allEquipment,setAllEquipment]=useState(true),[allHistory,setAllHistory]=useState(true),[allDescription,setAllDescription]=useState(true),[allBattery,setAllBattery]=useState(true);
 const [plate,setPlate]=useState(""),[chassis,setChassis]=useState("");
 const priceNote=<ListingPriceInfo price={p.price} previous={p.previousPrice} tax={p.tax}/>;
 useEffect(()=>{if(catalogue)return;let active=true;void supabase.auth.getUser().then(({data})=>{if(active)setIsOwner(!p.marketplace&&Boolean(data.user&&data.user.id===p.ownerId))});return()=>{active=false}},[p.ownerId,p.marketplace,catalogue]);
 const cover=photos[selected];
 function renderPhoto(index:number,alt:string,lazy=false){
  return photos[index]?<img src={photos[index]} alt={alt} loading={lazy?"lazy":undefined}/>:null;
 }
 const step=(delta:number)=>setSelected(i=>photoCount?(i+delta+photoCount)%photoCount:0);
 useEffect(()=>{if(!zoom)return;const handler=(e:KeyboardEvent)=>{if(e.key==="Escape")setZoom(false);if(e.key==="ArrowLeft")setSelected(i=>photoCount?(i-1+photoCount)%photoCount:0);if(e.key==="ArrowRight")setSelected(i=>photoCount?(i+1)%photoCount:0)};window.addEventListener("keydown",handler);return()=>window.removeEventListener("keydown",handler)},[zoom,photoCount]);
 const videoUrl=p.videoUrl&&/^https:\/\//i.test(p.videoUrl)?p.videoUrl:null;
 const optionGroups=vehicleEquipment(p.category.slug).map(g=>({title:g.title,items:p.options.filter(o=>g.items.some(i=>norm(i)===norm(o)))})).filter(g=>g.items.length);
 const grouped=new Set(optionGroups.flatMap(g=>g.items));const remaining=p.options.filter(x=>!grouped.has(x));if(remaining.length)optionGroups.push({title:"Autres équipements",items:remaining});
 const categoryLink="/automobile/"+p.category.slug;
 const histovecApplicable=["voitures","motos","utilitaires","camions","caravaning","vans-amenages","remorques","autres-vehicules"].includes(p.category.slug);
 const itemKind=p.category.slug==="velos"?"vélo":p.category.slug==="nautisme"?"bateau ou équipement nautique":"article";
 const verificationTitle=histovecApplicable?"Vérification en ligne du véhicule":"Vérifications avant l’achat";
 const verificationText=p.category.slug==="velos"?"Demandez la facture, vérifiez l’identification du vélo si elle est obligatoire, son état et la batterie pour un modèle électrique.":p.category.slug==="nautisme"?"Vérifiez les documents applicables, l’état de la coque et du moteur, les factures et les justificatifs d’entretien.":"Vérifiez l’état, la référence, la compatibilité et les justificatifs disponibles auprès du vendeur.";

 const print=()=>window.print();
 async function copy(){
  try{await navigator.clipboard.writeText(window.location.href);setNotice("Lien de l'annonce copié.")}
  catch{setNotice("Copiez l’adresse de cette page dans votre navigateur.")}
 }
 function move(from:number,to:number){if(to<0||to>=photos.length)return;setPhotos(old=>{const arr=[...old];const [a]=arr.splice(from,1);arr.splice(to,0,a);return arr});setSelected(to)}
 async function addImages(files:FileList|null){
  if(!files||!files.length)return;
  if(photos.length>=20){setNotice("Maximum 20 photos par annonce.");return;}
  setBusy(true);
  const {accepted:valid,rejected,warnings}=await checkPhotos(Array.from(files).slice(0,20-photos.length));
  if(!valid.length){setNotice("Aucune image lisible acceptée : JPG, PNG ou WebP, 10 Mo maximum.");setBusy(false);return;}
  const {data:{user}}=await supabase.auth.getUser();
  if(!user||user.id!==p.ownerId){setNotice("Vous devez être propriétaire de l'annonce.");setBusy(false);return}
  const uploaded:string[]=[];
  for(const file of valid.slice(0,20-photos.length)){
   const ext=file.name.split(".").pop()?.toLowerCase()||"jpg";
   const key=user.id+"/"+p.id+"/photo-"+crypto.randomUUID()+"."+ext;
   const {error}=await supabase.storage.from("annonces-auto").upload(key,file,{contentType:file.type,upsert:false});
   if(error){setNotice("Impossible d'envoyer une photo : "+error.message);break;}
   uploaded.push(supabase.storage.from("annonces-auto").getPublicUrl(key).data.publicUrl);
  }
  if(uploaded.length){setPhotos(old=>[...old,...uploaded]);setNotice(uploaded.length+" photo(s) ajoutée(s) en définition originale. "+(rejected.length?rejected.length+" fichier(s) refusé(s). ":"")+(warnings.length?warnings.length+" photo(s) de faible définition : remplacement conseillé. ":"")+"Cliquez sur Enregistrer pour publier les changements.")}
  setBusy(false);
 }
 async function savePhotos(){
  setBusy(true);setNotice("");
  const {data:{user}}=await supabase.auth.getUser();
  if(!user||user.id!==p.ownerId){setNotice("Connexion du propriétaire requise.");setBusy(false);return;}
  const {data,error}=await supabase.from("annonces_auto").update({photos}).eq("id",p.id).eq("user_id",user.id).select("id").maybeSingle();
  setBusy(false);
  if(error||!data){setNotice("Enregistrement non confirmé. Vérifiez vos droits : "+(error?.message||"aucune ligne modifiée"));return}
  setSelected(0);setEditor(false);setNotice("Photos enregistrées sur votre annonce.");
 }
 return <main className="premium-auto-ad">
 <style>{`
 html body:has(.premium-auto-ad) .tim-shell.tim-no-sidebar:has(.premium-auto-ad){display:block!important;width:100%!important;max-width:1232px!important;margin:0 auto!important;padding:12px 16px 32px!important}
 html body:has(.premium-auto-ad) .tim-content{width:100%!important;max-width:none!important;margin:0!important;padding:0!important}
 html body .premium-auto-ad{--ink:#172b44;--muted:#586575;--line:#e1e5ea;--yellow:#ffdb00;box-sizing:border-box;width:100%;max-width:1200px;margin:0 auto;padding:0 0 36px;background:#fff;color:var(--ink);font:400 15px/1.55 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif!important;-webkit-font-smoothing:antialiased}
 .premium-auto-ad *{box-sizing:border-box}.premium-auto-ad button,.premium-auto-ad input{font-family:inherit!important}
 .premium-auto-ad a{color:#17487c}.premium-auto-ad button{cursor:pointer}.premium-auto-ad button:disabled{opacity:.55;cursor:not-allowed}
 .premium-auto-ad .breadcrumb{display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:500;text-decoration:none;margin:0 0 23px;color:var(--muted)}
 .premium-auto-ad .top-card{display:flex;align-items:flex-end;justify-content:space-between;gap:18px;margin:0 0 22px;padding:0 0 16px;border-bottom:1px solid var(--line);flex-wrap:wrap}
 .premium-auto-ad .title-block{flex:1 1 480px;min-width:0}
 .premium-auto-ad .kicker{margin:0 0 8px;color:var(--muted);font-size:11px;letter-spacing:.11em;font-weight:600;text-transform:uppercase}
 html body .premium-auto-ad h1{font-family:inherit!important;font-size:clamp(28px,3vw,39px)!important;font-weight:650!important;letter-spacing:-.035em!important;line-height:1.16!important;color:var(--ink)!important;margin:0 0 10px!important;text-transform:none!important}
 .premium-auto-ad .location{display:inline-flex;align-items:center;gap:6px;color:var(--muted);font-size:14px}
 .premium-auto-ad .ad-meta{display:flex;gap:12px;flex-wrap:wrap;font-size:12px;color:var(--muted);margin-top:5px}
 .premium-auto-ad .actions{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
 .premium-auto-ad .action,.premium-auto-ad .actions button,.premium-auto-ad .tim-share-btn{display:inline-flex!important;align-items:center;justify-content:center;gap:7px;border:1px solid #dce2e9!important;background:white!important;color:var(--ink)!important;padding:9px 12px!important;font:500 13px/1.4 inherit!important;border-radius:6px!important;text-decoration:none;min-height:39px}
 .premium-auto-ad .action:hover,.premium-auto-ad .actions button:hover{background:#f2f5f8!important}
 .premium-auto-ad .layout{display:grid!important;grid-template-columns:minmax(0,1fr) 340px;gap:28px;align-items:start}
 .premium-auto-ad .content{min-width:0}
 .premium-auto-ad .gallery-card{min-width:0;margin:0}
 .premium-auto-ad .hero-frame{position:relative;display:flex;align-items:center;justify-content:center;width:100%;aspect-ratio:16/10;background:#f1f3f5;border-radius:10px;overflow:hidden}
 .premium-auto-ad .hero-frame>img,.premium-auto-ad .gallery-video{width:100%;height:100%;object-fit:contain!important;filter:none!important;image-rendering:auto;display:block}
 .premium-auto-ad .gallery-video{background:#111827}
 .premium-auto-ad .tim-atlas-slot{container-type:size;width:100%;height:100%;display:grid;place-items:center}
 .premium-auto-ad .tim-atlas-image{width:min(100cqw,133.333cqh);max-height:100%;background-repeat:no-repeat}
 .premium-auto-ad .tim-atlas-image.tim-atlas-wide{width:min(100cqw,177.777cqh)}
 .premium-auto-ad .lightbox>.tim-atlas-slot{width:min(95vw,1080px);height:76vh}
 .premium-auto-ad .media-tabs{display:flex;gap:9px;align-items:center;margin-bottom:12px;flex-wrap:wrap}
 .premium-auto-ad .media-tabs button{display:inline-flex;align-items:center;gap:7px;border:1px solid var(--line);background:#fff;color:var(--ink);padding:10px 15px;border-radius:7px;font-size:14px;font-weight:600}
 .premium-auto-ad .media-tabs button[aria-pressed=true]{border-color:#183c67;background:#edf3fa}
 .premium-auto-ad .media-tabs button:last-child:not(:first-child){background:var(--yellow);border-color:#ffdb00;color:#10243f}
 .premium-auto-ad .video-launch{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;align-items:center;gap:9px;color:#fff;background:#142b45e8;border:1px solid #ffffff80;border-radius:28px;padding:14px 21px;font-weight:600;box-shadow:0 4px 20px #0003}
 .premium-auto-ad .zoom-button,.premium-auto-ad .photo-count{position:absolute;bottom:12px;display:flex;align-items:center;gap:7px;border:0;border-radius:6px;padding:8px 12px;background:#182b43e8;color:#fff;font-size:12px;font-weight:500}
 .premium-auto-ad .zoom-button{right:12px}.premium-auto-ad .photo-count{left:12px}
 .premium-auto-ad .gallery-arrow{position:absolute;top:50%;transform:translateY(-50%);border:0;background:#fff;color:#172b44;border-radius:50%;width:40px;height:40px;display:grid;place-items:center;z-index:3;box-shadow:0 2px 9px #0002}
 .premium-auto-ad .gallery-arrow.previous{left:12px}.premium-auto-ad .gallery-arrow.next{right:12px}
 .premium-auto-ad .thumbs{display:flex;gap:8px;overflow-x:auto;margin-top:10px;padding-bottom:7px}
 .premium-auto-ad .thumb{flex:0 0 91px;aspect-ratio:4/3;min-width:0;background:#eef0f3;border:2px solid transparent;padding:0;border-radius:6px;overflow:hidden}
 .premium-auto-ad .thumb.active{border-color:#ffdb00}
 .premium-auto-ad .thumb img{width:100%;height:100%;display:block;object-fit:cover}
 .premium-auto-ad .video-thumb{display:flex;align-items:center;justify-content:center;flex-direction:column;gap:5px;font-weight:600;color:#162e4b;background:#ffdb00}
 .premium-auto-ad .gallery-definition{font-size:11px;color:var(--muted);margin:3px 0 0}
 .premium-auto-ad .video-error{position:absolute;bottom:30px;background:white;padding:10px;margin:8px}
 .premium-auto-ad .panel{border:0;border-top:1px solid var(--line);border-radius:0;background:white;box-shadow:none;padding:26px 0 9px;margin:26px 0 0}
 html body .premium-auto-ad .panel h2,html body .premium-auto-ad .seller h2{font-family:inherit!important;color:var(--ink)!important;font-size:22px!important;font-weight:650!important;line-height:1.3!important;letter-spacing:-.025em!important;margin:0 0 18px!important}
 .premium-auto-ad .details{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 24px}
 .premium-auto-ad .detail{display:flex;flex-direction:column;justify-content:center;min-width:0;border-bottom:1px solid var(--line);padding:12px 0}
 .premium-auto-ad .detail small{display:block;color:var(--muted);font-size:12px;font-weight:400}
 .premium-auto-ad .detail strong{display:block;color:var(--ink);font-weight:550;font-size:15px;overflow-wrap:anywhere;margin-top:3px}
 .premium-auto-ad .primary-panel .details{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px 18px}
 .premium-auto-ad .primary-panel .detail{flex-direction:row;align-items:center;justify-content:flex-start;gap:10px;padding:13px 0}
 .premium-auto-ad .primary-panel svg{flex-shrink:0;color:#516982}
 .premium-auto-ad .battery-panel{background:#f5faf8;border:1px solid #dceae3;border-radius:10px;padding:22px}
 .premium-auto-ad .battery-panel h2{display:flex;align-items:center;gap:9px}
 .premium-auto-ad .battery-panel h2 svg{color:#287453}
 .premium-auto-ad .equipment-group h3{font-size:15px;font-weight:600;margin:18px 0 9px}
 .premium-auto-ad .option-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px 15px}
 .premium-auto-ad .option{display:flex;align-items:flex-start;gap:8px;font-size:14px;padding:4px 0}
 .premium-auto-ad .option svg{flex-shrink:0;color:#42745d;margin-top:3px}
 .premium-auto-ad .more-details{display:block;background:white;border:1px solid #b9c9d8;color:#164785;font-size:14px;font-weight:550;border-radius:6px;padding:10px 18px;margin:18px 0 0}
 .premium-auto-ad .seller{border:1px solid #dce2e9;border-radius:10px;padding:23px;background:white;position:sticky;top:14px;max-height:calc(100vh - 28px);overflow:auto}
 .premium-auto-ad .seller-kicker{font-size:12px;color:var(--muted);font-weight:500;margin:0 0 6px}
 .premium-auto-ad .seller-price{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;font-size:38px;line-height:1.2;font-weight:700;letter-spacing:-.04em;margin:4px 0 10px;color:var(--ink)}
 .premium-auto-ad .ttc-label{font-size:13px;font-weight:500;letter-spacing:0}
 .premium-auto-ad .tax-note{display:flex;flex-direction:column;gap:2px;margin:8px 0 18px;font-size:13px;color:var(--muted)}
 .premium-auto-ad .tax-note strong{font-size:18px;font-weight:600;color:var(--ink)}
 .premium-auto-ad .seller>div>button:not(.action){font-size:15px!important;font-weight:650!important;min-height:47px;border-radius:7px!important}
 .premium-auto-ad .seller-hint{font-size:13px;font-weight:400;color:var(--muted);line-height:1.55;margin:9px 0}
 .premium-auto-ad .seller-pro{border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:16px 0;margin:17px 0;font-size:14px}
 .premium-auto-ad .seller-profile-link{width:100%}
 .premium-auto-ad .seller-service{border-bottom:1px solid var(--line);padding:10px 0 15px;font-size:13px}
 .premium-auto-ad .seller-service summary{cursor:pointer;font-weight:550}.premium-auto-ad .seller-service svg{vertical-align:middle}
 .premium-auto-ad .buyer-advice{font-size:12px;color:var(--muted);line-height:1.65;margin-top:16px}
 .premium-auto-ad .buyer-advice strong{display:flex;align-items:center;gap:7px;color:var(--ink);font-weight:600}
 .premium-auto-ad .dealer-overview-top{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
 .premium-auto-ad .dealer-overview-top>div:first-child{display:flex;align-items:center;gap:12px}.premium-auto-ad .dealer-overview-top h3{font-size:17px;margin:0;font-weight:600}
 .premium-auto-ad .dealer-metrics{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px;margin:16px 0;border-top:1px solid var(--line);padding-top:15px}
 .premium-auto-ad .dealer-metrics small{display:block;font-size:12px;color:var(--muted)}.premium-auto-ad .dealer-metrics strong{display:block;font-size:20px;font-weight:600}
 .premium-auto-ad .dealer-description summary{cursor:pointer;color:#17487c;font-weight:550}
 .premium-auto-ad .dealer-stock-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
 .premium-auto-ad .dealer-stock-card{display:block;border:1px solid var(--line);border-radius:8px;overflow:hidden;text-decoration:none;color:var(--ink)}
 .premium-auto-ad .dealer-stock-card>img,.premium-auto-ad .dealer-stock-empty{width:100%;aspect-ratio:16/10;display:block;object-fit:contain;background:#f1f3f5}
 .premium-auto-ad .dealer-stock-card>div:last-child{padding:12px}.premium-auto-ad .dealer-stock-card strong,.premium-auto-ad .dealer-stock-card b,.premium-auto-ad .dealer-stock-card small{display:block}.premium-auto-ad .dealer-stock-card b{font-size:20px;margin:5px 0}
 .premium-auto-ad .edit-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
 .premium-auto-ad .edit-photo{min-width:0;padding:7px;border:1px solid var(--line);border-radius:8px}.premium-auto-ad .edit-photo img{width:100%;height:105px;object-fit:contain}
 .premium-auto-ad .edit-controls,.premium-auto-ad .editor-cta{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}.premium-auto-ad .edit-controls button{border:1px solid var(--line);background:white;padding:5px 9px;border-radius:5px}
 .premium-auto-ad .save-btn{background:var(--yellow);border:0;border-radius:6px;padding:10px 15px;font-weight:600}
 .premium-auto-ad .notice{color:#146348;font-size:13px;flex-basis:100%}
 .premium-auto-ad .lightbox{position:fixed;inset:0;z-index:10000;background:#081427f5;display:flex;align-items:center;justify-content:center;padding:35px 20px 100px}
 .premium-auto-ad .lightbox>img{max-width:95vw;max-height:76vh;width:auto;height:auto;object-fit:contain}
 .premium-auto-ad .lightbox-close{position:absolute;top:15px;right:15px;color:white;background:#ffffff20;border:1px solid #fff6;border-radius:7px;padding:10px 15px}
 .premium-auto-ad .lightbox-count{position:absolute;top:20px;left:20px;color:white}.premium-auto-ad .lightbox-thumbs{position:absolute;bottom:12px;left:8%;right:8%;display:flex;gap:7px;overflow-x:auto}
 .premium-auto-ad .lightbox-thumbs button{flex:0 0 70px;border:2px solid transparent;padding:0;border-radius:5px;overflow:hidden}.premium-auto-ad .lightbox-thumbs button[aria-pressed=true]{border-color:var(--yellow)}.premium-auto-ad .lightbox-thumbs img{width:100%;aspect-ratio:4/3;display:block;object-fit:cover}
 .premium-auto-ad .print-cover{display:none}.premium-auto-ad :focus-visible{outline:2px solid #245c93;outline-offset:3px}
 @media(min-width:1200px){html body:has(.premium-auto-ad) .tim-shell.tim-no-sidebar:has(.premium-auto-ad){padding-top:102px!important}}
 @media(max-width:850px){.premium-auto-ad .layout{grid-template-columns:1fr!important}.premium-auto-ad .seller{position:static;max-height:none;overflow:visible}.premium-auto-ad .top-card{gap:10px}}
 @media(max-width:520px){.premium-auto-ad .primary-panel .details,.premium-auto-ad .details{grid-template-columns:repeat(2,minmax(0,1fr))}.premium-auto-ad .option-list,.premium-auto-ad .dealer-stock-grid{grid-template-columns:1fr}.premium-auto-ad .edit-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.premium-auto-ad .video-launch{font-size:12px;padding:10px 14px}}

 /* Présentation détaillée : grande galerie, vues complémentaires, prix et contact à droite. */
 html body .premium-auto-ad{background:#fff!important}
 html body .premium-auto-ad .top-card{border:0!important;margin-bottom:12px;padding:0 0 8px}
 html body .premium-auto-ad .title-block h1{font-size:clamp(28px,3vw,38px)!important;font-weight:650!important;letter-spacing:-.035em!important}
 .premium-auto-ad .tim-ad-v3{grid-template-columns:minmax(0,1fr) 330px;gap:25px}
 .premium-auto-ad .tim-gallery-stage{width:100%;min-width:0}
 .premium-auto-ad .tim-gallery-stage.has-photo-rail{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,1fr);gap:8px;aspect-ratio:16/10;overflow:hidden;border-radius:10px}
 .premium-auto-ad .tim-gallery-stage.has-photo-rail .hero-frame{height:100%;aspect-ratio:auto;min-width:0;border-radius:9px 0 0 9px}
 .premium-auto-ad .tim-photo-rail{display:grid;grid-auto-rows:minmax(0,1fr);gap:8px;min-height:0;min-width:0}
 .premium-auto-ad .tim-rail-photo{position:relative;border:0;padding:0;overflow:hidden;min-height:0;min-width:0;background:#eef1f4;border-radius:0 9px 9px 0}
 .premium-auto-ad .tim-rail-photo img{width:100%;height:100%;display:block;object-fit:contain}
 .premium-auto-ad .tim-rail-photo span{position:absolute;bottom:0;left:0;right:0;display:flex;align-items:center;justify-content:center;gap:5px;color:white;background:#142b45e8;font-size:12px;padding:9px 4px}
 .premium-auto-ad .seller{border-radius:12px;padding:25px;border:1px solid #d8dfe7;box-shadow:0 4px 20px #142b4409}
 .premium-auto-ad .tim-seller-model{font-size:16px;line-height:1.4;font-weight:550;margin:0 0 10px;color:#172b44}
 .premium-auto-ad .seller-price{font-size:42px;font-weight:700;letter-spacing:-.045em;line-height:1.1;margin:7px 0 15px}
 .premium-auto-ad .tim-demo-note{border-top:1px solid #e1e5ea;padding-top:12px;font-size:13px;color:#586575}
 .premium-auto-ad .primary-panel{margin-top:20px;padding-top:23px}
 .premium-auto-ad .primary-panel .details{background:#f7f9fb;border:1px solid #e5eaf0;border-radius:10px;padding:8px 16px;gap:0 18px}
 .premium-auto-ad .primary-panel .detail{padding:15px 0;min-height:71px}
 .premium-auto-ad .primary-panel .detail strong{font-size:16px;font-weight:600}
 @media(max-width:850px){.premium-auto-ad .tim-ad-v3{grid-template-columns:1fr!important}}
 @media(max-width:540px){.premium-auto-ad .tim-gallery-stage.has-photo-rail{display:block;aspect-ratio:auto}.premium-auto-ad .tim-gallery-stage.has-photo-rail .hero-frame{aspect-ratio:16/10;height:auto}.premium-auto-ad .tim-photo-rail{display:none}}
 @media print{.premium-auto-ad .tim-gallery-stage.has-photo-rail{display:block;aspect-ratio:auto}.premium-auto-ad .tim-photo-rail{display:none}}
 @media print{.premium-auto-ad .layout{display:block!important}.premium-auto-ad .seller{position:static;max-height:none;overflow:visible}.premium-auto-ad .actions,.premium-auto-ad .media-tabs,.premium-auto-ad .gallery-arrow,.premium-auto-ad .zoom-button,.premium-auto-ad .video-launch,.premium-auto-ad .lightbox,.premium-auto-ad .edit-panel,.premium-auto-ad .gallery-video,.premium-auto-ad .thumbs,.premium-auto-ad .photo-count,.premium-auto-ad button{display:none!important}.premium-auto-ad .hero-frame:has(.gallery-video){display:none!important}.premium-auto-ad .print-cover{display:block;width:100%;max-height:105mm;object-fit:contain}.premium-auto-ad .panel{break-inside:avoid}.premium-auto-ad .hero-frame{max-height:105mm}}

 /* Fiche premium validée : galerie, prix/contact, vitrine. En-tête global inchangé. */
 html body:has(.premium-auto-ad) .tim-shell.tim-no-sidebar:has(.premium-auto-ad){max-width:1600px!important;padding-left:22px!important;padding-right:22px!important}
 html body .premium-auto-ad{max-width:1556px!important;--ink:#174e90;--muted:#52647e;--line:#dbe4ef;--yellow:#ffdb00;--royal:#063a8a;--navy:#062457}
 .premium-auto-ad .tim-ad-v3{grid-template-columns:minmax(0,1fr)!important;gap:18px}
 .premium-auto-ad .tim-ad-v3:has(.tim-dealer-rail .dealer-overview){grid-template-columns:minmax(0,1fr) minmax(270px,25%)!important}
 .premium-auto-ad .tim-dealer-rail:empty{display:none}
 .premium-auto-ad .tim-feature-grid{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(280px,1fr);gap:16px;align-items:start}
 .premium-auto-ad .tim-gallery-stage.has-photo-rail{display:block;aspect-ratio:auto;overflow:visible}
 .premium-auto-ad .tim-gallery-stage.has-photo-rail .hero-frame{height:auto;aspect-ratio:16/10;border-radius:12px}
 .premium-auto-ad .tim-photo-rail{display:none}
 .premium-auto-ad .hero-frame{border-radius:12px;border:1px solid #d6e0ee;background:#edf2f8}
 .premium-auto-ad .thumb{flex-basis:calc((100% - 40px)/6);min-width:64px;border-radius:7px}
 .premium-auto-ad .thumb.active{border:3px solid var(--yellow)}
 .premium-auto-ad .media-tabs button[aria-pressed=true]{background:var(--yellow);border-color:#ffdb00;color:var(--navy)}
 .premium-auto-ad .seller{position:relative;top:auto;max-height:none;overflow:visible;padding:0;border:1px solid #cbd9eb;border-radius:13px;box-shadow:0 6px 24px #0624570b}
 .premium-auto-ad .tim-price-head{background:linear-gradient(112deg,#062457,#064caa);color:white;padding:18px 19px;border-radius:12px 12px 0 0}
 .premium-auto-ad .tim-price-head .seller-kicker,.premium-auto-ad .tim-price-head .seller-price,.premium-auto-ad .tim-price-head .tax-note,.premium-auto-ad .tim-price-head .tax-note strong{color:white}
 .premium-auto-ad .tim-price-head .seller-price{font-size:clamp(31px,3vw,49px);margin:4px 0}
 .premium-auto-ad .tim-price-head .tax-note{margin:8px 0 0}
 .premium-auto-ad .tim-seller-body{padding:15px 16px}
 .premium-auto-ad .tim-seller-model{font-size:19px;font-weight:750;color:var(--navy);margin:0 0 6px}
 .premium-auto-ad .seller-location{display:flex;align-items:center;gap:5px;font-size:13px;color:var(--muted);margin:5px 0}
 .premium-auto-ad .seller-pro{margin:10px 0;padding:10px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);overflow-wrap:anywhere}
 .premium-auto-ad .seller-pro p{margin:5px 0}
 .premium-auto-ad .seller-pro .action{width:100%;border:1px solid var(--royal)!important;color:var(--navy)!important}
 .premium-auto-ad .tim-seller-body>div>button:not(.action){background:var(--yellow)!important;color:var(--navy)!important;font-size:16px!important;font-weight:800!important;min-height:48px!important}
 .premium-auto-ad .seller-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin-top:12px;align-items:start}
 .premium-auto-ad .seller-actions>span,.premium-auto-ad .seller-actions>.tim-share{width:100%;min-width:0}
 .premium-auto-ad .seller-actions button{width:100%;white-space:normal;border:1px solid #8199bc!important;color:var(--navy)!important;font-size:12px!important;font-weight:700!important}
 .premium-auto-ad .seller-actions .seller-print{grid-column:1/-1}
 .premium-auto-ad .tim-ad-tabs{display:flex;gap:3px;flex-wrap:wrap;margin:15px 0 19px;padding:5px;border:1px solid #cedbed;border-radius:10px;background:#f4f7fc;box-shadow:0 3px 12px #06245708}
 .premium-auto-ad .tim-ad-tabs a{display:flex;flex:1 1 auto;align-items:center;justify-content:center;gap:7px;padding:10px 9px;border-radius:7px;font-size:13px;font-weight:700;text-decoration:none;color:var(--navy)}
 .premium-auto-ad .tim-ad-tabs a:first-child,.premium-auto-ad .tim-ad-tabs a:hover{background:var(--yellow)}
 .premium-auto-ad .tim-professional-tab{display:none!important}
 .premium-auto-ad .tim-ad-v3:has(.dealer-overview) .tim-professional-tab{display:flex!important}
 .premium-auto-ad .content>.panel,.premium-auto-ad .tim-dealer-rail>.panel{border:1px solid #d6e1ef!important;border-radius:12px!important;padding:17px!important;margin:0 0 16px!important;box-shadow:0 3px 14px #06245708;background:white}
 html body .premium-auto-ad .content>.panel h2,html body .premium-auto-ad .tim-dealer-rail>.panel h2{background:linear-gradient(110deg,#062457,#064aa0);color:white!important;font-size:19px!important;font-weight:700!important;letter-spacing:-.02em!important;margin:-17px -17px 16px!important;padding:11px 15px;border-radius:11px 11px 0 0}
 .premium-auto-ad .primary-panel .details{background:white;border:0;padding:0;gap:0 16px;grid-template-columns:repeat(3,minmax(0,1fr))}
 .premium-auto-ad .primary-panel svg{color:#064397}
 .premium-auto-ad .tim-dealer-rail{min-width:0}
 .premium-auto-ad .tim-dealer-rail .dealer-overview-top{display:block;overflow-wrap:anywhere}
 .premium-auto-ad .tim-dealer-rail .dealer-overview-top>div:first-child{margin-bottom:10px}
 .premium-auto-ad .tim-dealer-rail .dealer-metrics{gap:10px;padding-top:12px}
 .premium-auto-ad .tim-dealer-rail .dealer-metrics>div{padding:7px 0;border-bottom:1px solid var(--line)}
 .premium-auto-ad .tim-dealer-rail .dealer-metrics strong{color:var(--navy);font-size:20px}
 .premium-auto-ad .tim-dealer-rail .dealer-stock-grid{grid-template-columns:1fr}
 .premium-auto-ad .tim-dealer-rail .action,.premium-auto-ad .tim-yellow-link{display:flex!important;align-items:center;justify-content:center;gap:7px;width:100%;background:var(--yellow)!important;border:0!important;color:var(--navy)!important;font-weight:750!important;text-decoration:none;padding:11px 12px;border-radius:8px;text-align:center}
 .premium-auto-ad .tim-history-service{display:flex;align-items:flex-start;gap:14px;padding:15px;background:#f0f5fc;border-radius:10px;margin-bottom:16px}
 .premium-auto-ad .tim-history-service>svg{flex-shrink:0;color:#064397}
 .premium-auto-ad .tim-history-service h3{margin:0;font-size:18px}
 .premium-auto-ad .tim-history-service p{margin:8px 0 14px}
 .premium-auto-ad [id^="ad-"]{scroll-margin-top:135px}
 @media(max-width:1150px){.premium-auto-ad .tim-ad-v3:has(.tim-dealer-rail .dealer-overview){grid-template-columns:minmax(0,1fr)!important}.premium-auto-ad .tim-dealer-rail:not(:empty){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;align-items:start}}
 @media(max-width:720px){html body:has(.premium-auto-ad) .tim-shell.tim-no-sidebar:has(.premium-auto-ad){padding-left:10px!important;padding-right:10px!important}.premium-auto-ad .tim-feature-grid,.premium-auto-ad .tim-dealer-rail:not(:empty){grid-template-columns:minmax(0,1fr)!important}.premium-auto-ad .primary-panel .details{grid-template-columns:repeat(2,minmax(0,1fr))}.premium-auto-ad .tim-ad-tabs a{font-size:12px}.premium-auto-ad .tim-history-service{display:block}}
 @media print{.premium-auto-ad .tim-feature-grid{display:block}.premium-auto-ad .tim-price-head{background:white!important}.premium-auto-ad .tim-price-head *{color:#174e90!important}.premium-auto-ad .tim-ad-tabs{display:none}.premium-auto-ad .seller-actions{display:none!important}.premium-auto-ad .tim-dealer-rail:not(:empty){display:block}}


 /* Calibrage des photos : dimensions stables, aucune déformation ni coupe. */
 html body:has(.premium-auto-ad) .tim-shell.tim-no-sidebar:has(.premium-auto-ad){max-width:1450px!important}
 html body .premium-auto-ad{max-width:1406px!important}
 .premium-auto-ad .tim-feature-grid{grid-template-columns:minmax(0,1.55fr) minmax(270px,1fr);gap:14px}
 .premium-auto-ad .gallery-card{min-width:0}
 .premium-auto-ad .hero-frame,.premium-auto-ad .tim-gallery-stage.has-photo-rail .hero-frame{width:100%;height:auto;aspect-ratio:16/10;max-height:410px;background:#f4f6f9;overflow:hidden}
 .premium-auto-ad .hero-frame>img{display:block;width:100%;height:100%;object-fit:contain!important;object-position:center}
 .premium-auto-ad .thumbs{gap:7px;align-items:center;margin-top:8px;padding:0 0 5px}
 .premium-auto-ad .thumb{flex:0 0 clamp(58px,12%,86px);min-width:58px;aspect-ratio:4/3;height:auto;background:#f3f6fa;border-radius:6px}
 .premium-auto-ad .thumb img,.premium-auto-ad .lightbox-thumbs img{object-fit:contain!important;object-position:center}
 .premium-auto-ad .gallery-definition{line-height:1.35;font-size:11px}
 .premium-auto-ad .tim-price-head{padding:14px 16px}
 .premium-auto-ad .tim-price-head .seller-price{font-size:clamp(28px,2.5vw,41px)}
 .premium-auto-ad .tim-seller-body{padding:12px 14px}
 .premium-auto-ad .tim-seller-model{font-size:17px}
 .premium-auto-ad .seller-pro .seller-hint{font-size:12px}
 .premium-auto-ad .tim-dealer-rail .tim-showroom .showroom-photo img{aspect-ratio:16/10;max-height:220px;object-fit:contain!important;background:#f4f6f9}
 .premium-auto-ad .tim-dealer-rail .tim-showroom .showroom-thumbs img{object-fit:contain!important}
 .premium-auto-ad .dealer-stock-card>img{max-height:190px}
 @media(max-width:720px){.premium-auto-ad .tim-feature-grid{grid-template-columns:minmax(0,1fr)!important}.premium-auto-ad .hero-frame,.premium-auto-ad .tim-gallery-stage.has-photo-rail .hero-frame{max-height:330px}}


 /* Proportions de la référence validée 1536 × 1024 : 46 % / 27 % / 25 %. */
 html body:has(.premium-auto-ad) .tim-shell.tim-no-sidebar:has(.premium-auto-ad){max-width:1536px!important;padding-left:14px!important;padding-right:14px!important}
 html body .premium-auto-ad{max-width:1508px!important;--navy:#052764;--royal:#07458f;--yellow:#ffdb00;--ink:#071b42}
 .premium-auto-ad .breadcrumb{margin:0 0 12px;font-size:12px}
 .premium-auto-ad .top-card{align-items:center;margin-bottom:12px!important;padding:0!important}
 .premium-auto-ad .title-block h1{font-weight:780!important;letter-spacing:-.04em!important}
 .premium-auto-ad .tim-ad-v3{gap:20px}
 .premium-auto-ad .tim-ad-v3:has(.tim-dealer-rail .dealer-overview){grid-template-columns:minmax(0,1fr) minmax(0,25%)!important}
 .premium-auto-ad .tim-feature-grid{grid-template-columns:minmax(0,1.72fr) minmax(0,1fr);gap:14px;align-items:start}
 .premium-auto-ad .gallery-card .photo-only{display:none}
 .premium-auto-ad .hero-frame,.premium-auto-ad .tim-gallery-stage.has-photo-rail .hero-frame{aspect-ratio:1.84;max-height:none;border:0;border-radius:12px;background:#f1f4f8}
 .premium-auto-ad .thumbs{gap:7px;margin:8px 0 0;padding:0 0 3px}
 .premium-auto-ad .thumb{flex:0 0 calc((100% - 35px)/6);min-width:0;aspect-ratio:1.55;border-radius:7px}
 .premium-auto-ad .thumb img{object-fit:contain!important}
 .premium-auto-ad .gallery-definition{display:none}
 .premium-auto-ad .seller{border-radius:13px;border:1px solid #c8d6e8}
 .premium-auto-ad .tim-price-head{background:linear-gradient(110deg,#052764,#0751a3);padding:14px 19px}
 .premium-auto-ad .tim-price-head .seller-price{font-size:clamp(28px,3.3vw,52px);font-weight:800;letter-spacing:-.035em;margin:0 0 5px}
 .premium-auto-ad .tim-price-head .tax-note{display:flex;flex-flow:row wrap;gap:4px 9px;font-size:13px}
 .premium-auto-ad .tim-price-head .tax-note strong{font-size:16px}
 .premium-auto-ad .tim-seller-body{padding:10px 15px 13px}
 .premium-auto-ad .tim-seller-model{font-size:17px;font-weight:800}
 .premium-auto-ad .seller-pro{border:0;margin:0;padding:0 0 5px}
 .premium-auto-ad .seller-pro .seller-kicker{display:none}
 .premium-auto-ad .seller-location{margin:6px 0 12px}
 .premium-auto-ad .tim-seller-body .seller-hint{margin:4px 0;font-size:11px}
 .premium-auto-ad .seller-actions button{min-height:43px!important;border-radius:9px!important;font-size:13px!important}
 .premium-auto-ad .demo-contact{display:block;width:100%;border:0;border-radius:9px;background:var(--yellow);color:var(--navy);font-size:15px;font-weight:800;padding:12px 9px;min-height:44px}
 .premium-auto-ad a.demo-contact{text-align:center;text-decoration:none;color:var(--navy)}
 .premium-auto-ad .demo-phone{display:flex!important;width:100%;margin-top:7px;border:1px solid var(--navy)!important;border-radius:8px!important;font-weight:700!important}
 .premium-auto-ad .tim-rating-line{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:12px}
 .premium-auto-ad .tim-ad-tabs{margin-top:15px;margin-bottom:14px}
 .premium-auto-ad .tim-overview-pair{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:13px;align-items:start;margin-bottom:16px}
 .premium-auto-ad .tim-overview-pair>.panel{border:1px solid #d6e1ef!important;border-radius:12px!important;padding:13px!important;margin:0!important;box-shadow:0 3px 14px #06245708;background:white}
 html body .premium-auto-ad .tim-overview-pair>.panel h2{background:linear-gradient(110deg,#052764,#0751a3);color:white!important;font-size:18px!important;font-weight:750!important;margin:-13px -13px 10px!important;padding:10px 13px;border-radius:11px 11px 0 0}
 .premium-auto-ad .tim-overview-pair .primary-panel .details{grid-template-columns:repeat(4,minmax(0,1fr));gap:0 7px}
 .premium-auto-ad .tim-overview-pair .primary-panel .detail{gap:5px;min-height:66px;padding:8px 0}
 .premium-auto-ad .tim-overview-pair .primary-panel .detail small{font-size:10px;line-height:1.2}
 .premium-auto-ad .tim-overview-pair .primary-panel .detail strong{font-size:13px;line-height:1.25}
 .premium-auto-ad .tim-overview-pair .primary-panel .detail svg{width:20px}
 .premium-auto-ad .tim-history-preview .tim-history-service{padding:5px;background:white;margin:0;gap:9px}
 .premium-auto-ad .tim-history-preview .tim-history-service h3{font-size:20px;font-weight:800}
 .premium-auto-ad .tim-history-preview .tim-history-service p{font-size:12px;line-height:1.4;margin:5px 0 8px}
 .premium-auto-ad .tim-history-items{display:grid;gap:4px;font-size:12px;margin:0 0 12px}
 .premium-auto-ad .tim-history-items span{display:flex;align-items:center;gap:5px}
 .premium-auto-ad .tim-history-items svg{color:#228650;flex-shrink:0}
 .premium-auto-ad .tim-demo-score{display:flex;align-items:center;gap:15px}
 .premium-auto-ad .tim-demo-score>strong{font-size:48px;line-height:1;font-weight:800;letter-spacing:-.06em}
 .premium-auto-ad .tim-demo-score p{margin:4px 0 0;font-size:13px}
 .premium-auto-ad .dealer-metrics progress{display:block;width:100%;height:8px;accent-color:#248947;margin-top:5px}
 .premium-auto-ad .tim-dealer-rail>.panel{padding:13px!important}
 html body .premium-auto-ad .tim-dealer-rail>.panel h2{margin:-13px -13px 12px!important;padding:9px 13px;font-size:18px!important}
 .premium-auto-ad .tim-demo-showroom .tim-showroom{margin:0 0 10px}
 .premium-auto-ad .tim-demo-showroom h3{font-size:17px;line-height:1.3;margin:8px 0}
 .premium-auto-ad .tim-demo-showroom p{font-size:13px}
 @media(max-width:1100px){.premium-auto-ad .tim-ad-v3:has(.tim-dealer-rail .dealer-overview){grid-template-columns:1fr!important}.premium-auto-ad .tim-dealer-rail:not(:empty){display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}}
 @media(max-width:780px){.premium-auto-ad .tim-feature-grid,.premium-auto-ad .tim-overview-pair,.premium-auto-ad .tim-dealer-rail:not(:empty){grid-template-columns:1fr!important}.premium-auto-ad .tim-overview-pair .primary-panel .details{grid-template-columns:repeat(2,minmax(0,1fr))}.premium-auto-ad .hero-frame,.premium-auto-ad .tim-gallery-stage.has-photo-rail .hero-frame{max-height:360px}.premium-auto-ad .thumb{min-width:55px}}
 @media print{.premium-auto-ad .tim-overview-pair{display:block}.premium-auto-ad .tim-feature-grid{display:block}}


 /* Finition premium et calculateur de financement : grille et en-tête conservés. */
 .premium-auto-ad .tim-ad-v3:has(.tim-credit){grid-template-columns:minmax(0,1fr) minmax(0,25%)!important}
 .premium-auto-ad .seller,.premium-auto-ad .tim-dealer-rail>.panel,.premium-auto-ad .tim-overview-pair>.panel,.premium-auto-ad .content>.panel{border-color:#d6e0ee!important;box-shadow:0 4px 18px #0527640c}
 .premium-auto-ad .hero-frame{box-shadow:0 4px 16px #05276410}
 .premium-auto-ad .thumb{transition:border-color .15s,box-shadow .15s}
 .premium-auto-ad .thumb:hover{border-color:#ffdb00;box-shadow:0 2px 6px #05276418}
 .premium-auto-ad .tim-ad-tabs a,.premium-auto-ad .seller-actions button{transition:background .15s,border-color .15s}
 .premium-auto-ad .seller-actions button:hover{border-color:#052764!important;background:#f0f5fc!important}
 .premium-auto-ad .tim-dealer-rail .dealer-metrics{column-gap:13px;row-gap:7px}
 .premium-auto-ad .tim-dealer-rail .dealer-metrics small{font-size:11px;line-height:1.35}
 .premium-auto-ad .tim-dealer-rail .dealer-metrics strong{font-weight:780;letter-spacing:-.02em}
 .premium-auto-ad .tim-credit h2{display:flex;align-items:center;gap:8px}
 .premium-auto-ad .tim-credit-intro{font-size:12px;color:#52647e;line-height:1.5;margin:0 0 13px}
 .premium-auto-ad .tim-credit-fields{display:grid;gap:9px}
 .premium-auto-ad .tim-credit-fields label{display:grid;gap:4px;font-size:12px;font-weight:650;color:#12366c;min-width:0}
 .premium-auto-ad .tim-credit-input{display:flex;align-items:center;gap:5px;border:1px solid #c5d3e6;border-radius:8px;padding:0 10px;background:#fff;color:#52647e;min-width:0}
 .premium-auto-ad .tim-credit-input:focus-within{border-color:#0751a3;box-shadow:0 0 0 2px #0751a31c}
 .premium-auto-ad .tim-credit-input input{width:100%;min-width:0;box-sizing:border-box;border:0!important;outline:0!important;background:transparent;color:#071b42;font-size:15px!important;font-weight:750;padding:9px 0!important;line-height:1.4}
 .premium-auto-ad .tim-credit-duration{display:flex;align-items:center;justify-content:space-between;font-size:12px;margin:15px 0 7px;gap:5px}
 .premium-auto-ad .tim-credit-duration span{font-weight:750;color:#07458f}
 .premium-auto-ad .tim-credit-options{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;margin-bottom:12px}
 .premium-auto-ad .tim-credit-options button{background:#f5f8fc;border:1px solid #d5e0ed;border-radius:7px;color:#052764;padding:8px 2px;min-height:35px;font-size:12px;font-weight:700}
 .premium-auto-ad .tim-credit-options button[aria-pressed=true]{background:#ffdb00;border-color:#ffdb00;box-shadow:0 2px 5px #05276412}
 .premium-auto-ad .tim-credit-payment{background:linear-gradient(115deg,#052764,#0751a3);color:#fff;border-radius:10px;padding:14px 12px}
 .premium-auto-ad .tim-credit-payment small{display:block;color:#e4edff;font-size:12px}
 .premium-auto-ad .tim-credit-payment strong{display:block;font-size:clamp(23px,2.1vw,34px);line-height:1.2;letter-spacing:-.035em;font-weight:800;margin:3px 0 6px;overflow-wrap:anywhere}
 .premium-auto-ad .tim-credit-payment strong span{font-size:12px;font-weight:500;letter-spacing:0;white-space:nowrap}
 .premium-auto-ad .tim-credit-payment>div{color:#e4edff;font-size:11px}
 .premium-auto-ad .tim-credit-totals{display:grid;gap:0;margin:11px 0}
 .premium-auto-ad .tim-credit-totals div{display:flex;justify-content:space-between;align-items:baseline;gap:8px;border-bottom:1px solid #e4eaf3;padding:6px 0;font-size:11px}
 .premium-auto-ad .tim-credit-totals dt{color:#52647e;min-width:0}
 .premium-auto-ad .tim-credit-totals dd{margin:0;color:#174e90;font-weight:750;text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}
 .premium-auto-ad .tim-credit-reset{background:#fff;border:1px solid #b9c9de;border-radius:7px;color:#052764;font-size:12px;font-weight:700;padding:8px;width:100%}
 .premium-auto-ad .tim-credit-note,.premium-auto-ad .tim-credit-warning{font-size:10px;line-height:1.5;color:#52647e;margin:10px 0 0}
 .premium-auto-ad .tim-credit-warning{font-weight:700;color:#174e90}
 .premium-auto-ad .tim-credit-error{font-size:12px;color:#a32929}
 @media(max-width:1150px){.premium-auto-ad .tim-ad-v3:has(.tim-credit){grid-template-columns:1fr!important}.premium-auto-ad .tim-dealer-rail:not(:empty){display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}}
 @media(max-width:780px){.premium-auto-ad .tim-dealer-rail:not(:empty){grid-template-columns:1fr!important}}
 @media print{.premium-auto-ad .tim-credit{break-inside:avoid}.premium-auto-ad .tim-credit-payment{background:white!important;color:#052764!important}.premium-auto-ad .tim-credit-payment *{color:#052764!important}}


 /* Standard commun BMW : les mêmes cadres et proportions, toutes catégories. */
 .premium-auto-ad .tim-overview-pair{grid-template-columns:minmax(0,1.3fr) minmax(0,1fr)}
 .premium-auto-ad .tim-overview-pair .primary-panel .detail>div{min-width:0;overflow-wrap:anywhere}
 .premium-auto-ad .tim-overview-pair .primary-panel .detail svg{flex-shrink:0}
 .premium-auto-ad .tim-overview-pair>.panel{height:100%}
 .premium-auto-ad .tim-history-preview .tim-history-service>div{min-width:0;overflow-wrap:anywhere}
 @media(max-width:780px){.premium-auto-ad .tim-overview-pair{grid-template-columns:1fr!important}}
 
 /* Lisibilité premium commune : typographie renforcée, photos et grille conservées. */
 html body .premium-auto-ad{font-size:18px;line-height:1.55;--muted:#405470;--ink:#071b42}
 html body .premium-auto-ad .title-block h1{font-size:clamp(31px,3.3vw,45px)!important;font-weight:780!important;line-height:1.17!important}
 html body .premium-auto-ad .breadcrumb,html body .premium-auto-ad .location{font-size:17px!important;font-weight:600}
 html body .premium-auto-ad .ad-meta{font-size:16px!important;line-height:1.45}
 html body .premium-auto-ad .kicker{font-size:15px!important;letter-spacing:.045em}
 html body .premium-auto-ad .content>.panel h2,html body .premium-auto-ad .tim-overview-pair>.panel h2,html body .premium-auto-ad .tim-dealer-rail>.panel h2{font-size:clamp(23px,1.7vw,26px)!important;line-height:1.28!important;font-weight:750!important;overflow-wrap:anywhere}
 html body .premium-auto-ad .detail small,html body .premium-auto-ad .tim-overview-pair .primary-panel .detail small{font-size:16px!important;font-weight:550;line-height:1.4;color:#405470}
 html body .premium-auto-ad .detail strong,html body .premium-auto-ad .primary-panel .detail strong,html body .premium-auto-ad .tim-overview-pair .primary-panel .detail strong{font-size:19px!important;font-weight:720;line-height:1.35;color:#071b42}
 html body .premium-auto-ad .tim-overview-pair .primary-panel .detail{min-height:84px;gap:6px;padding:10px 0;align-items:flex-start}
 html body .premium-auto-ad .detail>div{min-width:0;overflow-wrap:anywhere}
 html body .premium-auto-ad .option,html body .premium-auto-ad .equipment-group h3,html body .premium-auto-ad .more-details{font-size:18px!important;line-height:1.5}
 html body .premium-auto-ad .content>.panel p{font-size:18px;line-height:1.65}
 html body .premium-auto-ad .tim-price-head .seller-price{font-size:clamp(34px,3.5vw,54px);line-height:1.13}
 html body .premium-auto-ad .seller-kicker{font-size:16px!important}
 html body .premium-auto-ad .tim-price-head .tax-note{font-size:17px!important}
 html body .premium-auto-ad .tim-price-head .tax-note strong{font-size:20px!important}
 html body .premium-auto-ad .tim-seller-model{font-size:22px!important;line-height:1.3}
 html body .premium-auto-ad .seller-location,html body .premium-auto-ad .tim-rating-line,html body .premium-auto-ad .seller-pro,html body .premium-auto-ad .tim-seller-body .seller-hint,html body .premium-auto-ad .seller-hint,html body .premium-auto-ad .tim-demo-note{font-size:16px!important;line-height:1.5}
 html body .premium-auto-ad .seller-actions button,html body .premium-auto-ad .seller .action,html body .premium-auto-ad .demo-contact,html body .premium-auto-ad .demo-phone{font-size:17px!important;min-height:46px;line-height:1.35;white-space:normal;overflow-wrap:anywhere}
 html body .premium-auto-ad .tim-ad-tabs a{font-size:17px!important;line-height:1.35;padding:12px 9px}
 html body .premium-auto-ad .tim-ad-tabs a svg,html body .premium-auto-ad .detail svg{flex-shrink:0}
 html body .premium-auto-ad .tim-dealer-rail .dealer-metrics small{font-size:16px!important;line-height:1.4;overflow-wrap:anywhere}
 html body .premium-auto-ad .tim-dealer-rail .dealer-metrics strong{font-size:24px!important;line-height:1.2}
 html body .premium-auto-ad .tim-demo-score p,html body .premium-auto-ad .tim-demo-showroom p,html body .premium-auto-ad .tim-history-preview .tim-history-service p,html body .premium-auto-ad .tim-history-items,html body .premium-auto-ad .buyer-advice,html body .premium-auto-ad .seller-service{font-size:17px!important;line-height:1.55}
 html body .premium-auto-ad .tim-demo-showroom h3,html body .premium-auto-ad .dealer-overview-top h3,html body .premium-auto-ad .tim-history-service h3{font-size:22px!important;line-height:1.35;overflow-wrap:anywhere}
 html body .premium-auto-ad .tim-yellow-link{font-size:17px!important;line-height:1.4;min-height:44px}
 html body .premium-auto-ad .tim-credit-intro,html body .premium-auto-ad .tim-credit-fields label,html body .premium-auto-ad .tim-credit-duration,html body .premium-auto-ad .tim-credit-payment small,html body .premium-auto-ad .tim-credit-payment>div,html body .premium-auto-ad .tim-credit-totals div,html body .premium-auto-ad .tim-credit-reset,html body .premium-auto-ad .tim-credit-options button{font-size:16px!important;line-height:1.5}
 html body .premium-auto-ad .tim-credit-input input{font-size:19px!important}
 html body .premium-auto-ad .tim-credit-options button{min-height:42px}
 html body .premium-auto-ad .tim-credit-payment strong{font-size:clamp(31px,2.6vw,40px);line-height:1.25}
 html body .premium-auto-ad .tim-credit-payment strong span{font-size:16px}
 html body .premium-auto-ad .tim-credit-note,html body .premium-auto-ad .tim-credit-warning{font-size:14px!important;line-height:1.55}
 html body .premium-auto-ad .tim-credit-totals dd{white-space:normal;overflow-wrap:anywhere;flex-shrink:0;max-width:52%}
 html body .premium-auto-ad .tim-credit-totals dt{overflow-wrap:anywhere}
 @media(min-width:781px) and (max-width:1350px){html body .premium-auto-ad .tim-overview-pair .primary-panel .details{grid-template-columns:repeat(2,minmax(0,1fr))}}
 @media(max-width:780px){html body .premium-auto-ad .tim-overview-pair .primary-panel .details{grid-template-columns:repeat(2,minmax(0,1fr))}html body .premium-auto-ad .tim-ad-tabs a{font-size:16px!important}}
 @media print{html body .premium-auto-ad .tim-ad-tabs a{display:none!important}}

@media(max-width:760px){html body .premium-auto-ad .tim-ad-v3,html body .premium-auto-ad .tim-feature-grid,html body .premium-auto-ad .tim-dealer-rail:not(:empty),html body .premium-auto-ad .tim-overview-pair{grid-template-columns:minmax(0,1fr)!important;gap:12px}html body .premium-auto-ad .hero-frame,html body .premium-auto-ad .tim-gallery-stage.has-photo-rail .hero-frame{width:100%!important;aspect-ratio:4/3!important;max-height:none!important}html body .premium-auto-ad .hero-frame>img{object-fit:contain!important}html body .premium-auto-ad .seller,html body .premium-auto-ad .tim-dealer-rail,html body .premium-auto-ad .content{min-width:0!important}html body .premium-auto-ad .tim-ad-tabs{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}html body .premium-auto-ad .tim-ad-tabs a{min-height:44px;padding:9px 5px;text-align:center}html body .premium-auto-ad .tim-credit-input input{font-size:19px!important}html body .premium-auto-ad .seller-actions button{min-height:48px!important}html body .premium-auto-ad .tim-credit-options button{min-height:44px!important}html body .premium-auto-ad .title-block h1{font-size:30px!important;overflow-wrap:anywhere}html body .premium-auto-ad .detail strong{font-size:19px!important}}
@media screen and (min-width:1000px){
 .premium-auto-ad .tim-gallery-stage.has-photo-rail{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,1fr);aspect-ratio:1.84;gap:8px}
 .premium-auto-ad .tim-gallery-stage.has-photo-rail .hero-frame{height:100%;aspect-ratio:auto}
 .premium-auto-ad .tim-gallery-stage.has-photo-rail .tim-photo-rail{display:grid}
}
.premium-auto-ad .tim-vehicle-highlights{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0;color:#174e90}.premium-auto-ad .tim-vehicle-highlights>span{display:flex;align-items:center;gap:8px;padding:9px 12px;border:1px solid #d6e0ed;border-radius:9px;background:#f5f8fc}.premium-auto-ad .tim-vehicle-highlights small{display:block;font-size:14px;color:#425675}.premium-auto-ad .tim-vehicle-highlights strong{font-size:18px;font-weight:800}.premium-auto-ad .tim-vehicle-highlights svg{flex-shrink:0}@media(max-width:600px){.premium-auto-ad .tim-vehicle-highlights>span{flex:1 1 130px}.premium-auto-ad .tim-vehicle-highlights strong{font-size:16px}}
.premium-auto-ad .tim-vehicle-highlights{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}.premium-auto-ad .tim-vehicle-highlights>span{display:flex;align-items:center;gap:8px;background:#174e90;color:#ffdb00;padding:10px 13px;border-radius:8px}.premium-auto-ad .tim-vehicle-highlights small{display:block;color:#fff;font-size:14px}.premium-auto-ad .tim-vehicle-highlights strong{font-size:clamp(17px,1.4vw,21px);font-weight:850;color:#ffdb00}.premium-auto-ad .tim-external-history{border-top:1px solid #d6e0ed;margin-top:16px;padding-top:14px}

 /* Lisibilité des annonces : mêmes tailles utiles sur ordinateur et mobile. */
 html body .premium-auto-ad{font-size:18px;line-height:1.55}
 html body .premium-auto-ad :is(.panel,.seller,.gallery-card) :is(p,li,label,summary){overflow-wrap:anywhere}
 html body .premium-auto-ad :is(.panel,.seller) small:not(.detail small):not(.tim-credit-payment small){font-size:15px;line-height:1.5}
 html body .premium-auto-ad :is(#ad-garantie,#ad-assurance) :is(p,button){font-size:17px!important;line-height:1.55}
 html body .premium-auto-ad :is(#ad-garantie,#ad-assurance) small{font-size:15px!important;line-height:1.5}
 html body .premium-auto-ad :is(#ad-garantie,#ad-assurance) h2{font-size:23px!important;line-height:1.3}
 html body .premium-auto-ad #ad-description p{font-size:18px!important;line-height:1.7!important}
 html body .premium-auto-ad :is(.gallery-definition,.photo-count,.zoom-button,.tim-rail-photo span,.tim-vehicle-highlights small){font-size:14px!important;line-height:1.4}
 html body .premium-auto-ad .media-tabs button{font-size:16px;white-space:normal}
 html body .premium-auto-ad .tim-credit-options button{white-space:normal;overflow-wrap:anywhere}
 html body .premium-auto-ad .tim-credit-duration{flex-wrap:wrap}
 html body .premium-auto-ad .tim-credit-payment strong span{font-size:16px;white-space:normal}
 html body .premium-auto-ad :is(.seller-service,.buyer-advice) :is(p,a,summary){font-size:16px!important;line-height:1.55}
 html body .premium-auto-ad :is(.panel,.seller) :is(input:not([type=checkbox]):not([type=radio]):not([type=range]),select,textarea){font-size:17px;max-width:100%;box-sizing:border-box}
 @media(max-width:760px){
 html body .premium-auto-ad{font-size:17px}
 html body .premium-auto-ad .tim-credit-options{grid-template-columns:repeat(3,minmax(0,1fr))}
 html body .premium-auto-ad .tim-ad-tabs a{font-size:16px!important;overflow-wrap:anywhere}
 html body .premium-auto-ad .detail strong{font-size:18px!important}
 }
 html body .premium-auto-ad .tim-overview-pair .primary-panel .details{grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr))!important}
 html body .premium-auto-ad .detail>div{overflow-wrap:break-word}
  @media(max-width:380px){html body .premium-auto-ad .details,html body .premium-auto-ad .tim-overview-pair .primary-panel .details{grid-template-columns:minmax(0,1fr)!important}}
`}</style>
 <Breadcrumbs items={[{label:"Accueil",href:"/"},{label:"Automobile",href:"/automobile"},{label:p.category.title,href:categoryLink},{label:p.title}]}/>
 <div className="top-card"><div className="title-block">
   <div className="tim-auto-topline">{usesDemo&&<p className="kicker">Aperçu de démonstration · Non disponible à la vente</p>}<div className="actions tim-auto-top-actions" role="group" aria-label="Actions de l’annonce">{usesDemo?<button className="action" type="button" onClick={()=>setNotice("Les favoris sont réservés aux annonces publiées.")}>♡ Sauvegarder</button>:<FavoriteAnnonceButton annonceId={p.id} detail/>}<ShareLinks title={p.title+" — TOUT ICI ANNONCES"} label="Partager"/><button type="button" className="action seller-print" onClick={print}><Printer size={17}/> Imprimer l’annonce (PDF)</button></div></div>
   <h1 className="tim-listing-title">{p.title}</h1>{(histovecApplicable||year||mileage||firstHandStatus!=="Non renseignée"||warrantyShown||yes(certified))&&<div className="tim-vehicle-highlights" aria-label="Informations essentielles du véhicule">{(year||histovecApplicable)&&<span><CalendarDays size={20}/><span><small>{yearLabel}</small><strong>{year||"Non renseignée"}</strong></span></span>}{(mileage||(histovecApplicable&&p.category.slug!=="remorques"))&&<span><Gauge size={20}/><span><small>Kilométrage</small><strong>{mileage||"Non renseigné"}</strong></span></span>}{(firstHandStatus!=="Non renseignée")&&<span><UsersRound size={20}/><span><small>Première main</small><strong>{firstHandStatus}</strong></span></span>}{warrantyShown&&<span><ShieldCheck size={20}/><strong>{warrantyDuration&&/^[1-9]\d*\s*(mois|ans?|annees?)$/i.test(norm(warrantyDuration))?"Garantie "+warrantyDuration:yes(warranty)?"Garantie déclarée":"Garantie "+warranty}</strong></span>}{yes(certified)&&<span><ShieldCheck size={20}/><strong>Kilométrage garanti (déclaré)</strong></span>}</div>}
   <div className="heading-row"><span className="location"><MapPin size={17} strokeWidth={1.7}/> {p.location||"Localisation non renseignée"}</span></div>
   <div className="ad-meta">{p.reference&&<span>Réf. {p.reference}</span>}{p.sellerType&&<span>{p.sellerType}</span>}{p.createdAt&&<span>Publié le {new Date(p.createdAt).toLocaleDateString("fr-FR",{timeZone:"Europe/Paris"})}</span>}</div>
   </div><div className="actions">
    {isOwner&&<button type="button" className="action" onClick={()=>setEditor(v=>!v)}><Pencil size={17} strokeWidth={1.7}/> Modifier mes photos</button>}
   </div>
   {notice&&<p className="notice" role="status">{notice}</p>}
 </div>
 <UniversalListingStyle/>
 <style>{`
 @media screen {
  html:root body .premium-auto-ad .tim-auto-topline{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:0 0 12px}
  html:root body .premium-auto-ad .tim-auto-topline .kicker{margin:8px 0 0;flex:0 1 auto}
  html:root body .premium-auto-ad .tim-auto-top-actions{margin-left:auto;justify-content:flex-end;align-items:flex-start;gap:8px;min-width:0;max-width:100%}
  html:root body .premium-auto-ad .tim-auto-top-actions>button,html:root body .premium-auto-ad .tim-auto-top-actions>.tim-favorite-control>button,html:root body .premium-auto-ad .tim-auto-top-actions>.tim-share>button{font-size:14px!important;font-weight:700!important;min-height:42px;border-radius:8px!important;white-space:normal!important;text-align:center}
  html:root body .premium-auto-ad .tim-auto-top-actions>.tim-favorite-control>small{max-width:220px}
  @media(max-width:760px){
   html:root body .premium-auto-ad .tim-auto-topline{gap:8px}
   html:root body .premium-auto-ad .tim-auto-top-actions{margin:0;width:100%;justify-content:flex-start;gap:6px;flex-wrap:wrap}
   html:root body .premium-auto-ad .tim-auto-top-actions>button,html:root body .premium-auto-ad .tim-auto-top-actions>.tim-favorite-control>button,html:root body .premium-auto-ad .tim-auto-top-actions>.tim-share>button{font-size:13px!important;min-height:42px;padding:8px 10px!important}
  }
  @media(max-width:560px){
   html:root body .premium-auto-ad .tim-auto-top-actions .tim-share-panel{position:fixed;left:16px;right:16px;top:20vh;width:auto;max-height:68vh;overflow:auto;z-index:10000}
  }
 }

 @media screen {
  html:root body .tim-content .premium-auto-ad .tim-dealer-rail.tim-universal-side{background:#fff7ce;border-radius:12px}
  html:root body .tim-content .premium-auto-ad .tim-dealer-rail.tim-universal-side>.panel{background:#fff0a3!important;border-color:#e8ca45!important;color:#082b60!important}
  html:root body .tim-content .premium-auto-ad .tim-dealer-rail.tim-universal-side>:is(#ad-garantie,#ad-assurance){background:#fff7ce!important}
  html:root body .tim-content .premium-auto-ad .tim-dealer-rail.tim-universal-side :is(.dealer-stock-card,.tim-seller-other a){background:#fff}
  html:root body .tim-content .premium-auto-ad .tim-dealer-rail.tim-universal-side .tim-universal-identity .seller-pro.tim-pro-yellow-card{background:transparent!important;border:0!important;padding:0!important}
 }
 `}</style>
 <div className="layout tim-ad-v3 tim-universal-columns">
 <div className="content tim-universal-primary">
 <div className="tim-feature-grid tim-universal-lead" id="ad-apercu"><section className="gallery-card" aria-label="Photos et vidéo de l’annonce">
  <div className={"media-tabs"+(!videoUrl?" photo-only":"")}><button type="button" aria-pressed={media==="photo"} onClick={()=>setMedia("photo")}><ImageIcon size={18}/> Photos ({photoCount})</button>{videoUrl&&<button type="button" aria-pressed={media==="video"} onClick={()=>{setMedia("video");setVideoError(false)}}><Play size={18} fill="currentColor"/> Voir la vidéo</button>}</div>
  {p.photoCredit&&<p className="tim-demo-note">{p.photoCredit}</p>}
  <div className={"tim-gallery-stage"+(media==="photo"&&photoCount>=2?" has-photo-rail":"")}><div className="hero-frame">{media==="video"&&videoUrl?<><video className="gallery-video" controls preload="metadata" playsInline src={videoUrl} onError={()=>setVideoError(true)}>Vidéo non disponible dans ce navigateur.</video>{videoError&&<p className="video-error">Impossible de lire la vidéo. <a href={videoUrl} target="_blank" rel="noopener noreferrer">Ouvrir le fichier vidéo</a></p>}</>:photoCount>0?<>{cover?<img src={cover} alt={p.title+" — photo "+(selected+1)} decoding="async" onLoad={e=>{const width=e.currentTarget.naturalWidth,height=e.currentTarget.naturalHeight;setPhotoDimensions(old=>old[cover]?.width===width&&old[cover]?.height===height?old:{...old,[cover]:{width,height}})}} onClick={()=>setZoom(true)} style={{cursor:"zoom-in",maxWidth:photoDimensions[cover]?.width||undefined,maxHeight:photoDimensions[cover]?.height||undefined}}/>:renderPhoto(selected,p.title)}{videoUrl&&<button type="button" className="video-launch" onClick={()=>{setMedia("video");setVideoError(false)}}><Play size={20} fill="currentColor"/> Voir la vidéo</button>}<button type="button" className="zoom-button" onClick={()=>setZoom(true)}><Maximize2 size={16} strokeWidth={1.7}/> Agrandir</button><span className="photo-count">{selected+1} / {photoCount} photos</span>{photoCount>1&&<><button type="button" className="gallery-arrow previous" aria-label="Photo précédente" onClick={()=>step(-1)}><ChevronLeft/></button><button type="button" className="gallery-arrow next" aria-label="Photo suivante" onClick={()=>step(1)}><ChevronRight/></button></>}</>:<div><Camera size={28}/> Aucune photo ajoutée</div>}</div>
  {media==="photo"&&photoCount>=2&&<div className="tim-photo-rail">{photoIndices.filter(index=>index!==selected).slice(0,2).map((index,i)=><button type="button" className="tim-rail-photo" key={index} aria-label="Agrandir cette photo" onClick={()=>{setSelected(index);setZoom(true)}}>{renderPhoto(index,p.title+" — vue supplémentaire")}{i===1&&photoCount>3&&<span>Voir les {photoCount} photos <Maximize2 size={15}/></span>}</button>)}</div>}</div>
  {(photoCount>1||videoUrl)&&<div className="thumbs">{photoIndices.map(i=><button key={i} type="button" aria-label={"Afficher la photo "+(i+1)} className={"thumb "+(media==="photo"&&selected===i?"active":"")} onClick={()=>{setMedia("photo");setSelected(i)}}>{renderPhoto(i,"Miniature "+(i+1),true)}</button>)}{videoUrl&&<button type="button" className={"thumb video-thumb "+(media==="video"?"active":"")} onClick={()=>{setMedia("video");setVideoError(false)}}><Play size={23}/> Vidéo</button>}</div>}
  {cover&&media==="photo"&&photoDimensions[cover]&&<p className="gallery-definition">{photoQuality(photoDimensions[cover].width,photoDimensions[cover].height).label} · {photoDimensions[cover].width} × {photoDimensions[cover].height} px — agrandissement en définition originale</p>}
  {cover&&media==="video"&&<img className="print-cover" src={cover} alt={p.title}/>}
  <section className="tim-auto-video-feature" aria-label="Vidéo du véhicule"><h2><Play size={24} aria-hidden="true"/> Vidéo du véhicule</h2><p className="tim-media-promo">Offre de lancement — 1 minute de vidéo gratuite</p>{videoUrl?<button className="tim-media-action" type="button" onClick={()=>{setMedia("video");setVideoError(false)}}><Play size={18}/> Voir la vidéo du véhicule</button>:<p className="tim-media-status">Aucune vidéo publiée pour ce véhicule.</p>}{!usesDemo&&p.ownerId&&<ListingVideoEditor id={p.id} ownerId={p.ownerId} market={!!p.marketplace} hasVideo={!!videoUrl}/>}</section>
 </section>
 <section className="seller" aria-label="Prix et contact"><div className="tim-price-head"><p className="seller-kicker">{catalogue?"Prix relevé":"Prix de vente"}</p><div className="seller-price tim-price" data-price-display>{p.price==null?"Prix sur demande":p.price.toLocaleString("fr-FR")+" €"}{p.tax.confirmed&&p.tax.rate!=null&&<small className="ttc-label">TTC</small>}</div>{priceNote}</div><div className="tim-seller-body">{p.demo?<><button type="button" className="demo-contact" onClick={()=>setNotice("Aperçu uniquement : aucun message ne sera envoyé.")}>✉ Contacter le vendeur</button><button type="button" className="action demo-phone" onClick={()=>setNotice("Numéro non disponible dans cet aperçu.")}>Afficher le numéro de téléphone</button></>:catalogue?<>{catalogue.phone&&<a className="action demo-phone" href={`tel:${catalogue.phone}`}>Appeler la concession</a>}</>:p.ownerId?<><ContacterVendeur annonceId={p.id} ownerId={p.ownerId} marketplace={p.marketplace} title={p.title} phoneLabel={p.sellerType?.toLowerCase().includes("particulier")?"Appeler le vendeur":p.category.slug==="voitures"?"Appeler la concession":"Appeler le vendeur"}/><p className="seller-hint">Contact direct via la messagerie du site.</p></>:<p className="tim-demo-note">Aucun vendeur associé à cette annonce.</p>}</div></section>
 </div>
 <div className="tim-auto-additional-media">{!usesDemo&&<GuidedPhotoTour photos={p.photos} title={p.title}/>}</div>
 <nav className="tim-ad-tabs" aria-label="Rubriques de l’annonce"><a href="#ad-apercu"><ImageIcon size={17}/> Aperçu</a><a href="#ad-technical"><Settings2 size={17}/> Caractéristiques</a><a href="#ad-equipment"><Check size={17}/> Équipements & options</a><a href="#ad-description">Description</a><a className="tim-professional-tab" href="#ad-professional"><UsersRound size={17}/> {p.sellerType?.trim().toLowerCase()==="particulier"?"Vendeur":"Professionnel"}</a><a href="#ad-services"><ShieldCheck size={17}/> Services</a><a href="#ad-financement"><Gauge size={17}/> Financement</a></nav>
 {isOwner&&editor&&<section className="panel edit-panel"><h2>Gérer les photos de cette annonce</h2><p>Déplacez les photos pour changer leur ordre. La première devient la couverture. Vous pouvez en ajouter ou en retirer, puis enregistrer.</p>
  <div className="edit-grid">{photos.map((url,i)=><div key={url+i} className="edit-photo"><img src={url} alt={"Photo "+(i+1)}/><div><strong>{i===0?"★ Photo principale":"Photo "+(i+1)}</strong></div><div className="edit-controls"><button type="button" disabled={busy||i===0} onClick={()=>move(i,i-1)}>←</button><button type="button" disabled={busy||i===photos.length-1} onClick={()=>move(i,i+1)}>→</button><button type="button" disabled={busy} onClick={()=>{setPhotos(old=>old.filter((_,j)=>j!==i));setSelected(0)}}>Retirer</button></div></div>)}</div>
  <div className="editor-cta"><label className="action">＋ Ajouter des photos<input hidden type="file" accept="image/jpeg,image/png,image/webp" multiple disabled={busy||photos.length>=20} onChange={e=>{void addImages(e.target.files);e.currentTarget.value=""}}/></label><button type="button" className="save-btn" disabled={busy} onClick={()=>void savePhotos()}>{busy?"Enregistrement…":"Enregistrer les photos"}</button><button type="button" className="action" onClick={()=>{setPhotos(p.photos);setEditor(false)}} disabled={busy}>Annuler</button></div>
  <p style={{fontSize:13,color:"#64748b"}}>Jusqu'à 20 photos JPG, PNG ou WebP (10 Mo par image). Les photos retirées ne sont plus affichées après l'enregistrement.</p>
 </section>}
 <div className="tim-overview-pair">{p.primary.length>0&&<section className="panel primary-panel"><h2>Caractéristiques principales</h2><div className="details">{p.primary.map(([label,value])=>{const Symbol=primaryIcon(label);return <div className="detail" key={label}><Symbol size={20} strokeWidth={1.6}/><div><small>{label}</small><strong>{value}</strong></div></div>})}</div></section>}

 <section className="panel tim-history-preview"><h2>{verificationTitle}</h2><div className="tim-history-service"><ShieldCheck size={42} strokeWidth={1.6}/><div>{histovecApplicable?<><h3>HistoVec</h3><p>Véhicules immatriculés en France : demandez au vendeur son rapport officiel.</p><div className="tim-history-items"><span><Check size={16}/> Historique administratif</span><span><Check size={16}/> Kilométrage des contrôles techniques</span></div><a className="tim-yellow-link" href="https://histovec.interieur.gouv.fr/" target="_blank" rel="noopener noreferrer">Accéder à HistoVec</a><div className="tim-external-history"><h3>Autorigin</h3><p>Contrôlez l’historique du véhicule avec sa plaque d’immatriculation ou son numéro VIN. Rapport payant, selon les données disponibles.</p><a className="tim-yellow-link" href="https://autorigin.com/" target="_blank" rel="noopener noreferrer">Vérifier l’historique avec Autorigin</a></div><div className="tim-external-history"><h3>carVertical</h3><p>Rapport d’historique payant, selon les données disponibles.</p><a className="tim-yellow-link" href="https://www.carvertical.com/fr" target="_blank" rel="noopener noreferrer">Accéder à carVertical</a></div></>:<><h3>Préparez votre achat</h3><p>{verificationText}</p><a className="tim-yellow-link" href="#ad-services">Conseils et services</a></>}</div></div></section></div>
 {p.battery.length>0&&<section className="panel battery-panel" id="ad-battery"><h2><BatteryCharging size={25} strokeWidth={1.7}/> Informations sur la batterie</h2><div className="details">{(allBattery?p.battery:p.battery.slice(0,4)).map(([label,value])=><div className="detail" key={label}><small>{label}</small><strong>{value}</strong></div>)}</div>{p.battery.length>4&&<button className="more-details" type="button" onClick={()=>setAllBattery(v=>!v)}>{allBattery?"Afficher moins":"Afficher plus"}</button>}<p className="seller-hint">Données déclarées par le vendeur. Demandez les justificatifs et vérifiez l’autonomie réelle.</p></section>}
 <section className="panel" id="ad-technical"><h2>Caractéristiques techniques</h2><div className="details">{p.details.length?(allTechnical?p.details:p.details.slice(0,8)).map(([label,value])=><div key={label} className="detail"><small>{label}</small><strong>{value}</strong></div>):<p>Caractéristiques non renseignées.</p>}</div>{p.details.length>8&&<button type="button" className="more-details" aria-expanded={allTechnical} onClick={()=>setAllTechnical(v=>!v)}>{allTechnical?"Afficher moins":"Afficher plus de caractéristiques ("+p.details.length+")"}</button>}</section>
 {p.options.length>0&&<section className="panel" id="ad-equipment"><h2>Équipements & options ({p.options.length})</h2>{(allEquipment?optionGroups:optionGroups.slice(0,2)).map(g=><div className="equipment-group" key={g.title}><h3>{g.title}</h3><div className="option-list">{g.items.map((x,i)=><span key={x+i} className="option"><Check size={16} strokeWidth={1.7}/> {x}</span>)}</div></div>)}{optionGroups.length>2&&<button type="button" className="more-details" aria-expanded={allEquipment} onClick={()=>setAllEquipment(v=>!v)}>{allEquipment?"Afficher moins":"Afficher tous les équipements ("+p.options.length+")"}</button>}</section>}
 {p.history.length>0&&<section className="panel" id="ad-history"><h2>Historique, entretien & garantie</h2><div className="details">{(allHistory?p.history:p.history.slice(0,4)).map(([label,value])=><div className="detail" key={label}><small>{label}</small><strong>{value}</strong></div>)}</div>{p.history.length>4&&<button type="button" className="more-details" aria-expanded={allHistory} onClick={()=>setAllHistory(v=>!v)}>{allHistory?"Afficher moins":"Afficher plus d’informations"}</button>}<p className="seller-hint">Informations déclarées par le vendeur. Demandez les justificatifs avant l’achat.</p></section>}
 {!p.options.length&&<section className="panel" id="ad-equipment"><h2>Équipements & options</h2><p>Équipements et options non renseignés par le vendeur.</p></section>}
 {!p.description&&<section className="panel" id="ad-description"><h2>Description du véhicule</h2><p>Description détaillée non renseignée.</p></section>}{p.description&&<section className="panel" id="ad-description"><h2>{catalogue?"Description du véhicule":"Description du vendeur"}</h2><p style={{whiteSpace:"pre-wrap",lineHeight:1.8,fontSize:16,overflowWrap:"anywhere"}}>{allDescription||p.description.length<=700?p.description:p.description.slice(0,700)+"…"}</p>{p.description.length>700&&<button className="more-details" type="button" aria-expanded={allDescription} onClick={()=>setAllDescription(v=>!v)}>{allDescription?"Afficher moins":"Afficher la description complète"}</button>}</section>}
 {isOwner&&<section className="panel"><details><summary>Identification confidentielle de mon véhicule</summary><VehicleIdentityFields plate={plate} chassis={chassis} onPlate={setPlate} onChassis={setChassis} serial={["velos","nautisme","remorques"].includes(p.category.slug)}/><button type="button" className="action" disabled={busy} onClick={async()=>{setBusy(true);try{await registerVehicleIdentity(p.id,plate,chassis);setNotice("Identifiants enregistrés.");setPlate("");setChassis("")}catch(e){setNotice(e instanceof Error?e.message:"Enregistrement impossible.")}finally{setBusy(false)}}}>Enregistrer les identifiants</button>{notice&&<p role="status">{notice}</p>}</details></section>}
 <PublicLocationMap locality={p.location} ownerId={p.ownerId} publicAddress={catalogue?.address} />
 <section className="panel tim-services-panel" id="ad-services"><h2>Vérification et services supplémentaires</h2>{histovecApplicable?<div className="tim-history-service"><ShieldCheck size={42} strokeWidth={1.5}/><div><h3>HistoVec — historique du véhicule</h3><p>Demandez au vendeur un rapport d’historique, les justificatifs du kilométrage et les informations sur les éventuels dommages ou importations.</p><a className="tim-yellow-link" href="https://histovec.interieur.gouv.fr/" target="_blank" rel="noopener noreferrer">Accéder à HistoVec</a></div></div>:<div className="tim-history-service"><ShieldCheck size={42} strokeWidth={1.5}/><div><h3>Vérifier le {itemKind}</h3><p>{verificationText}</p></div></div>}<details className="seller-service"><summary><LockKeyhole size={16}/> Paiement Confiance — bientôt disponible</summary><div style={{padding:"12px 0"}}><strong style={{display:"block",fontSize:16,marginBottom:6}}><LockKeyhole size={17} strokeWidth={1.7}/> Paiement Confiance</strong><p style={{fontSize:13,lineHeight:1.5,color:"#516b88",margin:"0 0 11px"}}>Bientôt : paiement via un partenaire agréé, avec suivi partagé du règlement par l’acheteur et le vendeur. Aucun paiement actif pour le moment.</p><a href="/paiement-confiance" style={{display:"inline-block",background:"#ffdb00",color:"#092654",padding:"10px 12px",borderRadius:9,fontWeight:800,fontSize:14,textDecoration:"none"}}>Découvrir le service →</a></div></details><div className="buyer-advice"><strong><ShieldCheck size={18}/> Conseils avant l’achat</strong><p>Vérifiez les documents, l’état du véhicule et son historique. Ne versez pas d’argent avant d’avoir vérifié l’offre et le vendeur.</p>{histovecApplicable&&<span>Pour les véhicules immatriculés en France, demandez au vendeur de partager son rapport HistoVec.</span>}</div></section>
 <section className="panel"><h2>Continuer votre recherche</h2><a className="action" href={categoryLink}>Voir les autres annonces : {p.category.title}</a></section>
 </div>
 <div className="tim-dealer-rail tim-universal-side">{p.demo?<><section className="panel dealer-overview tim-universal-identity" id="ad-professional"><h2>À propos de ce professionnel</h2><h3>{p.demo.name}</h3><p><MapPin size={16}/> {p.demo.address||p.location||"Localisation non renseignée"}</p><div className="tim-demo-score"><strong>{p.demo.rating.toLocaleString("fr-FR")}</strong><div><SellerStars rating={p.demo.rating}/><p>({p.demo.reviews} évaluations)</p></div></div><div className="dealer-metrics"><div><small>Inscrit sur la plateforme source depuis</small><strong>{p.demo.years} ans</strong></div><div><small>Annonces en ligne</small><strong>{p.demo.count}</strong></div><div><small>Recommandations</small><strong>{p.demo.recommendation} %</strong><progress max={100} value={p.demo.recommendation}/></div><div><small>Conforme à la description</small><strong>{p.demo.conformity} %</strong><progress max={100} value={p.demo.conformity}/></div></div><p className="seller-hint">Données de l’exemple Mobile.de fourni, non certifiées par TOUT ICI ANNONCES.</p><p style={{color:"#137443",fontWeight:700}}>Certification MIA — aperçu du futur service</p><h3>Présentation du concessionnaire</h3><ShowroomGallery urls={p.demo.showroom}/><button className="demo-contact" type="button" onClick={()=>setNotice("Vitrine de démonstration uniquement.")}>Voir la vitrine du concessionnaire</button></section></>:catalogue?<><section className="panel dealer-overview tim-universal-identity" id="ad-professional">
 <h2>À propos de ce professionnel</h2><h3>{catalogue.name}</h3><p>{catalogue.group}</p><p><MapPin size={16}/> {catalogue.address||p.location||"Localisation non renseignée"}</p>{catalogue.phone&&<p><strong>Téléphone : </strong><a href={`tel:${catalogue.phone}`}>{catalogue.phone}</a></p>}{catalogue.hours&&<p><strong>Horaires : </strong>{catalogue.hours}</p>}
 <p className="seller-hint">Fiche de démonstration · avis clients TOUT ICI indisponibles.</p><p style={{color:"#137443",fontWeight:700}}>Certification MIA — aperçu du futur service</p>{catalogue.showroom&&<h3>Présentation du concessionnaire</h3>}{catalogue.showroom&&<img src={catalogue.showroom} alt={`Vitrine ${catalogue.group}`} loading="lazy" style={{width:"100%",borderRadius:8}}/>}
 <h3>La vitrine du concessionnaire</h3><a className="demo-contact" href={catalogue.showroomHref+"#vehicules"}>Voir tous ses véhicules</a><a className="action" href={catalogue.showroomHref}>Visiter le showroom {catalogue.name}</a>{catalogue.groupHref&&<a className="action" href={catalogue.groupHref+"#showroom-network"}>Voir les autres concessions du groupe</a>}{catalogue.officialWebsite&&<a className="action" href={catalogue.officialWebsite} target="_blank" rel="noopener noreferrer">Site Internet officiel du concessionnaire ↗</a>}
 </section></>:<DealerShowcase ownerId={p.ownerId} adId={p.id} unified sellerType={p.sellerType} marketplace={!!p.marketplace} location={p.location}/>}<CreditSimulator key={p.id} price={p.price}/><section className="panel" id="ad-garantie" aria-label="Garantir mon véhicule"><h2 style={{display:"flex",alignItems:"center",gap:8}}><ShieldCheck size={20}/> Garantir mon véhicule</h2><p>Protégez votre véhicule contre les pannes mécaniques selon les conditions de la future offre partenaire.</p><button type="button" disabled style={{width:"100%",padding:"12px",border:0,borderRadius:8,background:"#e8eef5",color:"#45566e",fontWeight:700}}>Obtenir un devis de garantie</button><small style={{display:"block",marginTop:8}}>Service en préparation — aucun contrat disponible actuellement.</small></section><section className="panel" id="ad-assurance" aria-label="Assurer mon véhicule"><h2 style={{display:"flex",alignItems:"center",gap:8}}><CarFront size={20}/> Assurer mon véhicule</h2><p>Découvrez prochainement les offres d’assurance automobile d’un partenaire assureur.</p><button type="button" disabled style={{width:"100%",padding:"12px",border:0,borderRadius:8,background:"#e8eef5",color:"#45566e",fontWeight:700}}>Obtenir un devis d’assurance</button><small style={{display:"block",marginTop:8}}>Service en préparation — aucune souscription disponible actuellement.</small></section></div>
 </div>
 {zoom&&photoCount>0&&<div className="lightbox" role="dialog" aria-modal="true" aria-label="Photographie agrandie" onClick={()=>setZoom(false)}><button type="button" className="lightbox-close" onClick={()=>setZoom(false)}>✕ Fermer</button>{cover?<img src={cover} alt={p.title} decoding="async" onClick={e=>e.stopPropagation()}/>:null}{photoCount>1&&<><button type="button" className="gallery-arrow previous" aria-label="Photo précédente" onClick={e=>{e.stopPropagation();step(-1)}}><ChevronLeft/></button><button type="button" className="gallery-arrow next" aria-label="Photo suivante" onClick={e=>{e.stopPropagation();step(1)}}><ChevronRight/></button></>}<span className="lightbox-count">{selected+1} / {photoCount}</span><div className="lightbox-thumbs" onClick={e=>e.stopPropagation()}>{photoIndices.map(i=><button type="button" key={i} aria-label={"Agrandir la photo "+(i+1)} aria-pressed={i===selected} onClick={()=>setSelected(i)}>{renderPhoto(i,"")}</button>)}</div></div>}
 </main>
}
