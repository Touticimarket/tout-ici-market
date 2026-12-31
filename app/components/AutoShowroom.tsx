import ProfessionalShowcase,{type ReferenceShowcase} from "./ProfessionalShowcase";
import {showroomDetails, showroomIndexHref, showrooms} from "../lib/showrooms";
import {specimenHref} from "../lib/autoSpecimens";
import {specimenPhotos} from "../lib/specimenPhotos";
import {demoProfile} from "../lib/proShowcaseDemo";

export default function AutoShowroom({showroom,branch}:{showroom:(typeof showrooms)[number];branch?:{shop:string;city:string}}){
 const {contact,records}=showroomDetails(showroom);
 const list=branch?records.filter(r=>r.shop===branch.shop&&r.city===branch.city):records;
 const contextualContact=!branch||contact.name===branch.shop?contact:null;
 const shops=[...new Map(records.map(r=>[`${r.shop}|${r.city}`,r])).values()];
 const reference:ReferenceShowcase={
  profile:{...demoProfile("automobile"),user_id:"reference-"+showroom.slug,nom_entreprise:branch?.shop??showroom.title,type_pro:"Concession automobile",adresse:contextualContact?.address??null,ville:branch?.city??null,pays:"France",telephone_public:contextualContact?.dial??contextualContact?.phone??null,horaires:contextualContact?.hours??null,site_web:contextualContact?.source??showroom.website,photos_showroom:[],description:contextualContact?`Établissement présenté : ${contextualContact.name}. Retrouvez les références du catalogue ci-dessous. Coordonnées et disponibilité à vérifier auprès du vendeur.`:"Références du catalogue de cette concession. Adresse et coordonnées exactes à confirmer auprès du vendeur.",marques_distribuees:null,langues_parlees:null},
  cover:contextualContact?`/vitrines-auto/${showroom.slug}.webp`:undefined,
  listings:list.map(r=>{const p=specimenPhotos(r.id);return {id:r.id,href:specimenHref(r.id),title:r.title,category:"automobile",sub:"Voitures",price:r.price,photos:p.photos.slice(0,3),detail:[r.annee,r.kilometrage!=null?r.kilometrage.toLocaleString("fr-FR")+" km":null,r.carburant,r.boite,r.shop,r.city].filter(Boolean).join(" · "),created:"",brand:r.marque??"",fuel:r.carburant??"",gearbox:r.boite??"",year:r.annee,km:r.kilometrage,city:r.city,dealer:r.shop,photoLabel:p.specimen?"Photo spécimen":"Photo du vendeur"}}),
  network:!branch&&!showroom.dealership?shops.map(r=>({name:r.shop,city:r.city,href:`${showroomIndexHref}/${showroom.slug}?${new URLSearchParams({concession:r.shop,ville:r.city})}` })):undefined,
  notice:"Vitrine de démonstration indépendante · Prix et disponibilités à vérifier auprès des vendeurs."
 };
 return <ProfessionalShowcase reference={reference}/>;
}
