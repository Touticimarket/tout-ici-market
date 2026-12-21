"use client";
import {usePathname} from "next/navigation";
import {useEffect,useMemo,useState} from "react";
import {supabase} from "../lib/supabaseClient";
import VehicleCover from "../components/VehicleCover";
import {Search,Heart,MessageSquare,UserRound,Plus,House,CarFront,Ship,BriefcaseBusiness,Sofa,Tag,Home,Eye,CalendarDays,Lightbulb,ChevronDown,ChartNoAxesCombined,Gift,ShieldCheck,LockKeyhole,UsersRound,Headset,LogOut,Settings,Star,Bell,CreditCard,HelpCircle,Pencil,Rocket,MoreVertical,CheckCircle2,ArrowRight} from "lucide-react";

type Ad={id:string;titre:string;prix:number|null;statut:string;photos:string[];created_at:string;source:"auto"|"marketplace";ville:string};
type Favorite={id:string;annonce_id:string};
type FavAd={id:string;marque?:string|null;modele?:string|null;titre?:string|null;prix:number|null;photos:string[]|null;ville:string|null};
type Measure={jour:string;action:string;appareil:string;origine:string;n:number};
type Listing={id:string;source:string;titre:string;statut:string;categorie:string;ville:string;prix:number|null;created_at:string;mesures:Measure[];favoris:number;conversations:number;recus:number;envoyes:number;questions:number};
const metrics:Record<string,string>={affichage:"Apparitions dans les listes",clic:"Clics vers la fiche",vue:"Vues de la fiche",telephone:"Clics téléphone",email:"Clics e-mail",photo:"Clics photos",video:"Clics vidéo",visite360:"Clics 360°",partage:"Clics partage",impression:"Impressions demandées",site:"Clics site web",itineraire:"Clics itinéraire"};
function countMetric(rows:Measure[],key:string){return rows.reduce((v,r)=>v+(r.action===key?Number(r.n):0),0)}
function Report({listings,ads}:{listings:Listing[];ads:Ad[]}){
 const [query,setQuery]=useState(""),[period,setPeriod]=useState(0),[category,setCategory]=useState(""),[state,setState]=useState("");
 const start=new Date(localDay()+"T12:00:00Z");start.setUTCDate(start.getUTCDate()-period+1);
 const since=period?start.toISOString().slice(0,10):"";
 const shown=listings.filter(a=>(!category||category===a.categorie)&&(!state||state===a.statut)&&[a.titre,a.ville,a.id].join(" ").toLowerCase().includes(query.trim().toLowerCase())).map(a=>({...a,mesures:a.mesures.filter(m=>m.jour>=since)}));
 const all=shown.flatMap(a=>a.mesures);
 const byId=new Map(ads.map(a=>[a.id,a]));
 const missing=ads.filter(a=>isLive(a.statut)&&!listings.some(l=>l.id===a.id)&&(!state||a.statut===state)&&(!category||category==="Automobile"&&a.source==="auto")&&[a.titre,a.ville,a.id].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
 const ordered=[...shown].sort((a,b)=>Number(isLive(b.statut))-Number(isLive(a.statut)));
 const highlights=["affichage","clic","vue","telephone"];
 function breakdown(rows:Measure[],key:"jour"|"appareil"|"origine"){
 const groups=new Map<string,Measure[]>();for(const r of rows){const k=r[key];if(!groups.has(k))groups.set(k,[]);groups.get(k)!.push(r)}
 return <div style={{overflowX:"auto"}}><table className="pro-grid"><thead><tr><th>{key==="jour"?"Jour":key==="origine"?"Provenance":"Écran"}</th><th>Affichages</th><th>Clics</th><th>Vues</th><th>Tél.</th></tr></thead><tbody>
 {Array.from(groups.entries()).sort(([a],[b])=>b.localeCompare(a)).map(([k,rs])=><tr key={k}><td>{key==="jour"?k.split("-").reverse().join("/"):k}</td>{highlights.map(h=><td key={h}>{countMetric(rs,h)}</td>)}</tr>)}</tbody></table></div>
 }
 return <div className="pro-stats">
 <div className="ac-line">
 <label>Rechercher une annonce<input type="search" placeholder="Titre, ville, référence" value={query} onChange={e=>setQuery(e.target.value)}/></label>
 <label>Rubrique<select value={category} onChange={e=>setCategory(e.target.value)}><option value="">Toutes les rubriques</option>{Array.from(new Set(listings.map(a=>a.categorie))).filter(Boolean).map(c=><option key={c}>{c}</option>)}</select></label>
 <label>Statut<select value={state} onChange={e=>setState(e.target.value)}><option value="">Tous les statuts</option>{Array.from(new Set(listings.map(a=>a.statut))).filter(Boolean).map(c=><option key={c}>{c}</option>)}</select></label>
 <label>Audience<select value={period} onChange={e=>setPeriod(Number(e.target.value))}><option value={0}>Tout l’historique</option><option value={1}>Aujourd’hui</option>{[7,30,90,365].map(d=><option key={d} value={d}>{d} derniers jours</option>)}</select></label>
 </div>
 <p><b>{shown.length+missing.length} annonce(s)</b> · {shown.filter(a=>isLive(a.statut||"")).length+missing.length} en ligne · {shown.filter(a=>/^vendu/i.test(a.statut)).length} vendues</p>
<h3>Statistiques globales des annonces</h3><div className="pro-kpis"><div><strong>{shown.filter(a=>isLive(a.statut)).length+missing.length}</strong>Annonces actives</div><div><strong>{shown.filter(a=>/^vendu/i.test(a.statut)).length}</strong>Annonces vendues</div></div>{missing.length>0&&<p>Les annonces sans statistiques disponibles ne sont pas incluses dans les totaux ci-dessous.</p>}
 <div className="pro-kpis">{highlights.map(k=><div key={k}><strong>{countMetric(all,k).toLocaleString("fr-FR")}</strong>{metrics[k]}</div>)}</div>
 <section aria-label="Analyse des consultations" style={{background:"#fff",border:"1px solid #d5e0ec",borderRadius:12,padding:12,margin:"12px 0"}}>
 <h3>Évolution des consultations</h3>
 {all.some(m=>m.action==="vue")?(()=>{const days=Array.from(new Set(all.map(m=>m.jour))).sort();const values=days.map(day=>countMetric(all.filter(m=>m.jour===day),"vue"));const max=Math.max(1,...values);return <><svg viewBox="0 0 640 160" role="img" aria-label="Évolution des vues par jour" style={{width:"100%",height:"auto",maxHeight:200}}><path d="M24 10V140H616" fill="none" stroke="#a8b7c8"/>{values.map((v,i)=><rect key={days[i]} x={25+i*590/values.length} y={140-v/max*120} width={Math.max(1,590/values.length-2)} height={v/max*120} fill="#174e90"><title>{days[i]} : {v} vues</title></rect>)}</svg><p>{days[0]} — {days[days.length-1]} · {countMetric(all,"vue").toLocaleString("fr-FR")} vues mesurées</p></>})():<p>Aucune consultation mesurée pour les filtres sélectionnés.</p>}
 <div className="pro-kpis"><div><strong>{countMetric(all,"vue")?((countMetric(all,"telephone")/countMetric(all,"vue"))*100).toFixed(1)+" %":"—"}</strong>Clics téléphone / vues</div><div><strong>{shown.reduce((n,a)=>n+a.favoris,0)}</strong>Favoris actuels</div><div><strong>{shown.reduce((n,a)=>n+a.recus,0)}</strong>Messages reçus cumulés</div></div>
 <button type="button" onClick={()=>{const rows=[["Annonce","Rubrique","Statut","Vues","Clics","Clics téléphone"],...shown.map(a=>[a.titre,a.categorie,a.statut,countMetric(a.mesures,"vue"),countMetric(a.mesures,"clic"),countMetric(a.mesures,"telephone")])];const csv=rows.map(row=>row.map(v=>{const t=String(v);return '"'+(/^[=+@\-\t\r]/.test(t)?"'"+t:t).replace(/"/g,'""')+'"'}).join(";")).join("\n");const url=URL.createObjectURL(new Blob(["\uFEFF",csv],{type:"text/csv;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="rapport-audience.csv";a.click();URL.revokeObjectURL(url)}}>Exporter le rapport CSV</button>
 </section>
 <p>Audience mesurée avec accord. Les clics téléphone indiquent une intention d’appel. Favoris actuels et échanges cumulés, indépendamment de la période choisie.</p>
 {all.length>0&&<details><summary>Audience globale par jour, écran et provenance</summary>{breakdown(all,"jour")}{breakdown(all,"appareil")}{breakdown(all,"origine")}</details>}
<section id="pro-annonces"> <div className="panel-header"><h3>Détail par annonce</h3><a href="/compte/annonces">Toutes mes annonces →</a></div><h4 style={{fontSize:24,margin:"8px 0 16px"}}>Mes annonces publiées et historique</h4>
 {!shown.length&&!missing.length&&<p>{listings.length?"Aucune annonce ne correspond aux filtres.":"Les annonces publiées depuis ce compte apparaîtront ici."}</p>}
 {ordered.map(a=><details key={a.source+a.id} className="pro-entry"><summary><div className="pro-report-card"><VehicleCover photos={byId.get(a.id)?.photos??[]} title={a.titre} fallback={<span className="pro-photo-empty">Photo indisponible</span>} style={{width:"100%",height:"100%",objectFit:"cover",borderRadius:8}}/><div><strong>{a.titre}</strong><b>{price(a.prix)}</b><span>{a.ville} · {isLive(a.statut)?"En ligne":a.statut}</span><span style={{display:"block",marginTop:8,color:"#274764",fontWeight:500}}>{a.categorie} · {a.statut} · {countMetric(a.mesures,"vue")} vues · {countMetric(a.mesures,"clic")} clics · {countMetric(a.mesures,"telephone")} clics téléphone · {a.recus} messages reçus · {a.favoris} favoris</span><span className="pro-report-open">Afficher les statistiques de cette annonce</span></div></div></summary>
 <p>Réf. {a.id} · Déposée le {new Date(a.created_at).toLocaleDateString("fr-FR")} {a.source==="auto"&&a.statut==="brouillon"&&<a href={"/compte/annonces/"+a.id}>Fiche et photos →</a>} {a.source!=="general"&&isLive(a.statut||"")&&<a href={(a.source==="auto"?"/annonce/":"/annonces/")+a.id}>Voir l’annonce →</a>}</p>
 <div className="pro-kpis">{Object.entries(metrics).map(([k,label])=><div key={k}><strong>{countMetric(a.mesures,k)}</strong>{label}</div>)}</div>
 <p>{a.conversations} conversations · {a.recus} messages reçus · {a.envoyes} réponses envoyées · {a.questions} questions · {a.favoris} favoris</p>
 {a.mesures.length?<>{breakdown(a.mesures,"jour")}{breakdown(a.mesures,"appareil")}{breakdown(a.mesures,"origine")}</>:<p>Aucune interaction mesurée sur cette période.</p>}
 </details>)}{missing.map(a=><article key={a.id} className="pro-entry"><div className="pro-report-card"><VehicleCover photos={a.photos} title={a.titre} fallback={<span className="pro-photo-empty">Photo indisponible</span>} style={{width:"100%",height:"100%",objectFit:"cover",borderRadius:8}}/><div><strong>{a.titre}</strong><b>{price(a.prix)}</b><span>En ligne · {a.ville}</span><p>Statistiques momentanément indisponibles.</p><a href={(a.source==="auto"?"/annonce/":"/annonces/")+a.id}>Voir l’annonce →</a></div></div></article>)}</section>
</div>
}
type ImportedCar={id:string;titre:string;prix:number;marque:string;modele:string;finition:string;kilometrage:number;annee:number;carburant:string;boite:string;photos:string[];options:string[];description:string;statut:string;details_complementaires:{reference_pro?:string;source_url?:string;prix_source_ht?:number;photos_supplementaires?:string[];controle_import?:string}};
function ImportedStock({uid}:{uid:string}){
 const [cars,setCars]=useState<ImportedCar[]>([]),[selected,select]=useState(""),[index,setIndex]=useState(0),[filter,setFilter]=useState(""),[failed,fail]=useState(false);
 useEffect(()=>{let active=true;void (async()=>{
 const r=await supabase.from("annonces_auto").select("id,titre,prix,marque,modele,finition,kilometrage,annee,carburant,boite,photos,options,description,statut,details_complementaires").eq("user_id",uid).not("details_complementaires->>reference_pro","is",null).order("marque");
 if(active){fail(!!r.error);setCars((r.data??[]) as ImportedCar[])}
 })();return()=>{active=false}},[uid]);
 if(failed)return <p role="alert">Impossible de charger le stock importé.</p>;
 if(!cars.length)return null;
 const chosen=cars.find(c=>c.id===selected);
 const photos=(c:ImportedCar)=>[...(c.photos||[]),...(Array.isArray(c.details_complementaires.photos_supplementaires)?c.details_complementaires.photos_supplementaires:[])];
 const gallery=chosen?photos(chosen):[];
 return <details id="stock" className="ac-box" open={typeof window!=="undefined"&&window.location.hash==="#stock"}><summary>Mon stock importé · {cars.length} véhicules · {cars.filter(c=>c.statut==="brouillon").length} brouillons</summary>
 {chosen?<article><button onClick={()=>select("")}>← Retour au stock</button><h2>{chosen.titre}</h2><a href={"/compte/annonces/"+chosen.id}>Voir la fiche complète avec les photos →</a>
 <p>Réf. {chosen.details_complementaires.reference_pro} · {chosen.statut} · <strong>{price(chosen.prix)} {chosen.details_complementaires.prix_source_ht?"HT":""}</strong></p>
 {chosen.details_complementaires.controle_import&&<p style={{background:"#fff1b8",padding:14,borderRadius:8}}>{chosen.details_complementaires.controle_import}</p>}
 {gallery.length>0&&<><img style={{display:"block",width:"100%",height:"min(52vh,500px)",objectFit:"contain",background:"#f3f6fb"}} src={gallery[index]} referrerPolicy="no-referrer" alt={chosen.titre}/>
 <p>Photo {index+1} sur {gallery.length} {index>=20?"· Photo supplémentaire du dossier privé":""}</p>
 <div style={{display:"flex",gap:6,overflowX:"auto"}}>{gallery.map((url,i)=><button key={i} style={{padding:3,flex:"none"}} onClick={()=>setIndex(i)} aria-pressed={i===index}><img src={url} alt={"Photo "+(i+1)} loading="lazy" referrerPolicy="no-referrer" style={{width:94,height:68,objectFit:"contain"}}/></button>)}</div></>}
 <h3>{chosen.finition}</h3><p>{chosen.annee} · {chosen.kilometrage.toLocaleString("fr-FR")} km · {chosen.carburant} · {chosen.boite}</p>
 <details><summary>Équipements et options ({chosen.options.length})</summary><ul>{chosen.options.map((o,i)=><li key={i}>{o}</li>)}</ul></details>
 <details><summary>Description</summary><p style={{lineHeight:1.6}}>{chosen.description}</p></details>
 <a href="/compte/annonces">Gérer mes annonces →</a></article>:<>
 <label>Rechercher dans le stock<input type="search" value={filter} placeholder="Marque, modèle, référence" onChange={e=>setFilter(e.target.value)}/></label>
 <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(245px,100%),1fr))",gap:12,marginTop:16}}>
 {cars.filter(c=>(c.titre+" "+c.details_complementaires.reference_pro).toLowerCase().includes(filter.trim().toLowerCase())).map(c=><button key={c.id} style={{textAlign:"left"}} onClick={()=>{setIndex(0);select(c.id);document.getElementById("stock")?.scrollIntoView()}}>
 <VehicleCover photos={photos(c)} title={c.titre} fallback={<span className="pro-photo-empty">Photo indisponible</span>} style={{width:"100%",aspectRatio:"16/10",objectFit:"contain",display:"block",marginBottom:10,background:"#fff",borderRadius:8}}/>
 {c.titre}<br/>{price(c.prix)} {c.details_complementaires.prix_source_ht?"HT":""} · {c.kilometrage.toLocaleString("fr-FR")} km<br/><small>Réf. {c.details_complementaires.reference_pro} · {photos(c).length} photos · {c.statut}</small>
 {c.details_complementaires.controle_import&&<div>À vérifier</div>}</button>)}</div></>}
 </details>
}
function ProSetup({uid}:{uid:string}){
 const [message,setMessage]=useState(""),[pending,setPending]=useState(false);
 return <section className="ac-box"><h2>Créer mon compte professionnel</h2>
 {!uid?<><p>Utilisez le compte Google de votre établissement. Si un stock a été préparé pour cette adresse vérifiée, vous le retrouverez automatiquement ici. La vitrine reste privée.</p>
 <button onClick={async()=>{const r=await supabase.auth.signInWithOAuth({provider:"google",options:{redirectTo:window.location.origin+"/compte/pro"}});if(r.error)setMessage("Connexion indisponible.")}}>Continuer avec Google</button></>:<form className="ac-line" onSubmit={async e=>{
 e.preventDefault();const name=String(new FormData(e.currentTarget).get("name")||"").trim();if(name.length<2||pending)return;
 setPending(true);const r=await supabase.rpc("tim_creer_espace_pro",{p_nom:name});if(r.error){setMessage("Création impossible. Vérifiez votre connexion et le nom de votre établissement.");setPending(false)}else window.location.assign("/compte/pro")
 }}><label>Nom de l’établissement<input name="name" required minLength={2} maxLength={150}/></label><button disabled={pending}>Créer mon espace professionnel privé</button></form>}
 <p role="status">{message}</p></section>
}

type Profile={nom:string|null;prenom:string|null;type_compte:string|null;created_at:string|null};
const isLive=(s:string)=>["publiee","publiée","en_ligne","en ligne","active","actif"].includes(s.toLowerCase());
const price=(v:number|null)=>v==null?"Prix non renseigné":Number(v).toLocaleString("fr-FR")+" €";
const bucket=supabase.storage.from("compte-medias");
const localDay=()=>new Date().toLocaleDateString("sv-SE",{timeZone:"Europe/Paris"});
function Portrait({uid,change,garage=false}:{uid:string;change:(url:string)=>void;garage?:boolean}){
 const [letters,setLetters]=useState(""),[color,setColor]=useState("#1248b7"),[icon,setIcon]=useState(""),[notice,setNotice]=useState(""),[working,setWorking]=useState(false),[hasImage,setHasImage]=useState(false);
 const path=uid+(garage?"/garage.jpg":"/avatar.jpg");
 useEffect(()=>{let active=true;bucket.list(uid,{search:garage?"garage.jpg":"avatar.jpg"}).then(async r=>{
 if(!r.data?.some(o=>uid+"/"+o.name===path))return;
 const {data}=await bucket.createSignedUrl(path,86400);if(active&&data){change(data.signedUrl);setHasImage(true)}
 });return()=>{active=false}},[path]);
 async function save(file?:File){
 if(working)return;
 setWorking(true);setNotice("Enregistrement…");
 try{
 const c=document.createElement("canvas"),g=c.getContext("2d")!;
 if(file){
 if(file.size>12582912||!/^image\/(jpeg|png|webp)$/.test(file.type))throw Error("Choisissez une image JPG, PNG ou WebP de 12 Mo maximum.");
 const img=await createImageBitmap(file),size=Math.min(img.width,img.height);
 const scale=Math.min(1,1800/Math.max(img.width,img.height));
 c.width=garage?Math.round(img.width*scale):512;c.height=garage?Math.round(img.height*scale):512;
 g.fillStyle="white";g.fillRect(0,0,c.width,c.height);
 if(garage)g.drawImage(img,0,0,c.width,c.height);else g.drawImage(img,(img.width-size)/2,(img.height-size)/2,size,size,0,0,512,512);
 img.close();
 }else{
 c.width=c.height=512;g.fillStyle=color;g.fillRect(0,0,512,512);g.fillStyle="white";g.textAlign="center";g.textBaseline="middle";g.font="bold 210px Arial";g.fillText(icon||letters.trim().toUpperCase(),256,266,440);
 }
 const blob=await new Promise<Blob|null>(resolve=>c.toBlob(resolve,"image/jpeg",.92));
 if(!blob)throw Error();
 const result=await bucket.upload(path,blob,{upsert:true,contentType:"image/jpeg",cacheControl:"0"});
 if(result.error)throw Error();
 const {data}=await bucket.createSignedUrl(path,86400);if(!data)throw Error();
 change(data.signedUrl);setHasImage(true);setNotice("Image enregistrée dans votre compte.");
 }catch(e){setNotice(e instanceof Error&&e.message.startsWith("Choisissez")?e.message:"Image non enregistrée. Vérifiez le format puis réessayez.")}finally{setWorking(false)}
 }
 async function removeGarage(){if(!garage||working||!hasImage||!confirm("Supprimer cette bannière privée ?"))return;setWorking(true);try{const {data:{user}}=await supabase.auth.getUser();if(!user||user.id!==uid)throw Error();const r=await bucket.remove([path]);if(r.error||!r.data?.length)throw Error();change("");setHasImage(false);setNotice("Bannière supprimée.")}catch{setNotice("Suppression impossible. Réessayez.")}finally{setWorking(false)}}
 return <details className="ac-editor" open={garage||undefined}><summary>{garage?"Bannière du garage ou de l’établissement":"Photo ou avatar"}</summary>
 <label>{garage?(hasImage?"Remplacer la bannière (JPG, PNG, WebP)":"Ajouter une bannière privée (JPG, PNG, WebP)"):"Photo de profil"}<input type="file" accept="image/png,image/jpeg,image/webp" disabled={working} onChange={e=>{const f=e.target.files?.[0];if(f)void save(f);e.target.value=""}}/></label>
 {garage&&hasImage&&<button type="button" disabled={working} onClick={()=>void removeGarage()}>Supprimer la bannière privée</button>}
 {!garage&&<><h3>Créer mon avatar</h3><div className="ac-line">
 <span className="ac-preview" style={{background:color}}>{icon||letters.toUpperCase()||"?"}</span>
 <label>Initiales<input maxLength={2} placeholder="AB" value={letters} onChange={e=>{setLetters(e.target.value);setIcon("")}}/></label>
 <label>Fond<input type="color" value={color} onChange={e=>setColor(e.target.value)}/></label>
 {["🚙","🏠","🐱","🐶","🌻","😎"].map(x=><button type="button" aria-pressed={icon===x} key={x} onClick={()=>setIcon(x)}>{x}</button>)}
 <button type="button" disabled={working||(!letters.trim()&&!icon)} onClick={()=>save()}>Enregistrer mon avatar</button></div></>}
 <span role="status">{notice}</span></details>
}
type Operation={id:string;nature:string;titre:string;jour:string;montant:number;reference:string|null};
type Bill={numero:string;lien:string;jour:string;montant:number;devise:string};
type Thread={id:string;titre_annonce:string};
function MarketThread({thread,uid}:{thread:Thread;uid:string}){
 const [items,setItems]=useState<{id:string;expediteur_id:string;contenu:string;created_at:string}[]>([]),[error,setError]=useState(""),[pending,setPending]=useState(false);
 async function read(){const r=await supabase.from("market_messages").select("id,expediteur_id,contenu,created_at").eq("conversation_id",thread.id).order("created_at");setItems(r.data??[]);setError(r.error?"Lecture impossible.":"")}
 return <details onToggle={e=>{if(e.currentTarget.open)void read()}}><summary>{thread.titre_annonce||"Conversation"}</summary>
 {items.map(m=><p key={m.id}><b>{m.expediteur_id===uid?"Vous":"Votre contact"}</b> · {new Date(m.created_at).toLocaleString("fr-FR")}<br/>{m.contenu}</p>)}
 <form className="ac-line" onSubmit={async e=>{e.preventDefault();const f=e.currentTarget,contenu=String(new FormData(f).get("message")).trim();if(!contenu||pending)return;setPending(true);const r=await supabase.from("market_messages").insert({conversation_id:thread.id,expediteur_id:uid,contenu});setPending(false);if(r.error)setError("Message non envoyé.");else{f.reset();await read()}}}><input name="message" aria-label="Votre réponse" required maxLength={2000}/><button disabled={pending}>Répondre</button></form>{error}</details>
}
function Activity({uid,threads,pro,stats,ads}:{uid:string;threads:Thread[];pro:boolean;stats:Listing[];ads:Ad[]}){
 const [tab,setTab]=useState(pro?"Statistiques":""),[ops,setOps]=useState<Operation[]>([]),[bills,setBills]=useState<Bill[]>([]),[docs,setDocs]=useState<string[]>([]),[warning,setWarning]=useState(""),[pending,setPending]=useState(false);
 const folder=uid+"/factures";
 async function refresh(){
 const [a,b,c]=await Promise.all([supabase.from("compte_operations").select("id,nature,titre,jour,montant,reference").eq("user_id",uid).order("jour",{ascending:false}),supabase.rpc("compte_mes_factures"),bucket.list(folder,{limit:1000,sortBy:{column:"created_at",order:"desc"}})]);
 setOps(a.data??[]);setBills(b.data??[]);setDocs((c.data??[]).map(d=>d.name));
 setWarning(a.error||b.error||c.error?"Une partie de l’historique est indisponible.":"");
 }
 useEffect(()=>{if(uid)void refresh()},[uid]);
 const kind=tab==="Achats"?"achat":"vente",rows=ops.filter(o=>o.nature===kind);
 const sum=(records:Operation[])=>records.reduce((n,r)=>n+Number(r.montant),0);
 return <section id={pro?"pro-activite":undefined} className="ac-box" aria-label="Activité du compte">
 <div className="ac-tabs">{["Achats","Ventes","Messages","Factures",...(pro?["Statistiques"]:[])].map(label=><button key={label} aria-expanded={tab===label} onClick={()=>setTab(tab===label?"":label)}>{label}</button>)}</div>
 {warning&&<p role="alert">{warning}</p>}
 {tab&&<div className="ac-content"><h2>Mes {tab.toLowerCase()}</h2>
 {!uid?<a href="/compte/profil">Se connecter pour accéder à cet espace →</a>:<>
 {["Achats","Ventes"].includes(tab)&&<>
 <p>{rows.length} opération(s) enregistrée(s) · <b>{price(sum(rows))}</b></p>
 <details key={kind}><summary>Enregistrer {kind==="achat"?"un achat":"une vente"}</summary>
 <p>Cette saisie reste privée et ne déclenche aucun paiement.</p>
 <form className="ac-line" onSubmit={async e=>{e.preventDefault();const f=e.currentTarget,d=new FormData(f);setPending(true);
 const r=await supabase.from("compte_operations").insert({user_id:uid,nature:kind,titre:String(d.get("titre")).trim(),montant:Number(d.get("montant")),jour:d.get("jour"),reference:d.get("reference")});
 setPending(false);if(r.error)setWarning("Opération non enregistrée. Vérifiez les champs.");else{f.reset();await refresh()}}}>
 <label>Article<input required name="titre" maxLength={150}/></label>
 <label>Montant (€)<input required type="number" step=".01" min="0" name="montant"/></label>
 <label>Date<input type="date" name="jour" required defaultValue={localDay()} max={localDay()}/></label>
 <label>Référence ou facture<input name="reference" maxLength={80}/></label><button disabled={pending}>Enregistrer</button></form></details>
 {rows.map(o=><div className="ac-row" key={o.id}><span>{o.jour.split("-").reverse().join("/")} · {o.titre} {o.reference&&" · "+o.reference}</span><b>{price(o.montant)}</b>
 <button onClick={async()=>{if(!confirm("Retirer cette saisie de votre historique ?"))return;const r=await supabase.from("compte_operations").delete().eq("id",o.id).eq("user_id",uid);if(r.error)setWarning("Suppression impossible.");else await refresh()}}>Retirer</button></div>)}</>}
 {tab==="Messages"&&<><a href="/compte/messages">Messagerie automobile →</a><h3>Autres rubriques</h3>{threads.length?threads.map(t=><MarketThread key={t.id} uid={uid} thread={t}/>):<p>Aucune conversation dans les autres rubriques.</p>}</>}
 {tab==="Factures"&&<>
 {bills.map((b,i)=><div className="ac-row" key={i}>{b.numero} · {new Date(b.jour).toLocaleDateString("fr-FR")} · {b.montant} {b.devise}{/^https:\/\//i.test(b.lien)&&<a target="_blank" rel="noopener noreferrer" href={b.lien}>Ouvrir</a>}</div>)}
 {!bills.length&&!docs.length&&<p>Aucune facture enregistrée.</p>}
 <label>Ajouter une facture PDF (5 Mo maximum)<input type="file" accept="application/pdf" disabled={pending} onChange={async e=>{const f=e.target.files?.[0];e.target.value="";if(!f)return;if(f.type!=="application/pdf"||f.size>5242880){setWarning("Choisissez un PDF de 5 Mo maximum.");return}
 setPending(true);const r=await bucket.upload(folder+"/"+Date.now()+"-"+f.name.replace(/[^A-Za-z0-9._-]/g,"_"),f);setPending(false);if(r.error)setWarning("Échec du dépôt.");else await refresh()}}/></label>
 {docs.map(name=><div className="ac-row" key={name}>{name.slice(14)}<button onClick={async()=>{const {data}=await bucket.download(folder+"/"+name);if(!data){setWarning("Téléchargement impossible.");return}const a=document.createElement("a");a.href=URL.createObjectURL(data);a.download=name.slice(14);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}}>Télécharger</button></div>)}</>}
 {tab==="Statistiques"&&pro&&<><p>Ventes saisies manuellement · {price(sum(ops.filter(o=>o.nature==="vente")))}</p><Report listings={stats} ads={ads}/></>}
 </>}</div>}</section>
}
export default function MonCompte(){
 const proPage=usePathname()==="/compte/pro";
 const [business,setBusiness]=useState<Record<string,unknown>|null>(null),[garage,setGarage]=useState(""),[threads,setThreads]=useState<Thread[]>([]);
 const info:Record<string,string>={type_pro:"Activité",adresse:"Adresse",code_postal:"Code postal",ville:"Ville",pays:"Pays",telephone:"Téléphone",telephone_public:"Téléphone public",email:"E-mail",site_web:"Site internet",interlocuteur_public:"Interlocuteur",horaires:"Horaires",langues_parlees:"Langues",marques_distribuees:"Marques",siret:"SIRET",tva_intracom:"TVA intracommunautaire",nombre_avis:"Avis",note_moyenne:"Note moyenne",description:"Présentation"};
 const [userId,setUserId]=useState("");const [email,setEmail]=useState("");const [person,setPerson]=useState<Profile|null>(null);const [avatarUrl,setAvatarUrl]=useState("");
 const [ads,setAds]=useState<Ad[]>([]);const [favCount,setFavCount]=useState(0);const [favorites,setFavorites]=useState<FavAd[]>([]);const [conversationCount,setConversationCount]=useState(0);const [savedCount,setSavedCount]=useState(0);const [stats,setStats]=useState<Listing[]>([]);
 const [busy,setBusy]=useState(true);const [issue,setIssue]=useState("");const [signingOut,setSigningOut]=useState(false);
 useEffect(()=>{let mounted=true;async function load(){
   try{
    const {data:{user}}=await supabase.auth.getUser();if(!mounted)return;
    if(!user){setBusy(false);return}
    if(window.location.pathname.replace(/\/$/,"")==="/compte/pro"){
     const claim=await supabase.rpc("tim_activer_etablissement");
     if(!mounted)return;
     if(claim.error||Number(claim.data)<0)setIssue("Le rattachement du stock n’a pas abouti. Vérifiez le compte utilisé avant de créer une autre fiche.");
    }
    setUserId(user.id);setEmail(user.email??"");const avatar=user.user_metadata?.avatar_url;setAvatarUrl(typeof avatar==="string"&&avatar.startsWith("https://")?avatar:"");
    const [profile,auto,market,favs,convos,saved,statistics,company,otherThreads]=await Promise.all([
      supabase.from("profiles").select("nom,prenom,type_compte,created_at").eq("id",user.id).maybeSingle(),
      supabase.from("annonces_auto").select("id,titre,marque,modele,prix,statut,photos,created_at,ville").eq("user_id",user.id).order("created_at",{ascending:false}).limit(150),
      supabase.from("annonces_marketplace").select("id,titre,prix,statut,photos,created_at,ville").eq("user_id",user.id).order("created_at",{ascending:false}).limit(150),
      supabase.from("favoris").select("id,annonce_id").eq("user_id",user.id).order("created_at",{ascending:false}).limit(100),
      supabase.from("conversations_auto").select("id",{count:"exact",head:true}).or("acheteur_id.eq."+user.id+",vendeur_id.eq."+user.id),
      supabase.from("recherches_sauvegardees").select("id",{count:"exact",head:true}).eq("user_id",user.id),
      supabase.rpc("tim_mes_fiches"),
      supabase.from("comptes_professionnels").select("*").eq("user_id",user.id).maybeSingle(),
      supabase.from("market_conversations").select("id,titre_annonce").or("buyer_id.eq."+user.id+",seller_id.eq."+user.id).order("created_at",{ascending:false})
    ]);
    if(!mounted)return;
    setPerson((profile.data??null) as Profile|null);
    const vehicles=(auto.data??[]).map((a:{id:string;titre:string|null;marque:string|null;modele:string|null;prix:number|null;statut:string;photos:string[]|null;created_at:string;ville:string|null})=>({id:a.id,titre:a.titre||[a.marque,a.modele].filter(Boolean).join(" ")||"Annonce véhicule",prix:a.prix,statut:a.statut,photos:a.photos??[],created_at:a.created_at,ville:a.ville??"",source:"auto" as const}));
    const others=(market.data??[]).map((a:{id:string;titre:string;prix:number|null;statut:string;photos:string[]|null;created_at:string;ville:string|null})=>({id:a.id,titre:a.titre,prix:a.prix,statut:a.statut,photos:a.photos??[],created_at:a.created_at,ville:a.ville??"",source:"marketplace" as const}));
    setAds([...vehicles,...others].sort((a,b)=>b.created_at.localeCompare(a.created_at)));
    setFavCount((favs.data??[]).length);setConversationCount((convos.count??0)+(otherThreads.data?.length??0));setSavedCount(saved.count??0);
    setBusiness(company.data);setThreads(otherThreads.data??[]);
    if(company.error||otherThreads.error||statistics.error||profile.error||auto.error||market.error)setIssue("Certaines informations sont momentanément indisponibles.");
    setStats((statistics.data??[]) as Listing[]);
    const ids=(favs.data??[] as Favorite[]).map(x=>x.annonce_id).slice(0,8);
    if(ids.length){
      const {data}=await supabase.from("annonces_auto").select("id,marque,modele,titre,prix,photos,ville").eq("statut","publiee").in("id",ids);
      if(mounted)setFavorites((data??[]) as FavAd[]);
    } else setFavorites([]);
    if(auto.error||market.error||favs.error)setIssue("Certaines informations sont momentanément indisponibles.");
   }catch{if(mounted)setIssue("Impossible de charger toutes les données du compte.")}
   finally{if(mounted)setBusy(false)}
  }void load();return()=>{mounted=false}},[]);
 const totalViews=stats.reduce((v,s)=>v+countMetric(s.mesures,"vue"),0);
 const metricFor=(id:string)=>stats.find(s=>s.id===id);
 const adViews=(id:string)=>countMetric(metricFor(id)?.mesures??[],"vue");
 const avgAge=ads.length?Math.round(ads.reduce((v,a)=>v+Math.max(0,Date.now()-new Date(a.created_at).getTime())/86400000,0)/ads.length):0;
 const displayName=[person?.prenom,person?.nom].filter(Boolean).join(" ")||email.split("@")[0]||"Mon compte";
 const initials=[person?.prenom?.[0],person?.nom?.[0]].filter(Boolean).join("").toUpperCase()||"👤";
 const isPro=!!business||["pro","professionnel","entreprise"].includes((person?.type_compte??"").toLowerCase());
 const cover=garage||(Array.isArray(business?.photos_showroom)&&String(business.photos_showroom[0]).startsWith("https://")?String(business.photos_showroom[0]):"");
 return <main className={"tim-account-dashboard"+(proPage||isPro?" account-professional":"")}>
 <style>{`
/* Page Mon compte uniquement — référence visuelle reçue, sans menu de rubriques à gauche. */
html body:has(.tim-account-dashboard)>header.tim-header.tim-header{
 display:flex!important;justify-content:center!important;align-items:center!important;
 flex-wrap:wrap!important;background:#ffdb00!important;min-height:0!important;
 padding:16px clamp(10px,3vw,40px)!important;gap:6px!important;
}
html body:has(.tim-account-dashboard)>header.tim-header.tim-header .tim-home-search{
 width:100%!important;max-width:900px!important;min-width:0!important;flex:1 1 100%!important;order:0!important;
}
html body:has(.tim-account-dashboard)>header.tim-header.tim-header [role=status]{text-align:center}
@media(max-width:480px){
 html body:has(.tim-account-dashboard)>header.tim-header .tim-home-search .search-symbol{display:none!important}
 html body:has(.tim-account-dashboard)>header.tim-header .tim-home-search button{padding:8px 6px!important;font-size:12px!important}
}
html body:has(.tim-account-dashboard)>header.tim-header.tim-header>a.tim-logo.tim-logo{
 display:block!important;order:-1!important;flex:none!important;margin:0!important;
}
@media(min-width:761px){
 html body:has(.tim-account-dashboard)>header.tim-header.tim-header{
  justify-content:flex-start!important;column-gap:clamp(18px,3vw,48px)!important;
 }
 html body:has(.tim-account-dashboard)>header.tim-header.tim-header>a.tim-logo.tim-logo{
  width:clamp(230px,26vw,390px)!important;
 }
 html body:has(.tim-account-dashboard)>header.tim-header.tim-header .tim-home-search{
  flex:1 1 0%!important;width:auto!important;
 }
}
html body:has(.tim-account-dashboard)>header.tim-header.tim-header>nav.tim-header-links,
html body:has(.tim-account-dashboard)>.tim-navbar{display:none!important}
html body .tim-account-shell,
html body:has(.tim-account-dashboard) .tim-shell.tim-account-shell{display:block!important;grid-template-columns:none!important;max-width:none!important;width:100%!important;padding:0!important;margin:0!important}
html body .tim-account-shell>.tim-content{display:block!important;width:100%!important;min-width:0!important}
html body:has(.tim-account-dashboard){background:#fff!important}
.tim-account-dashboard{font-family:Arial,Helvetica,sans-serif;color:#071b49;background:#fff;min-height:100vh;padding:0 20px 26px;max-width:1800px;margin:0 auto}
.tim-account-dashboard *{box-sizing:border-box}
.tim-account-dashboard a{text-decoration:none;color:inherit}
.tim-account-dashboard a:focus-visible,.tim-account-dashboard button:focus-visible{outline:3px solid #ffdb00;outline-offset:3px}
.tim-account-dashboard .account-topbar{min-height:80px;display:flex;align-items:center;gap:clamp(10px,1.8vw,25px);padding:7px 4px 12px;background:#fff}
.tim-account-dashboard .account-brand{display:block;flex:0 0 clamp(166px,13vw,208px);width:clamp(166px,13vw,208px)}
.tim-account-dashboard .account-brand img{display:block;width:100%;height:62px;object-fit:contain;object-position:left center}
.tim-account-dashboard .account-mainnav{display:flex;flex:1;align-items:center;justify-content:space-evenly;min-width:0;gap:clamp(8px,1vw,18px)}
.tim-account-dashboard .account-mainnav a{font-size:clamp(11px,.82vw,14px);color:#071842;font-weight:800;white-space:nowrap;line-height:1.3;padding:11px 6px;border-radius:8px}
.tim-account-dashboard .account-mainnav a:hover,.tim-account-dashboard .account-quick a:not(.account-post):hover{background:#ffdb00}
.tim-account-dashboard .account-quick{display:flex;align-items:center;gap:clamp(8px,1vw,15px);flex-shrink:0}
.tim-account-dashboard .account-quick a{display:flex;align-items:center;gap:6px;color:#0736b0;font-size:12px;font-weight:800;white-space:nowrap;padding:9px 5px;border-radius:8px}
.tim-account-dashboard .account-quick a.account-post{background:#0b37c8;color:#fff;padding:13px 15px;border-radius:8px;box-shadow:0 2px 6px #163c9633}
.tim-account-dashboard .account-quick .tiny-avatar{width:35px;height:35px;border-radius:50%;display:grid;place-items:center;overflow:hidden;background:#e8effb;color:#0b3f94;font-weight:900;border:1px solid #d5e0f0}
.tim-account-dashboard .account-quick .tiny-avatar img{width:100%;height:100%;object-fit:cover}
.tim-account-dashboard .dash-hero{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(390px,44%);align-items:center;gap:22px;min-height:236px;margin:0 0 15px;border-radius:19px;padding:22px clamp(20px,3vw,48px);background:linear-gradient(90deg,rgba(248,251,255,.97) 0%,rgba(248,251,255,.84) 22%,rgba(249,251,253,.12) 64%,rgba(249,251,253,.2) 100%),url('/compte/paysage-reference.svg') center 53%/cover no-repeat;overflow:hidden}
.tim-account-dashboard .dash-hero h1{font-size:clamp(34px,3vw,48px);line-height:1.05;letter-spacing:-.7px;margin:0 0 17px;font-weight:900}
.tim-account-dashboard .dash-hero p{font-size:clamp(15px,1.13vw,19px);font-weight:500;line-height:1.65;max-width:370px;margin:0}
.tim-account-dashboard .identity{min-width:0;display:flex;align-items:center;gap:18px;background:rgba(255,255,255,.96);border:1px solid #dce5f1;border-radius:17px;padding:clamp(17px,1.7vw,25px);box-shadow:0 6px 21px #10305524}
.tim-account-dashboard .avatar{width:clamp(75px,7vw,118px);height:clamp(75px,7vw,118px);border-radius:50%;flex:none;display:grid;place-items:center;object-fit:cover;background:#dce7f5;color:#103a86;font-size:32px;font-weight:900;overflow:hidden}
.tim-account-dashboard .identity h2{margin:0 0 7px;font-size:clamp(20px,1.7vw,28px);line-height:1.15;overflow-wrap:anywhere}
.tim-account-dashboard .identity .id-small{font-size:clamp(11px,.82vw,13px);line-height:1.85;color:#3b4e6f}
.tim-account-dashboard .identity .id-small>div{overflow-wrap:anywhere}
.tim-account-dashboard .profile-controls{display:flex;flex-direction:column;gap:10px;margin-left:auto;min-width:150px;align-self:center}
.tim-account-dashboard .profile-link{display:block;text-align:center;padding:11px 10px;border:1px solid #b9c9e2;border-radius:8px;background:#fff;color:#0b3398;font-size:12px;font-weight:850;white-space:nowrap}
.tim-account-dashboard .profile-link:hover{background:#f0f5ff}
.tim-account-dashboard .sign-in-notice{display:flex;align-items:center;justify-content:space-between;gap:15px;margin-bottom:15px;padding:17px 20px;border:1px solid #dbe5f2;background:#f8fbff;border-radius:12px}
.tim-account-dashboard .sign-in-notice a{background:#ffdb00;color:#14295a;border-radius:9px;padding:11px 16px;font-weight:850}
.tim-account-dashboard .workarea{display:grid;grid-template-columns:clamp(235px,17vw,282px) minmax(0,1fr);gap:22px;align-items:start}
.tim-account-dashboard .dash-nav{display:flex;flex-direction:column;gap:5px;min-height:560px;border:1px solid #e8edf5;border-radius:13px;background:#fff;box-shadow:0 2px 14px #143b6d0a;padding:14px}
.tim-account-dashboard .dash-nav a,.tim-account-dashboard .dash-nav .disabled,.tim-account-dashboard .dash-nav>button{display:flex;align-items:center;gap:12px;min-height:44px;padding:10px 12px;border-radius:9px;font-size:13px;font-weight:780;color:#091c49}
.tim-account-dashboard .dash-nav a:hover,.tim-account-dashboard .dash-nav a:focus-visible{background:#ffdb00}
.tim-account-dashboard .dash-nav a.active{background:#e8eeff;color:#0739b9;font-weight:900}
.tim-account-dashboard .dash-nav .disabled{color:#66758f;cursor:default}
.tim-account-dashboard .dash-nav .symbol{display:grid;place-items:center;flex:none;width:25px;height:25px;color:#0a2b77}
.tim-account-dashboard .dash-nav .count{margin-left:auto;background:#0d3bd6;color:#fff;padding:3px 7px;border-radius:12px;font-size:11px}
.tim-account-dashboard .dash-nav>button{cursor:pointer;background:transparent;border:0;text-align:left;color:#c92226;font-weight:900;margin-top:8px}
.tim-account-dashboard .dash-nav>button:hover{background:#fff0ef}
.tim-account-dashboard .work-content{min-width:0}
.tim-account-dashboard .overview{font-size:14px;font-weight:900;margin:10px 0 14px}
.tim-account-dashboard .stats-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:13px;margin:0 0 19px}
.tim-account-dashboard .stat{min-width:0;min-height:91px;display:flex;align-items:center;gap:11px;border:1px solid #e1e9f3;border-radius:12px;padding:14px 11px;background:#f5faff}
.tim-account-dashboard .stat:nth-child(2){background:#f1fbf5}.tim-account-dashboard .stat:nth-child(3){background:#f8f6ff}.tim-account-dashboard .stat:nth-child(4){background:#ffdb00}.tim-account-dashboard .stat:nth-child(5){background:#f7f9ff}
.tim-account-dashboard .stat-icon{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:#fff;flex:none;color:#0b40bf}
.tim-account-dashboard .stat:nth-child(2) .stat-icon,.tim-account-dashboard .stat:nth-child(2) b{color:#078144}
.tim-account-dashboard .stat:nth-child(3) .stat-icon,.tim-account-dashboard .stat:nth-child(3) b{color:#612cb4}
.tim-account-dashboard .stat:nth-child(4) .stat-icon,.tim-account-dashboard .stat:nth-child(4) b{color:#a46b1b}
.tim-account-dashboard .stat b{display:block;font-size:clamp(19px,1.5vw,25px);line-height:1.1;margin-bottom:4px}
.tim-account-dashboard .stat small{display:block;font-size:clamp(10px,.72vw,12px);line-height:1.4;color:#53617b}
.tim-account-dashboard .dash-columns{display:grid;grid-template-columns:minmax(0,1.48fr) minmax(0,1fr);gap:16px}
.tim-account-dashboard .panel{border:1px solid #e6ecf4;background:#fff;border-radius:12px;box-shadow:0 1px 10px #123b6910;padding:16px 17px;margin-bottom:15px;min-width:0}
.tim-account-dashboard .panel-header{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:13px}
.tim-account-dashboard .panel h2{margin:0;font-size:15px;color:#0a1f4a}
.tim-account-dashboard .panel-header a{font-size:12px;color:#0a3db0;font-weight:850;white-space:nowrap}
.tim-account-dashboard .panel-header a:hover{text-decoration:underline}
.tim-account-dashboard .adrow{display:flex;align-items:center;gap:12px;padding:9px 0;border-bottom:1px solid #edf1f7;min-height:86px}
.tim-account-dashboard .adrow:last-of-type{border-bottom:0}
.tim-account-dashboard .adrow img{width:clamp(94px,8.5vw,130px);height:76px;object-fit:cover;border-radius:8px;flex-shrink:0}
.tim-account-dashboard .picture-empty{display:grid;place-items:center;background:#e8eff8;border-radius:9px;width:clamp(94px,8.5vw,130px);height:76px;flex:none}
.tim-account-dashboard .adtext{flex:1;min-width:100px}
.tim-account-dashboard .adtext strong{font-size:13px;line-height:1.4;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tim-account-dashboard .adtext b{display:block;color:#0939b2;margin:5px 0;font-size:14px}
.tim-account-dashboard .adtext small{font-size:11px;color:#4d627e;line-height:1.45}
.tim-account-dashboard .account-admetrics{display:grid;gap:8px;font-size:11px;min-width:93px;color:#324767}
.tim-account-dashboard .account-admetrics span{display:flex;align-items:center;gap:6px}
.tim-account-dashboard .ad-actions{display:flex;align-items:center;gap:6px;flex-shrink:0}
.tim-account-dashboard .ad-actions a{display:inline-flex;align-items:center;gap:5px;padding:9px 10px;font-size:11px;border:1px solid #c9d6ec;border-radius:7px;color:#173b89;background:#fff;white-space:nowrap;font-weight:850}
.tim-account-dashboard .ad-actions a:hover{background:#ffdb00}
.tim-account-dashboard .ad-actions .boost-action{color:#2849bb;border-color:#7896ea}
.tim-account-dashboard .ad-actions .reactivate-action{color:#0a8a54;border-color:#8ad0aa}
.tim-account-dashboard .ad-actions .more-action{padding:9px}
.tim-account-dashboard .favgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}
.tim-account-dashboard .fav-card{min-width:0;overflow:hidden;border:1px solid #dfe7f1;border-radius:10px;background:#fff;box-shadow:0 2px 7px #122c6413}
.tim-account-dashboard .fav-card img{display:block;width:100%;height:100px;object-fit:cover}
.tim-account-dashboard .fav-card div{padding:9px}
.tim-account-dashboard .fav-card strong{display:block;min-height:32px;font-size:11px;line-height:1.4;overflow-wrap:anywhere}
.tim-account-dashboard .fav-card b{display:block;margin-top:5px;color:#0b3daa;font-size:12px}
.tim-account-dashboard .mia{display:flex;align-items:center;gap:12px;min-height:142px;border:1px solid #d0eadd;border-radius:12px;background:linear-gradient(125deg,#ecfff5,#f7fff9);padding:16px;overflow:hidden}
.tim-account-dashboard .mia strong{font-size:17px;color:#078147}
.tim-account-dashboard .mia p{font-size:12px;line-height:1.55;max-width:330px}
.tim-account-dashboard .mia a{display:inline-block;background:#008c4b;padding:10px 13px;border-radius:7px;color:#fff;font-size:12px;font-weight:850}
.tim-account-dashboard .mia a:hover{background:#05723e}
.tim-account-dashboard .mia-robot{object-fit:contain;width:126px;height:122px;flex:none;align-self:flex-end;margin-bottom:-16px}
.tim-account-dashboard .trust{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0;margin:13px 0 0;padding:11px 8px;background:#fff;border-top:1px solid #e7edf5;border-bottom:1px solid #e7edf5;border-radius:10px}
.tim-account-dashboard .trust>span{display:flex;align-items:center;justify-content:center;gap:10px;min-width:0;padding:10px 8px;border-right:1px solid #e5eaf2}
.tim-account-dashboard .trust>span:last-child{border:0}
.tim-account-dashboard .trust>span>svg{color:#204bb6;flex:none}
.tim-account-dashboard .trust strong{display:block;font-size:11px;line-height:1.3}
.tim-account-dashboard .trust small{display:block;font-size:10px;line-height:1.4;color:#334769;margin-top:4px}
.tim-account-dashboard .mia-floating{position:fixed;right:13px;bottom:15px;z-index:5;display:flex;align-items:center;flex-direction:column;gap:0}
.tim-account-dashboard .mia-floating img{width:69px;height:69px;object-fit:contain;border:2px solid #009b55;border-radius:50%;background:#fff}
.tim-account-dashboard .mia-floating strong{background:#0b9650;color:#fff;border-radius:6px;padding:3px 11px;font-size:12px}
.tim-account-dashboard .empty{color:#4a5b74;font-size:13px;line-height:1.55}
@media(max-width:1420px){
 .tim-account-dashboard .account-mainnav{gap:4px}
 .tim-account-dashboard .account-quick a{font-size:11px}
 .tim-account-dashboard .ad-actions{flex-wrap:wrap;justify-content:flex-end;max-width:105px}
 .tim-account-dashboard .account-admetrics{display:none}
}
@media(max-width:1180px){
 .tim-account-dashboard .account-topbar{flex-wrap:wrap}
 .tim-account-dashboard .account-mainnav{order:3;flex:1 0 100%;justify-content:space-between;overflow-x:auto;border-top:1px solid #e7eef9}
 .tim-account-dashboard .dash-hero{grid-template-columns:minmax(0,1fr) minmax(320px,47%)}
 .tim-account-dashboard .profile-controls{min-width:120px}
 .tim-account-dashboard .stats-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
 .tim-account-dashboard .dash-columns{grid-template-columns:1fr}
 .tim-account-dashboard .favgrid{grid-template-columns:repeat(3,minmax(0,1fr))}
}
@media(max-width:900px){
 .tim-account-dashboard{padding:0 12px 25px}
 .tim-account-dashboard .dash-hero{grid-template-columns:1fr;gap:15px;padding:22px;min-height:0}
 .tim-account-dashboard .identity{max-width:650px}
 .tim-account-dashboard .workarea{grid-template-columns:1fr;gap:13px}
 .tim-account-dashboard .dash-nav{min-height:0;flex-direction:row;overflow-x:auto;gap:6px}
 .tim-account-dashboard .dash-nav a,.tim-account-dashboard .dash-nav .disabled,.tim-account-dashboard .dash-nav>button{flex:none;white-space:nowrap}
 .tim-account-dashboard .stats-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
 .tim-account-dashboard .trust{grid-template-columns:repeat(3,minmax(0,1fr))}
 .tim-account-dashboard .trust>span:nth-child(3){border-right:0}
}
@media(max-width:600px){
 .tim-account-dashboard .account-quick a.account-quick-link span{display:none}
 .tim-account-dashboard .account-quick{gap:4px}
 .tim-account-dashboard .account-brand{flex-basis:150px;width:150px}
 .tim-account-dashboard .account-brand img{height:57px}
 .tim-account-dashboard .account-quick a.account-post{font-size:11px;padding:10px}
 .tim-account-dashboard .identity{flex-wrap:wrap;padding:16px;gap:10px}
 .tim-account-dashboard .identity h2{font-size:20px}
 .tim-account-dashboard .profile-controls{width:100%;min-width:0;flex-direction:row}
 .tim-account-dashboard .profile-link{flex:1;font-size:11px}
 .tim-account-dashboard .avatar{width:65px;height:65px}
 .tim-account-dashboard .stats-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
 .tim-account-dashboard .stat{padding:10px 9px;min-height:84px}
 .tim-account-dashboard .stat-icon{height:32px;width:32px}
 .tim-account-dashboard .stat-icon svg{height:21px;width:21px}
 .tim-account-dashboard .adrow{flex-wrap:wrap}
 .tim-account-dashboard .ad-actions{max-width:none;margin-left:auto}
 .tim-account-dashboard .favgrid{grid-template-columns:repeat(2,minmax(0,1fr))}
 .tim-account-dashboard .trust{grid-template-columns:repeat(2,minmax(0,1fr))}
 .tim-account-dashboard .trust>span{justify-content:flex-start;border-right:0;border-bottom:1px solid #eef2f8}
 .tim-account-dashboard .mia-floating img{width:56px;height:56px}
}

/* Agrandissement typographique demandé pour Mon compte, sans changer les visuels. */
.tim-account-dashboard .account-mainnav a{font-size:clamp(14px,1vw,17px)}
.tim-account-dashboard .account-quick a{font-size:14px}
.tim-account-dashboard .dash-hero p{font-size:clamp(17px,1.25vw,21px)}
.tim-account-dashboard .identity h2{font-size:clamp(23px,1.85vw,30px)}
.tim-account-dashboard .identity .id-small{font-size:clamp(14px,.95vw,16px)}
.tim-account-dashboard .profile-link{font-size:14px}
.tim-account-dashboard .dash-nav a,
.tim-account-dashboard .dash-nav .disabled,
.tim-account-dashboard .dash-nav>button{font-size:16px;min-height:49px}
.tim-account-dashboard .dash-nav .count{font-size:13px}
.tim-account-dashboard .overview{font-size:17px}
.tim-account-dashboard .stat{min-height:104px}
.tim-account-dashboard .stat b{font-size:clamp(24px,1.8vw,30px)}
.tim-account-dashboard .stat small{font-size:clamp(13px,.88vw,15px)}
.tim-account-dashboard .panel h2{font-size:19px}
.tim-account-dashboard .panel-header a{font-size:14px}
.tim-account-dashboard .adtext strong{font-size:16px}
.tim-account-dashboard .adtext b{font-size:17px}
.tim-account-dashboard .adtext small{font-size:14px}
.tim-account-dashboard .account-admetrics{font-size:13px}
.tim-account-dashboard .ad-actions a{font-size:13px}
.tim-account-dashboard .fav-card strong{font-size:14px}
.tim-account-dashboard .fav-card b{font-size:15px}
.tim-account-dashboard .mia strong{font-size:19px}
.tim-account-dashboard .mia p{font-size:15px}
.tim-account-dashboard .mia a{font-size:14px}
.tim-account-dashboard .trust strong{font-size:14px}
.tim-account-dashboard .trust small{font-size:13px}
.tim-account-dashboard .empty{font-size:15px}
@media(max-width:1420px){
 .tim-account-dashboard .account-quick a{font-size:13px}
 .tim-account-dashboard .ad-actions{max-width:142px}
}
@media(min-width:1181px) and (max-width:1390px){
 .tim-account-dashboard .account-topbar{flex-wrap:wrap}
 .tim-account-dashboard .account-mainnav{order:3;flex:1 0 100%;justify-content:space-between;overflow-x:auto;border-top:1px solid #e7eef9}
}
@media(max-width:600px){
 .tim-account-dashboard .identity h2{font-size:23px}
 .tim-account-dashboard .profile-link{font-size:13px}
 .tim-account-dashboard .account-quick a.account-post{font-size:13px}
 .tim-account-dashboard .dash-nav a,
 .tim-account-dashboard .dash-nav .disabled,
 .tim-account-dashboard .dash-nav>button{font-size:15px}
 .tim-account-dashboard .stat small{font-size:13px}
}

/* Mon compte : aucune colonne latérale ; tableau de bord sur toute la largeur. */
.tim-account-dashboard .workarea{display:block!important;width:100%!important}
.tim-account-dashboard .work-content{display:block!important;max-width:none!important;width:100%!important;min-width:0!important}


.tim-account-dashboard .account-topbar{flex-direction:column;align-items:stretch;gap:8px}
.tim-account-dashboard .account-mainnav{order:0;flex:auto;display:flex;flex-wrap:wrap;justify-content:center;gap:2px 6px;background:#082755;padding:7px;border-radius:12px;overflow:visible}
.tim-account-dashboard .account-mainnav a{font-size:14px;color:#fff;padding:9px}
.tim-account-dashboard .account-mainnav a:hover{color:#082755}
.tim-account-dashboard .account-quick{justify-content:flex-end;flex-wrap:wrap}
.tim-account-dashboard .ac-mia{background:white url(/depot/mia-bandeau-valide.webp) 6.4% 12%/530% auto no-repeat;flex:none;width:clamp(72px,8vw,112px);aspect-ratio:1;border-radius:50%;box-shadow:0 0 0 4px white}
.tim-account-dashboard .ac-box,.tim-account-dashboard .ac-editor{margin:14px 0;background:white;border:1px solid #dce5f2;border-radius:14px;padding:15px;overflow-wrap:anywhere;color:#102852}
.ac-tabs,.ac-line,.ac-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.ac-line{align-items:flex-end;margin:12px 0}
.ac-row{justify-content:space-between;border-top:1px solid #e1e9f4;padding:12px 0}
.ac-tabs button{flex:1}
.tim-account-dashboard :is(.ac-box,.ac-editor) button{font-size:15px;font-family:inherit;font-weight:750;border:0;border-radius:9px;background:#eef4fc;color:#09285a;cursor:pointer;padding:12px 16px}
.tim-account-dashboard :is(.ac-box,.ac-editor) button:is(:hover,[aria-expanded=true],[aria-pressed=true]){background:#ffdb00;color:#102852}
.tim-account-dashboard :is(.ac-box,.ac-editor) button:disabled{opacity:.55}
.tim-account-dashboard :is(.ac-box,.ac-editor) summary{cursor:pointer;color:#114eb1;font-weight:750;padding:6px 0}
.tim-account-dashboard :is(.ac-box,.ac-editor) label{display:grid;gap:6px;max-width:100%;font-size:14px;font-weight:700;margin:10px 0 0}
.tim-account-dashboard :is(.ac-box,.ac-editor) input{box-sizing:border-box;min-width:0;max-width:100%;border:1px solid #bccde1;border-radius:8px;padding:9px;font-size:16px;min-height:42px}
.ac-preview{display:grid;place-items:center;width:68px;height:68px;border-radius:50%;color:white;font:bold 29px Arial}
.ac-content{max-height:65vh;overflow:auto;padding:8px}
.tim-account-dashboard .ac-box a{color:#104bb2;font-weight:750;text-decoration:underline}
.tim-account-dashboard .ac-garage{
 display:block;width:100%;height:clamp(100px,19vw,240px);
 object-fit:cover;object-position:center center;background:#f3f6fb;
 border-radius:12px;margin:14px 0 0;
}
.ac-info{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(225px,100%),1fr));gap:16px}
.ac-info dt{font-size:13px;color:#536682}
.ac-info dd{margin:4px 0;font-weight:700;white-space:pre-line}
@media(max-width:600px){.tim-account-dashboard .account-mainnav a{font-size:13px;padding:6px}.tim-account-dashboard .account-quick{justify-content:center}.ac-tabs{display:grid;grid-template-columns:1fr 1fr}.ac-tabs button:last-child:nth-child(odd){grid-column:1/-1}.ac-line label{width:100%}}
.pro-cover{background:#edf4ff;padding:32px 16px;text-align:center;border-radius:12px;font-weight:700}
.ac-box .ac-content:has(.pro-stats){max-height:none;overflow:visible}
.pro-stats select{min-height:42px;width:100%;border:1px solid #bccde1;border-radius:8px;padding:8px;background:white;color:#102852;font-size:16px}
.pro-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));gap:10px}
.pro-kpis div{padding:14px;background:#edf4ff;color:#13376a;border-radius:10px;font-size:14px}
.pro-kpis strong{display:block;font-size:24px;margin-bottom:4px}
.pro-entry{border:1px solid #d6e0ef;padding:12px;border-radius:12px;margin:12px 0}
.pro-grid{border-collapse:collapse;width:100%;margin:12px 0;text-align:right;font-size:14px}
.pro-grid :is(td,th){padding:9px;white-space:nowrap;border-bottom:1px solid #d6e0ef}
.pro-grid :is(td,th):first-child{text-align:left}
.pro-grid th{background:#09285a;color:white}

.tim-account-dashboard .account-topbar{min-height:0;padding:5px 4px 8px}
.tim-account-dashboard.account-professional{font-size:20px;line-height:1.55}
.account-professional .dash-hero h1{font-size:clamp(34px,4vw,52px)}
.account-professional .dash-hero p,.account-professional .identity .id-small{font-size:20px}
.account-professional .identity h2,.account-professional .ac-box h2,.account-professional .panel h2{font-size:clamp(24px,2.4vw,32px);line-height:1.25}
.account-professional h3{font-size:25px}
.account-professional .overview,.account-professional .mia strong{font-size:25px}
.account-professional .profile-link,.account-professional .account-quick a,.account-professional .panel-header a,.account-professional .ad-actions a{font-size:18px;white-space:normal}
.account-professional .stat b,.account-professional .pro-kpis strong{font-size:34px}
.account-professional .stat small,.account-professional .pro-kpis div,.account-professional .pro-grid,.account-professional .ac-info dt,.account-professional .adtext small,.account-professional .account-admetrics,.account-professional .trust small{font-size:18px}
.account-professional .adtext strong,.account-professional .adtext b,.account-professional .fav-card strong,.account-professional .fav-card b,.account-professional .trust strong,.account-professional .empty,.account-professional .mia p{font-size:20px;white-space:normal}
.account-professional .mia a,.account-professional .sign-in-notice p,.account-professional .work-content>p{font-size:18px!important}
.tim-account-dashboard.account-professional :is(.ac-box,.ac-editor) :is(button,input,select,label,summary){font-size:20px}
.account-professional .panel-header,.account-professional .sign-in-notice{flex-wrap:wrap}
.account-professional .profile-controls{min-width:0}
.account-professional .stats-grid{grid-template-columns:repeat(auto-fit,minmax(min(210px,100%),1fr))}
.account-professional .adrow{flex-wrap:wrap}
.account-professional .ad-actions{max-width:none;flex-wrap:wrap}
.account-professional .ac-info{grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr))}
.account-professional .pro-listing-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:16px}
.account-professional .ac-box .pro-listing-card{display:block;overflow:hidden;border:1px solid #d5e0ec;border-radius:12px;text-decoration:none;color:#102852}
.account-professional .pro-listing-card>div{padding:14px}
.account-professional .pro-listing-card :is(strong,b,small){display:block;font-size:20px}
.account-professional .pro-listing-card b{color:#104bb2;font-size:24px}
.account-professional .pro-listing-card small{color:#087044;font-size:17px}
.account-professional .pro-photo-empty{display:grid;place-items:center;aspect-ratio:16/10;background:#edf4ff;color:#536682}
@media(max-width:600px){
.account-professional .profile-controls{flex-wrap:wrap}
.account-professional .stats-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
.account-professional .stat{flex-wrap:wrap;align-items:flex-start}
.account-professional .stat small{font-size:17px}
.account-professional .dash-hero p,.account-professional .identity .id-small{font-size:18px}
.account-professional .pro-listing-grid{grid-template-columns:1fr}
.account-professional .profile-link{font-size:17px}
}
.account-professional .dash-columns{grid-template-columns:1fr}
.account-professional .pro-report-card{display:grid;grid-template-columns:minmax(135px,220px) minmax(0,1fr);gap:18px;align-items:start;margin-top:8px;color:#102852}
.account-professional .pro-report-card>img,.account-professional .pro-report-card>.pro-photo-empty{aspect-ratio:16/10;max-height:150px}
.account-professional .pro-report-card strong,.account-professional .pro-report-card b,.account-professional .pro-report-card span{display:block;white-space:normal;overflow-wrap:anywhere}
.account-professional .pro-report-card strong{font-size:23px}
.account-professional .pro-report-card b{font-size:24px;color:#104bb2}
.account-professional .pro-report-card .pro-report-open{font-size:16px;color:#104bb2;text-decoration:underline;margin-top:8px}
.account-professional .pro-entry summary{list-style:none;padding:5px}
.account-professional .pro-entry summary::-webkit-details-marker{display:none}
@media(max-width:600px){.account-professional .pro-report-card{grid-template-columns:1fr;gap:8px}.account-professional .pro-report-card>img,.account-professional .pro-report-card>.pro-photo-empty{max-height:210px}}

.account-professional .pro-shortcuts{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0}.account-professional .pro-shortcuts a{padding:10px 14px;border:1px solid #d5e0ec;border-radius:8px;text-decoration:none;background:#fff}.account-professional .pro-shortcuts a:last-child{background:#ffdb00;color:#09285a;border-color:#ffdb00}.account-professional .pro-kpis div{background:#fff;border:1px solid #d5e0ec;border-top:3px solid #174e90}.account-professional #pro-annonces{margin-top:24px;scroll-margin-top:20px}.account-professional .pro-entry{background:#fff}.account-professional .ac-garage{height:clamp(150px,22vw,300px)}
`}</style>
 <header className="account-topbar">

  <div className="account-quick">
   <a className="profile-link" href={proPage?"/compte":"/compte/pro"}>{proPage?"Mon compte":"Mon compte professionnel"}</a>
   <a className="account-quick-link" href="/favoris"><Heart size={20}/><span>Favoris</span></a>
   <a className="account-quick-link" href="/compte/messages"><MessageSquare size={20}/><span>Messages</span>{conversationCount>0?<span className="count">{conversationCount}</span>:null}</a>
   <a href="/compte/profil" aria-label="Accéder à mon profil" className="tiny-avatar">{avatarUrl&&userId?<img src={avatarUrl} alt="Avatar du compte"/>:<UserRound size={20}/>}</a>
  </div>
 </header>
 {proPage&&!busy&&!isPro&&<ProSetup uid={userId}/>}
 {isPro&&userId&&cover&&<img className="ac-garage" src={cover} alt="Photo de votre établissement" referrerPolicy="no-referrer"/>}
 {isPro&&userId&&<section className="ac-box">
 {!cover&&<div className="pro-cover" style={{padding:"14px 12px"}}>Ajoutez une bannière de votre établissement ci-dessous</div>}
 <h2>{String(business?.nom_entreprise||"Mon établissement")}</h2>
 <a href="/compte/professionnel">Gérer ma vitrine professionnelle →</a>
 <nav className="pro-shortcuts" aria-label="Accès professionnels"><a href="#pro-activite">Statistiques</a><a href="#pro-annonces">Mes annonces</a><a href="/compte/professionnel">Ma vitrine</a><a href="/compte/messages">Messages</a><a href="/deposer">+ Déposer une annonce</a></nav>
 <Portrait key={userId+"/garage"} uid={userId} change={setGarage} garage/>
 {business&&<details><summary>Coordonnées, horaires et informations professionnelles</summary><dl className="ac-info">
 {Object.entries(info).filter(([k])=>business[k]!=null&&business[k]!=="").map(([k,label])=><div key={k}><dt>{label}</dt><dd>{String(business[k])}</dd></div>)}
 <div><dt>Visibilité de la vitrine</dt><dd>{business.profil_public?"Publique":"Privée"}</dd></div></dl></details>}
 </section>}
 <section className="dash-hero"><div><h1>{proPage||isPro?"Mon compte professionnel":"Mon compte"}</h1><p>Gérez facilement vos annonces, messages et favoris au même endroit.</p></div>
 <div className="identity">{avatarUrl&&userId?<img className="avatar" src={avatarUrl} alt="Photo du compte" referrerPolicy="no-referrer" />:<div className="avatar">{userId?initials:"♙"}</div>}<div style={{minWidth:0,flex:1}}><h2>{userId?displayName:"Votre espace personnel"}</h2><div className="id-small">{userId?(isPro?"Compte professionnel":"Compte particulier"):"Connectez-vous pour retrouver votre profil"}{userId&&<div>{email}</div>}{userId&&person?.created_at&&<div>Membre depuis {new Date(person.created_at).toLocaleDateString("fr-FR",{month:"long",year:"numeric"})}</div>}</div></div><div className="profile-controls"><a className="profile-link" href="/compte/profil">{userId?"✎ Modifier le profil":"Se connecter"}</a><a className="profile-link" href="/compte/profil">♧ Sécurité du compte</a></div></div>
 </section>
 {userId&&<Portrait uid={userId} change={setAvatarUrl}/>} 
 {!userId&&!busy&&<section className="sign-in-notice"><div><strong>Connectez-vous à votre compte</strong><p style={{margin:"6px 0 0",fontSize:13}}>Le tableau de bord est prêt. Vos annonces, favoris et statistiques apparaîtront après connexion.</p></div><a href="/compte/profil">Se connecter →</a></section>}
 {!isPro&&<Activity key={userId+String(isPro)} uid={userId} threads={threads} pro={isPro} stats={stats} ads={ads}/>}
 <div className="workarea"><div className="work-content"><div className="overview">Vue d’ensemble {isPro?"— Espace professionnel":""}</div>
 {issue&&<p role="status" style={{color:"#a34113"}}>{issue}</p>}
 <div className="stats-grid">
 <div className="stat"><span className="stat-icon"><Eye size={25}/></span><div><b>{userId?totalViews.toLocaleString("fr-FR"):"—"}</b><small>Vues des annonces</small></div></div>
 <div className="stat"><span className="stat-icon"><Heart size={25}/></span><div><b>{userId?favCount:"—"}</b><small>Mes favoris enregistrés</small></div></div>
 <div className="stat"><span className="stat-icon"><MessageSquare size={24}/></span><div><b>{userId?conversationCount:"—"}</b><small>Conversations</small></div></div>
 <div className="stat"><span className="stat-icon"><ChartNoAxesCombined size={24}/></span><div><b>{userId?stats.reduce((n,r)=>n+countMetric(r.mesures,"clic"),0):"—"}</b><small>Clics vers les annonces</small></div></div>
 <div className="stat"><span className="stat-icon"><CalendarDays size={24}/></span><div><b>{userId?avgAge:"—"}</b><small>Jours d’ancienneté moyenne</small></div></div>
 </div>
 <div className="dash-columns">
 {!isPro&&<section className="panel"><div className="panel-header"><h2>Mes annonces</h2><a href="/compte/annonces">Voir toutes mes annonces →</a></div>
 {ads.length===0?<p className="empty">{busy?"Chargement des annonces…":userId?"Vous n’avez pas encore déposé d’annonce.":"Connectez-vous pour retrouver les annonces que vous avez publiées."} <a href={userId?"/deposer":"/compte/profil"} style={{color:"#114bb9",fontWeight:900}}>{userId?"Déposer ma première annonce →":"Se connecter →"}</a></p>:ads.slice(0,4).map(a=><div className="adrow" key={a.source+a.id}>
 <VehicleCover photos={a.photos} title={a.titre} fallback={<span className="picture-empty">📷</span>}/>
 <div className="adtext"><strong title={a.titre}>{a.titre}</strong><b>{price(a.prix)}</b><small>{isLive(a.statut)?"🟢 En ligne":a.statut} · {a.ville}</small>{a.source==="auto"&&<small style={{display:"block",marginTop:4}}>◉ {adViews(a.id).toLocaleString("fr-FR")} vues suivies</small>}</div>
 <div className="account-admetrics"><span><Eye size={13}/> {adViews(a.id)} vues</span><span><Heart size={13}/> {metricFor(a.id)?.favoris??0} favoris</span><span><MessageSquare size={13}/> {metricFor(a.id)?.recus??0} messages reçus</span></div>
 <div className="ad-actions">{a.source==="auto"&&a.statut==="brouillon"&&<a href={"/compte/annonces/"+a.id}>Fiche et photos</a>}<a href="/compte/annonces"><Pencil size={13}/> Modifier</a><a className={isLive(a.statut)?"boost-action":"reactivate-action"} href="/compte/annonces"><Rocket size={13}/>{isLive(a.statut)?"Booster":"Gérer"}</a><a className="more-action" href={a.source==="auto"?"/annonce/"+a.id:"/compte/annonces"} title="Consulter l’annonce"><MoreVertical size={14}/></a></div>
 </div>)}
 <div style={{textAlign:"center",paddingTop:13}}><a href="/compte/annonces" style={{color:"#1248b7",fontWeight:850,fontSize:15}}>Voir toutes mes annonces →</a></div>
 </section>}
 <div style={{minWidth:0}}><section className="panel"><div className="panel-header"><h2>Mes favoris</h2><a href="/favoris">Voir tous mes favoris →</a></div>
 {favorites.length===0?<p className="empty">{busy?"Chargement des favoris…":userId?"Aucune annonce favorite disponible pour le moment.":"Connectez-vous pour retrouver vos favoris."}</p>:<div className="favgrid">{favorites.slice(0,3).map(a=><a className="fav-card" href={"/annonce/"+a.id} key={a.id}>{a.photos?.[0]?<img src={a.photos[0]} alt="Annonce favorite" />:<div style={{height:94,background:"#e8eff9",display:"grid",placeItems:"center"}}>📷</div>}<div><strong>{a.titre||[a.marque,a.modele].filter(Boolean).join(" ")||"Véhicule"}</strong><b>{price(a.prix)}</b></div></a>)}</div>}
 </section>
 <section className="panel" id="mes-recherches" style={{marginBottom:15}}><div className="panel-header"><h2><Search size={20} style={{verticalAlign:"middle",marginRight:8}}/>Mes recherches enregistrées</h2><a href="/automobile/recherche-personnalisee">Gérer mes recherches véhicules →</a></div><p className="empty">{busy?"Chargement des recherches…":userId?savedCount+" recherche"+(savedCount===1?"":"s")+" enregistrée"+(savedCount===1?"":"s")+" dans votre compte.":"Connectez-vous pour retrouver vos recherches personnelles."}</p><p className="empty">Retrouvez vos critères de recherche de véhicules, modifiez-les ou supprimez-les à tout moment.</p><div className="ad-actions" style={{maxWidth:"none",flexWrap:"wrap"}}><a href={userId?"/automobile/recherche-personnalisee":"/compte/profil"} style={{background:"#ffdb00",color:"#09285a",borderColor:"#ffdb00"}}>{userId?"Ouvrir mes recherches":"Se connecter"} <ArrowRight size={14}/></a><a href="/automobile/recherche-personnalisee"><Plus size={14}/> Nouvelle recherche</a></div></section>
 <section className="mia" id="mia-conseil"><div style={{flex:1}}><strong><Lightbulb size={18} style={{verticalAlign:"middle",marginRight:8}}/> Conseil de Mia</strong><p>Votre annonce peut attirer davantage de contacts avec trois photos supplémentaires et une description plus précise.</p><a href="/compte/annonces" style={{display:"inline-block",background:"#008b44",padding:"10px 16px",borderRadius:7,color:"white",fontSize:12,fontWeight:850}}>Améliorer mon annonce ✦</a></div><span className="ac-mia" role="img" aria-label="Mia"/></section>
 </div></div>
 <p style={{fontSize:13,color:"#68788f",margin:"8px 0"}}>* Les statistiques d’audience couvrent les interactions mesurées depuis l’activation du suivi dans chaque rubrique.</p>
 </div></div>
 {isPro&&<Activity key={userId+String(isPro)} uid={userId} threads={threads} pro={isPro} stats={stats} ads={ads}/>}
 {isPro&&userId&&<ImportedStock uid={userId}/>}
 <div className="trust"><span><Gift size={25}/><span><strong>100% GRATUIT</strong><small>pour les particuliers</small></span></span><span><ShieldCheck size={25}/><span><strong>ANNONCES VÉRIFIABLES</strong><small>par les utilisateurs</small></span></span><span><LockKeyhole size={25}/><span><strong>ESPACE SÉCURISÉ</strong><small>Votre compte personnel</small></span></span><span><UsersRound size={25}/><span><strong>COMMUNAUTÉ TOUT ICI</strong><small>Acheteurs et vendeurs</small></span></span><span><Headset size={25}/><span><strong>AIDE & SUPPORT</strong><small>Informations et assistance</small></span></span></div>
 </main>;
}
