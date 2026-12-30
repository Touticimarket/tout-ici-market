"use client";
import UniversalListingStyle from "../../../components/UniversalListingStyle";
import {useParams} from "next/navigation";
import {useEffect,useState,useRef} from "react";
import {supabase} from "../../../lib/supabaseClient";

type Car={id:string;titre:string;marque:string;modele:string;finition:string;prix:number|null;kilometrage:number;annee:number;boite:string;carburant:string;puissance_ch:number;couleur:string;nombre_portes:number;premiere_immatriculation:string;statut:string;photos:string[];description:string;options:string[];ville:string;details_complementaires:{reference_pro?:string;photos_supplementaires?:string[];controle_import?:string;prix_source_ht?:number;puissance_fiscale?:number}};
type Seller={nom_entreprise:string;logo_url:string;telephone_public:string;adresse:string;ville:string;code_postal:string;horaires:string;site_web:string};
export default function FichePrivee(){
 const {id}=useParams<{id:string}>();
 return <Fiche key={id} id={id}/>;
}
function Fiche({id}:{id:string}){
 const [car,setCar]=useState<Car|null>(null),[seller,setSeller]=useState<Seller|null>(null);
 const [message,setMessage]=useState("Chargement de la fiche…"),[index,setIndex]=useState(0);
 const [failed,fail]=useState(false),dialog=useRef<HTMLDialogElement>(null),start=useRef(0);
 useEffect(()=>{
 let active=true;
 const {data:sub}=supabase.auth.onAuthStateChange((event)=>{if(event==="SIGNED_OUT"){setCar(null);setSeller(null);setMessage("Connexion nécessaire.")}});
 async function load(){
 const {data:{user}}=await supabase.auth.getUser();
 if(!user){if(active)setMessage("Connectez-vous au compte propriétaire pour voir les photos et la fiche.");return}
 const [ad,pro]=await Promise.all([
 supabase.from("annonces_auto").select("id,titre,marque,modele,finition,prix,kilometrage,annee,boite,carburant,puissance_ch,couleur,nombre_portes,premiere_immatriculation,statut,photos,description,options,ville,details_complementaires").eq("user_id",user.id).eq("id",id).maybeSingle(),
 supabase.from("comptes_professionnels").select("nom_entreprise,logo_url,telephone_public,adresse,ville,code_postal,horaires,site_web").eq("user_id",user.id).maybeSingle()]);
 if(!active)return;
 if(!ad.data){setMessage(ad.error?"La fiche est momentanément indisponible.":"Cette fiche n’est pas accessible à ce compte.");return}
 setCar(ad.data as Car);setSeller(pro.data as Seller|null);
 }
 void load().catch(()=>{if(active)setMessage("Connexion interrompue. Rechargez la page.")});
 return()=>{active=false;sub.subscription.unsubscribe()};
 },[id]);
 if(!car)return <main style={{padding:36,textAlign:"center"}}><h1>Fiche privée du véhicule</h1><p role="status">{message}</p><a href="/compte/pro">Mon compte professionnel →</a></main>;
 const d=car.details_complementaires||{},extra=d.photos_supplementaires;
 const photos=[...new Set([...(car.photos||[]),...(Array.isArray(extra)?extra:[])])].filter(Boolean);
 const title=car.titre||[car.marque,car.modele].join(" ");
 function go(i:number){fail(false);setIndex((i+photos.length)%photos.length)}
 const specs=[["Kilométrage",car.kilometrage!=null?car.kilometrage.toLocaleString("fr-FR")+" km":""],["Année",car.annee],["Énergie",car.carburant],["Boîte",car.boite],["Puissance DIN",car.puissance_ch&&car.puissance_ch+" ch"],["Puissance fiscale",d.puissance_fiscale&&d.puissance_fiscale+" CV"],["Couleur",car.couleur],["Portes",car.nombre_portes],["Mise en circulation",car.premiere_immatriculation?.split("-").reverse().join("/")]];
 const viewer=(large:boolean)=><div className="em-photo" onTouchStart={e=>start.current=e.touches[0].clientX} onTouchEnd={e=>{const dx=e.changedTouches[0].clientX-start.current;if(Math.abs(dx)>50)go(index+(dx<0?1:-1))}}>
 {failed?<span>Photo indisponible</span>:<img referrerPolicy="no-referrer" src={photos[index]} alt={title+" · vue "+(index+1)} onError={()=>fail(true)}/>}
 {photos.length>1&&<><button aria-label="Photo précédente" onClick={()=>go(index-1)}>‹</button><button aria-label="Photo suivante" onClick={()=>go(index+1)}>›</button></>}
 <button className="em-expand" onClick={()=>large?dialog.current?.close():dialog.current?.showModal()}>{large?"Fermer":"Agrandir"} · {index+1} / {photos.length}</button></div>;
 return <main className="em-private">
 <style>{`
 .em-private{max-width:1250px;margin:12px auto;color:#102852;font:16px/1.5 Arial,sans-serif}
 .em-private a{color:#15499e;font-weight:700}
 .em-private .em-nav{display:flex;gap:12px;flex-wrap:wrap;justify-content:space-between;margin-bottom:16px}
 .em-private .em-nav span{background:#ffdb00;padding:3px 12px;border-radius:8px;font-weight:700}
 .em-private .em-columns{display:grid;grid-template-columns:minmax(0,1.8fr) minmax(295px,1fr);gap:20px;align-items:start}
 .em-private section,.em-private aside{background:white;border:1px solid #dce5f2;padding:18px;border-radius:16px;margin-bottom:18px;overflow-wrap:anywhere}
 .em-private h1{font-size:clamp(22px,2.4vw,32px);line-height:1.15;margin:12px 0}
 .em-private h2{font-size:20px;margin:4px 0 12px}
 .em-private .em-photo{position:relative;background:#081932;height:min(54vh,510px);display:grid;place-items:center;overflow:hidden;border-radius:15px;color:white}
 .em-private .em-photo img{width:100%;height:100%;position:absolute;inset:0;object-fit:contain}
 .em-private button{cursor:pointer;background:#092859e8;color:white;border:0;border-radius:10px;font-weight:700}
 .em-private .em-photo button{position:absolute;left:8px;top:44%;font-size:28px;width:42px;height:48px}
 .em-private .em-photo button+button{left:auto;right:8px}
 .em-private .em-photo button.em-expand{top:auto;bottom:10px;right:10px;left:auto;width:auto;height:auto;padding:10px;font-size:14px}
 .em-private dialog{padding:0;border:none;width:95vw;background:#081932;border-radius:16px}
 .em-private dialog::backdrop{background:#041332da}
 .em-private dialog .em-photo{height:88dvh}
 .em-private .em-strip{display:flex;overflow:auto;gap:8px;padding:10px 0 16px}
 .em-private .em-strip button{flex:none;padding:2px;border:3px solid transparent;background:#edf3fa}
 .em-private .em-strip button[aria-pressed=true]{border-color:#ffdb00}
 .em-private .em-strip img{display:block;width:94px;height:66px;object-fit:contain}
 .em-private dl{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:15px}
 .em-private dt{font-size:13px;color:#516783}
 .em-private dd{font-weight:bold;margin:0}
 .em-private ul{columns:2;padding-left:22px}.em-private li{break-inside:avoid;padding:3px}
 @media(max-width:760px){.em-private .em-columns{display:flex;flex-direction:column;align-items:stretch;gap:0}.em-private .em-photo{height:68vw}.em-private ul{columns:1}}
 
 .em-private{font-size:18px;line-height:1.55}
 .em-private h2{font-size:23px;line-height:1.35}
 .em-private dt,.em-private small{font-size:16px;line-height:1.45}
 .em-private dd{font-size:19px;overflow-wrap:anywhere}
 .em-private .em-photo button.em-expand{font-size:16px}
 @media(max-width:760px){.em-private{font-size:17px}.em-private dd{font-size:18px}}
 `}</style><UniversalListingStyle/>
 <div className="em-nav"><a href="/compte/annonces#brouillons">← Mes annonces</a><span>Aperçu privé · {car.statut}</span><a href="/compte/pro#stock">Stock professionnel →</a></div>
 <small>{car.ville} · Réf. {d.reference_pro||car.id}</small><h1>{title}</h1>
 {car.finition!==title&&<p>{car.finition}</p>}
 <div className="em-columns tim-universal-columns"><div className="tim-universal-primary" style={{minWidth:0}}><div className="tim-universal-lead">
 {photos.length>0&&<><div className={"em-stage"+(photos.length>1?" em-has-rail":"")}>{viewer(false)}{photos.length>1&&<div className="em-rail">{photos.map((src,i)=>({src,i})).filter(x=>x.i!==index).slice(0,2).map(({src,i})=><button key={src+i} aria-label={"Afficher la photo "+(i+1)} onClick={()=>go(i)}><img referrerPolicy="no-referrer" src={src} alt={title+" · vue "+(i+1)} loading="lazy"/></button>)}</div>}</div><div className="em-strip">{photos.map((src,i)=><button key={src} aria-pressed={i===index} onClick={()=>go(i)}><img referrerPolicy="no-referrer" loading="lazy" src={src} alt={"Photo "+(i+1)}/></button>)}</div>
 <dialog ref={dialog} onKeyDown={e=>{if(e.key==="ArrowLeft")go(index-1);if(e.key==="ArrowRight")go(index+1)}}>{viewer(true)}</dialog>
 {photos.length>20&&<p>Les photos après la 20ᵉ sont conservées dans le dossier privé.</p>}</>}
 <section className="tim-universal-price"><strong style={{fontSize:29}}>{car.prix==null?"Prix à préciser":car.prix.toLocaleString("fr-FR")+" €"} {d.prix_source_ht?"HT":""}</strong>
 {d.controle_import&&<p style={{padding:12,background:"#fff1b8",borderRadius:8}}>{d.controle_import}</p>}
 </section></div></div><aside className="tim-universal-side"><div className="tim-universal-identity">{seller&&<>{seller.logo_url&&<img src={seller.logo_url} referrerPolicy="no-referrer" alt="" style={{maxWidth:"100%",height:76,objectFit:"contain"}}/>}<h2>{seller.nom_entreprise}</h2><p>{seller.adresse} · {seller.code_postal} {seller.ville}<br/>{seller.telephone_public}</p><small>{seller.horaires}</small></>}
 </div></aside></div>
 <section><h2>Caractéristiques</h2><dl>{specs.filter(x=>x[1]).map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></section>
 {car.description&&<section><h2>Description</h2><div style={{whiteSpace:"pre-line"}}>{car.description}</div></section>}
 {!!car.options?.length&&<section><h2>Équipements et options ({car.options.length})</h2><ul>{car.options.map((o,i)=><li key={i}>{o}</li>)}</ul></section>}
 </main>
}
