"use client";
import {useEffect,useRef,useState} from "react";
import {supabase} from "../lib/supabaseClient";
const topics=[
 {words:/depos|publi|vendre|vends/,answer:"Pour publier, choisis une rubrique et ajoute le prix, les photos et la description.",href:"/deposer",label:"Déposer une annonce"},
 {words:/voitur|auto|moto|vehicul|diesel|essence|boite/,answer:"Dans la recherche véhicules, les filtres à gauche actualisent le nombre de résultats à chaque choix.",href:"/automobile/voitures",label:"Rechercher un véhicule"},
 {words:/vacanc|sejour|voyag|minute/,answer:"La colonne Dernière minute regroupe les séjours avec des disponibilités dans les sept prochains jours.",href:"/vacances-loisirs",label:"Voir les séjours"},
 {words:/immob|logement|maison|appartement|louer/,answer:"Choisis le type de transaction, la ville et le budget pour trouver un bien.",href:"/immobilier",label:"Voir les biens"},
 {words:/emploi|travail/,answer:"Retrouve les offres dans la rubrique Emploi.",href:"/emploi",label:"Voir les offres"},
 {words:/tva|hors taxe|ttc|baisse|prix/,answer:"Sur la fiche, le prix précédent apparaît après une baisse enregistrée. Le détail HT, TVA et TTC est affiché lorsque le vendeur a renseigné le taux."},
 {words:/compte|connect|message|vendeur/,answer:"Depuis ton compte, tu peux gérer tes annonces et retrouver tes échanges.",href:"/compte",label:"Mon compte"}
];
type Criteria={words:string;min:number|null;max:number|null};
type Hit={id:string;title:string;price:number|null;city:string;photo:string|null;href:string;total_count:number};
type Recognition={lang:string;onresult:((e:{results:ArrayLike<ArrayLike<{transcript:string}>>})=>void)|null;onerror:(()=>void)|null;onend:(()=>void)|null;start:()=>void;stop:()=>void};
const empty:Criteria={words:"",min:null,max:null};
const normalize=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function refine(value:string,previous:Criteria):Criteria{
 let s=normalize(value).replace(/[’']/g," ");
 const fresh=/^(?:nouvelle recherche|je cherche autre chose|finalement je cherche|recommencer)\b/.test(s);
 if(fresh)s=s.replace(/^(?:nouvelle recherche|je cherche autre chose|finalement je cherche|recommencer)\s*[:,-]?\s*/,"");
 const next={...(fresh?empty:previous)};
 const n="(\\d+(?:[ .\\u202f\\u00a0]\\d{3})*)";
 const range=s.match(new RegExp("entre "+n+" et "+n));
 const max=s.match(new RegExp("(?:moins de|maximum|budget(?: de)?|jusqu a|pas plus de) "+n));
 const min=s.match(new RegExp("(?:plus de|minimum|a partir de) "+n));
 const number=(x:string)=>Number(x.replace(/[^0-9]/g,""));
 if(range){next.min=number(range[1]);next.max=number(range[2]);s=s.replace(range[0]," ")}
 else{if(max){next.max=number(max[1]);s=s.replace(max[0]," ")}if(min&&!max){next.min=number(min[1]);s=s.replace(min[0]," ")}}
 if(/sans limite de prix|sans budget/.test(s)){next.max=null;next.min=null;s=s.replace(/sans limite de prix|sans budget/g," ")}
 const words=s.replace(/\b(?:je|cherche|recherche|veux|voudrais|souhaite|trouver|trouve|moi|un|une|des|du|de|le|la|les|l|d|a|en|au|aux|pour|avec|dans|sur|et|s|il|vous|plait|euros|euro|eur|plutot|seulement|merci|oui|non)\b/g," ").replace(/[^a-z0-9 ]/g," ").trim().replace(/ +/g," ");
 next.words=Array.from(new Set((next.words+" "+words).trim().split(/ +/).filter(Boolean))).slice(0,15).join(" ");
 return next;
}
type Line={text:string;from:"mia"|"client";href?:string;label?:string;hits?:Hit[]};
export default function MiaChat(){
 const [open,setOpen]=useState(false),[expanded,setExpanded]=useState(false),[input,setInput]=useState(""),[lines,setLines]=useState<Line[]>([]);
 const [criteria,setCriteria]=useState<Criteria>(empty),[spoken,setSpoken]=useState(false),[busy,setBusy]=useState(false),[listening,setListening]=useState(false),[notice,setNotice]=useState("");
 const recognition=useRef<Recognition|null>(null),pending=useRef(false),sequence=useRef(0);
 useEffect(()=>()=>{recognition.current?.stop();if("speechSynthesis" in window)window.speechSynthesis.cancel()},[]);
 function say(message:string){if(spoken&&"speechSynthesis" in window){window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(message);u.lang="fr-FR";window.speechSynthesis.speak(u)}}
 function reset(){sequence.current++;pending.current=false;setCriteria(empty);setLines([]);setInput("");setBusy(false);setNotice("");if("speechSynthesis" in window)window.speechSynthesis.cancel()}
 const end=useRef<HTMLDivElement>(null),toggle=useRef<HTMLButtonElement>(null),field=useRef<HTMLInputElement>(null);
 useEffect(()=>{if(open)field.current?.focus()},[open]);
 useEffect(()=>{const show=()=>setOpen(true);window.addEventListener("tim-mia-open",show);return()=>window.removeEventListener("tim-mia-open",show)},[]);
 useEffect(()=>{if(open&&end.current)end.current.scrollTop=end.current.scrollHeight},[open,lines]);
 function close(){recognition.current?.stop();if("speechSynthesis" in window)window.speechSynthesis.cancel();setOpen(false);toggle.current?.focus()}
 async function send(value:string){const text=value.trim();if(!text||pending.current)return;
 const normalized=normalize(text);
 const help=/^(?:comment (?:publier|deposer|vendre|creer|modifier|supprimer)|(?:mon compte|mes messages)$)/.test(normalized)?topics.find(t=>t.words.test(normalized)):undefined;
 setInput("");setLines(old=>[...old,{from:"client",text}]);
 if(help){setLines(old=>[...old,{from:"mia",text:help.answer,href:help.href,label:help.label}]);say(help.answer);return}
 const next=refine(text,criteria);setCriteria(next);
 if(!next.words&&next.min===null&&next.max===null){const message="Quel produit, véhicule, logement ou emploi recherchez-vous ?";setLines(old=>[...old,{from:"mia",text:message}]);say(message);return}
 pending.current=true;setBusy(true);const request=++sequence.current;
 try{const response=await supabase.rpc("tim_search_global_v1",{search_text:next.words,price_min:next.min,price_max:next.max,category_filter:"",page_size:3,page_offset:0});if(request!==sequence.current)return;if(response.error)throw response.error;
 const hits=(response.data||[]) as Hit[];const count=Number(hits[0]?.total_count??0);const message=count?("J’ai trouvé "+count+" annonce"+(count>1?"s":"")+" correspondant à votre recherche. Souhaitez-vous préciser le budget, la marque ou la ville ?"):"Je n’ai trouvé aucune annonce publiée correspondant à ces critères. Voulez-vous élargir votre recherche ou en commencer une nouvelle ?";
 const q=[next.words,next.min===null?"":"minimum "+next.min+" euros",next.max===null?"":"maximum "+next.max+" euros"].filter(Boolean).join(" ");
 setLines(old=>[...old,{from:"mia",text:message,hits,href:count?"/recherche?q="+encodeURIComponent(q):undefined,label:"Voir tous les résultats"}]);say(message);
 }catch{if(request===sequence.current){const message="La recherche est momentanément indisponible. Réessayez.";setLines(old=>[...old,{from:"mia",text:message}]);say(message)}}finally{if(request===sequence.current){pending.current=false;setBusy(false)}}}
 function voice(){if(listening){recognition.current?.stop();return}const w=window as unknown as {SpeechRecognition?:new()=>Recognition;webkitSpeechRecognition?:new()=>Recognition};const C=w.SpeechRecognition||w.webkitSpeechRecognition;if(!C){setNotice("Microphone indisponible sur ce navigateur. Écrivez votre demande.");return}try{if("speechSynthesis" in window)window.speechSynthesis.cancel();const r=new C();recognition.current=r;r.lang="fr-FR";r.onresult=e=>{const value=Array.from(e.results).map(x=>x[0].transcript).join(" ").trim();setNotice("");void send(value)};r.onerror=()=>{setNotice("Vérifiez les autorisations du microphone.");setListening(false)};r.onend=()=>setListening(false);r.start();setListening(true);setNotice("Je vous écoute…")}catch{setNotice("Microphone indisponible.");setListening(false)}}
 return <div className="mia-chat" onKeyDown={e=>{if(e.key==="Escape")close()}}>
 <style>{`.mia-chat{position:fixed;bottom:max(12px,env(safe-area-inset-bottom));right:14px;z-index:60;font:15px/1.45 system-ui;color:#122a4b}.mia-chat button{cursor:pointer}.mia-toggle{display:flex;align-items:center;gap:6px;border:2px solid #098651;border-radius:40px;padding:3px 12px 3px 3px;background:white;color:#082b60;font-weight:800}.mia-portrait{display:block;width:44px;height:44px;border-radius:50%;background:white url(/depot/mia-bandeau-valide.webp) 6.4% 12%/530% auto no-repeat}.mia-window{position:absolute;bottom:60px;right:0;width:min(340px,calc(100vw - 28px));background:white;border:1px solid #b9cddd;box-shadow:0 6px 26px #102e5830;border-radius:13px;overflow:hidden}.mia-window header,.mia-window form{display:flex;align-items:center;justify-content:space-between;padding:10px;gap:7px}.mia-window header{background:#082b60;color:white}.mia-window header button{background:transparent;color:white;border:0;font-size:21px}.mia-log{max-height:min(42dvh,350px);overflow:auto;padding:0 12px;overflow-wrap:anywhere}.mia-log p{padding:8px;background:#edf3fa;border-radius:8px}.mia-log .client{margin-left:24px;background:#ffdb00}.mia-window input{flex:1;min-width:0;padding:9px;font-size:16px}.mia-window form button{background:#ffdb00;border:0;border-radius:6px;padding:10px;color:#082b60;font-weight:bold}.mia-window-actions{display:flex;gap:8px;align-items:center}.mia-expand{display:none}@media(min-width:761px){.mia-chat{font-size:17px}.mia-toggle{font-size:20px;padding:5px 20px 5px 5px;gap:10px}.mia-portrait{width:64px;height:64px}.mia-window{bottom:86px;width:min(480px,calc(100vw - 28px));height:min(650px,calc(100dvh - 110px));display:flex;flex-direction:column}.mia-window.mia-expanded{width:min(720px,calc(100vw - 28px));height:min(800px,calc(100dvh - 110px))}.mia-window header,.mia-window form{flex-shrink:0;padding:14px}.mia-log{flex:1;min-height:0;max-height:none;padding:0 16px}.mia-window input{font-size:18px}.mia-window form button{font-size:16px}.mia-expand{display:inline-block}}@media print{.mia-chat{display:none}}`}</style>
 {open&&<section aria-label="Chat avec Mia" id="mia-dialog" className={"mia-window"+(expanded?" mia-expanded":"")}><header><strong>MIA · Recherche intelligente</strong><div className="mia-window-actions"><button type="button" className="mia-expand" onClick={()=>setExpanded(v=>!v)} aria-label={expanded?"Réduire le chat":"Agrandir le chat"} aria-pressed={expanded}>{expanded?"▣":"⛶"}</button><button type="button" onClick={close} aria-label="Fermer le chat">×</button></div></header><div style={{display:"flex",gap:8,padding:8,flexWrap:"wrap",alignItems:"center"}}><label><input type="checkbox" checked={spoken} onChange={e=>{setSpoken(e.target.checked);if(!e.target.checked&&"speechSynthesis" in window)window.speechSynthesis.cancel()}}/> Réponse vocale</label><button type="button" onClick={reset}>Nouvelle recherche</button></div><div className="mia-log" role="log" ref={end}><p>Bonjour, je suis MIA. Dites-moi ce que vous recherchez, par la voix ou par écrit.</p>{lines.map((line,i)=><p key={i} className={line.from}><b>{line.from==="mia"?"Mia":"Vous"} · </b>{line.text}{line.hits?.map(h=><a key={h.id} href={h.href} style={{display:"flex",gap:8,alignItems:"center",margin:"8px 0",background:"white",padding:6,borderRadius:6}}>{h.photo&&<img src={h.photo} alt="" style={{width:64,height:48,objectFit:"cover"}}/>}<span>{h.title}<br/>{h.price===null?"Prix non renseigné":h.price.toLocaleString("fr-FR")+" €"} · {h.city}</span></a>)}{line.href&&<><br/><a href={line.href}>{line.label}</a></>}</p>)}{busy&&<p role="status">Je recherche dans nos annonces…</p>}{notice&&<p role="status">{notice}</p>}</div><form onSubmit={e=>{e.preventDefault();send(input)}}><input ref={field} aria-label="Message pour Mia" placeholder="Votre recherche…" maxLength={500} value={input} onChange={e=>setInput(e.target.value)}/><button type="button" disabled={busy} onClick={voice} aria-pressed={listening} aria-label={listening?"Arrêter le microphone":"Parler à MIA"} title="Microphone">{listening?"■":"🎙"}</button><button disabled={busy}>Envoyer</button></form></section>}
 <button type="button" ref={toggle} className="mia-toggle" aria-label="Discuter avec Mia" aria-expanded={open} aria-controls={open?"mia-dialog":undefined} onClick={()=>setOpen(!open)}><span className="mia-portrait" aria-hidden="true"/>Mia</button></div>;
}
