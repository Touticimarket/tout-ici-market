"use client";
import {useEffect,useState,useRef} from "react";
import {useRouter} from "next/navigation";
import {Phone,MessageSquare,CalendarDays,PhoneCall} from "lucide-react";
import {supabase} from "../lib/supabaseClient";
import {getPublicPro,safeHttps} from "../lib/professionalProfile";
export type ContactMode="message"|"callback"|"appointment";
function parisNow(){const parts=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Paris",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date());const part=(k:string)=>parts.find(p=>p.type===k)?.value||"";return {day:part("year")+"-"+part("month")+"-"+part("day"),time:part("hour")+":"+part("minute")}}
export default function ContacterVendeur({annonceId,marketplace=false,ownerId="",title="Annonce",demo=false,sourceUrl="",visit=false,phoneLabel="Appeler le vendeur",publicPhone="",initialMode=null}:{annonceId:string;marketplace?:boolean;ownerId?:string;title?:string;demo?:boolean;sourceUrl?:string;visit?:boolean;phoneLabel?:string;publicPhone?:string;initialMode?:"callback"|"appointment"|null}){
 const [busy,B]=useState(false),[notice,N]=useState(""),[phone,P]=useState(publicPhone),[show,S]=useState<"callback"|"appointment"|null>(initialMode),[day,D]=useState(""),[start,A]=useState("09:00"),[end,E]=useState("12:00"),[number,Q]=useState(""),[name,Name]=useState(""),[reason,R]=useState(""),[consent,C]=useState(false);const router=useRouter(),sending=useRef(false);
 useEffect(()=>{let active=true;P(publicPhone);if(!demo&&ownerId&&!publicPhone)getPublicPro(ownerId).then(p=>{if(active&&p?.user_id===ownerId)P(p.telephone_public||"")}).catch(()=>{});return()=>{active=false}},[ownerId,demo,publicPhone]);
 const toggle=(mode:"callback"|"appointment")=>{N("");S(show===mode?null:mode);};
 async function open(mode:ContactMode="message"){
  if(demo){N("Aperçu de démonstration : aucune demande n’a été envoyée. Vous pouvez utiliser les coordonnées publiques du vendeur lorsqu’elles sont disponibles.");return}
  if(sending.current)return;sending.current=true;B(true);N("");
  try{
   const now=parisNow();
   if(mode!=="message"&&(!day||!start||!end||start>=end||day<now.day||(day===now.day&&end<=now.time)))throw Error("Choisissez une date et un créneau futurs, avec une heure de fin après l’heure de début.");
   if(mode==="callback"&&(!consent||!/^\+?[0-9 .()-]{7,20}$/.test(number)||number.replace(/\D/g,"").length<7))throw Error("Renseignez un numéro valide et autorisez sa transmission au vendeur.");
   const {data:{user}}=await supabase.auth.getUser();
   if(!user)throw Error("Connectez-vous pour contacter le vendeur.");
   if(!ownerId||ownerId===user.id)throw Error("Ce contact n’est pas disponible.");
   const kind=marketplace?"market":"auto";
   const {data:existing,error:readError}=await supabase.from("market_conversations").select("id,statut,seller_id").eq("listing_type",kind).eq("listing_id",annonceId).eq("buyer_id",user.id).maybeSingle();
   if(readError)throw Error("Impossible de charger la conversation.");let id=existing?.id;
   if(existing&&(existing.seller_id!==ownerId||existing.statut!=="ouverte"))throw Error("Cette conversation n’est plus disponible.");
   if(!id){const {data,error}=await supabase.from("market_conversations").insert({listing_type:kind,listing_id:annonceId,buyer_id:user.id,seller_id:ownerId,titre_annonce:(title.trim()||"Annonce").slice(0,180),statut:"ouverte"}).select("id").single();if(error||!data)throw Error("Impossible d’ouvrir la conversation.");id=data.id}
   if(mode!=="message"){
    const label=mode==="callback"?"Demande de rappel":visit?"Demande de rendez-vous – visite du bien":"Demande de rendez-vous";
    const date=day.split("-").reverse().join("/");
    const contenu=[label+" : "+date+", de "+start+" à "+end+" (heure de Paris).",name.trim()?"Nom : "+name.trim():null,mode==="callback"?"Téléphone communiqué volontairement : "+number.trim():null,reason.trim()?"Motif : "+reason.trim():null,mode==="appointment"?"Merci de confirmer le rendez-vous dans cette messagerie.":"Merci de confirmer le créneau de rappel si nécessaire."].filter(Boolean).join("\n");
    const {error}=await supabase.from("market_messages").insert({conversation_id:id,expediteur_id:user.id,contenu});
    if(error)throw Error("La demande n’a pas été envoyée.");
    Q("");Name("");R("");C(false);S(null);N("Demande envoyée dans votre messagerie.");
   }
   router.push("/compte/messages/annonces?conversation="+encodeURIComponent(id));
  }catch(e){N(e instanceof Error?e.message:"Contact momentanément indisponible.")}finally{sending.current=false;B(false)}
 }
 if(!ownerId&&!demo)return <p>Vendeur non associé à cette annonce.</p>;
 const source=safeHttps(sourceUrl),tel=phone.replace(/[^+0-9]/g,""),validPhone=tel.replace(/\D/g,"").length>=7;
 return <div className="tim-contact-tools"><style>{`
 .tim-contact-tools{display:grid;gap:12px;min-width:0;color:#092451}.tim-contact-tools *{box-sizing:border-box}.tim-contact-tools .tim-contact-buttons{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:9px}.tim-contact-tools .tim-contact-action{display:flex;align-items:center;justify-content:center;gap:8px;min-height:48px;width:100%;padding:11px 12px;border:1px solid #aebfda;border-radius:9px;font-weight:750!important;line-height:1.35!important;text-align:center;text-decoration:none!important;color:#092451!important;background:#fff!important;cursor:pointer;white-space:normal;overflow-wrap:anywhere}.tim-contact-tools .tim-contact-action svg{width:19px;height:19px;flex-shrink:0}.tim-contact-tools .tim-contact-action.primary{background:#ffdb00!important;border-color:#ffdb00!important}.tim-contact-tools .tim-contact-action.message{background:#09285a!important;color:white!important;border-color:#09285a!important}.tim-contact-tools .tim-contact-action[aria-expanded=true]{border:2px solid #174e90;background:#edf5ff!important}.tim-contact-tools .tim-contact-action:disabled{opacity:.55;cursor:not-allowed}.tim-contact-tools .tim-contact-form{display:grid;gap:10px;padding:14px;border:1px solid #d5e0ec;border-radius:10px;background:#f7faff}.tim-contact-tools .tim-contact-form h3{margin:0}.tim-contact-tools .tim-contact-form label{display:grid;gap:5px;font-weight:650;color:#092451;min-width:0}.tim-contact-tools .tim-contact-form input:not([type=checkbox]),.tim-contact-tools .tim-contact-form textarea{display:block;width:100%;min-width:0;padding:9px 10px;border:1px solid #c9d6e8;border-radius:7px;background:white;color:#092451;font-size:16px!important;min-height:42px}.tim-contact-tools .tim-contact-times{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.tim-contact-tools .tim-contact-consent{display:flex!important;align-items:flex-start;gap:8px!important;font-weight:500!important}.tim-contact-tools .tim-contact-consent input{flex-shrink:0;margin-top:5px}.tim-contact-tools .tim-contact-note{font-size:13px!important;color:#526781;line-height:1.45;margin:0}.tim-contact-tools .tim-contact-status{padding:10px;border-radius:7px;background:#fff2c2;color:#092451;margin:0}.tim-contact-tools .tim-contact-disabled{opacity:.65;cursor:default}.tim-contact-tools button:focus-visible,.tim-contact-tools a:focus-visible{outline:2px solid #174e90;outline-offset:3px}
 @media(max-width:500px){.tim-contact-tools .tim-contact-buttons{grid-template-columns:repeat(2,minmax(0,1fr))}.tim-contact-tools .tim-contact-action{font-size:14px!important;padding:8px 6px}.tim-contact-tools .tim-contact-action svg{width:16px;height:16px}.tim-contact-tools .tim-contact-form{padding:11px}}
 @media print{.tim-contact-tools{display:none!important}}
 `}</style>
 {demo&&<p className="tim-contact-note">Démonstration – aucune demande réelle ne sera envoyée.</p>}
 <div className="tim-contact-buttons">
 {validPhone?<a className="tim-contact-action primary" href={"tel:"+tel}><Phone/>{phoneLabel}</a>:demo&&source?<a className="tim-contact-action primary" href={source} target="_blank" rel="noopener noreferrer"><Phone/> Coordonnées du vendeur</a>:<span className="tim-contact-action tim-contact-disabled"><Phone/> Numéro non renseigné</span>}
 <button type="button" disabled={busy} className="tim-contact-action message" onClick={()=>void open()}><MessageSquare/> Envoyer un message</button>
 <button type="button" disabled={busy} className="tim-contact-action" aria-expanded={show==="appointment"} onClick={()=>toggle("appointment")}><CalendarDays/> Prendre rendez-vous</button>
 <button type="button" disabled={busy} className="tim-contact-action" aria-expanded={show==="callback"} onClick={()=>toggle("callback")}><PhoneCall/> Être recontacté</button>
 </div>
 {validPhone&&<p className="tim-contact-note">Téléphone public : <a href={"tel:"+tel}>{phone}</a></p>}
 {show&&<div className="tim-contact-form">
 <h3>{show==="callback"?"Quand souhaitez-vous être recontacté ?":visit?"Quand souhaitez-vous visiter le bien ?":"Quand souhaitez-vous prendre rendez-vous ?"}</h3>
 <label>Jour souhaité<input type="date" min={parisNow().day} value={day} onChange={e=>D(e.target.value)}/></label>
 <div className="tim-contact-times"><label>De (heure de Paris)<input type="time" value={start} onChange={e=>A(e.target.value)}/></label><label>À<input type="time" value={end} onChange={e=>E(e.target.value)}/></label></div>
 {!demo&&<label>Votre nom (facultatif)<input autoComplete="name" value={name} maxLength={100} onChange={e=>Name(e.target.value)}/></label>}
 {show==="callback"&&<><label>Votre téléphone<input type="tel" autoComplete="tel" disabled={demo} placeholder={demo?"Numéro non transmis":undefined} value={number} maxLength={20} onChange={e=>Q(e.target.value)}/></label><label className="tim-contact-consent"><input type="checkbox" disabled={demo} checked={consent} onChange={e=>C(e.target.checked)}/> J’accepte de communiquer mon numéro à ce vendeur uniquement dans la messagerie.</label></>}
 <label>Motif de la demande (facultatif)<textarea disabled={demo} rows={3} value={reason} maxLength={300} onChange={e=>R(e.target.value)} placeholder={show==="callback"?"Ex. disponibilité, renseignements…":visit?"Ex. visiter le bien…":"Ex. découvrir le véhicule, échanger sur l’annonce…"}/></label>
 <p className="tim-contact-note">{show==="appointment"?"Le rendez-vous n’est pas réservé : le vendeur devra confirmer votre créneau dans la messagerie.":"Le vendeur recevra votre créneau souhaité. Le rappel dépend de ses disponibilités."}</p>
 <button type="button" disabled={busy} className="tim-contact-action primary" onClick={()=>void open(show)}>{busy?"Envoi…":demo?"Tester la demande":show==="callback"?"Envoyer ma demande de rappel":"Envoyer ma demande de rendez-vous"}</button>
 </div>}
 {notice&&<p className="tim-contact-status" role="status">{notice}{!demo&&<>{' '}<a href="/compte">Mon compte</a></>}</p>}
 </div>
}
