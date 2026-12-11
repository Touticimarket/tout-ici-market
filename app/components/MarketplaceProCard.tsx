"use client";
import {useEffect,useState} from "react";
import {getPublicPro,safeHttps,type ProProfile} from "../lib/professionalProfile";
import {Building2,ShieldCheck,ArrowRight} from "lucide-react";
export default function MarketplaceProCard({ownerId}:{ownerId:string}){
 const [p,setP]=useState<ProProfile|null>(null);
 useEffect(()=>{let active=true;setP(null);if(ownerId)getPublicPro(ownerId).then(x=>{if(active)setP(x)}).catch(()=>{});return()=>{active=false}},[ownerId]);
 if(!p||p.user_id!==ownerId)return null;
 return <section className="panel" style={{borderTop:"4px solid #ffcf06"}}><h2 style={{fontSize:20,margin:"0 0 12px"}}>Vitrine professionnelle</h2><div style={{display:"flex",gap:12,alignItems:"center"}}>{safeHttps(p.logo_url)?<img src={safeHttps(p.logo_url)!} alt="" style={{width:60,height:60,objectFit:"contain"}}/>:<Building2 size={32}/>}<div><strong style={{fontSize:18}}>{p.nom_entreprise}</strong><div>{p.type_pro||"Professionnel déclaré"}</div></div></div><p style={{fontSize:13}}>{p.verifie?<><ShieldCheck size={16}/> Identité vérifiée</>:"Identité professionnelle non vérifiée"}</p>{[p.adresse,p.ville].some(Boolean)&&<p>{[p.adresse,p.code_postal,p.ville,p.pays].filter(Boolean).join(" · ")}</p>}{p.interlocuteur_public&&<p><strong>Interlocuteur :</strong> {p.interlocuteur_public}</p>}{p.horaires&&<p style={{whiteSpace:"pre-wrap"}}><strong>Horaires :</strong> {p.horaires}</p>}{p.telephone_public&&<p><a href={"tel:"+p.telephone_public.replace(/[^+0-9]/g,"")}>{p.telephone_public}</a></p>}<a href={"/professionnel/"+p.user_id} style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,background:"#ffcf06",color:"#092451",padding:12,borderRadius:8,fontWeight:800,textDecoration:"none"}}>Voir la vitrine et toutes les annonces <ArrowRight size={17}/></a></section>;
}
