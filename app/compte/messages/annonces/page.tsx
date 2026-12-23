"use client";
import {useEffect,useState} from "react";
import VehicleCover from "../../../components/VehicleCover";
import {Image as ImageIcon} from "lucide-react";
import {supabase} from "../../../lib/supabaseClient";
type Thread={id:string;titre_annonce:string;statut:string;listing_type:"auto"|"market";listing_id:string};type Listing={id:string;photos:string[]|null;prix:number|null};type Msg={id:string;expediteur_id:string;contenu:string;created_at:string};
export default function MessagesAnnonces(){const [uid,U]=useState(""),[threads,T]=useState<Thread[]>([]),[selected,S]=useState(""),[messages,M]=useState<Msg[]>([]),[draft,D]=useState(""),[status,N]=useState("Chargement…"),[busy,B]=useState(false),[listings,L]=useState<Record<string,Listing>>({});
useEffect(()=>{let live=true;async function load(){const {data:{user}}=await supabase.auth.getUser();if(!live)return;if(!user){U("");T([]);S("");M([]);L({});N("Connectez-vous pour retrouver vos messages.");return}U(user.id);const {data,error}=await supabase.from("market_conversations").select("id,titre_annonce,statut,listing_type,listing_id").or("buyer_id.eq."+user.id+",seller_id.eq."+user.id).order("created_at",{ascending:false});if(!live)return;if(error){N("Impossible de charger les conversations.");return}const rows=(data||[]) as Thread[];T(rows);const wanted=new URLSearchParams(location.search).get("conversation");S(x=>rows.some(r=>r.id===x)?x:rows.find(r=>r.id===wanted)?.id||rows[0]?.id||"");N("");const entries=await Promise.all((["auto","market"] as const).map(async type=>{const ids=[...new Set(rows.filter(r=>r.listing_type===type).map(r=>r.listing_id))];if(!ids.length)return [];const {data:items}=await supabase.from(type==="auto"?"annonces_auto":"annonces_marketplace").select("id,photos,prix").in("id",ids);return ((items??[]) as Listing[]).map(a=>[type+":"+a.id,a] as const)}));const {data:{user:current}}=await supabase.auth.getUser();if(live&&current?.id===user.id)L(Object.fromEntries(entries.flat()));}void load();const timer=setInterval(()=>void load(),15000);const {data:{subscription}}=supabase.auth.onAuthStateChange(e=>{if(e==="SIGNED_OUT"){U("");T([]);S("");M([]);L({});D("");N("Connectez-vous.")}});return()=>{live=false;clearInterval(timer);subscription.unsubscribe()}},[]);
useEffect(()=>{let live=true;M([]);if(!uid||!selected)return;async function load(){const {data,error}=await supabase.from("market_messages").select("id,expediteur_id,contenu,created_at").eq("conversation_id",selected).order("created_at",{ascending:false}).limit(100);if(live&&!error)M(((data||[]) as Msg[]).reverse())}void load();const timer=setInterval(()=>void load(),5000);return()=>{live=false;clearInterval(timer)}},[uid,selected]);
async function send(e:React.FormEvent){e.preventDefault();if(!uid||!selected||!draft.trim()||busy)return;B(true);const {error}=await supabase.from("market_messages").insert({conversation_id:selected,expediteur_id:uid,contenu:draft.trim()});if(error)N("Envoi impossible.");else {D("");N("Message envoyé.");}B(false)}
const active=threads.find(t=>t.id===selected);
const listing=(t:Thread)=>listings[t.listing_type+":"+t.listing_id];
const thumb=(t:Thread)=><VehicleCover key={t.listing_type+":"+t.listing_id} photos={listing(t)?.photos??[]} title={t.titre_annonce} fallback={<span className="mc-thread-thumb mc-thread-fallback" aria-label="Photo indisponible"><ImageIcon size={22}/></span>} style={{width:76,height:62,objectFit:"contain",background:"#f0f3f8",borderRadius:8,flexShrink:0}}/>;
const price=(t:Thread)=>typeof listing(t)?.prix==="number"?listing(t)!.prix!.toLocaleString("fr-FR")+" €":"";
return <main className="mc-thread-page"><style>{`
.mc-thread-page{width:100%;max-width:1564px;margin:20px auto;color:#092451;box-sizing:border-box}
.mc-thread-page h1{font-size:clamp(24px,2.4vw,36px);margin:0 0 8px}
.mc-thread-layout{display:grid;grid-template-columns:minmax(290px,32%) minmax(0,1fr);gap:16px}
.mc-thread-page aside,.mc-thread-chat{min-width:0;background:#fff;border:1px solid #d5e0ec;border-radius:12px;overflow:hidden}
.mc-thread-page aside h2{padding:16px;margin:0;font-size:20px;border-bottom:1px solid #d5e0ec}
.mc-thread-list{max-height:520px;overflow:auto}
.mc-thread-row{display:flex;align-items:center;gap:12px;padding:12px;width:100%;text-align:left;color:#092451;background:#fff;border:0;border-bottom:1px solid #d5e0ec;font:inherit;cursor:pointer}
.mc-thread-row[aria-pressed=true]{background:#fff5be;box-shadow:inset 4px 0 #e8ba00}
.mc-thread-copy{display:grid;gap:5px;flex:1;min-width:0}
.mc-thread-copy strong{font-size:16px;line-height:1.3;overflow-wrap:anywhere}
.mc-thread-copy small{color:#516780;font-size:14px}
.mc-thread-thumb{width:76px;height:62px;border-radius:8px;background:#f0f3f8;flex:none}
.mc-thread-fallback{display:grid;place-items:center;color:#567293}
.mc-thread-chat{padding:16px}
.mc-thread-header{display:flex;gap:12px;align-items:center;border-bottom:1px solid #d5e0ec;padding-bottom:12px;margin-bottom:12px}
.mc-thread-header h2{font-size:clamp(18px,2vw,24px);margin:0 0 5px;overflow-wrap:anywhere}
.mc-thread-header a{font-size:14px;color:#174e90;font-weight:700}
.mc-thread-messages{min-height:240px;max-height:500px;overflow:auto;display:flex;flex-direction:column;gap:10px;padding:4px}
.mc-thread-bubble{padding:12px 15px;border-radius:11px;white-space:pre-wrap;overflow-wrap:anywhere;max-width:85%;align-self:flex-start;background:#f2f5f8}
.mc-thread-bubble.mine{align-self:flex-end;background:#e8f0ff}
.mc-thread-bubble small{display:block;color:#526781;font-size:12px;margin-top:5px}
.mc-thread-chat textarea{width:100%;min-height:80px;box-sizing:border-box;border:1px solid #d5e0ec;border-radius:10px;padding:12px;font:inherit;margin-top:12px}
.mc-thread-send{background:#ffdb00;color:#092451;font-weight:800;padding:12px 20px;border:0;border-radius:8px;cursor:pointer;margin-top:6px}
@media(max-width:760px){.mc-thread-layout{grid-template-columns:1fr}.mc-thread-list{max-height:280px}.mc-thread-chat{padding:12px}.mc-thread-row{padding:10px}}
`}</style><h1>Messagerie · Toutes les annonces</h1><a href="/compte/messages">Retrouver les anciennes conversations automobiles</a><p role="status">{status}</p><div className="mc-thread-layout"><aside><h2>Mes conversations</h2><div className="mc-thread-list">{threads.length===0?<p style={{padding:14}}>Aucune conversation disponible.</p>:threads.map(t=><button type="button" className="mc-thread-row" key={t.id} aria-pressed={selected===t.id} onClick={()=>{S(t.id);D("")}}>{thumb(t)}<span className="mc-thread-copy"><strong>{t.titre_annonce}</strong><small>{price(t)}{price(t)?" · ":""}{t.statut==="ouverte"?"Conversation ouverte":"Conversation terminée"}</small></span></button>)}</div></aside><section className="mc-thread-chat" aria-label="Conversation sélectionnée">{active?<><header className="mc-thread-header">{thumb(active)}<div><h2>{active.titre_annonce}</h2>{price(active)&&<strong>{price(active)} · </strong>}<a href={(active.listing_type==="auto"?"/annonce/":"/annonces/")+active.listing_id}>Voir l’annonce →</a></div></header><div className="mc-thread-messages">{messages.map(m=><div key={m.id} className={"mc-thread-bubble"+(m.expediteur_id===uid?" mine":"")}>{m.contenu}<small>{new Date(m.created_at).toLocaleString("fr-FR")}</small></div>)}</div>{active.statut==="ouverte"&&<form onSubmit={send}><textarea aria-label="Votre message" value={draft} onChange={e=>D(e.target.value)} maxLength={4000} placeholder="Écrivez votre message…"/><button className="mc-thread-send" disabled={busy||!draft.trim()}>Envoyer</button></form>}</>:<p>Sélectionnez une conversation.</p>}</section></div></main>}
