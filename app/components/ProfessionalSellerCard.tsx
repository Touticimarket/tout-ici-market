"use client";
import {useEffect,useState} from "react";
import AdProfessionalReview from "./AdProfessionalReview";
import {Star,Building2,ShieldCheck,ArrowRight} from "lucide-react";
import {getPublicPro,getProStats,safeHttps,type ProProfile,type ReviewSummary} from "../lib/professionalProfile";
export function SellerStars({rating}:{rating:number}){return <span style={{display:"inline-flex",gap:3,alignItems:"center",color:"#a67b00"}} aria-label={rating.toLocaleString("fr-FR")+" sur 5 étoiles"}>{[1,2,3,4,5].map(n=><Star key={n} size={16} fill={rating>=n?"#e9ba10":"none"} strokeWidth={1.6}/>)}</span>}
export function SellerRatings({review,failed=false}:{review:ReviewSummary|null;failed?:boolean}){
 if(failed)return <p>Évaluations momentanément indisponibles.</p>;
 if(!review?.nombre_avis)return <p>Aucun avis publié pour le moment.</p>;
 return <div style={{fontSize:13,lineHeight:1.55}}><div style={{display:"flex",alignItems:"center",gap:7,flexWrap:"wrap"}}><SellerStars rating={Number(review.note_moyenne)}/><strong>{Number(review.note_moyenne).toLocaleString("fr-FR",{maximumFractionDigits:2})}/5</strong></div><p style={{margin:"4px 0"}}>{review.nombre_avis} avis publiés</p>{review.taux_conformite!=null&&<p style={{margin:"4px 0"}}>{review.taux_conformite} % déclarent le véhicule conforme ({review.nombre_conformite} réponses)</p>}{review.taux_recommandation!==null&&<p style={{margin:"4px 0"}}>{review.taux_recommandation} % recommandent ce vendeur ({review.nombre_recommandations} réponses)</p>}</div>
}
export default function ProfessionalSellerCard({ownerId,sellerType,adId}:{ownerId:string;sellerType:string|null;adId?:string}){
 const [phone,setPhone]=useState(false);
 const [pro,setPro]=useState<ProProfile|null>(null),[stats,setStats]=useState<Awaited<ReturnType<typeof getProStats>>|null>(null),[loading,setLoading]=useState(true),[failed,setFailed]=useState(false);
 useEffect(()=>{let active=true;setLoading(true);setFailed(false);setPhone(false);setPro(null);setStats(null);if(!ownerId){setLoading(false);return}getPublicPro(ownerId).then(async p=>{if(!active)return;setPro(p);const s=await getProStats(ownerId);if(active)setStats(s)}).catch(()=>{if(active)setFailed(true)}).finally(()=>{if(active)setLoading(false)});return()=>{active=false}},[ownerId]);
 if(!ownerId)return <p className="seller-hint">Profil vendeur non renseigné.</p>;
 if(loading)return <p className="seller-hint">Chargement du profil vendeur…</p>;
 const href="/professionnel/"+ownerId;
 return <div className={"seller-pro"+(pro||sellerType?.toLowerCase()==="professionnel"?" tim-pro-yellow-card":"")}><p className="tim-pro-eyebrow" style={{fontSize:15,fontWeight:700,margin:"0 0 8px"}}>{pro||sellerType?.toLowerCase()==="professionnel"?"CARTE DE VISITE PROFESSIONNELLE":"CARTE DE VISITE DU VENDEUR"}</p>{pro?<><div style={{display:"flex",gap:10,alignItems:"center"}}>{safeHttps(pro.logo_url)?<img src={safeHttps(pro.logo_url)!} alt="" style={{width:50,height:50,objectFit:"contain",borderRadius:8}}/>:<Building2 size={28}/>}<div><a className="tim-pro-name" href={href} style={{color:"#10243f",fontSize:17,fontWeight:650,textDecoration:"none"}}>{pro.nom_entreprise}</a><div className="seller-hint" style={{margin:0}}>{pro.type_pro||"Professionnel déclaré"}</div></div></div>{pro.verifie?<p style={{display:"flex",gap:6,alignItems:"center",fontSize:13}}><ShieldCheck size={17}/> Professionnel vérifié</p>:<p className="seller-hint">Identité professionnelle non vérifiée · certification MIA en préparation</p>}{pro.created_at&&<p className="seller-hint">Sur TOUT ICI ANNONCES depuis {new Date(pro.created_at).toLocaleDateString("fr-FR",{month:"long",year:"numeric",timeZone:"Europe/Paris"})}</p>}</>:<div><strong style={{fontSize:22}}>{sellerType?.toLowerCase()==="professionnel"?"Vendeur professionnel":sellerType?.toLowerCase()==="particulier"?"Vendeur particulier":"Vendeur"}</strong><p>{failed?"Profil momentanément indisponible.":"Nom et coordonnées publiques non renseignés."}</p></div>}
 {stats&&<SellerRatings review={stats.reviews} failed={stats.reviewError}/>}
 {adId&&(pro||sellerType?.toLowerCase()==="professionnel")&&<AdProfessionalReview key={adId+ownerId} adId={adId} sellerId={ownerId} onSaved={()=>{void getProStats(ownerId).then(setStats).catch(()=>{})}}/>}
 {stats?.count!=null&&<p><strong>{stats.count}</strong> annonces véhicules en ligne</p>}
 {pro&&[pro.adresse,pro.ville].some(Boolean)&&<p className="seller-hint">{[pro.adresse,pro.code_postal,pro.ville,pro.pays].filter(Boolean).join(" · ")}</p>}{pro?.horaires&&<p style={{whiteSpace:"pre-wrap"}}><strong>Horaires</strong><br/>{pro.horaires}</p>}{pro&&safeHttps(pro.site_web)&&<p><a href={safeHttps(pro.site_web)!} target="_blank" rel="noopener noreferrer">Site internet professionnel ↗</a></p>}
 {pro?.interlocuteur_public&&<p><strong>Votre interlocuteur</strong><br/>{pro.interlocuteur_public}</p>}{pro?.telephone_public&&<p>{phone?<a href={"tel:"+pro.telephone_public.replace(/[^+0-9]/g,"")}>{pro.telephone_public}</a>:<button className="action" data-audience-event="telephone_clic" type="button" onClick={()=>setPhone(true)}>Afficher le téléphone</button>}</p>}
 {pro&&<><a className="action seller-profile-link tim-pro-yellow-action" href={href}>Voir la vitrine et les annonces <ArrowRight size={16}/></a><a href={href+"#avis"} style={{display:"block",fontSize:13,marginTop:8}}>Lire les évaluations</a></>}
 </div>
}
