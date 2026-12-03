"use client";
import {useEffect,useState} from "react";
import {supabase} from "../lib/supabaseClient";
import FavoriteAnnonceButton from "./FavoriteAnnonceButton";
import ShareLinks from "./ShareLinks";
import ContacterVendeur from "./ContacterVendeur";
import ProfessionalSellerCard from "./ProfessionalSellerCard";
import DealerShowcase from "./DealerShowcase";
import {checkPhotos,photoQuality,type PhotoDimensions} from "../lib/photoQuality";
import VehicleIdentityFields,{registerVehicleIdentity} from "./VehicleIdentityFields";
import {vehicleEquipment} from "../lib/vehicleEquipment";
import {norm} from "../lib/vehicleSearchFilters";
import {ChevronLeft,ChevronRight,Play,Image as ImageIcon,Camera,ShieldCheck,ArrowLeft,MapPin,Printer,Link2,Pencil,LockKeyhole,Maximize2,Check,BatteryCharging,Gauge,CalendarDays,Fuel,Settings2,Zap,CarFront,UsersRound,ChevronDown} from "lucide-react";

type Props={
 id:string;ownerId:string;title:string;price:number|null;location:string;
 photos:string[];description:string|null;details:[string,string][];
 options:string[];videoUrl:string|null;category:{slug:string;title:string};primary:[string,string][];history:[string,string][];sellerType:string|null;createdAt:string|null;reference:string|null;battery:[string,string][];tax:{confirmed:boolean;rate:number|null;recuperable:boolean|null};
};
export default function PremiumAutoAnnonce(p:Props){
 const [photos,setPhotos]=useState(p.photos);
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
 const [allTechnical,setAllTechnical]=useState(false),[allEquipment,setAllEquipment]=useState(false),[allHistory,setAllHistory]=useState(false),[allDescription,setAllDescription]=useState(false),[allBattery,setAllBattery]=useState(false);
 const [plate,setPlate]=useState(""),[chassis,setChassis]=useState("");
 const ht=p.price!=null&&p.tax.confirmed&&p.tax.recuperable&&p.tax.rate!=null?Math.round(p.price/(1+p.tax.rate/100)*100)/100:null;
 const money=(n:number)=>n.toLocaleString("fr-FR",{style:"currency",currency:"EUR",minimumFractionDigits:2});
 const priceNote=p.price==null?null:ht!==null?<div className="tax-note"><strong>{money(ht)} HT</strong><span>TVA {p.tax.rate} % : {money(p.price-ht)}</span><span>TVA récupérable déclarée</span></div>:p.tax.confirmed?<div className="tax-note">Prix total à payer{p.tax.recuperable===false?" · TVA non récupérable":""}</div>:null;
 useEffect(()=>{let active=true;void supabase.auth.getUser().then(({data})=>{if(active)setIsOwner(Boolean(data.user&&data.user.id===p.ownerId))});return()=>{active=false}},[p.ownerId]);
 const cover=photos[Math.min(selected,Math.max(0,photos.length-1))];
 const step=(delta:number)=>setSelected(i=>photos.length?(i+delta+photos.length)%photos.length:0);
 useEffect(()=>{if(!zoom)return;const handler=(e:KeyboardEvent)=>{if(e.key==="Escape")setZoom(false);if(e.key==="ArrowLeft")setSelected(i=>photos.length?(i-1+photos.length)%photos.length:0);if(e.key==="ArrowRight")setSelected(i=>photos.length?(i+1)%photos.length:0)};window.addEventListener("keydown",handler);return()=>window.removeEventListener("keydown",handler)},[zoom,photos.length]);
 const videoUrl=p.videoUrl&&/^https:\/\//i.test(p.videoUrl)?p.videoUrl:null;
 const optionGroups=vehicleEquipment(p.category.slug).map(g=>({title:g.title,items:p.options.filter(o=>g.items.some(i=>norm(i)===norm(o)))})).filter(g=>g.items.length);
 const grouped=new Set(optionGroups.flatMap(g=>g.items));const remaining=p.options.filter(x=>!grouped.has(x));if(remaining.length)optionGroups.push({title:"Autres équipements",items:remaining});
 const categoryLink="/automobile/"+p.category.slug;
 const mapsLink="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(p.location);
 const print=()=>window.print();
 async function copy(){
  try{await navigator.clipboard.writeText(window.location.href);setNotice("Lien de l'annonce copié.")}
  catch{setNotice("Copiez l’adresse de cette page dans votre navigateur.")}
 }
 function move(from:number,to:number){if(to<0||to>=photos.length)return;setPhotos(old=>{const arr=[...old];const [a]=arr.splice(from,1);arr.splice(to,0,a);return arr});setSelected(to)}
 async function addImages(files:FileList|null){
  if(!files||!files.length)return;
  if(photos.length>=10){setNotice("Maximum 10 photos par annonce.");return;}
  setBusy(true);
  const {accepted:valid,rejected,warnings}=await checkPhotos(Array.from(files).slice(0,10-photos.length));
  if(!valid.length){setNotice("Aucune image lisible acceptée : JPG, PNG ou WebP, 10 Mo maximum.");setBusy(false);return;}
  const {data:{user}}=await supabase.auth.getUser();
  if(!user||user.id!==p.ownerId){setNotice("Vous devez être propriétaire de l'annonce.");setBusy(false);return}
  const uploaded:string[]=[];
  for(const file of valid.slice(0,10-photos.length)){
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
 .premium-auto-ad{font-family:Arial,Helvetica,sans-serif;background:#f3f7fd;color:#0b2147;padding:22px clamp(12px,2.6vw,38px) 42px;min-height:70vh}
 .premium-auto-ad *{box-sizing:border-box}
 .premium-auto-ad .breadcrumb{display:inline-flex;margin-bottom:17px;font-size:15px;color:#164785;font-weight:750;text-decoration:none}
 .premium-auto-ad .top-card,.premium-auto-ad .gallery-card,.premium-auto-ad .panel,.premium-auto-ad .seller{background:#fff;border:1px solid #dfe8f5;border-radius:20px;box-shadow:0 5px 22px #0b27550d}
 .premium-auto-ad .top-card{padding:23px 27px;margin-bottom:17px}
 .premium-auto-ad .kicker{text-transform:uppercase;color:#1765b8;font-size:12px;font-weight:900;letter-spacing:.1em;margin:0 0 8px}
 .premium-auto-ad h1{font-size:clamp(25px,2.55vw,39px);line-height:1.15;margin:0 0 13px;letter-spacing:-.025em;color:#091c43}
 .premium-auto-ad .heading-row{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}
 .premium-auto-ad .price{font-size:clamp(28px,2.6vw,39px);font-weight:900;color:#0951a9}
 .premium-auto-ad .location{color:#5a6d87;font-size:16px;font-weight:700}
 .premium-auto-ad .actions{display:flex;gap:9px;flex-wrap:wrap;align-items:center;margin-top:17px}
 .premium-auto-ad button,.premium-auto-ad .owner-link{cursor:pointer;font-family:inherit}
 .premium-auto-ad .action{border:1px solid #c8d9f0;background:#f5f9ff;border-radius:13px;padding:11px 14px;color:#0c3a7c;font-weight:800;font-size:15px;text-decoration:none}
 .premium-auto-ad .action:hover{background:#eaf2ff}
 .premium-auto-ad .layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(260px,310px);align-items:start;gap:18px}
 .premium-auto-ad .gallery-card{padding:14px;min-width:0}
 .premium-auto-ad .hero-frame{position:relative;aspect-ratio:16/10;background:#e9f0f9;border-radius:15px;display:flex;align-items:center;justify-content:center;overflow:hidden}
 .premium-auto-ad .hero-frame img{width:100%;height:100%;object-fit:contain}
 .premium-auto-ad .zoom-button{position:absolute;right:15px;bottom:14px;padding:10px 15px;border:0;background:#fff;border-radius:11px;font-weight:900;color:#0a2a5a;box-shadow:0 2px 10px #0002}
 .premium-auto-ad .photo-count{position:absolute;left:14px;bottom:14px;border-radius:9px;padding:8px 11px;background:#071c43c9;color:white;font-size:13px;font-weight:800}
 .premium-auto-ad .thumbs{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:9px;margin-top:10px}
 .premium-auto-ad .thumb{padding:0;border:3px solid transparent;background:#e9eff8;border-radius:10px;overflow:hidden;aspect-ratio:1.45}
 .premium-auto-ad .thumb.active{border-color:#ffd017}
 .premium-auto-ad .thumb img{display:block;width:100%;height:100%;object-fit:cover}
 .premium-auto-ad .content{min-width:0}
 .premium-auto-ad .panel{padding:24px;margin-top:18px}
 .premium-auto-ad .panel h2,.premium-auto-ad .seller h2{margin:0 0 18px;font-size:22px;color:#071f4b}
 .premium-auto-ad .details{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
 .premium-auto-ad .detail{background:#f4f8fe;border:1px solid #e7effa;border-radius:12px;padding:14px;min-width:0}
 .premium-auto-ad .detail small{display:block;font-size:12px;color:#667894;font-weight:750}
 .premium-auto-ad .detail strong{display:block;margin-top:6px;font-size:17px;overflow-wrap:anywhere}
 .premium-auto-ad .option-list{display:flex;flex-wrap:wrap;gap:8px}
 .premium-auto-ad .option{background:#ecf5ff;color:#16467a;border:1px solid #d4e7ff;border-radius:25px;padding:8px 12px;font-size:14px;font-weight:700}
 .premium-auto-ad .seller{padding:23px;position:sticky;top:16px}
 .premium-auto-ad .seller .seller-price{font-size:30px;font-weight:900;color:#0754aa}
 .premium-auto-ad .seller .seller-hint{font-size:14px;color:#61728b;margin:13px 0}
 .premium-auto-ad .seller button{font-size:15px}
 .premium-auto-ad .notice{margin-top:13px;color:#125b3c;font-weight:700;font-size:14px}
 .premium-auto-ad .edit-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:18px}
 .premium-auto-ad .edit-photo{background:#f5f9ff;border:1px solid #cfdef3;border-radius:12px;padding:8px;min-width:0}
 .premium-auto-ad .edit-photo img{width:100%;height:100px;object-fit:cover;border-radius:8px}
 .premium-auto-ad .edit-controls{display:flex;justify-content:center;gap:5px;margin-top:7px;flex-wrap:wrap}
 .premium-auto-ad .edit-controls button{border:1px solid #cbdbf0;background:white;border-radius:7px;padding:6px 9px}
 .premium-auto-ad .editor-cta{display:flex;gap:9px;flex-wrap:wrap;align-items:center;margin-top:14px}
 .premium-auto-ad .save-btn{background:#ffd008;border:0;color:#061b44;border-radius:11px;font-size:15px;font-weight:900;padding:13px 18px}
 .premium-auto-ad .lightbox{position:fixed;inset:0;z-index:1000;background:#030d1eee;display:flex;align-items:center;justify-content:center;padding:55px}
 .premium-auto-ad .lightbox img{max-width:100%;max-height:100%;object-fit:contain}
 .premium-auto-ad .lightbox-close{position:absolute;right:22px;top:17px;color:white;background:#ffffff30;border:1px solid #fff6;border-radius:10px;padding:12px 16px;font-weight:900}
 .premium-auto-ad .lightbox-count{position:absolute;left:24px;bottom:17px;color:#fff;font-size:15px;font-weight:750}
 .premium-auto-ad .video{width:100%;max-height:450px;border-radius:12px;background:#071a42}
 @media(max-width:1100px){.premium-auto-ad .layout{grid-template-columns:1fr}.premium-auto-ad .seller{position:static}.premium-auto-ad .details{grid-template-columns:repeat(2,minmax(0,1fr))}}
 @media(max-width:600px){.premium-auto-ad .top-card{padding:18px}.premium-auto-ad .panel,.premium-auto-ad .seller{padding:17px}.premium-auto-ad .details{grid-template-columns:1fr 1fr}.premium-auto-ad .thumbs{grid-template-columns:repeat(4,minmax(0,1fr))}.premium-auto-ad .edit-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.premium-auto-ad .lightbox{padding:45px 8px}}

 html body:has(.premium-auto-ad) .tim-shell.tim-no-sidebar{max-width:1118px!important;width:100%!important;padding:12px 16px 25px!important;margin:0 auto!important}
 .premium-auto-ad{max-width:1086px;margin:0 auto;width:100%;padding:0 0 28px;background:transparent}
 .premium-auto-ad .layout{grid-template-columns:minmax(0,1fr) minmax(250px,300px);gap:14px}
 .premium-auto-ad .top-card,.premium-auto-ad .gallery-card,.premium-auto-ad .panel,.premium-auto-ad .seller{border-radius:12px}
 .premium-auto-ad .top-card{padding:18px 20px}
 .premium-auto-ad .panel{padding:18px}
 .premium-auto-ad .ad-meta{display:flex;flex-wrap:wrap;gap:12px;margin-top:8px;color:#526781;font-size:13px;font-weight:700}
 .premium-auto-ad .media-tabs{display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap}
 .premium-auto-ad .media-tabs button{display:inline-flex;align-items:center;gap:7px;border:1px solid #c8d9f0;background:#fff;color:#0b285a;padding:10px 14px;border-radius:8px;font-weight:800}
 .premium-auto-ad .media-tabs button[aria-pressed=true]{background:#ffcf06;border-color:#efbd00}
 .premium-auto-ad .gallery-arrow{position:absolute;top:50%;transform:translateY(-50%);border:0;background:#fff;color:#09285a;border-radius:50%;width:40px;height:40px;display:grid;place-items:center;box-shadow:0 2px 9px #0002;z-index:3}
 .premium-auto-ad .gallery-arrow.previous{left:10px}.premium-auto-ad .gallery-arrow.next{right:10px}
 .premium-auto-ad .gallery-video{width:100%;height:100%;object-fit:contain;background:#071a42}
 .premium-auto-ad .video-error{position:absolute;bottom:40px;background:#fff;padding:12px;margin:10px}
 .premium-auto-ad .video-thumb{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:#09285a;font-weight:800}
 .premium-auto-ad .equipment-group h3{font-size:15px;margin:14px 0 8px}
 .premium-auto-ad .buyer-advice{border-top:1px solid #dfe8f5;padding-top:14px;font-size:13px;line-height:1.55;color:#425771}
 .premium-auto-ad .buyer-advice strong{display:flex;gap:6px;align-items:center;color:#0b285a}
 .premium-auto-ad .buyer-advice a{color:#164785;font-weight:700}
 .premium-auto-ad .print-cover{display:none}
 @media(max-width:850px){.premium-auto-ad .layout{grid-template-columns:1fr}}
 @media(min-width:1200px){html body:has(.premium-auto-ad) .tim-shell.tim-no-sidebar{padding-top:102px!important}}

 /* Identité éditoriale premium, limitée à la fiche véhicule. */
 html body .premium-auto-ad{
  --ad-ink:#10243f;--ad-muted:#536579;--ad-line:#e1e6ec;--ad-accent:#ffcf06;
  font-family:"Segoe UI", "Helvetica Neue", Helvetica, Arial, sans-serif!important;
  font-size:15px;line-height:1.55;font-weight:400;color:var(--ad-ink);
  -webkit-font-smoothing:antialiased;font-variant-numeric:lining-nums tabular-nums;
 }
 html body:has(.premium-auto-ad) .tim-shell.tim-no-sidebar:has(.premium-auto-ad){
  max-width:1118px!important;margin:0 auto!important;padding:12px 16px 25px!important;
 }
 html body .premium-auto-ad button,html body .premium-auto-ad input,html body .premium-auto-ad .tim-share{font-family:inherit!important}
 .premium-auto-ad .breadcrumb{display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:500;letter-spacing:.01em;color:#536579;margin:4px 0 17px}
 .premium-auto-ad .breadcrumb:hover{color:#10243f}
 .premium-auto-ad .top-card,.premium-auto-ad .gallery-card,.premium-auto-ad .panel,.premium-auto-ad .seller{border:1px solid var(--ad-line);border-radius:16px;box-shadow:0 3px 14px #10243f07;background:white}
 .premium-auto-ad .top-card{padding:27px 30px 22px;margin-bottom:20px;position:relative}
 .premium-auto-ad .kicker{display:flex;align-items:center;gap:9px;letter-spacing:.14em;font-size:11px;font-weight:600;color:#536579;margin:0 0 12px}
 .premium-auto-ad .kicker:before{content:"";width:20px;height:3px;border-radius:4px;background:var(--ad-accent)}
 html body .premium-auto-ad h1{font-family:inherit!important;font-size:clamp(28px,3vw,39px)!important;font-weight:650!important;letter-spacing:-.035em!important;line-height:1.16!important;color:var(--ad-ink)!important;margin:0 0 14px!important;text-transform:none!important}
 .premium-auto-ad .heading-row{justify-content:flex-start;gap:14px 24px}
 .premium-auto-ad .price,.premium-auto-ad .seller .seller-price{font-size:clamp(30px,3vw,37px);font-weight:650;color:var(--ad-ink);letter-spacing:-.045em;line-height:1.2}
 .premium-auto-ad .location{display:inline-flex;align-items:center;gap:6px;color:var(--ad-muted);font-size:14px;font-weight:450}
 .premium-auto-ad .ad-meta{font-size:12px;font-weight:450;gap:12px;margin:12px 0 0}
 .premium-auto-ad .ad-meta span+span:before{content:"·";padding-right:12px;color:#8b9aab}
 .premium-auto-ad .actions{border-top:1px solid var(--ad-line);padding-top:17px;margin-top:19px;gap:8px}
 .premium-auto-ad .action,.premium-auto-ad .actions .tim-share-btn,.premium-auto-ad .actions span>button,.premium-auto-ad .seller span>button{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:40px;padding:9px 13px!important;border:1px solid var(--ad-line)!important;background:#fff!important;color:var(--ad-ink)!important;border-radius:8px!important;font-weight:550!important;font-size:13px!important;line-height:1.35;text-decoration:none}
 .premium-auto-ad .action:hover,.premium-auto-ad .actions .tim-share-btn:hover,.premium-auto-ad .actions span>button:hover{background:#f5f7fa!important;border-color:#aab8c8!important}
 .premium-auto-ad .actions span>button[aria-pressed=true],.premium-auto-ad .seller span>button[aria-pressed=true]{background:#fff8d8!important;border-color:#e8ce66!important}
 .premium-auto-ad .layout{grid-template-columns:minmax(0,1fr) 302px;gap:20px}
 .premium-auto-ad .gallery-card{padding:13px}
 .premium-auto-ad .hero-frame{background:#eef1f4;border-radius:10px;aspect-ratio:16/10}
 .premium-auto-ad .media-tabs{border-bottom:1px solid var(--ad-line);margin:0 0 12px;padding:0;gap:17px}
 .premium-auto-ad .media-tabs button{border:0;border-bottom:2px solid transparent;border-radius:0;padding:10px 5px 12px;background:white;color:var(--ad-muted);font-size:13px;font-weight:550;gap:7px}
 .premium-auto-ad .media-tabs button[aria-pressed=true]{background:white;color:var(--ad-ink);border-color:#e1b400}
 .premium-auto-ad .zoom-button,.premium-auto-ad .photo-count{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:550;border-radius:7px}
 .premium-auto-ad .thumb{border-width:2px;border-radius:7px}
 .premium-auto-ad .thumb.active{border-color:#e7bc00}
 .premium-auto-ad .thumbs{gap:7px}
 .premium-auto-ad .panel{padding:24px;margin-top:20px}
 html body .premium-auto-ad .panel h2,html body .premium-auto-ad .seller h2{font-family:inherit!important;font-size:21px!important;line-height:1.3!important;font-weight:600!important;letter-spacing:-.025em!important;color:var(--ad-ink)!important;margin:0 0 17px!important}
 .premium-auto-ad .panel .details{grid-template-columns:repeat(2,minmax(0,1fr));gap:0 22px}
 .premium-auto-ad .detail{padding:13px 0;background:none;border:0;border-bottom:1px solid var(--ad-line);border-radius:0}
 .premium-auto-ad .detail small{font-size:12px;font-weight:450;color:var(--ad-muted);line-height:1.4}
 .premium-auto-ad .detail strong{font-size:15px;font-weight:550;color:var(--ad-ink);margin-top:5px;line-height:1.4}
 .premium-auto-ad .primary-panel .details{grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
 .premium-auto-ad .primary-panel .detail{padding:13px;background:#f6f8fa;border:1px solid #e8ecf0;border-radius:9px}
 .premium-auto-ad .primary-panel .detail strong{font-size:16px;font-weight:600}
 .premium-auto-ad .equipment-group h3{font-size:14px;letter-spacing:.005em;font-weight:600;margin:18px 0 8px;color:var(--ad-ink)}
 .premium-auto-ad .option-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px 12px}
 .premium-auto-ad .option{display:flex;align-items:flex-start;gap:8px;font-size:13px;font-weight:450;border:0;background:transparent;color:var(--ad-ink);padding:5px 0;border-radius:0;line-height:1.5}
 .premium-auto-ad .option svg{flex-shrink:0;margin-top:2px;color:#305d82}
 .premium-auto-ad .seller{padding:24px;position:sticky;top:18px}
 .premium-auto-ad .seller h2{font-size:19px!important}
 .premium-auto-ad .seller .seller-price{padding:6px 0 12px;border-bottom:1px solid var(--ad-line)}
 .premium-auto-ad .seller-hint{color:var(--ad-muted);font-size:13px;font-weight:400;line-height:1.6}
 .premium-auto-ad .seller>div>button{font-weight:600!important;font-size:14px!important;border-radius:8px!important;min-height:46px}
 .premium-auto-ad .seller>div>strong svg{vertical-align:-3px;margin-right:3px}
 .premium-auto-ad .buyer-advice{font-size:13px;line-height:1.65}
 .premium-auto-ad .buyer-advice strong{font-weight:600}
 .premium-auto-ad .panel p{line-height:1.75;color:#43556a}
 .premium-auto-ad :focus-visible{outline:2px solid #2e6095;outline-offset:3px}
 @media(min-width:1200px){html body:has(.premium-auto-ad) .tim-shell.tim-no-sidebar:has(.premium-auto-ad){padding-top:102px!important}}
 @media(max-width:850px){.premium-auto-ad .layout{grid-template-columns:1fr}.premium-auto-ad .seller{position:static}.premium-auto-ad .top-card{padding:20px}.premium-auto-ad .panel{padding:18px}}
 @media(max-width:530px){.premium-auto-ad .primary-panel .details{grid-template-columns:repeat(2,minmax(0,1fr))}.premium-auto-ad .option-list{grid-template-columns:1fr}.premium-auto-ad .panel .details{gap:0 12px}.premium-auto-ad .primary-panel .details{gap:8px}.premium-auto-ad .top-card{padding:17px}.premium-auto-ad .heading-row{gap:10px}.premium-auto-ad .actions{gap:6px}}
 .premium-auto-ad .tax-note{display:flex;flex-direction:column;gap:3px;font-size:13px;color:#536579;margin:8px 0 12px}.premium-auto-ad .tax-note strong{color:#10243f;font-size:17px;font-weight:600}.premium-auto-ad .seller-pro{padding:15px 0;border-bottom:1px solid #e1e6ec;margin-bottom:12px;font-size:14px}.premium-auto-ad .seller-kicker{font-size:12px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:#536579}.premium-auto-ad .more-details{background:#fff;border:1px solid #bdcbda;padding:10px 16px;border-radius:8px;margin-top:15px;font-weight:600;color:#164785;cursor:pointer}.premium-auto-ad .seller-profile-link{width:100%;box-sizing:border-box}.premium-auto-ad .hero-frame img{cursor:zoom-in}

 /* Présentation PC premium : galerie et prix alignés, contenus respirants. */
 html body .premium-auto-ad{font-family:"Inter","Segoe UI Variable","Segoe UI",Arial,sans-serif!important;letter-spacing:-.012em}
 .premium-auto-ad .top-card{background:transparent!important;box-shadow:none!important;border:0!important;padding:5px 0 14px!important;margin-bottom:0}
 .premium-auto-ad .top-card h1{font-size:clamp(28px,3vw,37px)!important;font-weight:650!important;letter-spacing:-.035em!important;margin-bottom:7px!important}
 .premium-auto-ad .kicker{font-size:10px;letter-spacing:.13em;margin-bottom:8px}
 .premium-auto-ad .top-card .actions{margin-top:13px;padding-top:12px}
 .premium-auto-ad .layout{grid-template-columns:minmax(0,1fr) 318px;gap:20px;align-items:start}
 .premium-auto-ad .gallery-card{padding:10px!important;border-radius:14px!important}
 .premium-auto-ad .hero-frame{aspect-ratio:4/3!important;border-radius:10px!important;background:#f2f4f7!important}
 .premium-auto-ad .hero-frame>img{object-fit:contain!important}
 .premium-auto-ad .thumbs{display:flex!important;overflow-x:auto;gap:7px;padding:2px 0 5px}
 .premium-auto-ad .thumb{flex:0 0 82px;aspect-ratio:4/3}
 .premium-auto-ad .thumb img{object-fit:cover}
 .premium-auto-ad .primary-panel .details{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
 .premium-auto-ad .primary-panel .detail{display:flex;align-items:center;gap:9px;padding:12px 9px;background:#fff;border:0;border-bottom:1px solid #e1e6ec;border-radius:0}
 .premium-auto-ad .primary-panel .detail svg{flex-shrink:0;color:#44617f}
 .premium-auto-ad .primary-panel .detail strong{display:block;font-size:14px!important;overflow-wrap:anywhere}
 .premium-auto-ad .battery-panel{background:linear-gradient(130deg,#f7fbfa 0%,white 65%)}
 .premium-auto-ad .battery-panel h2{display:flex;align-items:center;gap:10px}
 .premium-auto-ad .battery-panel h2 svg{color:#25755c}
 .premium-auto-ad .battery-panel .detail strong{font-size:19px;color:#183a46}
 .premium-auto-ad .seller{padding:22px!important;position:sticky;top:14px}
 .premium-auto-ad .seller .seller-kicker{margin:0 0 8px}
 .premium-auto-ad .seller .seller-vehicle-title{font-size:18px!important;line-height:1.35!important;margin:0 0 5px!important}
 .premium-auto-ad .seller .seller-price{font-size:38px!important;font-weight:650!important;display:flex;align-items:baseline;gap:8px;border:0;padding:7px 0}
 .premium-auto-ad .ttc-label{font-size:13px;letter-spacing:0;font-weight:500;color:#536579}
 .premium-auto-ad .dealer-overview-top{display:flex;align-items:center;gap:16px;justify-content:space-between;flex-wrap:wrap}
 .premium-auto-ad .dealer-overview-top>div:first-child{display:flex;align-items:center;gap:12px}
 .premium-auto-ad .dealer-overview-top h3{margin:0;font-weight:650;font-size:17px}
 .premium-auto-ad .dealer-metrics{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;border-top:1px solid #e1e6ec;margin:16px 0;padding-top:15px}
 .premium-auto-ad .dealer-metrics small{display:block;color:#536579;font-size:12px}
 .premium-auto-ad .dealer-metrics strong{display:block;font-size:20px;font-weight:600;letter-spacing:-.025em}
 .premium-auto-ad .dealer-description summary{cursor:pointer;font-weight:600;color:#164785}
 .premium-auto-ad .dealer-overview p>svg{vertical-align:-3px;margin-right:4px}
 .premium-auto-ad .dealer-stock-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
 .premium-auto-ad .dealer-stock-card{display:block;text-decoration:none;color:#10243f;border:1px solid #e1e6ec;border-radius:10px;overflow:hidden}
 .premium-auto-ad .dealer-stock-card>img,.premium-auto-ad .dealer-stock-empty{width:100%;aspect-ratio:16/10;display:block;object-fit:contain;background:#f1f3f6}
 .premium-auto-ad .dealer-stock-empty{display:grid;place-items:center}
 .premium-auto-ad .dealer-stock-card>div:last-child{padding:11px}
 .premium-auto-ad .dealer-stock-card strong,.premium-auto-ad .dealer-stock-card b,.premium-auto-ad .dealer-stock-card small{display:block}
 .premium-auto-ad .dealer-stock-card strong{font-size:14px;font-weight:600}
 .premium-auto-ad .dealer-stock-card b{font-size:20px;margin:5px 0}
 .premium-auto-ad .dealer-stock-card small{font-size:12px;color:#536579}
 .premium-auto-ad .lightbox>img{max-height:76vh!important;margin-bottom:65px}
 .premium-auto-ad .lightbox-thumbs{position:absolute;bottom:12px;left:8%;right:8%;display:flex;gap:8px;justify-content:safe center;overflow-x:auto}
 .premium-auto-ad .lightbox-thumbs button{flex:0 0 65px;border:2px solid transparent;border-radius:6px;padding:0;overflow:hidden;background:#fff}
 .premium-auto-ad .lightbox-thumbs button[aria-pressed=true]{border-color:#ffcf06}
 .premium-auto-ad .lightbox-thumbs img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block}
 .premium-auto-ad .lightbox-count{bottom:76px!important}
 @media(max-width:850px){.premium-auto-ad .layout{grid-template-columns:1fr}.premium-auto-ad .seller{position:static}}
 @media(max-width:500px){.premium-auto-ad .primary-panel .details{grid-template-columns:repeat(2,minmax(0,1fr))}.premium-auto-ad .dealer-stock-grid{grid-template-columns:1fr}}
 .premium-auto-ad .gallery-definition{font-size:11px;color:#536579;margin:9px 3px 2px;font-weight:400}.premium-auto-ad .hero-frame img,.premium-auto-ad .lightbox>img{image-rendering:auto;filter:none!important;object-fit:contain!important}.premium-auto-ad .lightbox>img{max-width:95vw!important;width:auto!important;height:auto!important}
 @media print{
 body{background:white!important}
 header,.tim-header,.tim-navbar,.tim-sidebar,.tim-header-links,footer,.tim-footer{display:none!important}
 .premium-auto-ad{padding:0;background:white;color:#000}
 .premium-auto-ad .breadcrumb,.premium-auto-ad .actions,.premium-auto-ad .seller,.premium-auto-ad .zoom-button,.premium-auto-ad .thumbs,.premium-auto-ad .editor-cta,.premium-auto-ad .photo-count,.premium-auto-ad .notice{display:none!important}
 .premium-auto-ad .layout{display:block}
 .premium-auto-ad .top-card,.premium-auto-ad .gallery-card,.premium-auto-ad .panel{box-shadow:none;border:1px solid #ddd;break-inside:avoid;margin:8px 0;padding:12px}
 .premium-auto-ad .hero-frame{aspect-ratio:16/9;max-height:105mm}
 .premium-auto-ad .details{grid-template-columns:repeat(3,1fr)}
 .premium-auto-ad .panel h2{font-size:18px}
 .premium-auto-ad h1{font-size:25px}
 .premium-auto-ad .lightbox,.premium-auto-ad .edit-panel,.premium-auto-ad .media-tabs,.premium-auto-ad .gallery-arrow,.premium-auto-ad .gallery-video,.premium-auto-ad .video-error{display:none!important}
 .premium-auto-ad .hero-frame:has(.gallery-video){display:none!important}.premium-auto-ad .print-cover{display:block;width:100%;max-height:105mm;object-fit:contain}
 @page{size:A4;margin:12mm}
 }
 `}</style>
 <a className="breadcrumb" href={categoryLink}><ArrowLeft size={17} strokeWidth={1.7}/> Retour aux annonces : {p.category.title}</a>
 <div className="top-card">
   <p className="kicker">TOUT ICI ANNONCES • {p.category.title}</p>
   <h1>{p.title}</h1>
   <div className="heading-row"><span className="location"><MapPin size={17} strokeWidth={1.7}/> {p.location||"Localisation non renseignée"}</span></div>
   <div className="ad-meta">{p.reference&&<span>Réf. {p.reference}</span>}{p.sellerType&&<span>{p.sellerType}</span>}{p.createdAt&&<span>Publié le {new Date(p.createdAt).toLocaleDateString("fr-FR",{timeZone:"Europe/Paris"})}</span>}</div>
   <div className="actions">
    <button type="button" className="action" onClick={print}><Printer size={17} strokeWidth={1.7}/> Imprimer / PDF</button>
    <button type="button" className="action" onClick={()=>void copy()}><Link2 size={17} strokeWidth={1.7}/> Copier le lien</button>
    <ShareLinks title={p.title+" — TOUT ICI ANNONCES"} label="Partager"/>
    <FavoriteAnnonceButton annonceId={p.id}/>
    {isOwner&&<button type="button" className="action" onClick={()=>setEditor(v=>!v)}><Pencil size={17} strokeWidth={1.7}/> Modifier mes photos</button>}
   </div>
   {notice&&<p className="notice" role="status">{notice}</p>}
 </div>
 <div className="layout">
 <div className="content">
 <section className="gallery-card" aria-label="Photos et vidéo de l’annonce">
  <div className="media-tabs"><button type="button" aria-pressed={media==="photo"} onClick={()=>setMedia("photo")}><ImageIcon size={18}/> Photos ({photos.length})</button>{videoUrl&&<button type="button" aria-pressed={media==="video"} onClick={()=>{setMedia("video");setVideoError(false)}}><Play size={18}/> Vidéo du véhicule</button>}</div>
  <div className="hero-frame">{media==="video"&&videoUrl?<><video className="gallery-video" controls preload="metadata" playsInline src={videoUrl} onError={()=>setVideoError(true)}>Vidéo non disponible dans ce navigateur.</video>{videoError&&<p className="video-error">Impossible de lire la vidéo. <a href={videoUrl} target="_blank" rel="noopener noreferrer">Ouvrir le fichier vidéo</a></p>}</>:cover?<><img src={cover} alt={p.title+" — photo "+(selected+1)} decoding="async" onLoad={e=>{const width=e.currentTarget.naturalWidth,height=e.currentTarget.naturalHeight;setPhotoDimensions(old=>old[cover]?.width===width&&old[cover]?.height===height?old:{...old,[cover]:{width,height}})}} onClick={()=>setZoom(true)} style={{cursor:"zoom-in"}}/><button type="button" className="zoom-button" onClick={()=>setZoom(true)}><Maximize2 size={16} strokeWidth={1.7}/> Agrandir</button><span className="photo-count">{selected+1} / {photos.length} photos</span>{photos.length>1&&<><button type="button" className="gallery-arrow previous" aria-label="Photo précédente" onClick={()=>step(-1)}><ChevronLeft/></button><button type="button" className="gallery-arrow next" aria-label="Photo suivante" onClick={()=>step(1)}><ChevronRight/></button></>}</>:<div><Camera size={28}/> Aucune photo ajoutée</div>}</div>
  {(photos.length>1||videoUrl)&&<div className="thumbs">{photos.map((url,i)=><button key={url+i} type="button" aria-label={"Afficher la photo "+(i+1)} className={"thumb "+(media==="photo"&&selected===i?"active":"")} onClick={()=>{setMedia("photo");setSelected(i)}}><img src={url} alt={"Miniature "+(i+1)}/></button>)}{videoUrl&&<button type="button" className={"thumb video-thumb "+(media==="video"?"active":"")} onClick={()=>{setMedia("video");setVideoError(false)}}><Play size={23}/> Vidéo</button>}</div>}
  {cover&&media==="photo"&&photoDimensions[cover]&&<p className="gallery-definition">{photoQuality(photoDimensions[cover].width,photoDimensions[cover].height).label} · {photoDimensions[cover].width} × {photoDimensions[cover].height} px — agrandissement en définition originale</p>}
  {cover&&media==="video"&&<img className="print-cover" src={cover} alt={p.title}/>}
 </section>
 {isOwner&&editor&&<section className="panel edit-panel"><h2>Gérer les photos de cette annonce</h2><p>Déplacez les photos pour changer leur ordre. La première devient la couverture. Vous pouvez en ajouter ou en retirer, puis enregistrer.</p>
  <div className="edit-grid">{photos.map((url,i)=><div key={url+i} className="edit-photo"><img src={url} alt={"Photo "+(i+1)}/><div><strong>{i===0?"★ Photo principale":"Photo "+(i+1)}</strong></div><div className="edit-controls"><button type="button" disabled={busy||i===0} onClick={()=>move(i,i-1)}>←</button><button type="button" disabled={busy||i===photos.length-1} onClick={()=>move(i,i+1)}>→</button><button type="button" disabled={busy} onClick={()=>{setPhotos(old=>old.filter((_,j)=>j!==i));setSelected(0)}}>Retirer</button></div></div>)}</div>
  <div className="editor-cta"><label className="action">＋ Ajouter des photos<input hidden type="file" accept="image/jpeg,image/png,image/webp" multiple disabled={busy||photos.length>=10} onChange={e=>{void addImages(e.target.files);e.currentTarget.value=""}}/></label><button type="button" className="save-btn" disabled={busy} onClick={()=>void savePhotos()}>{busy?"Enregistrement…":"Enregistrer les photos"}</button><button type="button" className="action" onClick={()=>{setPhotos(p.photos);setEditor(false)}} disabled={busy}>Annuler</button></div>
  <p style={{fontSize:13,color:"#64748b"}}>Jusqu'à 10 photos JPG, PNG ou WebP (10 Mo par image). Les photos retirées ne sont plus affichées après l'enregistrement.</p>
 </section>}
 {p.primary.length>0&&<section className="panel primary-panel"><h2>L’essentiel</h2><div className="details">{p.primary.map(([label,value])=>{const Symbol=primaryIcon(label);return <div className="detail" key={label}><Symbol size={20} strokeWidth={1.6}/><div><small>{label}</small><strong>{value}</strong></div></div>})}</div></section>}
 {p.battery.length>0&&<section className="panel battery-panel" id="ad-battery"><h2><BatteryCharging size={25} strokeWidth={1.7}/> Informations sur la batterie</h2><div className="details">{(allBattery?p.battery:p.battery.slice(0,4)).map(([label,value])=><div className="detail" key={label}><small>{label}</small><strong>{value}</strong></div>)}</div>{p.battery.length>4&&<button className="more-details" type="button" onClick={()=>setAllBattery(v=>!v)}>{allBattery?"Afficher moins":"Afficher plus"}</button>}<p className="seller-hint">Données déclarées par le vendeur. Demandez les justificatifs et vérifiez l’autonomie réelle.</p></section>}
 <section className="panel" id="ad-technical"><h2>Caractéristiques techniques</h2><div className="details">{p.details.length?(allTechnical?p.details:p.details.slice(0,8)).map(([label,value])=><div key={label} className="detail"><small>{label}</small><strong>{value}</strong></div>):<p>Caractéristiques non renseignées.</p>}</div>{p.details.length>8&&<button type="button" className="more-details" aria-expanded={allTechnical} onClick={()=>setAllTechnical(v=>!v)}>{allTechnical?"Afficher moins":"Afficher plus de caractéristiques ("+p.details.length+")"}</button>}</section>
 {p.options.length>0&&<section className="panel" id="ad-equipment"><h2>Équipements & options ({p.options.length})</h2>{(allEquipment?optionGroups:optionGroups.slice(0,2)).map(g=><div className="equipment-group" key={g.title}><h3>{g.title}</h3><div className="option-list">{g.items.map((x,i)=><span key={x+i} className="option"><Check size={16} strokeWidth={1.7}/> {x}</span>)}</div></div>)}{optionGroups.length>2&&<button type="button" className="more-details" aria-expanded={allEquipment} onClick={()=>setAllEquipment(v=>!v)}>{allEquipment?"Afficher moins":"Afficher tous les équipements ("+p.options.length+")"}</button>}</section>}
 {p.history.length>0&&<section className="panel" id="ad-history"><h2>Historique, entretien & garantie</h2><div className="details">{(allHistory?p.history:p.history.slice(0,4)).map(([label,value])=><div className="detail" key={label}><small>{label}</small><strong>{value}</strong></div>)}</div>{p.history.length>4&&<button type="button" className="more-details" aria-expanded={allHistory} onClick={()=>setAllHistory(v=>!v)}>{allHistory?"Afficher moins":"Afficher plus d’informations"}</button>}<p className="seller-hint">Informations déclarées par le vendeur. Demandez les justificatifs avant l’achat.</p></section>}
 {p.description&&<section className="panel"><h2>Description du vendeur</h2><p style={{whiteSpace:"pre-wrap",lineHeight:1.8,fontSize:16,overflowWrap:"anywhere"}}>{allDescription||p.description.length<=700?p.description:p.description.slice(0,700)+"…"}</p>{p.description.length>700&&<button className="more-details" type="button" aria-expanded={allDescription} onClick={()=>setAllDescription(v=>!v)}>{allDescription?"Afficher moins":"Afficher la description complète"}</button>}</section>}
 {isOwner&&<section className="panel"><details><summary>Identification confidentielle de mon véhicule</summary><VehicleIdentityFields plate={plate} chassis={chassis} onPlate={setPlate} onChassis={setChassis} serial={["velos","nautisme","remorques"].includes(p.category.slug)}/><button type="button" className="action" disabled={busy} onClick={async()=>{setBusy(true);try{await registerVehicleIdentity(p.id,plate,chassis);setNotice("Identifiants enregistrés.");setPlate("");setChassis("")}catch(e){setNotice(e instanceof Error?e.message:"Enregistrement impossible.")}finally{setBusy(false)}}}>Enregistrer les identifiants</button>{notice&&<p role="status">{notice}</p>}</details></section>}
 {p.location&&<section className="panel"><h2>Localisation du véhicule</h2><p>{p.location}</p><a className="action" href={mapsLink} target="_blank" rel="noopener noreferrer">Voir la commune dans Maps</a><p className="seller-hint">Localisation indicative, pas l’adresse privée du vendeur.</p></section>}
 <DealerShowcase ownerId={p.ownerId} adId={p.id}/>
 <section className="panel"><h2>Continuer votre recherche</h2><a className="action" href={categoryLink}>Voir les autres annonces : {p.category.title}</a></section>
 </div>
 <aside className="seller"><p className="seller-kicker">Prix de vente</p><h2 className="seller-vehicle-title">{p.title}</h2>{p.sellerType&&<p className="seller-hint">Vendeur : {p.sellerType}</p>}<div className="seller-price">{p.price==null?"Prix sur demande":p.price.toLocaleString("fr-FR")+" €"}{p.tax.confirmed&&p.tax.recuperable&&p.tax.rate!=null&&<small className="ttc-label">TTC</small>}</div>{priceNote}<ProfessionalSellerCard ownerId={p.ownerId} sellerType={p.sellerType}/><p className="seller-hint">Échangez directement avec le vendeur via la messagerie sécurisée du site.</p><ContacterVendeur annonceId={p.id}/><div style={{margin:"18px 0",background:"#f1f7ff",border:"1px solid #d9e7f9",borderRadius:13,padding:15}}><strong style={{display:"block",fontSize:16,marginBottom:6}}><LockKeyhole size={17} strokeWidth={1.7}/> Paiement Confiance</strong><p style={{fontSize:13,lineHeight:1.5,color:"#516b88",margin:"0 0 11px"}}>Bientôt : paiement via un partenaire agréé, avec suivi partagé du règlement par l’acheteur et le vendeur. Aucun paiement actif pour le moment.</p><a href="/paiement-confiance" style={{display:"inline-block",background:"#ffe080",color:"#092654",padding:"10px 12px",borderRadius:9,fontWeight:800,fontSize:14,textDecoration:"none"}}>Découvrir le service →</a></div><div className="buyer-advice"><strong><ShieldCheck size={18}/> Conseils avant l’achat</strong><p>Vérifiez les documents, l’état du véhicule et son historique. Ne versez pas d’argent avant d’avoir vérifié l’offre et le vendeur.</p><a href="https://histovec.interieur.gouv.fr/" target="_blank" rel="noopener noreferrer">Demander un rapport HistoVec (véhicules concernés)</a></div><p className="seller-hint">Conservez cette annonce dans vos favoris ou partagez-la avec vos proches.</p><FavoriteAnnonceButton annonceId={p.id}/></aside>
 </div>
 {zoom&&cover&&<div className="lightbox" role="dialog" aria-modal="true" aria-label="Photographie agrandie" onClick={()=>setZoom(false)}><button type="button" className="lightbox-close" onClick={()=>setZoom(false)}>✕ Fermer</button><img src={cover} alt={p.title} decoding="async" onClick={e=>e.stopPropagation()}/>{photos.length>1&&<><button type="button" className="gallery-arrow previous" aria-label="Photo précédente" onClick={e=>{e.stopPropagation();step(-1)}}><ChevronLeft/></button><button type="button" className="gallery-arrow next" aria-label="Photo suivante" onClick={e=>{e.stopPropagation();step(1)}}><ChevronRight/></button></>}<span className="lightbox-count">{selected+1} / {photos.length}</span><div className="lightbox-thumbs" onClick={e=>e.stopPropagation()}>{photos.map((url,i)=><button type="button" key={url+i} aria-label={"Agrandir la photo "+(i+1)} aria-pressed={i===selected} onClick={()=>setSelected(i)}><img src={url} alt=""/></button>)}</div></div>}
 </main>
}
