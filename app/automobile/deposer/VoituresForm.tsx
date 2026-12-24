"use client";
import {vehicleColors} from "../../lib/vehicleColors";
import ListingVideoInput,{readVideoDurationSeconds} from "../../components/ListingVideoInput";
import TourInputs from "../../components/TourInputs";
import {addTour,type TourInput} from "../../lib/virtualTour";
import {optimizeListingPhoto} from "../../lib/photoQuality";
import VehicleIdentityFields,{identityError,registerVehicleIdentity} from "../../components/VehicleIdentityFields";
import VehicleExtraFields,{vehicleExtraPayload,validateExtra,type ExtraValues} from "../../components/VehicleExtraFields";
import {sellerTypeFor} from "../../lib/professionalProfile";


import { useEffect, useRef, useState } from "react";
import BrandAutocomplete from "../../components/BrandAutocomplete";
import VehicleEquipmentPicker from "../../components/VehicleEquipmentPicker";
import {loadVehicleCatalogue} from "../../lib/vehicleCatalogue";
import { supabase } from "../../lib/supabaseClient";
import {FranceLocation, OrderedPhotos, type Commune} from "./PhotosLocalisation";

const FREE_VIDEO_SECONDS=20;
type Item = { id: string; nom: string };

const carCharacteristicsOptions=["Cuir","Semi-cuir","Alcantara","Climatisation","Clim auto","Clim bizone","Clim quatre zones","Transmission intégrale"];
function characteristicEquipment(v:ExtraValues){
 const result:string[]=[];
 if(v.sellerie==="Cuir"||v.sellerie==="Cuir et Alcantara")result.push("Cuir");
 if(v.sellerie==="Semi-cuir (mixte)")result.push("Semi-cuir");
 if(v.sellerie==="Alcantara"||v.sellerie==="Cuir et Alcantara")result.push("Alcantara");
 if(v.climatisation&&v.climatisation!=="Sans climatisation"){
  result.push("Climatisation");
  if(v.climatisation.startsWith("Automatique"))result.push("Clim auto");
  if(v.climatisation==="Automatique bizone")result.push("Clim bizone");
  if(v.climatisation==="Automatique quatre zones")result.push("Clim quatre zones");
 }
 if(v.transmission==="Transmission intégrale (4x4 / AWD)")result.push("Transmission intégrale");
 return result;
}

export default function DeposerAutoPage() {
  const [marques, setMarques] = useState<Item[]>([]);
  const [modeles, setModeles] = useState<Item[]>([]);
  const [finitions, setFinitions] = useState<Item[]>([]);
  const [motorisations, setMotorisations] = useState<any[]>([]);
  const [finitionLibre,setFinitionLibre]=useState(false);
  const [motorisationLibre,setMotorisationLibre]=useState(false);
  const brandLoadRef=useRef(0);
  const modelLoadRef=useRef(0);
  const [options, setOptions] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [immatriculation, setImmatriculation] = useState("");
 const [chassis,setChassis]=useState("");
 const [extraValues,setExtraValues]=useState<ExtraValues>({});
 const extraField=(k:string,v:string)=>setExtraValues(old=>({...old,[k]:v}));
  const [immatMessage, setImmatMessage] = useState("");
  const [photos, setPhotos] = useState<File[]>([]);
  const [localisation, setLocalisation] = useState<Commune|null>(null);
  const [publicationEnCours,setPublicationEnCours] = useState(false);
  const [video,setVideo]=useState<File|null>(null);
 const [tourInputs,setTourInputs]=useState<TourInput[]>([]);
  const [titre,setTitre]=useState("");
  const [etat,setEtat]=useState("Occasion");
  const [garantieMois,setGarantieMois]=useState("");
  const [tva,setTva]=useState("non");
  const [carnet,setCarnet]=useState(false);
  const [factures,setFactures]=useState(false);
  const [ct,setCt]=useState(false);
  const [telephone,setTelephone]=useState("");
  const [email,setEmail]=useState("");
  const [confirm,setConfirm]=useState(false);
  const [etape,setEtape]=useState(1);
  const etapes=["Véhicule","Équipements & options","Photos & vidéo gratuite","Description","Localisation & coordonnées","Récapitulatif","Publication"];
  const aller=(n:number)=>{setEtape(n);document.getElementById("etape-"+n)?.scrollIntoView({behavior:"smooth",block:"start"});};

  const [form, setForm] = useState({
    marqueId: "",
    marque: "",
    modeleId: "",
    modele: "",
    finitionId: "",
    finition: "",
    motorisation: "",
    annee: "",
    kilometrage: "",
    carburant: "",
    boite: "",
    puissance_ch: "",
    prix: "",
    ville: "",
    departement: "",
    description: "",
    couleur: "",
    nombre_portes: "",
    nombre_places: "",
    carrosserie: "",
  });

  useEffect(() => {
    let mounted=true;
    loadVehicleCatalogue("auto","marque").then(data=>{
      if(mounted)setMarques(data);
    }).catch(()=>{
      if(mounted)setMessage("Impossible de charger les marques depuis la base automobile.");
    });
    return ()=>{mounted=false;};
  }, []);

  async function choisirMarque(id:string) {
    const request=++brandLoadRef.current;
    modelLoadRef.current++;
    const marque=marques.find(item=>item.id===id);
    setForm(prev=>({...prev,marqueId:id,marque:marque?.nom||"",modeleId:"",modele:"",finitionId:"",finition:"",motorisation:""}));
    setModeles([]);setFinitions([]);setMotorisations([]);
    if(!id)return;
    try{
      const data=await loadVehicleCatalogue("auto","modele",id);
      if(brandLoadRef.current===request)setModeles(data);
    }catch{
      if(brandLoadRef.current===request)setMessage("Impossible de charger les modèles de cette marque.");
    }
  }

  async function choisirModele(id:string) {
    const request=++modelLoadRef.current;
    const modele=modeles.find(item=>item.id===id);
    setForm(prev=>({...prev,modeleId:id,modele:modele?.nom||"",finitionId:"",finition:"",motorisation:""}));
    setFinitions([]);setMotorisations([]);
    if(!id)return;
    try{
      const data=await loadVehicleCatalogue("auto","finition",id);
      if(modelLoadRef.current===request)setFinitions(data);
    }catch{
      if(modelLoadRef.current===request)setMessage("Impossible de charger les finitions de ce modèle.");
    }
  }

  async function choisirFinition(id:string) {
    const finition=finitions.find(item=>item.id===id);
    setForm(prev=>({...prev,finitionId:id,finition:finition?.nom||"",motorisation:""}));
    setMotorisations([]);
    if(!id)return;
    const {data,error}=await supabase.from("motorisations_auto").select("*").eq("finition_id",id).order("nom");
    if(error){setMessage("Impossible de charger les motorisations.");return;}
    setMotorisations(data||[]);
  }

  function toggleOption(option: string) {
    setOptions((prev) =>
      prev.includes(option) ? prev.filter((o) => o !== option) : [...prev, option]
    );
  }

  async function publier() {
    setMessage("");
    if(!form.marqueId || !form.modeleId || !form.annee || !form.kilometrage || !form.prix || !localisation){
      setMessage("Complétez la marque, le modèle, l’année, le kilométrage, le prix et choisissez une commune française.");
      return;
    }
    if(Number(form.annee)<1900 || Number(form.annee)>new Date().getFullYear()+1 || Number(form.kilometrage)<0 || Number(form.prix)<=0){
      setMessage("Vérifiez l’année, le kilométrage et le prix indiqués.");
      return;
    }
    const identification=identityError(immatriculation,chassis)||validateExtra({...extraValues,tva_recuperable:tva});if(identification){setMessage(identification);aller(1);return;}
    if(!confirm){setMessage("Confirmez les informations et les conditions avant publication.");aller(7);return;}
    if(video){try{if(await readVideoDurationSeconds(video)>FREE_VIDEO_SECONDS){setMessage("La vidéo gratuite doit durer "+FREE_VIDEO_SECONDS+" secondes maximum.");aller(3);return;}}catch{setMessage("Impossible de vérifier la durée de la vidéo. Choisissez un autre fichier.");aller(3);return;}}
    const { data: userData } = await supabase.auth.getUser();

    if (!userData.user) {
      setMessage("Connectez-vous pour publier une annonce.");
      return;
    }

    setPublicationEnCours(true);
    let sellerType:string;try{sellerType=await sellerTypeFor(userData.user.id)}catch(e){setMessage(e instanceof Error?e.message:"Profil indisponible");setPublicationEnCours(false);return;}
    const { data: draft, error: draftError } = await supabase.from("annonces_auto").insert({
      user_id: userData.user.id,
      marque: form.marque,
      modele: form.modele,
      finition: form.finition,
      version_text: form.motorisation,
      annee: Number(form.annee),
      kilometrage: Number(form.kilometrage),
      carburant: form.carburant,
      boite: form.boite,
      puissance_ch: Number(form.puissance_ch || 0),
      prix: Number(form.prix),
      ville: localisation!.nom,
      departement: localisation!.departement,
      code_postal: localisation!.codePostal,
      code_insee: localisation!.code,
      latitude: localisation!.latitude,
      longitude: localisation!.longitude,
      description: form.description,
      titre: titre.trim() || [form.marque,form.modele,form.annee].filter(Boolean).join(" "),
      etat_vehicule:etat,
      garantie_duree_mois:garantieMois?Number(garantieMois):null,
      garantie:!!garantieMois,
      ...vehicleExtraPayload({...extraValues,tva_recuperable:tva}),
      type_vendeur:sellerType,
      carnet_entretien:carnet,
      factures_entretien:factures,
      controle_technique_ok:ct,
      email_contact:email||null,
      telephone_contact:telephone||null,
      couleur: form.couleur || null,
      nombre_portes: form.nombre_portes ? Number(form.nombre_portes) : null,
      nombre_places: form.nombre_places ? Number(form.nombre_places) : null,
      carrosserie: form.carrosserie || null,
      options:[...new Set([...options,...characteristicEquipment(extraValues)])],
      statut: "brouillon",
      mia_verifie: false,
    }).select("id").single();
    if(draftError || !draft) {setMessage("Impossible de créer le brouillon : "+(draftError?.message||"erreur inconnue"));setPublicationEnCours(false);return;}
    try{await registerVehicleIdentity(draft.id,immatriculation,chassis)}catch(e){setMessage(e instanceof Error?e.message:"Identification impossible");setPublicationEnCours(false);return;}
    const uploaded:string[]=[];
    for(let i=0;i<photos.length;i++){
      const file=await optimizeListingPhoto(photos[i]);
      const ext=file.name.split(".").pop()?.toLowerCase()||"jpg";
      const key=userData.user.id+"/"+draft.id+"/"+String(i+1).padStart(2,"0")+"-"+crypto.randomUUID()+"."+ext;
      const {error:uploadError}=await supabase.storage.from("annonces-auto").upload(key,file,{contentType:file.type,upsert:false});
      if(uploadError){setMessage("Brouillon enregistré, mais l’envoi des photos a échoué : "+uploadError.message);setPublicationEnCours(false);return;}
      uploaded.push(supabase.storage.from("annonces-auto").getPublicUrl(key).data.publicUrl);
    }
    let videoUrl:string|null=null;
    if(video){
      const ext=video.name.split(".").pop()?.toLowerCase()||"mp4";
      const key=userData.user.id+"/"+draft.id+"/video-"+crypto.randomUUID()+"."+ext;
      const {error:videoError}=await supabase.storage.from("annonces-auto-videos").upload(key,video,{contentType:video.type,upsert:false});
      if(videoError){setMessage("Annonce en brouillon : échec de la vidéo : "+videoError.message);setPublicationEnCours(false);return;}
      videoUrl=supabase.storage.from("annonces-auto-videos").getPublicUrl(key).data.publicUrl;
    }
   if(tourInputs.length){try{await addTour("auto",draft.id,tourInputs)}catch(e){setMessage("Brouillon sauvegardé : visite 360° non terminée. "+(e instanceof Error?e.message:"Vérifiez les fichiers."));setPublicationEnCours(false);return}}
    const {error:publishError}=await supabase.from("annonces_auto").update({photos:uploaded,video_url:videoUrl,statut:"publiee"}).eq("id",draft.id).eq("user_id",userData.user.id);
    setPublicationEnCours(false);
    setMessage(publishError?"Brouillon enregistré, mais publication non terminée : "+publishError.message:"Annonce publiée avec succès ✅");
  }

  return (
    <main className="depot-auto">
      <style>{`
        .depot-auto{color:#0a2452;background:#f1f6fd;font-family:Arial,Helvetica,sans-serif;min-height:100vh;padding-bottom:50px}
        .depot-auto *{box-sizing:border-box}
        .depot-auto .deposit-breadcrumb{display:flex;justify-content:space-between;gap:12px;align-items:center;padding:9px 13px;margin:0 0 11px;background:#f1f7ff;border:1px solid #dce8f6;border-radius:11px;font-size:14px;font-weight:800;color:#09265b}
        .depot-auto .deposit-breadcrumb a{color:#0a4ba1;text-decoration:none}
        .depot-auto .deposit-breadcrumb a:hover{text-decoration:underline}
        .depot-auto .banner{width:100%;min-height:210px;background:linear-gradient(90deg,rgba(0,25,65,.9),rgba(0,41,98,.14)),url("/bandeau-depot-bmw-annonces.webp") center/cover;display:flex;align-items:center;padding:30px clamp(16px,3vw,48px);border-radius:15px;overflow:hidden}
        .depot-auto .banner{display:block!important;min-height:0!important;height:auto!important;padding:0!important;background:none!important;border-radius:13px;overflow:hidden;margin-bottom:12px;box-shadow:0 4px 18px rgba(0,24,68,.16)}
        .depot-auto .banner img{display:block;width:100%;height:auto;object-fit:contain;object-position:center center;image-rendering:auto}
                .depot-auto .banner-copy{max-width:520px;color:white}
        .depot-auto .banner h1{font-size:clamp(26px,3vw,42px);line-height:1.13;margin:0 0 12px}
        .depot-auto .banner p{font-size:18px;line-height:1.45;margin:0}
        .depot-auto .crumb{margin:18px 0;color:#4c6288;font-size:14px}
        .depot-auto .crumb a{color:#0754ac;text-decoration:none;font-weight:700}
        .depot-auto .intro{background:#fff;border-radius:20px;padding:24px 28px;border:1px solid #deebfa;margin-bottom:20px}
        .depot-auto .intro h2{font-size:clamp(23px,2.5vw,34px);margin:0 0 9px}
        .depot-auto .intro p{margin:0;color:#4b5d76;line-height:1.5}
        .depot-auto .steps{display:flex;flex-wrap:wrap;gap:10px;margin-top:19px}
        .depot-auto .steps span{padding:9px 13px;background:#eaf3ff;color:#04336e;font-weight:800;border-radius:24px;font-size:13px}
        .depot-auto .steps span:first-child{background:#ffdb00;color:#10234a}
        .depot-auto .form-section{background:#fff;border:1px solid #dce9f8;border-radius:20px;padding:24px 26px;margin-bottom:18px;box-shadow:0 4px 15px rgba(0,36,90,.04)}
        .depot-auto .section-title{display:flex;align-items:center;gap:11px;font-size:22px;font-weight:900;margin:0 0 20px}
        .depot-auto .section-number{display:flex;align-items:center;justify-content:center;background:#ffdb00;border-radius:50%;width:34px;height:34px;font-size:17px}
        .depot-auto .immat-lookup{border:2px solid #d4e5fb;background:#f3f8ff;border-radius:15px;padding:19px;margin:0 0 24px}
        .depot-auto .immat-lookup h3{font-size:19px;margin:0 0 8px}
        .depot-auto .immat-lookup p{margin:0 0 14px;color:#435675;line-height:1.45}
        .depot-auto .immat-controls{display:flex;gap:12px;align-items:stretch}
        .depot-auto .immat-controls input{min-width:0;flex:1;border:1px solid #aabfdd;border-radius:10px;padding:14px;font-size:18px;font-weight:800;text-transform:uppercase;letter-spacing:1.5px;color:#0a2452}
        .depot-auto .immat-controls button{background:#084bd8;color:#fff;border:0;border-radius:10px;padding:0 24px;font-size:16px;font-weight:800;cursor:pointer}
        .depot-auto .immat-status{margin:12px 0 0!important;color:#184a83!important;font-weight:700}
        .depot-auto .fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:17px}
        .depot-auto .field{font-weight:750;font-size:14px;display:flex;flex-direction:column;gap:8px}
        .depot-auto select,.depot-auto .field input,.depot-auto textarea{width:100%;padding:14px;border:1px solid #bfcfe5;background:#fff;color:#0b2454;border-radius:12px;font:inherit;min-height:49px}
        .depot-auto select:disabled{color:#76849b;background:#f2f4f8}
        .depot-auto .full{grid-column:1/-1}
        .depot-auto .equip-list{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
        .depot-auto .equip-list label{background:#f4f8fd;border:1px solid #e5edf6;border-radius:10px;padding:10px;display:flex;align-items:center;gap:9px;font-size:13px;font-weight:650;cursor:pointer}
        .depot-auto .equip-list input{accent-color:#044994;width:16px;height:16px;flex-shrink:0}
        .depot-auto .publish{border:0;border-radius:34px;background:#ffdb00;color:#06183e;font-weight:900;font-size:18px;padding:16px 30px;cursor:pointer}
        .depot-auto .note{font-size:13px;color:#58708a;line-height:1.5;margin-top:14px}
        .depot-auto .step-navigation{display:flex;flex-wrap:wrap;gap:8px;margin:15px 0 22px}
        .depot-auto .step-navigation button{border:1px solid #bfd2ef;border-radius:20px;background:#eaf2ff;color:#0b3275;padding:9px 14px;cursor:pointer;font-weight:800}
        .depot-auto .step-navigation .active{background:#ffdb00;color:#061c44}
        .depot-auto .form-section{scroll-margin-top:18px}
        .depot-auto .step-actions{display:flex;justify-content:space-between;gap:10px;margin-top:22px;flex-wrap:wrap}
        .depot-auto .step-actions button{background:#064bd1;color:white;border:0;border-radius:24px;padding:11px 19px;cursor:pointer;font-weight:800}
        .depot-auto .step-actions .previous{background:#e4eefc;color:#06346f}
        .depot-auto .checkbox-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-top:15px}
        .depot-auto .checkbox-row label{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700}
        .depot-auto .video-input{margin-top:20px;padding:16px;border:1px dashed #8cafe1;border-radius:12px;background:#f7fbff}
        .depot-auto .video-input input{width:100%;margin-top:10px}
        .depot-auto .page-grid{display:grid;grid-template-columns:195px minmax(0,1fr);gap:10px;align-items:start}
        .depot-auto .depot-progress{background:#fff;border:1px solid #dce6f5;border-radius:12px;padding:14px;position:sticky;top:14px}
        .depot-auto .depot-progress h3{font-size:16px;color:#003dcc;margin:0 0 12px}
        .depot-auto .progress-link{display:flex;align-items:center;width:100%;text-align:left;gap:10px;background:transparent;border:0;border-bottom:1px solid #eff2f9;padding:12px 4px;font-weight:800;font-size:13px;color:#0b2452;cursor:pointer}
        .depot-auto .progress-link.active{background:#e8f1ff;color:#003bd2;border-radius:10px}
        .depot-auto .step-dot{display:inline-flex;justify-content:center;align-items:center;border:1px solid #9fb6d6;width:28px;height:28px;border-radius:50%;font-size:14px;flex-shrink:0}
        .depot-auto .progress-link.active .step-dot{background:#0644e8;color:white;border-color:#0644e8}
        .depot-auto .form-section{padding:16px 18px;margin-bottom:11px;border-radius:13px}
        .depot-auto .section-title{color:#0036c6;margin-bottom:12px;font-size:19px}
        .depot-auto .section-number{background:#e7efff;color:#0445e8}
        .depot-auto .fields{grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
        .depot-auto .field{font-size:12px;gap:5px}
        .depot-auto select,.depot-auto .field input,.depot-auto textarea{min-height:36px;padding:9px;font-size:13px;border-radius:7px}
        .depot-auto .immat-lookup{margin-bottom:12px;padding:13px;border-radius:9px}
        .depot-auto .immat-lookup h3{font-size:15px}
        .depot-auto .banner{min-height:205px;margin-bottom:10px;background-image:linear-gradient(90deg,rgba(0,16,48,.91),rgba(0,21,62,.12)),url("/bandeau-depot-bmw-annonces.webp");background-position:center;background-size:cover}
        .depot-auto .banner-copy{max-width:570px}
        .depot-auto .banner h1{font-size:clamp(24px,2.9vw,39px)}
        .depot-auto .depot-main{min-width:0}
        .depot-auto .step-navigation{display:none}
        .depot-auto .intro{padding:16px 20px;margin-bottom:11px}
        .depot-auto .intro h2{font-size:20px}
        .depot-auto .equip-list{grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
        .depot-auto .equip-list label{padding:8px;font-size:12px}
        .depot-auto .checkbox-row{gap:7px}
        .depot-auto .step-actions{margin-top:12px}
        @media(max-width:1250px){.depot-auto .page-grid{grid-template-columns:165px minmax(0,1fr)}.depot-auto .fields{grid-template-columns:repeat(2,minmax(0,1fr))}}
        @media(max-width:800px){.depot-auto .page-grid{grid-template-columns:1fr}.depot-auto .depot-progress{position:static}.depot-auto .fields{grid-template-columns:repeat(2,minmax(0,1fr))}}
        @media(max-width:480px){.depot-auto .fields,.depot-auto .equip-list{grid-template-columns:1fr}}
        .depot-auto .feedback{background:#e9f5ff;padding:15px;border-radius:10px;font-weight:800}
        @media(max-width:800px){.depot-auto .fields{grid-template-columns:1fr}.depot-auto .equip-list{grid-template-columns:repeat(2,minmax(0,1fr))}}
        @media(max-width:500px){.depot-auto .immat-controls{flex-direction:column}.depot-auto .immat-controls button{padding:13px}
        .depot-auto .form-section,.depot-auto .intro{padding:18px}.depot-auto .equip-list{grid-template-columns:1fr}.depot-auto .banner{min-height:180px}.depot-auto .banner p{font-size:15px}}

        /* Lisibilité du formulaire automobile : textes et commandes agrandis. */
        .depot-auto{font-size:18px;line-height:1.55}
        .depot-auto .page-grid{grid-template-columns:235px minmax(0,1fr);gap:18px}
        .depot-auto .depot-progress{padding:18px}
        .depot-auto .depot-progress h3{font-size:21px;line-height:1.3}
        .depot-auto .progress-link{font-size:17px;padding:15px 7px;gap:12px;line-height:1.3}
        .depot-auto .step-dot{width:34px;height:34px;font-size:17px}
        .depot-auto .intro{padding:24px 28px}
        .depot-auto .intro h2{font-size:30px}
        .depot-auto .intro p,.depot-auto .form-section p{font-size:17px;line-height:1.6}
        .depot-auto .form-section{padding:24px 28px;margin-bottom:17px}
        .depot-auto .section-title{font-size:25px;line-height:1.35;margin-bottom:20px}
        .depot-auto .section-number{width:42px;height:42px;font-size:21px;flex-shrink:0}
        .depot-auto .fields{grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
        .depot-auto .field{font-size:18px;font-weight:750;gap:9px}
        .depot-auto select,.depot-auto .field input,.depot-auto textarea{font-size:18px!important;min-height:56px;padding:14px 15px;border-radius:11px}
        .depot-auto select option{font-size:18px}
        .depot-auto input::placeholder,.depot-auto textarea::placeholder{font-size:17px}
        .depot-auto .immat-lookup{padding:22px}
        .depot-auto .immat-lookup h3{font-size:22px}
        .depot-auto .immat-controls input{font-size:21px;min-height:57px}
        .depot-auto .immat-controls button{font-size:19px;padding:12px 26px}
        .depot-auto .equip-list{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
        .depot-auto .equip-list label{font-size:17px;padding:13px 12px;line-height:1.35;min-height:50px}
        .depot-auto .equip-list input,.depot-auto .checkbox-row input{width:21px;height:21px;flex-shrink:0}
        .depot-auto .checkbox-row{gap:14px}
        .depot-auto .checkbox-row label{font-size:17px;line-height:1.5}
        .depot-auto .note,.depot-auto .feedback{font-size:17px}
        .depot-auto .step-actions{margin-top:22px}
        .depot-auto .step-actions button,.depot-auto .step-navigation button{font-size:18px;padding:15px 23px;line-height:1.25}
        .depot-auto .publish{font-size:21px;padding:19px 32px}
        .depot-auto .fr-location{font-size:18px}
        .depot-auto .fr-location input{font-size:18px;padding:15px;min-height:54px}
        .depot-auto .fr-location .choices button,.depot-auto .fr-location .map-tools button{font-size:17px}
        @media(max-width:1250px){.depot-auto .page-grid{grid-template-columns:205px minmax(0,1fr)}.depot-auto .fields,.depot-auto .equip-list{grid-template-columns:repeat(2,minmax(0,1fr))}}
        @media(max-width:800px){.depot-auto .page-grid{grid-template-columns:1fr}.depot-auto .depot-progress{position:static}.depot-auto .fields{grid-template-columns:repeat(2,minmax(0,1fr))}}
        @media(max-width:520px){.depot-auto .fields,.depot-auto .equip-list{grid-template-columns:1fr}.depot-auto .form-section{padding:19px}.depot-auto .section-title{font-size:22px}.depot-auto .intro h2{font-size:25px}.depot-auto .field{font-size:17px}}

        /* Typographie du dépôt automobile uniquement. */
        .depot-auto{font-size:20px;line-height:1.55}
        .depot-auto .intro h2{font-size:36px;font-weight:900;line-height:1.2}
        .depot-auto .intro p,.depot-auto .form-section p{font-size:19px!important;line-height:1.55}
        .depot-auto .section-title{font-size:31px;font-weight:900;line-height:1.25;color:#082b60}
        .depot-auto .section-number{font-size:23px;width:46px;height:46px}
        .depot-auto .form-section h3{font-size:25px;font-weight:850;line-height:1.3}
        .depot-auto .field,.depot-auto .form-section label{font-size:20px;line-height:1.4}
        .depot-auto .field{min-width:0}
        .depot-auto .form-section select,.depot-auto .form-section input:not([type=checkbox]):not([type=radio]):not([type=file]),.depot-auto .form-section textarea{font-size:20px!important;max-width:100%;min-height:56px}
        .depot-auto .form-section input::placeholder,.depot-auto textarea::placeholder{font-size:18px}
        .depot-auto .form-section small{font-size:17px!important;line-height:1.5}
        .depot-auto .form-section details>summary{font-size:21px!important;font-weight:800;line-height:1.4;cursor:pointer;padding:15px 16px}
        .depot-auto .tim-equip-picker{gap:12px}
        .depot-auto .tim-equip-picker .tim-equip-group{border-radius:11px;border-color:#cbd9ee;background:#f8fbff}
        .depot-auto .tim-equip-picker .tim-equip-group>summary{color:#082b60;background:#edf3ff;border-radius:10px;min-height:58px}
        .depot-auto .tim-equip-picker .tim-equip-group>summary:hover{background:#e2edff}
        .depot-auto .tim-equip-picker .tim-equip-group>summary:focus-visible{outline:3px solid #134cc8;outline-offset:2px}
        .depot-auto .tim-equip-picker .tim-equip-options{padding:14px;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:10px}
        .depot-auto .tim-equip-picker .tim-equip-options>label{font-size:19px!important;font-weight:600!important;min-height:45px;padding:8px;align-items:center!important}
        .depot-auto .tim-equip-picker .tim-equip-options input[type=checkbox]{width:22px!important;height:22px!important;min-width:22px!important;min-height:22px!important;max-width:22px!important;flex-basis:22px}
        .depot-auto .checkbox-row label{font-size:19px}
        .depot-auto .depot-progress h3{font-size:23px}
        .depot-auto .progress-link{font-size:18px}
        .depot-auto .depot-progress>div{font-size:16px!important;line-height:1.45}
        .depot-auto .form-section button{font-size:18px;line-height:1.35}
        .depot-auto .form-section .publish{font-size:23px}
        .depot-auto .form-section button[role=option]{font-size:19px!important}
        .depot-auto .form-section [role=listbox] span,.depot-auto .form-section [role=listbox] div{font-size:16px!important}
        .depot-auto .form-section button[style*="font-size: 12px"]{font-size:17px!important}
        .depot-auto .ordered-photos .photo-quality,.depot-auto .ordered-photos .photo>div[style*="font-size"]{font-size:16px!important}
        .depot-auto .ordered-photos .photo button{font-size:18px;min-height:42px}
        .depot-auto .ordered-photos .add{font-size:20px;line-height:1.4}
        .depot-auto .video-callout{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);align-items:stretch;gap:14px;background:#082b60;color:#fff;border:0;border-radius:14px;width:100%;padding:17px 20px;margin:0 0 17px;text-align:left;cursor:pointer;box-shadow:0 4px 14px #082b6022}
        .depot-auto .video-callout:focus-visible{outline:3px solid #134cc8;outline-offset:3px}
        .depot-auto .video-callout .video-promo-free{display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:6px;min-width:0}
        .depot-auto .video-new{display:inline-block;background:#ffdc00;color:#082b60;padding:4px 12px;border-radius:6px;font-size:16px;font-weight:900;letter-spacing:.045em}
        .depot-auto .video-promo-free strong{display:block;color:#ffdc00;font-size:clamp(24px,3vw,36px);font-weight:900;line-height:1.13}
        .depot-auto .video-promo-free small{display:block;color:#fff;font-size:16px;line-height:1.4}
        .depot-auto .video-promo-paid{display:flex;gap:14px;align-items:center;justify-content:center;min-width:0;padding:13px 15px;border-radius:10px;background:#ffdf00;color:#082b60}
        .depot-auto .video-promo-paid strong{display:block;font-size:clamp(23px,2.7vw,32px);line-height:1.15;font-weight:900}
        .depot-auto .video-promo-paid small{display:block;font-size:16px;font-weight:700;line-height:1.35}
        .depot-auto .video-promo-paid .video-coin{width:75px;height:75px;font-size:28px;background:#fff2ba}
        .depot-auto .video-offers .video-new{margin-bottom:5px}
        .depot-auto .video-offers .video-coin{width:74px;height:74px;font-size:27px}
        .depot-auto .video-offers .video-minute{background:#ffdf00;border-color:#e4ba00;color:#082b60}
        @media(max-width:720px){.depot-auto .video-callout{grid-template-columns:1fr;gap:12px;padding:16px}.depot-auto .video-promo-paid{justify-content:flex-start}.depot-auto .video-promo-paid .video-coin{width:62px;height:62px;font-size:23px}}
        .depot-auto .video-offers{border:2px solid #f2cf00;border-radius:16px;padding:20px;margin:0 0 24px;background:#fffbea}
        .depot-auto .video-offers h3{font-size:28px;margin:0 0 12px;color:#082b60}
        .depot-auto .video-prices{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:0 0 18px}
        .depot-auto .video-free,.depot-auto .video-minute{min-width:0;display:flex;align-items:center;gap:13px;border-radius:12px;padding:16px}
        .depot-auto .video-free{background:#082b60;color:#fff}
        .depot-auto .video-free strong,.depot-auto .video-minute strong{display:block;line-height:1.25;font-size:25px;font-weight:900}
        .depot-auto .video-free strong{color:#ffdc00}
        .depot-auto .video-minute{background:#ffdf00;border:1px solid #e4ba00;color:#092b60}
        .depot-auto .video-minute small{display:block;font-weight:700;color:#082b60}
        .depot-auto .video-coin{width:63px;height:63px;border:5px solid #d5ab35;background:#ffed9a;box-shadow:inset 0 0 0 2px #ad945a;border-radius:50%;display:grid;place-items:center;flex-shrink:0;font-size:23px;font-weight:900;color:#65501c}
        .depot-auto .video-coin-photo{display:block;width:135px;height:108px;object-fit:contain;flex:0 0 135px;filter:drop-shadow(0 3px 4px #082b6040)}
        .depot-auto .video-slogan{display:block;font-size:19px;font-weight:850;line-height:1.3;margin:4px 0}
        @media(max-width:520px){.depot-auto .video-coin-photo{width:93px;height:80px;flex-basis:93px}.depot-auto .video-slogan{font-size:17px}}
        .depot-auto .video-offers input[type=file]{font:inherit;width:100%;max-width:100%;margin:12px 0;white-space:normal}
        .depot-auto .video-offers input[type=file]::file-selector-button{border:0;border-radius:9px;background:#084bd8;color:white;font-size:18px;font-weight:800;padding:13px;margin:0 10px 6px 0;cursor:pointer}
        .depot-auto .video-offers label{font-weight:800}
        @media(max-width:800px){.depot-auto .section-title{font-size:27px}.depot-auto .intro h2{font-size:31px}.depot-auto .form-section h3{font-size:23px}.depot-auto .field,.depot-auto .form-section label{font-size:19px}.depot-auto .form-section select,.depot-auto .form-section input:not([type=checkbox]):not([type=radio]):not([type=file]),.depot-auto .form-section textarea{font-size:19px!important}.depot-auto .video-prices{grid-template-columns:1fr}}
        @media(max-width:520px){.depot-auto .section-title{font-size:25px}.depot-auto .intro h2{font-size:29px}.depot-auto .section-number{width:37px;height:37px;font-size:20px}.depot-auto .intro{padding:18px}.depot-auto .video-offers{padding:14px}.depot-auto .video-free,.depot-auto .video-minute{padding:13px}.depot-auto .video-callout{padding:15px}.depot-auto .video-offers input[type=file]{font-size:16px}.depot-auto .video-offers input[type=file]::file-selector-button{font-size:16px;padding:11px}.depot-auto .tim-equip-picker .tim-equip-group>summary{font-size:20px!important}}

        /* Gabarit identique au bandeau général de Tout Ici Annonces. */
        html:root body:has(main.depot-auto) .tim-shell.tim-shell.tim-no-sidebar{box-sizing:border-box!important;width:calc(100% - 32px)!important;max-width:1564px!important;margin-inline:auto!important;padding-inline:0!important}
        html:root body:has(main.depot-auto) .tim-shell.tim-shell.tim-no-sidebar>.tim-content{width:100%!important;min-width:0!important;margin-inline:0!important;padding-inline:0!important}
        .depot-auto{width:100%;max-width:1564px;margin-inline:auto}
        .depot-auto .banner,.depot-auto .video-callout,.depot-auto .page-grid{width:100%;max-width:100%}
        .depot-auto .banner img{width:100%;height:auto;object-fit:contain}
        .depot-auto .depot-progress{background:#ffdb00;border:1px solid #e6bf00;color:#082b60;border-radius:14px;box-shadow:0 4px 15px #082b6010}
        .depot-auto .depot-progress h3{color:#082b60;font-weight:900;margin:0 0 15px}
        .depot-auto .progress-link{background:#fff1a3;color:#082b60;border:1px solid #dcb900;border-radius:9px;margin-bottom:8px;padding:13px 10px;overflow-wrap:anywhere}
        .depot-auto .progress-link:hover{background:#fff7c6}
        .depot-auto .progress-link .step-dot{background:#fff8ce;color:#082b60;border:1px solid #c7a800}
        .depot-auto .progress-link.active{background:#082b60;color:#ffdb00;border-color:#082b60;box-shadow:0 2px 6px #082b6022}
        .depot-auto .progress-link.active .step-dot{background:#ffdb00;border-color:#ffdb00;color:#082b60}
        .depot-auto .progress-link:focus-visible{outline:3px solid #082b60;outline-offset:2px}
        .depot-auto .depot-progress>div{background:#fff8cf!important;border:1px solid #e1c236}
        .depot-auto .intro h2,.depot-auto .section-title{background:#082b60;color:#ffdb00!important;border-radius:11px;padding:15px 19px;font-weight:900;line-height:1.25}
        .depot-auto .intro h2{margin-bottom:15px}
        .depot-auto .section-title{margin-bottom:22px}
        .depot-auto .section-number{background:#ffdb00;color:#082b60}
        @media(max-width:760px){html:root body:has(main.depot-auto) .tim-shell.tim-shell.tim-no-sidebar{width:calc(100% - 16px)!important}.depot-auto .intro h2,.depot-auto .section-title{padding:12px 14px}}
        @media(max-width:520px){.depot-auto .depot-progress{padding:14px}.depot-auto .intro h2,.depot-auto .section-title{padding:11px 12px}}
      `}</style>
      <div className="deposit-breadcrumb"><a href="/deposer">← Choisir une autre catégorie</a><span>Automobile &amp; Véhicules</span></div>
      <section className="banner" aria-label="Déposez votre annonce automobile en quelques minutes — BMW et encart MIA">
        <img src="/bandeau-depot-bmw-annonces.webp" alt="Déposez votre annonce automobile en quelques minutes, visuel BMW et informations MIA" />
      </section>
      <button type="button" className="video-callout" onClick={()=>aller(3)} aria-label="Nouveau : vidéo gratuite de 20 secondes pour les particuliers. Découvrir les offres vidéo">
        <span className="video-promo-free"><span className="video-new">NOUVEAU</span><strong>VOTRE VIDÉO GRATUITE*</strong><small>* Jusqu’à {FREE_VIDEO_SECONDS} secondes gratuites pour les particuliers. Ajoutez votre vidéo →</small></span>
        <span className="video-promo-paid"><img className="video-coin-photo" src="/video/piece-deux-euros.webp" alt="Pièce de 2 euros" width={150} height={100}/><span><strong>1 MINUTE · 2 € SEULEMENT</strong><span className="video-slogan">Pour un maximum d’efficacité !</span><small>Prochainement disponible</small></span></span>
      </button>
      <div className="page-grid">
       <aside className="depot-progress" aria-label="Étapes du dépôt automobile">
         <h3>Déposer une annonce auto</h3>
         {etapes.map((nom,i)=><button key={nom} type="button" className={"progress-link "+(etape===i+1?"active":"")} onClick={()=>aller(i+1)}>
           <span className="step-dot">{i+1}</span><span>{nom}</span>
         </button>)}
         <div style={{marginTop:20,padding:13,background:"#edf8f0",borderRadius:10,fontSize:12}}>
           <strong style={{color:"#0f6c31"}}>✓ Conseils de sécurité</strong>
           <p>Ne payez jamais sans avoir vu le véhicule. Privilégiez les échanges sécurisés.</p>
         </div>
       </aside>
       <div className="depot-main">
       <div className="intro">
        <h2>Présentez votre véhicule</h2>
        <p>Renseignez la marque, le modèle et la finition, puis les caractéristiques de votre voiture. Les listes utilisent notre base automobile.</p>
        <div className="step-navigation" aria-label="Navigation entre les sept étapes">{etapes.map((nom,i)=><button type="button" className={etape===i+1?"active":""} key={nom} onClick={()=>aller(i+1)}>{i+1}. {nom}</button>)}</div>
      </div>
      <section className="form-section" id="etape-1">
        <h2 className="section-title"><span className="section-number">1</span> Informations de votre véhicule</h2>
        <div className="immat-lookup">
          <h3>1. Rechercher votre véhicule par immatriculation</h3>
          <p>Commencez par saisir votre plaque. Vous pourrez ensuite renseigner les informations du véhicule manuellement.</p>
          <div className="immat-controls">
            <input aria-label="Immatriculation" placeholder="AA-123-BB" maxLength={12}
              value={immatriculation} onChange={e=>{setImmatriculation(e.target.value.toUpperCase());setImmatMessage("");}}/>
            <button type="button" onClick={()=>setImmatMessage(immatriculation.trim()
              ? "Recherche automatique indisponible pour le moment : aucun service de consultation des immatriculations n'est connecté. Complétez les champs ci-dessous."
              : "Saisissez d'abord une immatriculation.")}>Rechercher</button>
          </div>
          {immatMessage&&<p className="immat-status" role="status">{immatMessage}</p>}
        </div>
        <VehicleIdentityFields plate={immatriculation} chassis={chassis} onPlate={setImmatriculation} onChassis={setChassis}/><h3 style={{color:"#0b2c69",margin:"0 0 16px"}}>2. Marque, modèle et caractéristiques</h3>
        <div className="fields">
          <label className="field">Marque *
            <BrandAutocomplete brands={marques} value={form.marqueId} onChange={choisirMarque} label="Marque automobile" allLabel="Toutes les marques" placeholder="Tapez une lettre ou ouvrez la liste"/>
          </label>
          <label className="field">Modèle *
            <BrandAutocomplete brands={modeles} value={form.modeleId} onChange={choisirModele} label="Modèle automobile" allLabel="Tous les modèles" placeholder={form.marqueId?"Tapez un modèle ou parcourez la liste":"Choisissez d’abord une marque"} disabled={!form.marqueId}/>
          </label>
          <label className="field">Finition
            {finitionLibre?
              <input type="text" value={form.finition} onChange={e=>setForm({...form,finition:e.target.value,finitionId:"",motorisation:""})} placeholder="Saisir la finition exacte" disabled={!form.modeleId}/>:
              <BrandAutocomplete brands={finitions} value={form.finitionId} onChange={choisirFinition} label="Finition automobile" allLabel="Toutes les finitions" placeholder={form.modeleId?"Tapez une finition ou parcourez la liste":"Choisissez d’abord un modèle"} disabled={!form.modeleId}/>}
            <button type="button" disabled={!form.modeleId} onClick={()=>{setFinitionLibre(v=>!v);setMotorisationLibre(false);setForm(old=>({...old,finition:"",finitionId:"",motorisation:""}));}} style={{alignSelf:"flex-start",border:0,background:"transparent",color:"#1557a1",fontSize:17,padding:"4px 0",cursor:"pointer"}}>
              {finitionLibre?"Revenir aux finitions proposées":"Finition absente ? Saisie libre"}
            </button>
          </label>
          <label className="field">Motorisation
            {motorisationLibre || finitionLibre || motorisations.length===0?
              <input type="text" value={form.motorisation} onChange={e=>setForm({...form,motorisation:e.target.value})} placeholder="Ex. 320d 190 ch, 1.5 BlueHDi 130, électrique 150 kW" disabled={!form.modeleId}/>:
              <select value={form.motorisation} onChange={e=>{
                const m=motorisations.find(m=>m.nom===e.target.value);
                setForm({...form,motorisation:m?.nom||"",carburant:m?.carburant||form.carburant,boite:m?.boite||form.boite,puissance_ch:String(m?.puissance_ch||form.puissance_ch)});extraField("puissance_kw",m?.puissance_kw!=null?String(m.puissance_kw):"");
              }} disabled={!form.modeleId}>
                <option value="">Choisir une motorisation (à vérifier avec la carte grise)</option>
                {motorisations.map(m=><option key={m.id} value={m.nom}>{m.nom}</option>)}
              </select>}
            {!finitionLibre&&motorisations.length>0&&<button type="button" disabled={!form.modeleId} onClick={()=>{setMotorisationLibre(v=>!v);setForm(old=>({...old,motorisation:""}));}} style={{alignSelf:"flex-start",border:0,background:"transparent",color:"#1557a1",fontSize:17,padding:"4px 0",cursor:"pointer"}}>
              {motorisationLibre?"Revenir aux motorisations proposées":"Motorisation absente ? Saisie libre"}
            </button>}
          </label>

          <label className="field">Kilométrage *
            <input type="number" value={form.kilometrage} min="0" placeholder="Ex. 65000" onChange={e=>setForm({...form,kilometrage:e.target.value})}/>
          </label>
          <label className="field">Énergie
            <select value={form.carburant} onChange={e=>setForm({...form,carburant:e.target.value})}>
              <option value="">Choisir une énergie</option>
              {["Essence","Diesel","Hybride","Hybride rechargeable","Électrique","GPL"].map(v=><option key={v}>{v}</option>)}
            </select>
          </label>
          <label className="field">Boîte de vitesses
            <select value={form.boite} onChange={e=>setForm({...form,boite:e.target.value})}>
              <option value="">Choisir une boîte</option><option>Manuelle</option><option>Automatique</option>
            </select>
          </label>
          <label className="field">Puissance (ch)
            <input type="number" value={form.puissance_ch} min="0" placeholder="Ex. 130" onChange={e=>setForm({...form,puissance_ch:e.target.value})}/>
          </label>

        </div>

        <h3 style={{margin:"25px 0 16px"}}>Caractéristiques du véhicule</h3>
                <div className="fields">
          <label className="field">Carrosserie
            <select value={form.carrosserie} onChange={e=>setForm({...form,carrosserie:e.target.value})}>
              <option value="">Choisir</option>{["Citadine","Berline","Break","SUV","Crossover","Coupé","Cabriolet","Monospace","4x4","Pick-up","Collection","Autre"].map(v=><option key={v}>{v}</option>)}
            </select>
          </label>
          <label className="field">Couleur
            <select value={form.couleur} onChange={e=>setForm({...form,couleur:e.target.value})}>
              <option value="">Choisir</option>{vehicleColors.map(v=><option key={v}>{v}</option>)}
            </select>
          </label>
          <label className="field">Nombre de portes
            <select value={form.nombre_portes} onChange={e=>setForm({...form,nombre_portes:e.target.value})}>
              <option value="">Choisir</option>{[2,3,4,5,6].map(v=><option key={v} value={v}>{v}</option>)}
            </select>
          </label>
          <label className="field">Nombre de places
            <select value={form.nombre_places} onChange={e=>setForm({...form,nombre_places:e.target.value})}>
              <option value="">Choisir</option>{[2,3,4,5,6,7,8,9].map(v=><option key={v} value={v}>{v}</option>)}
            </select>
          </label>

        </div>
        {!extraValues.premiere_immatriculation&&<div className="fields" style={{marginTop:18}}><label className="field">Année de première mise en circulation (si date exacte inconnue) *
            <input type="number" value={form.annee} min="1900" max="2100" placeholder="Ex. 2021" onChange={e=>setForm({...form,annee:e.target.value})}/>
          </label></div>}
        <VehicleExtraFields carCharacteristics showTax={false} value={{...extraValues,tva_recuperable:tva}} onChange={(k,v)=>{extraField(k,v);if(k==="premiere_immatriculation"&&v)setForm(old=>({...old,annee:v.slice(0,4)}));}}/>
        <div className="fields" style={{marginTop:18}}>
          <label className="field">État du véhicule
            <select value={etat} onChange={e=>setEtat(e.target.value)}>{["0 km","À réparer","Neuf","Non roulant","Pour pièces","Occasion","Reconditionné"].map(v=><option key={v}>{v}</option>)}</select>
          </label>
          <label className="field">Garantie (mois)
            <input type="number" min="0" max="120" placeholder="Ex. 12" value={garantieMois} onChange={e=>setGarantieMois(e.target.value)}/>
          </label>
          <label className="field">TVA récupérable
            <select value={tva} onChange={e=>setTva(e.target.value)}><option value="non">Non</option><option value="oui">Oui</option></select>
          </label>
          <label className="field">Taux de TVA applicable (%) {tva==="oui"?"*":"(si applicable)"}<input type="number" min="0" max="100" step="0.01" value={extraValues.taux_tva||""} placeholder="Ex. 20" onChange={e=>extraField("taux_tva",e.target.value)}/></label>
        </div>
        <div className="checkbox-row">
          <label><input type="checkbox" checked={carnet} onChange={e=>setCarnet(e.target.checked)}/> Carnet d’entretien</label>
          <label><input type="checkbox" checked={factures} onChange={e=>setFactures(e.target.checked)}/> Factures d’entretien</label>

          <label><input type="checkbox" checked={ct} onChange={e=>setCt(e.target.checked)}/> Contrôle technique OK</label>
        </div>
        <div className="step-actions"><span/><button type="button" onClick={()=>aller(2)}>Suivant : équipements →</button></div>
            </section>
      <section className="form-section" id="etape-2">
        <h2 className="section-title"><span className="section-number">2</span> Équipements et options</h2>
        <VehicleEquipmentPicker slug="voitures" selected={options} onChange={setOptions} exclude={carCharacteristicsOptions}/>
        <div className="step-actions"><button className="previous" type="button" onClick={()=>aller(1)}>← Précédent</button><button type="button" onClick={()=>aller(3)}>Suivant : photos →</button></div>
      </section>
      <section className="form-section" id="etape-3">
        <h2 className="section-title"><span className="section-number">3</span> Photos et vidéo du véhicule</h2>
        <div className="video-offers">
          <h3>Ajoutez une vidéo à votre annonce</h3>
          <div className="video-prices"><div className="video-free"><div><span className="video-new">NOUVEAU</span><strong>VOTRE VIDÉO GRATUITE*</strong><span>* Jusqu’à {FREE_VIDEO_SECONDS} secondes · 0 € pour les particuliers</span></div></div><div className="video-minute"><img className="video-coin-photo" src="/video/piece-deux-euros.webp" alt="Pièce de 2 euros" width={150} height={100}/><div><strong>1 MINUTE · 2 € SEULEMENT</strong><span className="video-slogan">Pour un maximum d’efficacité !</span><small>Prochainement disponible</small></div></div></div>
          <ListingVideoInput file={video} onChange={setVideo} maxMb={200} maxDurationSeconds={FREE_VIDEO_SECONDS}/>
        </div>
        <OrderedPhotos files={photos} onChange={setPhotos}/>
        <TourInputs value={tourInputs} onChange={setTourInputs}/>
        <div className="step-actions"><button className="previous" type="button" onClick={()=>aller(2)}>← Précédent</button><button type="button" onClick={()=>aller(4)}>Suivant : description →</button></div>
      </section>
      <section className="form-section" id="etape-4">
        <h2 className="section-title"><span className="section-number">4</span> Description et prix</h2>
        <div className="fields">
          <label className="field">Titre de l'annonce
            <input value={titre} maxLength={120} placeholder="Ex. BMW X5 xDrive 30d — 2022" onChange={e=>setTitre(e.target.value)}/>
          </label>
          <label className="field">Prix demandé (€) *
            <input type="number" value={form.prix} min="1" placeholder="Ex. 16900" onChange={e=>setForm({...form,prix:e.target.value})}/>
          </label>
          <label className="field full">Description de votre voiture
            <textarea rows={7} maxLength={2000} value={form.description} placeholder="État général, historique, entretien, informations utiles…" onChange={e=>setForm({...form,description:e.target.value})}/>
            <span>{form.description.length} / 2000 caractères</span>
          </label>
        </div>
        <div className="step-actions"><button className="previous" type="button" onClick={()=>aller(3)}>← Précédent</button><button type="button" onClick={()=>aller(5)}>Suivant : localisation →</button></div>
      </section>
      <section className="form-section" id="etape-5">
        <h2 className="section-title"><span className="section-number">5</span> Coordonnées et localisation en France</h2>
        <p>Choisissez une commune française : le code postal et la carte se remplissent automatiquement. La localisation publique est celle du centre de la commune.</p>
        <FranceLocation selected={localisation} onChange={setLocalisation}/>
        <div className="fields" style={{marginTop:18}}>
          <label className="field">Téléphone (facultatif)<input type="tel" value={telephone} placeholder="Votre téléphone" onChange={e=>setTelephone(e.target.value)}/></label>
          <label className="field">E-mail de contact (facultatif)<input type="email" value={email} placeholder="Votre e-mail" onChange={e=>setEmail(e.target.value)}/></label>
        </div>
        <div className="step-actions"><button className="previous" type="button" onClick={()=>aller(4)}>← Précédent</button><button type="button" onClick={()=>aller(6)}>Suivant : récapitulatif →</button></div>
      </section>
      <section className="form-section" id="etape-6">
        <h2 className="section-title"><span className="section-number">6</span> Récapitulatif avant publication</h2>
        <div style={{background:"#f2f7ff",padding:20,borderRadius:14,lineHeight:1.9}}>
          <strong>{titre||[form.marque,form.modele,form.finition].filter(Boolean).join(" ")||"Votre annonce automobile"}</strong>
          <div>Marque / modèle : {form.marque||"À compléter"} — {form.modele||"À compléter"}</div>
          <div>Année : {form.annee||"—"} · Kilométrage : {form.kilometrage||"—"} km · Énergie : {form.carburant||"—"}</div>
          <div>État : {etat} · Garantie : {garantieMois?garantieMois+" mois":"Non renseignée"} · TVA récupérable : {tva==="oui"?"Oui":"Non"}</div>
          <div>Équipements : {new Set([...options,...characteristicEquipment(extraValues)]).size} sélectionnés · Photos : {photos.length}/20 · Vidéo : {video?"Oui":"Non"}</div>
          <div>Prix : {form.prix?Number(form.prix).toLocaleString("fr-FR")+" €":"À compléter"}</div>
          <div>Localisation : {localisation?localisation.nom+" ("+localisation.codePostal+")":"À sélectionner — France uniquement"}</div>
        </div>
        <p>Vous pouvez revenir à chaque étape pour modifier les informations avant publication.</p>
        <div className="step-actions"><button className="previous" type="button" onClick={()=>aller(5)}>← Précédent</button><button type="button" onClick={()=>aller(7)}>Suivant : publication →</button></div>
      </section>
      <section className="form-section" id="etape-7">
        <h2 className="section-title"><span className="section-number">7</span> Publication de votre annonce</h2>
        <label style={{display:"flex",alignItems:"flex-start",gap:10,marginBottom:20,fontWeight:700}}>
          <input type="checkbox" checked={confirm} onChange={e=>setConfirm(e.target.checked)}/>
          Je confirme l'exactitude des informations fournies et j'accepte les conditions de publication.
        </label>
        <p>La publication nécessite un compte connecté. Les photos sont enregistrées dans l'ordre choisi.</p>
        <button className="publish" type="button" disabled={publicationEnCours} onClick={publier}>{publicationEnCours?"Enregistrement en cours…":"＋ Publier mon annonce"}</button>
        {message&&<p className="feedback" role="status">{message}</p>}
        <div className="step-actions"><button className="previous" type="button" onClick={()=>aller(6)}>← Modifier le récapitulatif</button></div>
      </section>
      </div></div>
      <p style={{fontSize:15,textAlign:"right",margin:"12px 20px",color:"#627489"}}>
        Modèles complémentaires : <a href="https://vehiclesdb.com" rel="noopener noreferrer">VehiclesDB</a> (CC BY 4.0) · <a href="/donnees-vehicules">Sources et crédits</a>
      </p>
    </main>
  );
}

const inputStyle = {
  width: "100%",
  padding: "14px",
  borderRadius: "12px",
  border: "1px solid #ddd",
  fontSize: "15px",
  boxSizing: "border-box" as const,
};

const buttonStyle = {
  marginTop: 24,
  background: "#0047BB",
  color: "white",
  border: "none",
  borderRadius: 14,
  padding: "16px 30px",
  fontWeight: "bold",
  cursor: "pointer",
};
