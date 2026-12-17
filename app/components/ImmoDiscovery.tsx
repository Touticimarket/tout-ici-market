"use client";
import {useEffect,useMemo,useRef,useState,type ReactNode} from "react";
import {supabase} from "../lib/supabaseClient";
import {recentListings} from "../lib/recentListings";
import {audienceAllowed} from "../lib/audience";
import {safeHttps} from "../lib/professionalProfile";
import FavoriteAnnonceButton from "./FavoriteAnnonceButton";
import {immoPriceStyle} from "./immoPriceStyle";

type Bien={id:string;title:string;city:string;postal:string;transaction:string;type:string;price:number|null;previousPrice?:number|null;area:number;rooms:number;photo:string;created:string;updated?:string;demo?:boolean;href?:string;agency?:string;tags:string[]};
type Agency={user_id:string;nom_entreprise:string;ville:string|null;code_postal:string|null;logo_url:string|null;verifie:boolean|null};
type Props={published:Bien[];examples:Bien[];nearby:Bien[];place:string;agencyPlace:string;loading:boolean;error:string};
const euro=(n:number)=>n.toLocaleString("fr-FR",{style:"currency",currency:"EUR",maximumFractionDigits:0});
function Rail({title,children,empty,link,note}:{title:string;children?:ReactNode;empty?:string;link?:{href:string;label:string};note?:string}){
 const ref=useRef<HTMLDivElement>(null);
 return <section className="immo-discovery-rail" aria-label={title}><div className="immo-discovery-head"><h2>{title}</h2>{link&&<a href={link.href}>{link.label} →</a>}</div>{note&&<p className="immo-discovery-note">{note}</p>}{children?<div className="immo-discovery-wrap"><div className="immo-discovery-track" ref={ref}>{children}</div><button className="immo-discovery-arrow prev" type="button" aria-label={"Défiler vers la gauche : "+title} onClick={()=>ref.current?.scrollBy({left:-(ref.current.clientWidth*.8),behavior:"smooth"})}>‹</button><button className="immo-discovery-arrow next" type="button" aria-label={"Défiler vers la droite : "+title} onClick={()=>ref.current?.scrollBy({left:ref.current.clientWidth*.8,behavior:"smooth"})}>›</button></div>:<p className="immo-discovery-empty">{empty}</p>}</section>;
}
function PropertyCard({p,discount=false}:{p:Bien;discount?:boolean}){
 const reduction=discount&&p.price!==null&&p.previousPrice!=null&&p.previousPrice>p.price;
 return <article className="immo-discovery-card"><a href={p.href||"/annonces/"+p.id}>{p.photo?<img src={p.photo} alt={p.title} loading="lazy"/>:<div className="immo-discovery-placeholder">Photo non disponible</div>}<div className="immo-discovery-content">{p.demo&&<small className="immo-discovery-example">Exemple du catalogue</small>}<strong style={immoPriceStyle}>{p.price===null?"Prix sur demande":euro(p.price)+(p.transaction==="Location"?" / mois":"")}</strong>{reduction&&<span className="immo-discovery-discount"><s>{euro(p.previousPrice!)}</s> · −{Math.round((1-p.price!/p.previousPrice!)*100)} %</span>}<b>{p.title}</b><small>{[p.city,p.postal].filter(Boolean).join(" · ")}</small><small>{[p.area>0?p.area+" m²":"",p.rooms>0?p.rooms+" pièces":""].filter(Boolean).join(" · ")}</small></div></a>{!p.demo&&<div className="immo-discovery-fav"><FavoriteAnnonceButton annonceId={p.id}/></div>}</article>;
}
const cards=(items:Bien[],discount=false)=>items.length?items.slice(0,20).map(p=><PropertyCard key={p.id} p={p} discount={discount}/>):undefined;
const serviceCards=[
 {title:"Calculer votre capacité d’emprunt",description:"Simuler le financement de votre achat.",href:"#outils-immobiliers"},
 {title:"Connaître le prix au m²",description:"Consulter les références de votre commune.",href:"/immobilier/dossier#marche"},
 {title:"Estimer votre bien gratuitement",description:"Maison ou appartement.",href:"/immobilier/estimation"},
 {title:"Tout savoir sur l’immobilier",description:"Actualités, marché et conseils.",href:"/immobilier/dossier"}
];
export default function ImmoDiscovery({published,examples,nearby,place,agencyPlace,loading,error}:Props){
 const [recentIds,setRecentIds]=useState<string[]>([]),[favoriteIds,setFavoriteIds]=useState<string[]>([]),[signed,setSigned]=useState(false),[consent,setConsent]=useState(false),[agencies,setAgencies]=useState<Agency[]>([]),[agencyLoading,setAgencyLoading]=useState(true),[agencyError,setAgencyError]=useState(false);
 useEffect(()=>{
  let active=true;
  const refreshRecent=()=>{setConsent(audienceAllowed());const ids=recentListings().filter(x=>x.source==="market").map(x=>x.id);setRecentIds(old=>old.length===ids.length&&old.every((id,i)=>id===ids[i])?old:ids)};
  const refreshFavorites=async()=>{try{const {data:{user}}=await supabase.auth.getUser();if(!active)return;setSigned(Boolean(user));if(!user){setFavoriteIds([]);return}const {data,error}=await supabase.from("favoris").select("annonce_id").eq("user_id",user.id).order("created_at",{ascending:false});if(active)setFavoriteIds(error?[]:(data??[]).map(x=>x.annonce_id))}catch{if(active)setFavoriteIds([])}};
  refreshRecent();const clock=window.setInterval(refreshRecent,2500);void refreshFavorites();window.addEventListener("focus",refreshRecent);window.addEventListener("pageshow",refreshRecent);window.addEventListener("tim-favorites-changed",refreshFavorites);window.addEventListener("storage",refreshRecent);
  const {data:sub}=supabase.auth.onAuthStateChange((_event,session)=>{if(!session){setSigned(false);setFavoriteIds([])}else{setSigned(true);setTimeout(()=>{if(active)void refreshFavorites()},0)}});
  return()=>{active=false;window.clearInterval(clock);sub.subscription.unsubscribe();window.removeEventListener("focus",refreshRecent);window.removeEventListener("pageshow",refreshRecent);window.removeEventListener("tim-favorites-changed",refreshFavorites);window.removeEventListener("storage",refreshRecent)};
 },[]);
 useEffect(()=>{let active=true;setAgencyLoading(true);setAgencyError(false);setAgencies([]);async function load(){let q=supabase.from("comptes_professionnels").select("user_id,nom_entreprise,ville,code_postal,logo_url,verifie").eq("profil_public",true).contains("rubriques_annuaire",["immobilier"]);const loc=agencyPlace.trim().replace(/[%_]/g,"").slice(0,100);if(loc)q=/^\d+$/.test(loc)?q.ilike("code_postal",loc+"%"):q.ilike("ville","%"+loc+"%");const r=await q.order("nom_entreprise",{ascending:true}).limit(20);if(active){setAgencyError(Boolean(r.error));setAgencies((r.data??[]) as Agency[]);setAgencyLoading(false)}}void load().catch(()=>{if(active){setAgencyError(true);setAgencyLoading(false)}});return()=>{active=false}},[agencyPlace]);
 const byId=useMemo(()=>new Map(published.map(p=>[p.id,p])),[published]);
 const recent=recentIds.flatMap(id=>{const p=byId.get(id);return p?[p]:[]});
 const favorites=favoriteIds.flatMap(id=>{const p=byId.get(id);return p?[p]:[]});
 const latest=[...published].sort((a,b)=>Date.parse(b.created)-Date.parse(a.created)).slice(0,20);
 const reductions=latest.length?published.filter(p=>p.price!==null&&p.previousPrice!=null&&p.previousPrice>p.price).sort((a,b)=>Date.parse(b.updated||b.created)-Date.parse(a.updated||a.created)):[];
 const newBuilds=published.filter(p=>p.transaction==="Immobilier neuf"||p.tags.some(x=>/^(neuf|vefa|programme neuf|immobilier neuf)$/i.test(x)));
 const status=loading?"Chargement des annonces…":error?"Les annonces ne peuvent pas être chargées pour le moment.":"Les prochaines annonces publiées apparaîtront ici.";
 const fallback=(!loading&&!error&&!latest.length)?examples.slice(0,10):[];
 return <div className="immo-discovery"><style>{`
 .immo-discovery{width:100%;min-width:0;color:#09285a;font-family:Arial,Helvetica,sans-serif}
 .immo-discovery-rail{margin:24px 0}
 .immo-discovery-head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:12px}
 .immo-discovery-head h2{margin:0!important;color:#09285a!important;font:800 clamp(21px,2.1vw,30px)/1.2 Arial,Helvetica,sans-serif!important}
 .immo-discovery-head>a{font-weight:750;color:#09285a;font-size:15px;text-decoration:none}
 .immo-discovery-head>a:hover{text-decoration:underline}
 .immo-discovery-note,.immo-discovery-empty{box-sizing:border-box;margin:0 0 10px;padding:13px 15px;border:1px solid #d5e0ec;border-radius:10px;background:#fff;color:#405675;font-size:15px}
 .immo-discovery-wrap{position:relative;min-width:0}
 .immo-discovery-track{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:2px 0 10px;scrollbar-width:thin}
 .immo-discovery-card,.immo-discovery-agency,.immo-discovery-service{flex:0 0 clamp(188px,20vw,265px);scroll-snap-align:start;min-width:0;border:1px solid #d5e0ec;border-radius:12px;overflow:hidden;background:white;color:#09285a}
 .immo-discovery-card>a,.immo-discovery-agency>a,.immo-discovery-service>a{display:block;color:#09285a;text-decoration:none}
 .immo-discovery-card img,.immo-discovery-placeholder{display:block;width:100%;max-width:100%;aspect-ratio:16/10;object-fit:cover;background:#edf3fb}
 .immo-discovery-placeholder{display:grid;place-items:center;color:#526781}
 .immo-discovery-content{display:grid;gap:6px;padding:12px}
 .immo-discovery-content strong{font-size:21px;font-weight:850}
 .immo-discovery-content b{font-size:16px;line-height:1.3}
 .immo-discovery-content small{font-size:13px;color:#526781}
 .immo-discovery-content .immo-discovery-example{color:#09285a;font-weight:750}
 .immo-discovery-discount{font-size:13px;font-weight:700;color:#176139}
 .immo-discovery-fav{padding:0 12px 12px}
 .immo-discovery-arrow{position:absolute;z-index:2;top:44%;transform:translateY(-50%);width:40px;height:40px;border:1px solid white;border-radius:50%;background:#09285ae6;color:white;font:400 27px/1 Arial,sans-serif!important;box-shadow:0 2px 8px #09285a44;cursor:pointer}
 .immo-discovery-arrow.prev{left:6px}.immo-discovery-arrow.next{right:6px}
 .immo-discovery-agency,.immo-discovery-service{flex-basis:clamp(210px,25vw,325px)}
 .immo-discovery-agency a,.immo-discovery-service a{height:100%;padding:16px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:8px}
 .immo-discovery-agency img{width:100%;height:90px;object-fit:contain}
 .immo-discovery-service a{border-top:5px solid #09285a;min-height:120px}
 .immo-discovery-service strong,.immo-discovery-agency strong{font-size:19px;color:#09285a;line-height:1.25}
 .immo-discovery-service span,.immo-discovery-agency span{color:#405675;font-size:14px}
 .immo-discovery-service a:hover,.immo-discovery-agency a:hover{background:#fff8d8}
 @media(max-width:600px){.immo-discovery-rail{margin:18px 0}.immo-discovery-head h2{font-size:21px!important}.immo-discovery-arrow{display:none}.immo-discovery-card{flex-basis:75%}.immo-discovery-service,.immo-discovery-agency{flex-basis:80%}}
 `}</style>
 <Rail title="Dernières annonces immobilières ajoutées" link={{href:"#annonces-immobilieres",label:"Toutes les annonces"}} note={fallback.length?"Aucune annonce publiée actuellement. Aperçu du catalogue immobilier — exemples, sans date de publication.":undefined} empty={status}>{cards(latest.length?latest:fallback)}</Rail>
 <Rail title="Vos dernières annonces immobilières consultées" empty={consent?"Les biens consultés durant votre session apparaîtront ici.":"Les biens consultés apparaîtront ici si vous acceptez la mesure d’audience."}>{cards(recent)}</Rail>
 <Rail title="Vos biens immobiliers favoris" empty={signed?"Vous n’avez pas encore de bien immobilier publié dans vos favoris.":"Connectez-vous pour retrouver vos biens favoris."} link={!signed?{href:"/compte",label:"Mon compte"}:undefined}>{cards(favorites)}</Rail>
 <Rail title="Les biens immobiliers les plus consultés" empty="Le classement sera affiché lorsque des statistiques de consultation fiables seront disponibles."/>
 <Rail title="Les dernières baisses de prix" note={reductions.length?"Prix précédents déclarés, triés par dernière mise à jour.":undefined} empty={loading?status:"Aucune baisse de prix publiée pour le moment."}>{cards(reductions,true)}</Rail>
 <Rail title="Les biens à découvrir près de chez vous" empty={!place?"Indiquez une ville ou un code postal dans les critères de recherche pour découvrir les biens de votre secteur.":loading?status:"Aucun bien publié ne correspond actuellement à vos critères de localisation."} note={place&&nearby.length?"Votre recherche : "+place:undefined}>{cards(nearby)}</Rail>
 <Rail title="Les nouvelles constructions et programmes neufs" empty={loading?status:"Les prochaines annonces de programmes neufs apparaîtront ici."}>{cards(newBuilds)}</Rail>
 <Rail title="Découvrez les agences immobilières près de chez vous" empty={agencyLoading?"Chargement des agences…":agencyError?"Impossible de charger l’annuaire pour le moment.":agencyPlace?"Aucune agence publique dans ce secteur actuellement.":"Les agences publiques apparaîtront ici. Indiquez une ville pour cibler votre secteur."} link={{href:"/annuaire-professionnels",label:"Annuaire des professionnels"}} note={agencies.length&&!agencyPlace?"Agences immobilières publiques, sans filtre de ville.":undefined}>{agencies.length?agencies.map(a=><article className="immo-discovery-agency" key={a.user_id}><a href={"/professionnel/"+a.user_id}>{safeHttps(a.logo_url)&&<img src={safeHttps(a.logo_url)!} alt="" loading="lazy"/>}<strong>{a.nom_entreprise}</strong><span>{[a.ville,a.code_postal].filter(Boolean).join(" · ")}</span>{a.verifie&&<span>Identité vérifiée</span>}<b>Voir la vitrine →</b></a></article>):undefined}</Rail>
 <Rail title="Les services immobiliers">{serviceCards.map(s=><article key={s.href} className="immo-discovery-service"><a href={s.href}><strong>{s.title}</strong><span>{s.description}</span><b>Découvrir →</b></a></article>)}</Rail>
 </div>;
}
