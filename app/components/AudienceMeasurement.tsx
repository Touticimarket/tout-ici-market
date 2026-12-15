"use client";
import {supabase} from "../lib/supabaseClient";
import {useEffect,useRef,useState} from "react";
import {usePathname} from "next/navigation";
import {audienceAllowed,audienceSection,audienceTarget,consentKey,countAudience} from "../lib/audience";
export default function AudienceMeasurement(){
 const path=usePathname()||"/";
 const [choice,setChoice]=useState<"yes"|"no"|null>(null),[ready,setReady]=useState(false),[opened,setOpened]=useState(false);
 const last=useRef(""),lastFiche=useRef("");
 useEffect(()=>{try{const c=localStorage.getItem(consentKey);if(c==="yes"||c==="no")setChoice(c)}catch{}setReady(true);const open=()=>setOpened(true);window.addEventListener("tim-audience-preferences",open);return()=>window.removeEventListener("tim-audience-preferences",open)},[]);
 function select(value:"yes"|"no"){try{localStorage.setItem(consentKey,value);if(value==="no"){sessionStorage.removeItem("tim_visiteur");sessionStorage.removeItem("tim_pending_click")}}catch{}setChoice(value);setOpened(false);if(value==="no")last.current=""}
 useEffect(()=>{if(choice!=="yes"||last.current===path||path.startsWith("/administration")||path.includes("/apercu"))return;last.current=path;void countAudience("page_vue",audienceSection(path));const t=audienceTarget(path);if(t&&t.source!=="auto")void countAudience(t.kind==="vitrine"?"vitrine_vue":"annonce_vue",audienceSection(path),t)},[choice,path]);
 useEffect(()=>{if(choice!=="yes"||path.startsWith("/administration")||path.includes("/apercu"))return;
 const click=(e:MouseEvent)=>{if(!audienceAllowed())return;const el=e.target instanceof Element?e.target.closest("a,button"):null;if(!el)return;const href=el.getAttribute("href")||"";const t=audienceTarget(path);if(href.startsWith("tel:")){void countAudience("telephone_clic",audienceSection(path),t?.kind==="vitrine"?t:null);return}if(el.getAttribute("data-audience-event")==="telephone_clic"){void countAudience("telephone_clic",audienceSection(path));return}if(!href)return;try{const u=new URL(href,location.origin);if(u.origin!==location.origin){if(t?.kind==="vitrine"&&u.protocol==="https:")void countAudience(u.hostname==="www.google.com"&&u.pathname.startsWith("/maps")?"itineraire_clic":"site_pro_clic",audienceSection(path),t);return}const target=audienceTarget(u.pathname);if(target&&target.source!=="auto")void countAudience(target.kind==="vitrine"?"vitrine_clic":"annonce_clic",audienceSection(path),target)}catch{}};
 const origin=()=>{
 try{
 if(!document.referrer)return "Direct ou inconnu";
 const u=new URL(document.referrer);
 if(u.origin===location.origin)return "Interne";
 if(/(^|\.)google\./.test(u.hostname))return "Google";
 if(/(^|\.)bing\.com$/.test(u.hostname))return "Bing";
 if(/(^|\.)(instagram|facebook|linkedin|tiktok|x)\.com$/.test(u.hostname))return "Réseaux sociaux";
 return "Autre site";
 }catch{return "Direct ou inconnu"}
 };
 const record=(target:ReturnType<typeof audienceTarget>,action:string)=>{
 if(!audienceAllowed()||target?.kind!=="annonce")return;
 void supabase.rpc("tim_compter_fiche",{p_id:target.id,p_source:target.source,p_action:action,p_appareil:window.innerWidth<600?"Mobile":window.innerWidth<1000?"Tablette":"Ordinateur",p_origine:origin()}).then(()=>{});
 };
 const current=audienceTarget(path);
 if(lastFiche.current!==path){lastFiche.current=path;record(current,"vue")}
 const targetOf=(link:Element)=>{
 try{const u=new URL(link.getAttribute("href")||"",location.href);return u.origin===location.origin?audienceTarget(u.pathname):null}catch{return null}
 };
 const interact=(e:MouseEvent)=>{
 const el=e.target instanceof Element?e.target.closest("a,button"):null;if(!el)return;
 const href=el.getAttribute("href")||"";
 if(href.startsWith("tel:")||el.getAttribute("data-audience-event")==="telephone_clic"){record(current,"telephone");return}
 if(href.startsWith("mailto:")){record(current,"email");return}
 const dest=href?targetOf(el):null;
 if(dest?.kind==="annonce"&&dest.id!==current?.id){record(dest,"clic");return}
 if(!current||current.kind!=="annonce")return;
 const label=[el.getAttribute("aria-label"),el.getAttribute("title"),el.textContent].join(" ").trim().toLowerCase();
 if(/téléphone|appeler|voir le numéro|afficher le numéro/.test(label))record(current,"telephone");
 else if(/partager/.test(label))record(current,"partage");
 else if(/imprimer/.test(label))record(current,"impression");
 else if(/360|visite virtuelle/.test(label))record(current,"visite360");
 else if(/vidéo|video/.test(label))record(current,"video");
 else if(/photo|agrandir|image suivante|image précédente/.test(label)||el.matches(".zoom-button"))record(current,"photo");
 else if(/itinéraire/.test(label))record(current,"itineraire");
 else if(/site internet|site web/.test(label))record(current,"site");
 };
 const seen=new Set<string>();
 const observer=new IntersectionObserver(entries=>{
 for(const x of entries){if(!x.isIntersecting||x.intersectionRatio<0.25)continue;
 const t=targetOf(x.target);if(t?.kind!=="annonce"||t.id===current?.id||seen.has(t.id))continue;
 seen.add(t.id);record(t,"affichage");observer.unobserve(x.target)}
 },{threshold:.25});
 const scan=(root:Element)=>{const selector='a[href^="/annonce/"],a[href^="/annonces/"]';if(root.matches(selector))observer.observe(root);root.querySelectorAll(selector).forEach(el=>observer.observe(el))};
 scan(document.body);
 const mutations=new MutationObserver(changes=>changes.forEach(m=>m.addedNodes.forEach(n=>{if(n instanceof Element)scan(n)})));
 mutations.observe(document.body,{childList:true,subtree:true});
 document.addEventListener("click",interact,true);
 const search=(e:Event)=>{const f=e.target;if(f instanceof HTMLFormElement&&(f.getAttribute("role")==="search"||f.querySelector('input[type="search"]')))void countAudience("recherche",audienceSection(path))};
 document.addEventListener("click",click,true);document.addEventListener("submit",search,true);return()=>{observer.disconnect();mutations.disconnect();document.removeEventListener("click",interact,true);document.removeEventListener("click",click,true);document.removeEventListener("submit",search,true)}
 },[choice,path]);
 if(!ready||(!opened&&choice!==null))return null;
 return <aside aria-label="Préférences de mesure d’audience" style={{position:"fixed",bottom:12,left:12,right:12,zIndex:11000,maxWidth:560,margin:"0 auto",border:"1px solid #c8d6e5",borderRadius:10,background:"white",color:"#092451",boxShadow:"0 6px 26px #10243f30",padding:15,fontFamily:"Arial,Helvetica,sans-serif"}}><strong>Statistiques de fréquentation</strong><p style={{fontSize:13,lineHeight:1.5,margin:"6px 0 12px"}}>Avec votre accord, nous mesurons les visites et interactions pour améliorer le site. Les nouveaux compteurs sont agrégés et ne stockent ni votre identité ni votre adresse IP. Le refus ne limite pas l’accès au site. Vous pouvez modifier votre choix à tout moment.</p><div style={{display:"flex",gap:8,flexWrap:"wrap"}}>{([["no","Refuser"],["yes","Accepter"]] as const).map(([v,label])=><button type="button" key={v} onClick={()=>select(v)} style={{flex:1,minHeight:42,background:"#082b60",color:"white",border:0,borderRadius:7,fontWeight:700,fontSize:14,cursor:"pointer"}}>{label}</button>)}</div></aside>
}
