import {supabase} from "./supabaseClient";
import {getDepotCategory} from "../deposer/categories";
export const proCategories=[["automobile","Véhicules"],["nautisme","Nautisme"],["immobilier","Immobilier"],["emploi-services","Emploi & Services"],["materiel-pro","Matériel professionnel"],["maison-bricolage-jardin","Maison, Bricolage & Jardin"],["tv-telephonie-informatique","TV, Téléphonie & Informatique"],["loisirs-voyages","Loisirs & Voyages"],["mode-famille","Mode & Famille"],["bons-plans","Bons plans"],["animaux","Accessoires et services animaliers"],["autres","Autres"]] as const;
export function publicCategory(slug:string){return ["mode-accessoires","famille"].includes(slug)?"mode-famille":slug;}
export function categoryLabel(slug:string){return proCategories.find(([id])=>id===publicCategory(slug))?.[1]??getDepotCategory(slug)?.nom??"Autres";}
export type ProListing={id:string;href:string;title:string;price:number|null;photos:string[];category:string;sub:string;detail:string;created:string};
export async function getProListings(id:string,category:string,limit:number,search:string){
 const key=search.trim().replace(/[%_]/g,"");
 let auto=supabase.from("annonces_auto").select("id,titre,marque,modele,prix,photos,annee,kilometrage,ville,created_at,type_vehicule",{count:"exact"}).eq("user_id",id).eq("statut","publiee");
 let market=supabase.from("annonces_marketplace").select("id,titre,prix,photos,categorie,sous_categorie,ville,created_at",{count:"exact"}).eq("user_id",id).eq("statut","publiee");
 if(category)market=category==="mode-famille"?market.in("categorie",["mode-famille","mode-accessoires","famille"]):market.eq("categorie",category);
 if(key){auto=auto.ilike("titre","%"+key+"%");market=market.ilike("titre","%"+key+"%")}
 const [a,m]=await Promise.all([!category||category==="automobile"?auto.order("created_at",{ascending:false}).order("id").range(0,limit-1):Promise.resolve({data:[],count:0,error:null}),market.order("created_at",{ascending:false}).order("id").range(0,limit-1)]);
 const autos:ProListing[]=(a.data??[]).map(x=>({id:x.id,href:"/annonce/"+x.id,title:x.titre||[x.marque,x.modele].filter(Boolean).join(" ")||"Véhicule",price:x.prix,photos:x.photos||[],category:"automobile",sub:x.type_vehicule||"",detail:[x.annee,x.kilometrage!=null?x.kilometrage.toLocaleString("fr-FR")+" km":null,x.ville].filter(Boolean).join(" · "),created:x.created_at||""}));
 const others:ProListing[]=(m.data??[]).map(x=>({id:x.id,href:"/annonces/"+x.id,title:x.titre||"Annonce",price:x.prix,photos:x.photos||[],category:publicCategory(x.categorie),sub:x.sous_categorie||"",detail:x.ville||"",created:x.created_at||""}));
 return {items:[...autos,...others].sort((a,b)=>b.created.localeCompare(a.created)||a.href.localeCompare(b.href)).slice(0,limit),count:a.error||m.error?null:(a.count??0)+(m.count??0),error:!!(a.error||m.error)};
}
