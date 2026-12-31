"use client";
import VehicleCover from "../components/VehicleCover";
import {useEffect,useState} from "react";
import {supabase} from "../lib/supabaseClient";
type Favorite={id:string;annonce_id:string;created_at:string};
type Vehicle={id:string;marque?:string|null;modele?:string|null;titre?:string|null;prix:number|null;ville:string|null;photos:string[]|null;market?:boolean};
export default function MesFavoris(){
 const [items,setItems]=useState<{favori:Favorite;annonce:Vehicle|null}[]>([]);const [status,setStatus]=useState("Chargement…");
 async function refresh(){
  const {data:{user}}=await supabase.auth.getUser();
  if(!user){setStatus("Connectez-vous pour consulter vos annonces favorites.");return;}
  const {data:f,error}=await supabase.from("favoris").select("id,annonce_id,created_at").eq("user_id",user.id).order("created_at",{ascending:false});
  if(error){setStatus("Impossible de charger vos favoris.");return;}
  const favs=(f??[]) as Favorite[];if(!favs.length){setItems([]);setStatus("");return;}
  const ids=favs.map(x=>x.annonce_id);const [auto,market]=await Promise.all([supabase.from("annonces_auto").select("id,marque,modele,titre,prix,ville,photos").eq("statut","publiee").in("id",ids),supabase.from("annonces_marketplace").select("id,titre,prix,ville,photos").eq("statut","publiee").in("id",ids)]);
  const records:Vehicle[]=[...((auto.data??[]) as Vehicle[]),...((market.data??[]) as Vehicle[]).map(a=>({...a,market:true}))];const map=new Map(records.map(a=>[a.id,a]));
  setItems(favs.map(favori=>({favori,annonce:map.get(favori.annonce_id)??null})));setStatus("");
 }
 useEffect(()=>{void refresh();},[]);
 async function remove(id:string){const {error}=await supabase.from("favoris").delete().eq("id",id);if(error){setStatus("Impossible de supprimer ce favori.");return;}setItems(current=>current.filter(x=>x.favori.id!==id));window.dispatchEvent(new Event("tim-favorites-changed"));}
 return <main style={{maxWidth:1050,margin:"auto",padding:"34px 20px",fontFamily:"Arial,sans-serif",color:"#092451"}}>
 <h1>Favoris et recherches</h1><p><a href="/compte/recherches">Mes recherches enregistrées →</a></p>
 <p>Retrouvez les annonces que vous avez enregistrées. Les annonces retirées ne sont plus consultables.</p>
 {status&&<p role="status">{status}</p>}
 {!status&&items.length===0&&<p>Vous n’avez pas encore ajouté d’annonce à vos favoris.</p>}
 <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(230px,1fr))",gap:16}}>
 {items.map(({favori,annonce})=><article key={favori.id} style={{border:"1px solid #dce5f0",background:"white",borderRadius:15,overflow:"hidden"}}>
 <VehicleCover photos={annonce?.photos??[]} title={annonce?.titre||[annonce?.marque,annonce?.modele].filter(Boolean).join(" ")||"Photo de l’annonce"} style={{width:"100%",height:140,objectFit:"contain"}} fallback={null}/>
 <div style={{padding:16}}><strong>{annonce?(annonce.titre||[annonce.marque,annonce.modele].filter(Boolean).join(" ")):"Annonce indisponible"}</strong>
 {annonce&&<><p>{annonce.prix?.toLocaleString("fr-FR")??"Prix non renseigné"} € · {annonce.ville}</p><a href={(annonce.market?"/annonces/":"/annonce/")+annonce.id}>Voir l'annonce →</a></>}
 <div style={{marginTop:15}}><button type="button" onClick={()=>remove(favori.id)} style={{border:"1px solid #cbd7e5",padding:"9px 12px",borderRadius:9,background:"white",cursor:"pointer"}}>Retirer des favoris</button></div></div>
 </article>)}</div></main>;
}