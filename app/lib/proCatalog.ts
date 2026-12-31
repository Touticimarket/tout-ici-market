import {supabase} from "./supabaseClient";
import {getDepotCategory} from "../deposer/categories";
export const proCategories=[["automobile","Véhicules"],["nautisme","Nautisme"],["immobilier","Immobilier"],["emploi-services","Emploi & Services"],["materiel-pro","Matériel professionnel"],["maison-bricolage-jardin","Maison, Bricolage & Jardin"],["tv-telephonie-informatique","TV, Téléphonie & Informatique"],["loisirs-voyages","Loisirs & Voyages"],["mode-famille","Mode & Famille"],["bons-plans","Bons plans"],["animaux","Accessoires et services animaliers"],["autres","Autres"]] as const;
export function publicCategory(slug:string){return ["mode-accessoires","famille"].includes(slug)?"mode-famille":slug;}
export function categoryLabel(slug:string){return proCategories.find(([id])=>id===publicCategory(slug))?.[1]??getDepotCategory(slug)?.nom??"Autres";}
export type ProListing={id:string;href:string;title:string;price:number|null;photos:string[];category:string;sub:string;detail:string;created:string;brand?:string;fuel?:string;gearbox?:string;year?:number|null;km?:number|null};
export type ProFilters={brand:string;budget:string;fuel:string;gearbox:string;year:string;km:string;sort:string};
export const emptyProFilters:ProFilters={brand:"",budget:"",fuel:"",gearbox:"",year:"",km:"",sort:"recent"};
export async function getProListings(id:string,category:string,limit:number,search:string,filters:ProFilters=emptyProFilters){
 const key=search.trim().replace(/[%_]/g,"");
 let auto=supabase.from("annonces_auto").select("id,titre,marque,modele,prix,photos,annee,kilometrage,ville,created_at,type_vehicule,carburant,boite",{count:"exact"}).eq("user_id",id).eq("statut","publiee");
 let market=supabase.from("annonces_marketplace").select("id,titre,prix,photos,categorie,sous_categorie,ville,created_at",{count:"exact"}).eq("user_id",id).eq("statut","publiee");
 if(category)market=category==="mode-famille"?market.in("categorie",["mode-famille","mode-accessoires","famille"]):market.eq("categorie",category);
 if(key){auto=auto.ilike("titre","%"+key+"%");market=market.ilike("titre","%"+key+"%")}
 const clean=(v:string)=>v.trim().replace(/[%_]/g,"");
 if(clean(filters.brand))auto=auto.ilike("marque","%"+clean(filters.brand)+"%");
 if(clean(filters.fuel))auto=auto.ilike("carburant","%"+clean(filters.fuel)+"%");
 if(clean(filters.gearbox))auto=auto.ilike("boite","%"+clean(filters.gearbox)+"%");
 if(filters.budget&&Number(filters.budget)>0){auto=auto.lte("prix",Number(filters.budget));market=market.lte("prix",Number(filters.budget))}
 if(filters.year&&Number(filters.year)>0)auto=auto.gte("annee",Number(filters.year));
 if(filters.km&&Number(filters.km)>0)auto=auto.lte("kilometrage",Number(filters.km));
 const vehicleOnly=!!(filters.brand||filters.fuel||filters.gearbox||filters.year||filters.km);
 if(filters.sort==="price-asc"||filters.sort==="price-desc"){const ascending=filters.sort==="price-asc";auto=auto.order("prix",{ascending,nullsFirst:false});market=market.order("prix",{ascending,nullsFirst:false})}

 const [a,m]=await Promise.all([!category||category==="automobile"?auto.order("created_at",{ascending:false}).order("id").range(0,limit-1):Promise.resolve({data:[],count:0,error:null}),vehicleOnly?Promise.resolve({data:[],count:0,error:null}):market.order("created_at",{ascending:false}).order("id").range(0,limit-1)]);
 const autos:ProListing[]=(a.data??[]).map(x=>({id:x.id,href:"/annonce/"+x.id,title:x.titre||[x.marque,x.modele].filter(Boolean).join(" ")||"Véhicule",price:x.prix,photos:x.photos||[],category:"automobile",sub:x.type_vehicule||"",detail:[x.annee,x.kilometrage!=null?x.kilometrage.toLocaleString("fr-FR")+" km":null,x.carburant,x.boite,x.ville].filter(Boolean).join(" · "),created:x.created_at||"",brand:x.marque||"",fuel:x.carburant||"",gearbox:x.boite||"",year:x.annee,km:x.kilometrage}));
 const others:ProListing[]=(m.data??[]).map(x=>({id:x.id,href:"/annonces/"+x.id,title:x.titre||"Annonce",price:x.prix,photos:x.photos||[],category:publicCategory(x.categorie),sub:x.sous_categorie||"",detail:x.ville||"",created:x.created_at||""}));
 return {items:[...autos,...others].sort((a,b)=>(filters.sort==="price-asc"?(a.price??Infinity)-(b.price??Infinity):filters.sort==="price-desc"?(b.price??-Infinity)-(a.price??-Infinity):0)||b.created.localeCompare(a.created)||a.href.localeCompare(b.href)).slice(0,limit),count:a.error||m.error?null:(a.count??0)+(m.count??0),error:!!(a.error||m.error)};
}
