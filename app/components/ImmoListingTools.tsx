"use client";
import ShareLinks from "./ShareLinks";
import FavoriteAnnonceButton from "./FavoriteAnnonceButton";
export default function ImmoListingTools({title,id,demo=false}:{title:string;id:string;demo?:boolean}){return <div style={{display:"flex",flexWrap:"wrap",gap:8,margin:"10px 0",alignItems:"center"}}>{!demo&&<FavoriteAnnonceButton annonceId={id} detail/>}<ShareLinks title={title} compact/><button type="button" onClick={()=>window.print()} style={{padding:10,border:"1px solid #d5e0ec",borderRadius:8,background:"white",color:"#09285a",cursor:"pointer"}}>Imprimer</button></div>}
