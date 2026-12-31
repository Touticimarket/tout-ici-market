import ProfessionalShowcase,{type ReferenceShowcase} from "../../../../components/ProfessionalShowcase";
import {demoProfile} from "../../../../lib/proShowcaseDemo";
import {notFound} from "next/navigation";
import {rows,agencies,agencySlug,agencySites,gallery} from "../../../../lib/immoReferences";
export const metadata={title:"Vitrine immobilière — démonstration",robots:{index:false,follow:false}};
export const dynamic="force-dynamic";
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const name=agencies.find(a=>agencySlug(a)===slug);if(!name)notFound();
 const items=rows.map((r,i)=>({...r,i})).filter(r=>r.agency===name);
 const cities=[...new Set(items.map(r=>r.city))];
 const reference:ReferenceShowcase={
 profile:{...demoProfile("immobilier"),user_id:"reference-immo-"+slug,nom_entreprise:name,type_pro:"Agence immobilière",adresse:null,ville:null,pays:"France",telephone_public:null,horaires:null,site_web:agencySites[name]??null,logo_url:name==="TOPIMMO"?"https://www.topimmo.fr/wp-content/uploads/2021/08/Topimmo-Nouveau-logo-Carre%CC%81.png":null,photos_showroom:[],description:"Secteurs des références : "+cities.join(", ")+". Adresse, horaires et coordonnées exactes à confirmer sur le site officiel de l’agence.",marques_distribuees:null,langues_parlees:null},
 cover:"/immobilier/bandeau-panorama-1500x320.avif",
 listings:items.map(r=>({id:"immo-"+r.i,href:"/immobilier/specimens/references?bien="+r.i,title:r.title,category:"immobilier",sub:r.title.startsWith("Maison")?"Maison":"Appartement",price:r.price,photos:gallery(r.i).slice(0,1),detail:[r.city,r.area+" m²",r.rooms?r.rooms+" pièces":null].filter(Boolean).join(" · "),created:"",photoLabel:"Photo d’illustration",city:r.city})),
 notice:"Vitrine immobilière de démonstration non officielle · photos d’illustration, aucun mandat ni affiliation."
 };
 return <ProfessionalShowcase reference={reference}/>;
}
