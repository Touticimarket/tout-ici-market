"use client";
import {ParcelFields} from "../../../components/ParcelDelivery";
import {emptyParcel,acceptsParcel,parcelError,readParcel} from "../../../lib/parcelDelivery";

import {vehicleColors} from "../../../lib/vehicleColors";
import ListingVideoInput,{readVideoDurationSeconds,FREE_VIDEO_SECONDS} from "../../../components/ListingVideoInput";
import TourInputs from "../../../components/TourInputs";
import {addTour,type TourInput} from "../../../lib/virtualTour";
import {optimizeListingPhoto} from "../../../lib/photoQuality";
import VehicleIdentityFields,{identityError,registerVehicleIdentity} from "../../../components/VehicleIdentityFields";
import VehicleExtraFields,{vehicleExtraPayload,validateExtra,type ExtraValues} from "../../../components/VehicleExtraFields";
import {sellerTypeFor} from "../../../lib/professionalProfile";

import {useParams} from "next/navigation";
import {useState} from "react";
import {useVehicleOptions,catalogueTypes} from "../../../lib/useVehicleOptions";
import VehicleCatalogueField from "../../../components/VehicleCatalogueField";
import {vehicleBrandSuggestions} from "../../../lib/vehicleBrandSuggestions";
import VehicleEquipmentPicker from "../../../components/VehicleEquipmentPicker";
import {readEquipment,vehicleEquipment} from "../../../lib/vehicleEquipment";
import {supabase} from "../../../lib/supabaseClient";
import {FranceLocation,OrderedPhotos,type Commune} from "../PhotosLocalisation";

type Choice={name:string;dbType:string};
type Field={name:string;label:string;placeholder?:string;options?:string[]};
type Config={title:string;description:string;choices:Choice[];extras:Field[];image:string};
const configs:Record<string,Config>={
 motos:{title:"Motos, scooters & quads",description:"Déposez votre moto, scooter, trois-roues ou quad.",image:"/auto-reel/motos.svg",
  choices:[{name:"Moto",dbType:"moto"},{name:"Scooter",dbType:"scooter"},{name:"Trois-roues",dbType:"moto"},{name:"Quad",dbType:"quad"}],
  extras:[{name:"cylindree",label:"Cylindrée (cm³)"},{name:"permis",label:"Permis nécessaire"},{name:"transmission",label:"Transmission"}]},
 caravaning:{title:"Caravaning & Camping-car",description:"Pour camping-cars, caravanes, cellules, vans et fourgons aménagés.",image:"/auto-reel/caravaning.svg",
  choices:[{name:"Camping-car",dbType:"camping-car"},{name:"Camping-car profilé",dbType:"camping-car"},{name:"Camping-car intégral",dbType:"camping-car"},{name:"Camping-car capucine",dbType:"camping-car"},{name:"Caravane",dbType:"caravane"},{name:"Caravane pliante",dbType:"caravane"},{name:"Cellule",dbType:"caravaning"},{name:"Van aménagé",dbType:"van"},{name:"Fourgon aménagé",dbType:"fourgon-amenage"},{name:"Minibus aménagé",dbType:"vans-amenages"}],
  extras:[{name:"longueur",label:"Longueur (m)"},{name:"couchages",label:"Nombre de couchages"},{name:"ptac",label:"PTAC (kg)"},{name:"etancheite",label:"Contrôle d’étanchéité"},{name:"homologation",label:"Homologation VASP"}]},
 "vans-amenages":{title:"Vans aménagés",description:"Vans, fourgons aménagés et minibus de loisirs.",image:"/auto-reel/vans-amenages.svg",
  choices:[{name:"Van aménagé",dbType:"van"},{name:"Fourgon aménagé",dbType:"fourgon-amenage"},{name:"Minibus aménagé",dbType:"vans-amenages"}],
  extras:[{name:"couchages",label:"Nombre de couchages"},{name:"longueur",label:"Longueur (m)"},{name:"homologation",label:"Homologation VASP"}]},
 utilitaires:{title:"Utilitaires",description:"Fourgonnettes, fourgons, pick-up et utilitaires.",image:"/auto-reel/utilitaires.svg",
  choices:[{name:"Fourgon",dbType:"utilitaire"},{name:"Fourgonnette",dbType:"utilitaire"},{name:"Pick-up",dbType:"utilitaire"},{name:"Camionnette",dbType:"utilitaire"},{name:"Benne",dbType:"utilitaire"},{name:"Châssis cabine",dbType:"utilitaire"},{name:"Autre utilitaire",dbType:"utilitaires"}],
  extras:[{name:"historique",label:"Historique accident",options:["Accidenté déclaré","Non accidenté déclaré"]},{name:"charge",label:"Charge utile (kg)"},{name:"volume",label:"Volume utile (m³)"},{name:"longueur",label:"Longueur (m)"},{name:"places",label:"Nombre de places"},{name:"tva",label:"TVA récupérable",options:["Oui","Non"]}]},
 camions:{title:"Camions",description:"Poids lourds, porteurs et tracteurs routiers.",image:"/auto-reel/camions.svg",
  choices:[{name:"Porteur",dbType:"camion"},{name:"Tracteur routier",dbType:"poids-lourd"},{name:"Camion benne",dbType:"camion"}],
  extras:[{name:"ptac",label:"PTAC (kg)"},{name:"essieux",label:"Nombre d’essieux"},{name:"charge",label:"Charge utile (kg)"}]},
 remorques:{title:"Remorques",description:"Remorques bagagères, plateaux et porte-véhicules.",image:"/auto-reel/remorques.svg",
  choices:["Bagagère","Plateau","Porte-voiture","Porte-moto","Porte-bateau","Benne","Fourgon fermé","Van à chevaux","Remorque frigorifique","Autre remorque"].map(name=>({name,dbType:"remorque"})),
  extras:[{name:"ptac",label:"PTAC (kg)"},{name:"charge",label:"Charge utile (kg)"},{name:"longueur",label:"Longueur utile (m)"},{name:"largeur",label:"Largeur utile (m)"},{name:"essieux",label:"Nombre d’essieux"},{name:"freinee",label:"Freinage",options:["Freinée","Non freinée"]},{name:"dimensions",label:"Dimensions utiles"}]},
 velos:{title:"Vélos",description:"Vélo de route, VTT, vélo électrique, urbain ou enfant.",image:"/auto-reel/velos.svg",
  choices:["Vélo de route","VTT","Vélo électrique","Vélo de ville","VTC","Gravel","Vélo enfant","Vélo pliant","BMX","Vélo cargo","Autre vélo"].map(name=>({name,dbType:name==="Vélo électrique"?"vae":"velo"})),
  extras:[{name:"taille",label:"Taille du cadre"},{name:"roues",label:"Taille des roues"},{name:"assistance",label:"Assistance électrique",options:["Oui","Non"]},{name:"suspension",label:"Suspension",options:["Rigide","Semi-rigide","Tout-suspendu"]},{name:"materiau",label:"Matériau",options:["Aluminium","Carbone","Acier","Titane","Autre"]},{name:"batterie",label:"Batterie et autonomie (si électrique)"}]},
 nautisme:{title:"Nautisme",description:"Bateaux à moteur, voiliers, semi-rigides et jet-skis.",image:"/auto-reel/nautisme.svg",
  choices:[{name:"Bateau à moteur",dbType:"bateau"},{name:"Voilier",dbType:"voilier"},{name:"Jet-ski",dbType:"jet-ski"},{name:"Semi-rigide",dbType:"nautisme"},{name:"Yacht",dbType:"nautisme"},{name:"Catamaran",dbType:"nautisme"},{name:"Remorque bateau",dbType:"nautisme"}],
  extras:[{name:"longueur",label:"Longueur (m)"},{name:"largeur",label:"Largeur (m)"},{name:"moteur",label:"Type de moteur",options:["Hors-bord","In-bord","Z-drive","Jet","Électrique","Voile","Sans moteur","Autre"]},{name:"heures",label:"Heures moteur"}]},
 "autres-vehicules":{title:"Autres véhicules",description:"Tracteurs, machines et véhicules spécifiques.",image:"/auto-reel/autres-vehicules.svg",
  choices:[{name:"Tracteur agricole",dbType:"tracteur"},{name:"Engin spécialisé",dbType:"engin"},{name:"Autre véhicule",dbType:"autres-vehicules"}],
  extras:[{name:"heures",label:"Heures d’utilisation"},{name:"usage",label:"Usage principal"}]},
 "pieces-accessoires":{title:"Pièces & accessoires auto",description:"Pièces détachées, accessoires automobiles et équipements.",image:"/equipements-hd/auto.webp",
  choices:[{name:"Pièce détachée",dbType:"pieces-accessoires"},{name:"Équipement auto",dbType:"equipement-auto"},{name:"Accessoire",dbType:"pieces-accessoires"}],
  extras:[{name:"compatibilite",label:"Véhicules compatibles"},{name:"reference",label:"Référence constructeur (OEM)"}]},
 "equipement-caravaning":{title:"Équipement caravaning",description:"Auvents, mobilier, panneaux solaires et équipement de camping.",image:"/equipements-hd/caravaning.webp",
  choices:[{name:"Équipement caravaning",dbType:"equipement-caravaning"}],
  extras:[{name:"compatibilite",label:"Modèle compatible"}]},
 "equipement-nautisme":{title:"Équipement nautisme",description:"Accessoires bateau, accastillage et équipements nautiques.",image:"/equipements-hd/nautisme.webp",
  choices:[{name:"Équipement nautique",dbType:"equipement-nautisme"}],
  extras:[{name:"compatibilite",label:"Compatibilité"}]},
 "equipement-velos":{title:"Équipements vélos",description:"Casques, pièces et accessoires pour vélos.",image:"/equipements-hd/velos.webp",
  choices:[{name:"Équipement vélo",dbType:"equipement-velos"}],
  extras:[{name:"compatibilite",label:"Compatibilité et taille"}]},
 "pneus-jantes":{title:"Pneus & Jantes",description:"Pneus auto, pneus moto, jantes et roues complètes.",image:"/equipements-hd/pneus.webp",
  choices:[{name:"Pneu",dbType:"pneus-jantes"},{name:"Jante",dbType:"pneus-jantes"},{name:"Roue complète",dbType:"pneus-jantes"}],
  extras:[{name:"dimensions",label:"Dimensions des pneus ou jantes"},{name:"entraxe",label:"Entraxe et déport"}]},
 "entretien-consommables":{title:"Entretien & consommables",description:"Huiles, filtres et produits d’entretien.",image:"/equipements-hd/entretien.webp",
  choices:[{name:"Produit d’entretien",dbType:"entretien-consommables"},{name:"Consommable",dbType:"entretien-consommables"}],
  extras:[{name:"reference",label:"Référence constructeur (OEM)"}]},
 "services-mecaniques":{title:"Services de réparation mécanique",description:"Prestations et services d'entretien ou réparation de véhicules.",image:"/equipements-hd/services.webp",
  choices:[{name:"Réparation",dbType:"services-mecaniques"},{name:"Entretien",dbType:"services-mecaniques"},{name:"Diagnostic",dbType:"services-mecaniques"}],
  extras:[{name:"service",label:"Prestation détaillée"},{name:"zone",label:"Zone d’intervention"}]}
};
const stepLabels=["Type et caractéristiques","Équipements & détails","Photos et vidéo","Description et prix","Localisation","Récapitulatif","Publication"];
export default function DeposerVehiculeSpecialise(){
 const params=useParams();const rawSlug=typeof params.type==="string"?params.type:"";const slug=rawSlug==="vans-amenages"?"caravaning":rawSlug;
 const config=configs[slug];
 const [parcel,setParcel]=useState(emptyParcel);
 const [stage,setStage]=useState(0);
 const [subtype,setSubtype]=useState("");
 const [f,setF]=useState<Record<string,string>>({});
 const [chassis,setChassis]=useState("");
 const [immatriculation,setImmatriculation]=useState("");
 const [extraValues,setExtraValues]=useState<ExtraValues>({});
 const extraField=(k:string,v:string)=>setExtraValues(old=>({...old,[k]:v}));
 const catalogue=useVehicleOptions(slug,f.marque||"",f.modele||"",f.finition||"");
 const hasCatalogue=Object.prototype.hasOwnProperty.call(catalogueTypes,slug);
 const [location,setLocation]=useState<Commune|null>(null);
 const [photos,setPhotos]=useState<File[]>([]);
 const [video,setVideo]=useState<File|null>(null);
 const [tourInputs,setTourInputs]=useState<TourInput[]>([]);
 const [extras,setExtras]=useState<Record<string,string>>({});
 const [confirm,setConfirm]=useState(false);
 const [sending,setSending]=useState(false);
 const [notice,setNotice]=useState("");
 const field=(key:string,value:string)=>setF(o=>({...o,[key]:value}));
 if(!config)return <main style={{padding:30}}><h1>Catégorie de dépôt indisponible</h1><a href="/automobile/deposer">Choisir une catégorie</a></main>;
 const selected=config.choices.find(c=>c.name===subtype)||config.choices[0];
 const eligible=acceptsParcel("automobile",selected.dbType);
 const isEquipment=["pieces-accessoires","equipement-caravaning","equipement-nautisme","equipement-velos","pneus-jantes","entretien-consommables","services-mecaniques"].includes(slug);
 const next=()=>{setNotice("");if(stage===0&&(!subtype||!f.marque?.trim()||!f.modele?.trim())){setNotice("Renseignez le type, la marque et le modèle ou la référence.");return;}if(stage===3&&eligible&&parcelError(parcel)){setNotice(parcelError(parcel));return;}if(stage===3&&(!f.prix||Number(f.prix)<0||!f.description?.trim())){setNotice("Indiquez un prix et une description.");return;}if(stage===4&&!location){setNotice("Sélectionnez une commune française.");return;}setStage(o=>Math.min(o+1,6));window.scrollTo({top:0,behavior:"smooth"});};
 const previous=()=>{setNotice("");setStage(o=>Math.max(o-1,0));window.scrollTo({top:0,behavior:"smooth"});};
 async function publish(){
  if(eligible&&parcelError(parcel)){setNotice(parcelError(parcel));setStage(3);return;}
  if(!subtype||!f.marque?.trim()||!f.modele?.trim()){setNotice("Choisissez le type et renseignez la marque et le modèle.");return;}
  if(!f.description?.trim()||!f.prix||Number(f.prix)<0){setNotice("Une description et un prix valide sont obligatoires.");return;}
  if(f.annee&&(Number(f.annee)<1900||Number(f.annee)>new Date().getFullYear()+1)){setNotice("Vérifiez l'année indiquée.");return;}
  if(f.km&&Number(f.km)<0){setNotice("Le kilométrage ne peut pas être négatif.");return;}
  if(!confirm){setNotice("Confirmez l’exactitude des informations avant publication.");return;}
  if(!location){setNotice("La localisation est obligatoire.");return;}
  if(video){try{if(await readVideoDurationSeconds(video)>FREE_VIDEO_SECONDS){setStage(2);setNotice("La vidéo gratuite doit durer "+FREE_VIDEO_SECONDS+" secondes maximum.");return;}}catch{setStage(2);setNotice("Impossible de vérifier la durée de la vidéo. Choisissez un autre fichier.");return;}}
  const {data:{user}}=await supabase.auth.getUser();
  if(!user){setNotice("Connectez-vous à votre compte pour publier cette annonce.");return;}
  const identification=(!isEquipment?identityError(immatriculation,chassis):"")||validateExtra(extraValues);if(identification){setNotice(identification);setStage(0);return;}
  if(sending)return;setSending(true);setNotice("");
  try{
   const payload=vehicleExtraPayload(extraValues);
   const extraDescription=[["Type de véhicule",subtype],["Motorisation",f.motorisation||""],...Object.entries(extras)].filter(([,v])=>v.trim()).map(([key,value])=>key+" : "+value).join("\n");
   const {data:draft,error}=await supabase.from("annonces_auto").insert({
    user_id:user.id,statut:"brouillon",type_vehicule:selected.dbType,
    ...payload,details_complementaires:{...payload.details_complementaires,...(eligible&&readParcel(parcel)?{livraison_colis:parcel}:{})},type_vendeur:await sellerTypeFor(user.id),
    marque:f.marque.trim(),modele:f.modele.trim(),finition:f.finition||null,
    titre:f.titre?.trim()||[f.marque,f.modele,f.annee].filter(Boolean).join(" "),
    annee:f.annee?Number(f.annee):null,kilometrage:f.km?Number(f.km):null,
    puissance_ch:f.puissance?Number(f.puissance):null,carburant:f.energie||null,
    boite:f.boite||null,prix:Number(f.prix),
    ville:location.nom,code_postal:location.codePostal,code_insee:location.code,
    departement:location.departement,latitude:location.latitude,longitude:location.longitude,
    description:[f.description,extraDescription].filter(Boolean).join("\n\n"),
    options:(f.options||"").split(",").map(v=>v.trim()).filter(Boolean),
    ...(slug==="utilitaires"&&extras["Historique accident"]?{non_accidente:extras["Historique accident"]==="Non accidenté déclaré"}:{}),
    etat_vehicule:f.etat||"Occasion",couleur:f.couleur||null,
    email_contact:f.email||null,telephone_contact:f.telephone||null,
    mia_verifie:false
   }).select("id").single();
   if(error||!draft)throw new Error(error?.message||"Création du brouillon impossible");
   if(!isEquipment)await registerVehicleIdentity(draft.id,immatriculation,chassis);
   const uploaded:string[]=[];
   for(let i=0;i<photos.length;i++){
    const file=await optimizeListingPhoto(photos[i]);
    const ext=file.name.split(".").pop()?.toLowerCase()||"jpg";
    const key=user.id+"/"+draft.id+"/"+String(i+1).padStart(2,"0")+"-"+crypto.randomUUID()+"."+ext;
    const {error:upErr}=await supabase.storage.from("annonces-auto").upload(key,file,{contentType:file.type,upsert:false});
    if(upErr)throw new Error("Annonce enregistrée en brouillon, mais photo non envoyée : "+upErr.message);
    uploaded.push(supabase.storage.from("annonces-auto").getPublicUrl(key).data.publicUrl);
   }
   let videoUrl:string|null=null;
   if(video){
    const ext=video.name.split(".").pop()?.toLowerCase()||"mp4";
    const key=user.id+"/"+draft.id+"/video-"+crypto.randomUUID()+"."+ext;
    const {error:upErr}=await supabase.storage.from("annonces-auto-videos").upload(key,video,{contentType:video.type,upsert:false});
    if(upErr)throw new Error("Annonce enregistrée en brouillon, mais vidéo non envoyée : "+upErr.message);
    videoUrl=supabase.storage.from("annonces-auto-videos").getPublicUrl(key).data.publicUrl;
   }
   if(tourInputs.length){await addTour("auto",draft.id,tourInputs)}
   const {error:pubErr}=await supabase.from("annonces_auto").update({photos:uploaded,video_url:videoUrl,statut:"publiee"}).eq("id",draft.id).eq("user_id",user.id);
   if(pubErr)throw new Error("Annonce en brouillon : "+pubErr.message);
   setNotice("Annonce publiée avec succès ! Consultez-la dans votre compte.");
  }catch(e){setNotice(e instanceof Error?e.message:"La publication a échoué.");}
  finally{setSending(false);}
 }
 const renderField=(id:string,label:string,placeholder="",type="text")=><label key={id}>{label}<input type={type} value={f[id]||""} placeholder={placeholder} onChange={e=>field(id,e.target.value)}/></label>;
 return <main className="depot-vehicule-type">
 <style>{`
  .depot-vehicule-type{font-family:Arial,sans-serif;color:#08275e;background:#f5f8fe;padding:10px clamp(12px,2vw,30px) 45px;min-height:90vh}
  .depot-vehicule-type *{box-sizing:border-box}
  .depot-vehicule-type .back{color:#0b4c99;font-weight:850;text-decoration:none;font-size:14px}
  .depot-vehicule-type .top{margin:12px 0 15px;background:linear-gradient(112deg,#073d89,#061e59);padding:19px 23px;border-radius:17px;color:#fff;display:flex;align-items:center;gap:18px}
  .depot-vehicule-type .top img{width:146px;height:91px;object-fit:cover;border-radius:12px;background:#e6f1ff}
  .depot-vehicule-type .top h1{font-size:clamp(24px,2.2vw,36px);margin:0 0 6px}
  .depot-vehicule-type .top p{font-size:15px;margin:0;line-height:1.4}
  .depot-vehicule-type .steps{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;margin:13px 0 17px}
  .depot-vehicule-type .steps button{padding:12px 5px;background:white;color:#0b306b;border:1px solid #d7e4f5;border-radius:9px;font-size:12px;line-height:1.3;font-weight:800;cursor:pointer}
  .depot-vehicule-type .steps button.active{background:#ffdb00;border-color:#ffdb00;color:#081e4a}
  .depot-vehicule-type .panel{background:#fff;border:1px solid #dce5f2;border-radius:17px;padding:clamp(18px,2.4vw,30px);max-width:1060px;margin:0 auto;box-shadow:0 3px 17px #0e326515}
  .depot-vehicule-type .panel h2{font-size:clamp(21px,1.75vw,28px);margin:0 0 19px}
  .depot-vehicule-type .fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px}
  .depot-vehicule-type label{display:flex;flex-direction:column;gap:7px;color:#0b2d66;font-weight:800;font-size:14px}
  .depot-vehicule-type input,.depot-vehicule-type select,.depot-vehicule-type textarea{width:100%;border:1px solid #bacde5;border-radius:10px;padding:13px;font-family:inherit;font-size:15px;background:#fff;color:#0a2456}
  .depot-vehicule-type textarea{min-height:155px;resize:vertical}
  .depot-vehicule-type .row{display:flex;justify-content:space-between;gap:12px;margin-top:22px}
  .depot-vehicule-type button.navigation,.depot-vehicule-type button.publish{border:0;border-radius:11px;background:#ffdb00;color:#061e48;padding:13px 23px;font-size:16px;font-weight:900;cursor:pointer}
  .depot-vehicule-type button.navigation.secondary{background:#e7eef9}
  .depot-vehicule-type button:disabled{opacity:.48;cursor:not-allowed}
  .depot-vehicule-type .notice{padding:12px;border-radius:9px;margin-top:14px;background:#fff2c6;font-weight:750}
  .depot-vehicule-type .recap{display:grid;grid-template-columns:160px 1fr;gap:9px;font-size:15px}
  .depot-vehicule-type .recap b{color:#0a3975}
  @media(max-width:780px){.depot-vehicule-type .steps{display:flex;overflow-x:auto}.depot-vehicule-type .steps button{flex:0 0 112px}.depot-vehicule-type .fields{grid-template-columns:1fr}.depot-vehicule-type .top img{width:100px;height:75px}.depot-vehicule-type .recap{grid-template-columns:1fr}}
   .depot-vehicule-type .top.top-equipment{flex-direction:column;align-items:stretch}
  .depot-vehicule-type .top.top-equipment img{width:100%;height:auto;aspect-ratio:2048/682;object-fit:contain;border-radius:10px}
 
 .depot-vehicule-type .steps button{background:#ffdb00!important;border-color:#e6bf00!important;color:#082b60!important;font-size:16px;min-height:48px}
 .depot-vehicule-type .steps button.active{background:#082b60!important;color:#ffdb00!important;border-color:#082b60!important}
 .depot-vehicule-type .panel h2,.depot-vehicule-type .panel h3{background:#082b60!important;color:#ffdb00!important;padding:14px 18px;border-radius:10px;font-weight:900;line-height:1.25}
 .depot-vehicule-type .panel h3{font-size:21px}
 .depot-vehicule-type .listing-video-heading{display:flex;flex-wrap:wrap;gap:14px;align-items:center;margin-top:15px}
 .depot-vehicule-type .listing-video-heading label{flex:1 1 240px;min-width:0}
 .depot-vehicule-type .listing-video-option{background:#ffdb00;color:#082b60;padding:14px;border-radius:12px;text-align:center;flex:1 1 220px}
 .depot-vehicule-type .listing-video-option strong{display:block;font-size:23px}
 @media(max-width:600px){.depot-vehicule-type .panel h2,.depot-vehicule-type .panel h3{padding:10px 12px}}
`}</style>
 <a className="back" href="/automobile/deposer">← Choisir un autre type de véhicule</a>
 <header className={"top"+(config.image.startsWith("/equipements-hd/")?" top-equipment":"")}><img src={config.image} alt=""/><div><h1>Déposer une annonce — {config.title}</h1><p>{config.description} • Dépôt guidé en 7 étapes, sans publicité.</p></div></header>
 <div style={{background:"#082b60",color:"#ffdb00",borderRadius:12,padding:"13px 18px",margin:"12px 0",textAlign:"center",fontSize:"clamp(17px,2vw,24px)",fontWeight:900}}>VOTRE VIDÉO OFFERTE* — 30 s gratuites · options à venir : 1 min / 1 € · 2 min / 2 €</div>
<nav className="steps" aria-label="Étapes du dépôt">{stepLabels.map((name,i)=><button key={name} type="button" className={i===stage?"active":""} onClick={()=>{setStage(i);setNotice("");}}>{i+1}. {name}</button>)}</nav>
 <section className="panel">
 {stage===0&&<><h2>1. Quel véhicule ou équipement proposez-vous ?</h2>{!isEquipment&&<><VehicleIdentityFields plate={immatriculation} chassis={chassis} onPlate={setImmatriculation} onChassis={setChassis} serial={["velos","nautisme","remorques"].includes(slug)}/><VehicleExtraFields value={extraValues} onChange={extraField}/></>}<div className="fields">
 <label>Type de {isEquipment?"produit ou service":"véhicule"}<select value={subtype} onChange={e=>setSubtype(e.target.value)}><option value="">Choisir une sous-catégorie</option>{config.choices.map(c=><option key={c.name}>{c.name}</option>)}</select></label>
 {hasCatalogue?<><label>Marque<VehicleCatalogueField searchable options={[...new Set([...catalogue.marque,...(vehicleBrandSuggestions[slug]??[])])]} value={f.marque||""} placeholder="Choisir la marque" onChange={v=>setF(old=>({...old,marque:v,modele:"",finition:"",motorisation:""}))}/></label><label>Modèle<VehicleCatalogueField key={f.marque} options={catalogue.modele} value={f.modele||""} placeholder="Choisir le modèle" disabled={!f.marque} onChange={v=>setF(old=>({...old,modele:v,finition:"",motorisation:""}))}/></label><label>Version / finition (facultatif)<VehicleCatalogueField key={(f.marque||"")+":"+(f.modele||"")} options={catalogue.finition} value={f.finition||""} placeholder="Choisir la version" disabled={!f.modele} onChange={v=>setF(old=>({...old,finition:v,motorisation:""}))}/></label>{slug!=="remorques"&&<label>Motorisation (facultatif)<VehicleCatalogueField key={(f.modele||"")+":"+(f.finition||"")} options={catalogue.motorisation} value={f.motorisation||""} placeholder="Choisir la motorisation" disabled={!f.modele} onChange={v=>field("motorisation",v)}/></label>}{catalogue.error&&<p role="status">{catalogue.error}</p>}</>:<><label>{isEquipment?"Marque ou fabricant":"Marque"}<VehicleCatalogueField searchable options={vehicleBrandSuggestions[slug]??[]} value={f.marque||""} placeholder="Choisir la marque" onChange={v=>setF(old=>({...old,marque:v}))}/></label>{renderField("modele",isEquipment?"Modèle ou référence":"Modèle","Saisir le modèle")}{renderField("finition","Version / finition (facultatif)")}</>}
 {renderField("annee","Année","","number")}
 {renderField("km",isEquipment?"Utilisation (si applicable)":"Kilométrage (km)","","number")}
 </div></>}
 {stage===1&&<><h2>2. Caractéristiques spécifiques</h2><div className="fields">
 {(isEquipment && slug!=="services-mecaniques" && !config.extras.some(field=>field.name==="reference") ? [...config.extras,{name:"reference",label:"Référence constructeur (OEM)"} as Field] : config.extras).map(e=><label key={e.name}>{e.label}{e.options?<select value={extras[e.label]||""} onChange={ev=>setExtras(o=>({...o,[e.label]:ev.target.value}))}><option value="">Non renseigné</option>{e.options.map(o=><option key={o}>{o}</option>)}</select>:<input value={extras[e.label]||""} onChange={ev=>setExtras(o=>({...o,[e.label]:ev.target.value}))} placeholder={e.placeholder||e.label}/>}</label>)}
 <label>Énergie / carburant<select value={f.energie||""} onChange={e=>field("energie",e.target.value)}><option value="">Non renseigné</option>{["Essence","Diesel","Hybride","Électrique","GPL","Autre","Sans objet"].map(x=><option key={x}>{x}</option>)}</select></label>
 <label>Boîte / transmission<select value={f.boite||""} onChange={e=>field("boite",e.target.value)}><option value="">Non renseignée</option>{["Manuelle","Automatique","Autre","Sans objet"].map(x=><option key={x}>{x}</option>)}</select></label>
 {renderField("puissance","Puissance (ch, si applicable)","","number")}
 <label>Couleur<select value={f.couleur||""} onChange={e=>field("couleur",e.target.value)}><option value="">Non renseignée</option>{vehicleColors.map(color=><option key={color}>{color}</option>)}</select></label>
 <label>État<select value={f.etat||"Occasion"} onChange={e=>field("etat",e.target.value)}>{["0 km","Neuf","Occasion","Reconditionné","À réparer","Non roulant","Pour pièces"].map(x=><option key={x}>{x}</option>)}</select></label>
 {vehicleEquipment(slug).length>0&&<div style={{gridColumn:"1 / -1"}}><h3>Équipements et options</h3><VehicleEquipmentPicker slug={slug} selected={readEquipment(f.options)} onChange={v=>field("options",v.join(", "))}/></div>}
 {renderField("options","Équipements sélectionnés ou supplémentaires (séparés par des virgules)","Ex. ABS, attelage, GPS")}
 </div></>}
 {stage===2&&<><h2>3. Photos et vidéo</h2><p>Jusqu'à 20 photos : vous pouvez les réorganiser avant la publication.</p><OrderedPhotos files={photos} onChange={setPhotos}/><TourInputs value={tourInputs} onChange={setTourInputs}/><ListingVideoInput file={video} onChange={setVideo} maxMb={200} maxDurationSeconds={FREE_VIDEO_SECONDS} showMinuteOption/></>}
 {stage===3&&eligible&&<ParcelFields value={parcel} onChange={setParcel}/>}
 {stage===3&&<><h2>4. Décrivez votre annonce</h2><div className="fields">{renderField("titre","Titre de l’annonce",config.title+" — marque et modèle")}{renderField("prix","Prix demandé (€)","","number")}</div><label style={{marginTop:16}}>Description<textarea value={f.description||""} placeholder="État, historique, équipements, précisions sur la vente..." onChange={e=>field("description",e.target.value)}/></label></>}
 {stage===4&&<><h2>5. Localisation et coordonnées</h2><p>Choisissez une commune française dans la liste.</p><FranceLocation selected={location} onChange={setLocation}/><div className="fields" style={{marginTop:18}}>{renderField("email","E-mail de contact","","email")}{renderField("telephone","Téléphone de contact","","tel")}</div></>}
 {stage===5&&<><h2>6. Récapitulatif</h2><div className="recap"><b>Catégorie</b><span>{config.title}</span><b>Type</b><span>{subtype||"À préciser"}</span><b>Marque / modèle</b><span>{f.marque} {f.modele}</span><b>Année / km</b><span>{f.annee||"—"} / {f.km||"—"}</span><b>Prix</b><span>{f.prix||"—"} €</span><b>Commune</b><span>{location?.nom||"—"}</span><b>Photos</b><span>{photos.length}</span><b>Description</b><span>{f.description||"—"}</span></div><p>Vous pouvez revenir aux étapes précédentes pour apporter des corrections.</p></>}
 {stage===6&&<><h2>7. Publier votre annonce</h2><p>Dernière vérification avant de rendre votre annonce visible sur TOUT ICI ANNONCES.</p><label style={{display:"flex",flexDirection:"row",alignItems:"center",gap:9}}><input type="checkbox" style={{width:18,height:18}} checked={confirm} onChange={e=>setConfirm(e.target.checked)}/> Je confirme que les informations sont exactes et que je suis autorisé à publier cette annonce.</label><button type="button" className="publish" style={{marginTop:20}} disabled={sending} onClick={publish}>{sending?"Publication en cours…":"Publier mon annonce"}</button></>}
 {notice&&<div className="notice" role="status">{notice}</div>}
 <div className="row"><button className="navigation secondary" type="button" disabled={stage===0} onClick={previous}>← Précédent</button>{stage<6&&<button className="navigation" type="button" onClick={next}>Continuer →</button>}</div>
 </section>
 </main>;
}
