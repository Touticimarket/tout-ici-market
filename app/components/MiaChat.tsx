"use client";
import {useEffect,useRef,useState} from "react";
const topics=[
 {words:/depos|publi|vendre|vends/,answer:"Pour publier, choisis une rubrique et ajoute le prix, les photos et la description.",href:"/deposer",label:"Déposer une annonce"},
 {words:/voitur|auto|moto|vehicul|diesel|essence|boite/,answer:"Dans la recherche véhicules, les filtres à gauche actualisent le nombre de résultats à chaque choix.",href:"/automobile/voitures",label:"Rechercher un véhicule"},
 {words:/vacanc|sejour|voyag|minute/,answer:"La colonne Dernière minute regroupe les séjours avec des disponibilités dans les sept prochains jours.",href:"/vacances-loisirs",label:"Voir les séjours"},
 {words:/immob|logement|maison|appartement|louer/,answer:"Choisis le type de transaction, la ville et le budget pour trouver un bien.",href:"/immobilier",label:"Voir les biens"},
 {words:/emploi|travail/,answer:"Retrouve les offres dans la rubrique Emploi.",href:"/emploi",label:"Voir les offres"},
 {words:/tva|hors taxe|ttc|baisse|prix/,answer:"Sur la fiche, le prix précédent apparaît après une baisse enregistrée. Le détail HT, TVA et TTC est affiché lorsque le vendeur a renseigné le taux."},
 {words:/compte|connect|message|vendeur/,answer:"Depuis ton compte, tu peux gérer tes annonces et retrouver tes échanges.",href:"/compte",label:"Mon compte"}
];
type Line={text:string;from:"mia"|"client";href?:string;label?:string};
export default function MiaChat(){
 const [open,setOpen]=useState(false),[input,setInput]=useState(""),[lines,setLines]=useState<Line[]>([]);
 const end=useRef<HTMLDivElement>(null),toggle=useRef<HTMLButtonElement>(null),field=useRef<HTMLInputElement>(null);
 useEffect(()=>{if(open)field.current?.focus()},[open]);
 useEffect(()=>{if(open&&end.current)end.current.scrollTop=end.current.scrollHeight},[open,lines]);
 function close(){setOpen(false);toggle.current?.focus()}
 function send(value:string){const text=value.trim();if(!text)return;
  const normalized=text.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  const reply=topics.find(topic=>topic.words.test(normalized));
  setLines(old=>[...old,{from:"client",text},{from:"mia",text:reply?.answer??"Je peux te guider pour publier, rechercher une annonce, comprendre un prix ou retrouver ton compte. Quel sujet souhaites-tu explorer ?",href:reply?.href,label:reply?.label}]);setInput("");
 }
 return <div className="mia-chat" onKeyDown={e=>{if(e.key==="Escape")close()}}>
 <style>{`.mia-chat{position:fixed;bottom:max(12px,env(safe-area-inset-bottom));right:14px;z-index:60;font:15px/1.45 system-ui;color:#122a4b}.mia-chat button{cursor:pointer}.mia-toggle{display:flex;align-items:center;gap:6px;border:2px solid #098651;border-radius:40px;padding:3px 12px 3px 3px;background:white;color:#082b60;font-weight:800}.mia-portrait{display:block;width:44px;height:44px;border-radius:50%;background:white url(/depot/mia-bandeau-valide.webp) 6.4% 12%/530% auto no-repeat}.mia-window{position:absolute;bottom:60px;right:0;width:min(340px,calc(100vw - 28px));background:white;border:1px solid #b9cddd;box-shadow:0 6px 26px #102e5830;border-radius:13px;overflow:hidden}.mia-window header,.mia-window form{display:flex;align-items:center;justify-content:space-between;padding:10px;gap:7px}.mia-window header{background:#082b60;color:white}.mia-window header button{background:transparent;color:white;border:0;font-size:21px}.mia-log{max-height:min(42dvh,350px);overflow:auto;padding:0 12px;overflow-wrap:anywhere}.mia-log p{padding:8px;background:#edf3fa;border-radius:8px}.mia-log .client{margin-left:24px;background:#fff2b0}.mia-window input{flex:1;min-width:0;padding:9px;font-size:16px}.mia-window form button{background:#ffcf06;border:0;border-radius:6px;padding:10px;color:#082b60;font-weight:bold}@media print{.mia-chat{display:none}}`}</style>
 {open&&<section aria-label="Chat avec Mia" id="mia-dialog" className="mia-window"><header><strong>Mia · Aide à la navigation</strong><button type="button" onClick={close} aria-label="Fermer le chat">×</button></header><div className="mia-log" role="log" ref={end}><p>Bonjour, je suis Mia. Que cherches-tu sur Tout Ici Annonces ?</p>{lines.map((line,i)=><p key={i} className={line.from}><b>{line.from==="mia"?"Mia":"Vous"} · </b>{line.text}{line.href&&<><br/><a href={line.href}>{line.label}</a></>}</p>)}</div><form onSubmit={e=>{e.preventDefault();send(input)}}><input ref={field} aria-label="Message pour Mia" placeholder="Ton message…" maxLength={500} value={input} onChange={e=>setInput(e.target.value)}/><button>Envoyer</button></form></section>}
 <button type="button" ref={toggle} className="mia-toggle" aria-label="Discuter avec Mia" aria-expanded={open} aria-controls={open?"mia-dialog":undefined} onClick={()=>setOpen(!open)}><span className="mia-portrait" aria-hidden="true"/>Mia</button></div>;
}
