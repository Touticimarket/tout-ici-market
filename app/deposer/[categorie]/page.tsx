"use client";
import {declarativeImmoGroups,professionalTypes,immoPreciseFields,transactions,professionalTransactions} from "../../lib/immoCriteria";
import {ParcelFields} from "../../components/ParcelDelivery";
import {emptyParcel,acceptsParcel,parcelError,readParcel} from "../../lib/parcelDelivery";

import ListingVideoInput, {readVideoDurationSeconds,FREE_VIDEO_SECONDS} from "../../components/ListingVideoInput";
import TourInputs from "../../components/TourInputs";
import {addTour,type TourInput} from "../../lib/virtualTour";
import {acceptsPropertyTour,propertyTourUrl} from "../../lib/propertyTour";
import {optimizeListingPhoto} from "../../lib/photoQuality";
import {useEffect,useMemo,useState} from "react";
import {useParams,usePathname,useRouter} from "next/navigation";
import {supabase} from "../../lib/supabaseClient";
import {depotCategories,getDepotCategory,modeFamilleStorageCategory,natureGroup,natureSubcategories,categoryDetailFields,metierOptions,marketplaceConditions} from "../categories";

import StayFields from "../../components/StayFields";
import {natureRulesVersion} from "../../lib/natureRules";
import {emptyStay,isStay,units,validateStay,type StaySettings} from "../../lib/stayAvailability";
import {OrderedPhotos,FranceLocation,type Commune} from "../../automobile/deposer/PhotosLocalisation";

import BrandAutocomplete from "../../components/BrandAutocomplete";
import ImmoPublicDossier from "../../components/ImmoPublicDossier";
import {useMarketplaceBrands} from "../../lib/marketplaceBrands";

export default function DeposerCategorie(){
 const params=useParams();const router=useRouter();const pathname=usePathname();
 const routeSlug=typeof params.categorie==="string"?params.categorie:pathname==="/deposer/mode-famille"?"mode-famille":"";
 const slug=["mode-accessoires","famille"].includes(routeSlug)?"mode-famille":routeSlug;
 const category=getDepotCategory(slug);
 const standardBanner=["immobilier","emploi-services","materiel-pro","maison-bricolage-jardin","tv-telephonie-informatique","loisirs-voyages","loisirs-culture","mode-famille","autres"].includes(slug);
 const bannerTitle=slug==="emploi-services"?"Publiez votre offre d’emploi en quelques minutes":slug==="immobilier"?"Déposez votre annonce immobilière en quelques minutes":"Déposez votre annonce "+(category?.nom??"")+" en quelques minutes";
 const {options:brandOptions}=useMarketplaceBrands(slug,!!category?.champs.some(field=>field.key==="marque"));
 const brands=useMemo(()=>brandOptions.map(({nom})=>({id:nom,nom})),[brandOptions]);
 const [photos,setPhotos]=useState<File[]>([]);
 const [video,setVideo]=useState<File|null>(null);
 const [tourInputs,setTourInputs]=useState<TourInput[]>([]);
 const [tourLink,setTourLink]=useState("");
 const [titre,setTitre]=useState("");const [description,setDescription]=useState("");
 const [vat,setVat]=useState(false),[rate,setRate]=useState("20"),[recover,setRecover]=useState("");
 const taxFields=vat?{taux_tva:Number(rate),tva_recuperable:recover===""?null:recover==="oui"}:{};
 const [prix,setPrix]=useState("");const [sousCategorie,setSousCategorie]=useState("");
 const [parcel,setParcel]=useState(emptyParcel);
 const eligible=acceptsParcel(slug,sousCategorie);
 const shipping=eligible&&readParcel(parcel)?{livraison_colis:parcel}:{};
 const [etat,setEtat]=useState("Occasion");
 const [localisation,setLocalisation]=useState<Commune|null>(null);
 const [publicPropertyAddress,setPublicPropertyAddress]=useState("");
 const [fields,setFields]=useState<Record<string,string>>({});
 const [immoOptions,setImmoOptions]=useState<string[]>([]);
 const professionalImmo=slug==="immobilier"&&professionalTypes.includes(sousCategorie);
 const immoGroups=declarativeImmoGroups(professionalImmo);
 const immoExtraFields=immoPreciseFields.filter(f=>!category?.champs.some(ch=>ch.key===f.key)&&(professionalImmo||f.key==="rentabilite"||f.key==="depot_garantie"||f.key==="loyer_mensuel"||f.key==="revenus_locatifs"));
 const toggleImmoOption=(choice:string)=>setImmoOptions(previous=>{if(previous.includes(choice))return previous.filter(x=>x!==choice);const opposite:Record<string,string>={"Meublé":"Non meublé","Non meublé":"Meublé","Libre":"Occupé","Occupé":"Libre"};return [...previous.filter(x=>x!==opposite[choice]),choice]});
 const [stay,setStay]=useState<StaySettings>(emptyStay);
 const propertyTour=acceptsPropertyTour(slug,sousCategorie);
 const seasonal=isStay(slug,sousCategorie,fields.transaction);
 const travel=slug==="loisirs-voyages"&&["Voyages","Croisières","Week-ends et courts séjours","Séjours tout compris","Circuits touristiques","Séjours bien-être et thalassothérapie","Parcs de loisirs et séjours en famille","Séjours au ski","Dernière minute"].includes(sousCategorie);
 const [busy,setBusy]=useState(false);const [message,setMessage]=useState("");
 const [natureConfirmed,setNatureConfirmed]=useState(false);
 const nature=slug==="loisirs-culture"&&natureSubcategories.includes(sousCategorie);
 const [confirmed,setConfirmed]=useState(false);const [publishedId,setPublishedId]=useState("");
 const [email,setEmail]=useState("");
 const [auth,setAuth]=useState(false);
 useEffect(()=>{void supabase.auth.getUser().then(({data})=>{setAuth(Boolean(data.user));setEmail(data.user?.email??"")});const {data}=supabase.auth.onAuthStateChange((_event,session)=>{setAuth(Boolean(session?.user));setEmail(session?.user?.email??"")});return()=>data.subscription.unsubscribe()},[]);
 const fileSummary=useMemo(()=>photos.map(p=>p.name).join(", "),[photos]);
 async function publish(){
  setMessage("");if(!category||busy)return;
  if(eligible&&parcelError(parcel)){setMessage(parcelError(parcel));return}
  if(!sousCategorie||titre.trim().length<8||description.trim().length<20||!localisation){setMessage("Choisissez une sous-catégorie, renseignez un titre (8 caractères minimum), une description (20 caractères minimum) et la localisation.");return}
  if(slug==="immobilier"&&(!prix.trim()||!Number.isFinite(Number(prix))||Number(prix)<=0)){setMessage("Indiquez le prix demandé ou le montant du loyer en euros.");return}
  if(prix!==""&&(!Number.isFinite(Number(prix))||Number(prix)<0)){setMessage("Le prix doit être un montant valide.");return}
  if(vat&&(prix===""||!rate.trim()||!Number.isFinite(Number(rate))||Number(rate)<0||Number(rate)>100)){setMessage("Indiquez le prix TTC et le taux de TVA applicable.");return}
  if(seasonal){if(prix.trim()===""||!Number.isFinite(Number(prix))||Number(prix)<0){setMessage("Renseignez le tarif de la location ou du voyage.");return}const stayError=validateStay(stay);if(stayError){setMessage(stayError);return}}
  if(nature&&!natureConfirmed){setMessage("Acceptez le règlement Pêche & Nature avant publication.");return}
  const virtualTourUrl=propertyTour?propertyTourUrl(tourLink):null;
  if(propertyTour&&tourLink.trim()&&!virtualTourUrl){setMessage("Saisissez un lien public de visite virtuelle commençant par https://.");return;}
  if(!confirmed){setMessage("Veuillez confirmer les informations avant de publier.");return}
  const {data:{user}}=await supabase.auth.getUser();
  if(!user){setMessage("Connectez-vous pour déposer une annonce.");return}
  if(photos.some(f=>!["image/jpeg","image/png","image/webp"].includes(f.type)||f.size>10*1024*1024)){setMessage("Les photos doivent être au format JPG, PNG ou WEBP et ne pas dépasser 10 Mo chacune.");return}
  if(video&&(!["video/mp4","video/webm","video/quicktime"].includes(video.type)||video.size>100*1024*1024)){setMessage("La vidéo doit être au format MP4, WEBM ou MOV, et ne pas dépasser 100 Mo.");return}
  if(video){try{if(await readVideoDurationSeconds(video)>FREE_VIDEO_SECONDS){setMessage("La vidéo gratuite doit durer "+FREE_VIDEO_SECONDS+" secondes maximum.");return}}catch{setMessage("Impossible de vérifier la durée de la vidéo. Veuillez choisir un autre fichier.");return}}
  setBusy(true);
  let immoData:Record<string,unknown>={};
  if(slug==="immobilier"){
   const allowed=new Set(immoGroups.flatMap(g=>g.choices));
   const selected=immoOptions.filter(x=>allowed.has(x));
   if(etat==="Neuf"&&!selected.includes("Neuf"))selected.push("Neuf");
   immoData={equipements:selected,...(publicPropertyAddress.trim()?{adresse_bien_publique:publicPropertyAddress.trim()}: {})};
   const {data:profile}=await supabase.from("profiles").select("type_compte").eq("id",user.id).maybeSingle();
   const kind=String(profile?.type_compte||"").toLowerCase();
   if(kind==="professionnel"||kind==="particulier")immoData.type_vendeur=kind;
   if(kind==="professionnel"){
    const {data:pro}=await supabase.from("comptes_professionnels").select("type_pro").eq("user_id",user.id).maybeSingle();
    if(/agence immobili|immobilier|immobilière|immobiliere/i.test(String(pro?.type_pro||"")))immoData.agence_specialisee=true;
   }
  }
  const {data:ad,error:insertError}=await supabase.from("annonces_marketplace").insert({
   user_id:user.id,categorie:slug==="mode-famille"?modeFamilleStorageCategory(sousCategorie):slug==="loisirs-culture"?"loisirs-voyages":category.slug,sous_categorie:sousCategorie,
   titre:titre.trim(),description:description.trim(),prix:prix===""?null:Number(prix),
   ville:localisation.nom,code_postal:localisation.codePostal,
   caracteristiques:{etat:slug==="emploi-services"?"Non applicable":etat,...shipping,...fields,...taxFields,...immoData,...(virtualTourUrl?{visite_virtuelle_url:virtualTourUrl}:{}),...(seasonal?{sejour:stay}:{}),...(nature?{reglement_nature_version:natureRulesVersion}:{}),localisation:{code:localisation.code,departement:localisation.departement,...(slug==='immobilier'?{latitude:localisation.latitude,longitude:localisation.longitude}:{})}},
   photos:[],statut:"brouillon"
  }).select("id").single();
  if(insertError||!ad){setMessage("Création impossible : "+(insertError?.message||"Erreur inconnue"));setBusy(false);return}
  const links:string[]=[];
  for(let i=0;i<photos.length;i++){
   const file=await optimizeListingPhoto(photos[i]);const ext=file.name.split(".").pop()?.toLowerCase()||"jpg";
   const key=user.id+"/"+ad.id+"/"+String(i+1).padStart(2,"0")+"-"+crypto.randomUUID()+"."+ext;
   const {error}=await supabase.storage.from("annonces-marketplace").upload(key,file,{contentType:file.type,upsert:false});
   if(error){setMessage("Brouillon sauvegardé ; impossible d'envoyer une photo : "+error.message);setBusy(false);return}
   links.push(supabase.storage.from("annonces-marketplace").getPublicUrl(key).data.publicUrl);
  }
  let videoUrl="";
  if(video){
   const ext=video.name.split(".").pop()?.toLowerCase()||"mp4";
   const key=user.id+"/"+ad.id+"/video-"+crypto.randomUUID()+"."+ext;
   const {error}=await supabase.storage.from("annonces-marketplace-videos").upload(key,video,{contentType:video.type,upsert:false});
   if(error){setMessage("Brouillon sauvegardé ; impossible d'envoyer la vidéo : "+error.message);setBusy(false);return}
   videoUrl=supabase.storage.from("annonces-marketplace-videos").getPublicUrl(key).data.publicUrl;
  }
   if(propertyTour&&tourInputs.length){try{await addTour("market",ad.id,tourInputs)}catch(e){setMessage("Brouillon sauvegardé : visite 360° non terminée. "+(e instanceof Error?e.message:"Vérifiez les fichiers."));setBusy(false);return}}
  const {error}=await supabase.from("annonces_marketplace").update({photos:links,video_url:videoUrl||null,caracteristiques:{etat:slug==="emploi-services"?"Non applicable":etat,...shipping,...fields,...taxFields,...immoData,...(virtualTourUrl?{visite_virtuelle_url:virtualTourUrl}:{}),...(seasonal?{sejour:stay}:{}),...(nature?{reglement_nature_version:natureRulesVersion}:{}),video_url:videoUrl,localisation:{code:localisation.code,departement:localisation.departement,...(slug==='immobilier'?{latitude:localisation.latitude,longitude:localisation.longitude}:{})}},statut:"publiee"}).eq("id",ad.id).eq("user_id",user.id);
  if(error){setMessage("Brouillon sauvegardé, publication non finalisée : "+error.message);setBusy(false);return}
  setPublishedId(ad.id);setMessage(propertyTour&&(virtualTourUrl||tourInputs.length)?"Annonce publiée avec la visite virtuelle. Retrouvez-la dans Mon compte → Mes annonces.":"Annonce publiée ! Retrouvez-la dans Mon compte → Mes annonces.");setBusy(false);
 }
 if(!category)return <main style={{padding:28}}><h1>Catégorie non trouvée</h1><a href="/deposer">Voir toutes les catégories</a></main>;
 if(slug==="automobile"){router.replace("/automobile/deposer");return <p>Redirection vers le dépôt automobile…</p>}
 const photoSection=(
 <section className="box"><h2>{slug==="immobilier"?"3":"2"}. Ajoutez vos photos et/ou une vidéo</h2>
 <p className="caption">Jusqu'à 20 photos JPG, PNG ou WEBP (10 Mo maximum chacune). Vous pouvez réorganiser vos photos.</p>
 <OrderedPhotos files={photos} onChange={setPhotos}/>
 {standardBanner&&<div className="immo-video-highlight"><ListingVideoInput file={video} onChange={setVideo} maxMb={100} maxDurationSeconds={FREE_VIDEO_SECONDS} showMinuteOption/></div>}
 {propertyTour&&<TourInputs value={tourInputs} onChange={setTourInputs}/>}
 {propertyTour&&<label>Lien vers une visite virtuelle (facultatif)
  <input type="url" maxLength={2000} value={tourLink} onChange={e=>setTourLink(e.target.value)} placeholder="https://…" aria-describedby="property-tour-link-help"/>
  <small id="property-tour-link-help">Si votre visite est déjà hébergée, ajoutez son lien public. Les visiteurs pourront l’ouvrir depuis les photos de votre annonce.</small>
 </label>}
 {!standardBanner&&<ListingVideoInput file={video} onChange={setVideo} maxMb={100} maxDurationSeconds={FREE_VIDEO_SECONDS} showMinuteOption/>}
 </section>
 );
 const informationSection=(
 <section className="box"><h2>{slug==="immobilier"?"2":"3"}. Renseignez les informations</h2>
 <div className="row"><label>Titre de l'annonce *<input maxLength={140} required placeholder={slug==="emploi-services"?"Intitulé du poste":"Décrivez précisément votre annonce"} value={titre} onChange={e=>setTitre(e.target.value)}/></label>
 <label>{seasonal?"Tarif en euros ("+units[stay.unit]+") *":slug==="immobilier"?"Prix demandé ou loyer en euros *":"Prix en euros (laisser vide si non applicable)"}<input required={slug==="immobilier"||seasonal} type="number" min={slug==="immobilier"?"0.01":"0"} step="0.01" placeholder={slug==="immobilier"?"Ex. 250000":"Ex. 150"} value={prix} onChange={e=>setPrix(e.target.value)}/></label></div>
 {eligible&&<ParcelFields value={parcel} onChange={setParcel}/>}
 <label><input type="checkbox" checked={vat} onChange={e=>setVat(e.target.checked)}/> Le prix indiqué inclut de la TVA</label>{vat&&<div><label>Taux de TVA (%)<input type="number" min="0" max="100" step="0.01" value={rate} onChange={e=>setRate(e.target.value)}/></label><label>TVA récupérable<select value={recover} onChange={e=>setRecover(e.target.value)}><option value="">Non renseignée</option><option value="oui">Oui</option><option value="non">Non</option></select></label></div>}
 <label>Description *<textarea maxLength={4000} required placeholder="État, dimensions, informations utiles, conditions…" value={description} onChange={e=>setDescription(e.target.value)}/></label>
 <div className="row">{slug==="emploi-services"?<label>Métier<select value={fields.metier??""} onChange={e=>setFields(x=>({...x,metier:e.target.value}))}><option value="">Non renseigné</option>{metierOptions(sousCategorie).map(m=><option key={m}>{m}</option>)}<option>Autre métier</option></select></label>:<label>État<select value={etat} onChange={e=>setEtat(e.target.value)}>{marketplaceConditions.map(e=><option key={e}>{e}</option>)}</select></label>}
 {categoryDetailFields(category,sousCategorie).map(ch=><label key={ch.key}>{ch.label}{ch.key==="marque"?<BrandAutocomplete label="Marque" allLabel="Non renseignée" placeholder="Tapez une lettre ou choisissez une marque" brands={brands} value={fields.marque??""} onChange={value=>setFields(x=>({...x,marque:value}))} allowCustom/>:ch.type==="select"?<select value={fields[ch.key]??""} onChange={e=>setFields(x=>({...x,[ch.key]:e.target.value}))}><option value="">Non renseigné</option>{(slug==="immobilier"&&ch.key==="transaction"?(professionalImmo?professionalTransactions.slice(1):transactions.slice(1)):ch.options)?.map(o=><option key={o}>{o}</option>)}</select>:<input type={ch.type==="number"?"number":"text"} min={ch.type==="number"?"0":undefined} value={fields[ch.key]??""} onChange={e=>setFields(x=>({...x,[ch.key]:e.target.value}))}/>}</label>)}
 </div>
 {slug==="immobilier"&&<div className="immo-depot-criteria">
  <h2>Caractéristiques et équipements du bien</h2>
  <p>Choisissez les options qui correspondent à votre bien. Elles seront utilisées dans les filtres de recherche immobilière.</p>
  {immoGroups.map((group,i)=><details className="immo-depot-options" key={group.title} open={i===0?true:undefined}>
   <summary>{group.title} <span>{group.choices.filter(x=>immoOptions.includes(x)).length} sélectionné(s)</span></summary>
   <div className="immo-depot-options-grid">{group.choices.map(choice=><label key={choice}><input type="checkbox" checked={immoOptions.includes(choice)} onChange={()=>toggleImmoOption(choice)}/>{choice}</label>)}</div>
  </details>)}
  <details className="immo-depot-options"><summary>Informations financières et surfaces complémentaires</summary><div className="row">{immoExtraFields.map(f=><label key={f.key}>{f.label}<input type={f.type} min={f.type==="number"?"0":undefined} step={f.type==="number"?"any":undefined} value={fields[f.key]??""} onChange={e=>setFields(old=>({...old,[f.key]:e.target.value}))}/></label>)}</div></details>
  <p className="caption">La classe DPE est renseignée dans les informations du bien. Le type de vendeur, les photos, la vidéo, la date de publication et les baisses de prix sont déterminés par les données de l'annonce ou du compte. La vérification ne se déclare pas soi-même.</p>
 </div>}
 {seasonal&&<div style={{margin:"16px 0",border:"1px solid #d5e0ec",borderRadius:12,padding:15}}><h2>Disponibilités et conditions du séjour</h2><StayFields value={stay} onChange={setStay} travel={travel}/></div>}
 {slug==="loisirs-voyages"&&<p className="caption">Indiquez le pays et la destination du séjour ci-dessus. La commune française ci-dessous est celle de votre activité ou de votre contact annonceur.</p>}<FranceLocation selected={localisation} onChange={setLocalisation}/>
 {slug==="immobilier"&&<label>Adresse exacte du bien (facultative, publique)<input type="text" maxLength={180} value={publicPropertyAddress} onChange={e=>setPublicPropertyAddress(e.target.value)} placeholder="Ex. 12 rue des Lilas" aria-describedby="immo-address-help"/><small id="immo-address-help">Renseignez uniquement l’adresse du bien que vous souhaitez rendre publique. Si vous laissez ce champ vide, la carte indiquera le centre ou la mairie de la commune.</small></label>}
 {slug==="immobilier"&&(localisation?<ImmoPublicDossier key={localisation.code} deposit compact code={localisation.code} city={localisation.nom} postal={localisation.codePostal} price={Number(prix)>0?Number(prix):null} surface={Number(fields.surface)>0?Number(fields.surface):null} transaction={fields.transaction||""} propertyType={sousCategorie} dpe={fields.classe_energie||""} ges={fields.classe_ges||""} dpeNumber={fields.numero_dpe||""}/>:<p style={{background:"#fff4c4",borderRadius:8,padding:12}}>Après sélection de la commune, le dossier immobilier (marché, ventes, risques, urbanisme et diagnostic renseigné) se charge automatiquement. La publication ne dépend pas de la disponibilité des sources.</p>)}
 </section>
 );
 return <main className={"depot-special"+(standardBanner?" depot-special-standard":"")+(slug==="immobilier"?" depot-special-immo":"")}>
 <style>{`
 .depot-special{font-family:Arial,Helvetica,sans-serif;color:#082455;padding:8px 4px 32px}
 .depot-special *{box-sizing:border-box}
 .depot-special .head{border-radius:15px;padding:25px;min-height:170px;background:linear-gradient(90deg,#071c48ed,#071c48ba 51%,#071c4812),url('/accueil-reel/bandeau.svg') center/cover;color:white}
 .depot-special .head.head-mode-family{background:#fff;color:#092451;border:1px solid #d5e0ec;min-height:0;padding:16px}.depot-special .head.head-mode-family h1{color:#092451}.depot-special .head.head-mode-family a{color:#164caa}
 .depot-special .head h1{font-size:clamp(25px,3vw,38px);margin:8px 0;color:#fff}
 .depot-special .head a{color:#ffdb00}
 .depot-special .steps{display:flex;flex-wrap:wrap;gap:9px;margin:16px 0}
 .depot-special .steps span{padding:10px 13px;border-radius:24px;background:#eaf2ff;font-size:13px;font-weight:800;color:#0a366e}
 .depot-special .box{background:#fff;border:1px solid #d7e3f2;border-radius:16px;padding:20px 22px;margin:16px 0;box-shadow:0 2px 10px #1c365110}
 .depot-special .box h2{font-size:22px;margin:0 0 15px}
 .depot-special .row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
 .depot-special label{display:flex;flex-direction:column;gap:8px;font-weight:700;font-size:14px;margin:9px 0}
 .depot-special input:not([type="checkbox"]):not([type="file"]),.depot-special select,.depot-special textarea{width:100%;padding:12px;border:1px solid #b6c9df;border-radius:9px;background:white;font:inherit;color:#092451}
 .depot-special textarea{min-height:115px}
 .depot-special button.main{background:#ffdb00;color:#082455;border:0;border-radius:11px;padding:14px 21px;font-weight:900;font-size:16px;cursor:pointer}
 .depot-special .video-drop{background:#f8fbff;border:2px dashed #adc6e6;padding:20px;border-radius:13px}
 .depot-special .caption{font-size:13px;color:#4f6280}
 .depot-approved-hero{margin:0 0 12px;width:100%}.depot-approved-hero .depot-back-category{display:inline-block;margin:0 0 8px;color:#174e90;font-size:15px;font-weight:650}.depot-approved-hero img{display:block;width:100%;height:auto;aspect-ratio:3/1;object-fit:contain;border-radius:12px}.depot-approved-hero h1{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
 @media(max-width:700px){.depot-approved-hero h1{position:static;width:auto;height:auto;clip-path:none;white-space:normal;margin:9px 0 0;font-size:clamp(20px,5vw,27px);line-height:1.2;color:#082455}.depot-approved-hero img{border-radius:8px}}

 @media(max-width:700px){.depot-special .row{grid-template-columns:1fr}}

 /* Dépôt immobilier : même largeur et ratio de bandeau que la page de dépôt générale. */
 html:root body .tim-shell.tim-no-sidebar:has(>.tim-content .depot-special-standard){width:calc(100% - 32px)!important;max-width:1564px!important;padding-inline:0!important;margin-inline:auto!important}
 .depot-special.depot-special-standard{padding:0 0 32px;font-size:20px;line-height:1.45}
 .depot-special-standard .listing-video-heading{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
 .depot-special-standard .listing-video-heading label{flex:1 1 240px;min-width:0}
 .depot-special-standard .listing-video-option{border:1px solid #d5e0ec;border-radius:10px;padding:10px 14px;background:#f4f8ff;color:#174e90;font-size:17px;font-weight:700}
 .depot-special-standard .listing-video-option strong{color:#082455}
 .depot-special-standard .immo-video-highlight{margin:18px 0 22px;padding:clamp(16px,2vw,24px);background:#174e90;color:#fff;border-radius:14px;border:1px solid #174e90}
 .depot-special-standard .immo-video-highlight .listing-video-heading{gap:16px;align-items:center}
 .depot-special-standard .immo-video-highlight .listing-video-heading label{font-size:clamp(19px,1.8vw,25px);line-height:1.3;font-weight:800;gap:12px;margin:0;color:#fff}
 .depot-special-standard .immo-video-highlight input[type="file"]{display:block;width:100%;font-size:16px;color:#fff}
 .depot-special-standard .immo-video-highlight input[type="file"]::file-selector-button{background:#fff;color:#174e90;font-size:17px;font-weight:750;border:0;border-radius:8px;padding:10px 16px;margin-right:10px;cursor:pointer}
 .depot-special-standard .immo-video-highlight .listing-video-option{background:#ffdb00;border:0;color:#174e90;padding:14px 20px;text-align:center;min-width:190px;font-size:17px}
 .depot-special-standard .immo-video-highlight .listing-video-option strong{display:block;color:#082455;font-size:clamp(23px,2vw,30px);line-height:1.25}
 .depot-special-standard .immo-video-highlight p{color:#fff;margin:12px 0 0}
 .depot-special-standard .immo-video-highlight p[role="alert"]{background:#fff;color:#a21c1c;padding:8px 12px;border-radius:8px}
 @media(max-width:700px){.depot-special-standard .immo-video-highlight .listing-video-option{width:100%;min-width:0}.depot-special-standard .immo-video-highlight .listing-video-heading label{flex-basis:100%}}

 @media(max-width:760px){html:root body .tim-shell.tim-no-sidebar:has(>.tim-content .depot-special-standard){width:calc(100% - 16px)!important}}
 .depot-special-standard .head{width:100%;aspect-ratio:1024/315;min-height:0;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;padding:clamp(18px,3vw,40px);border-radius:0}
 .depot-special-standard .head h1{font-size:clamp(30px,3.8vw,52px);line-height:1.12;margin:12px 0;font-weight:800}
 .depot-special-standard .head p{font-size:clamp(17px,1.65vw,23px);line-height:1.4;margin:0}
 .depot-special-standard .head a{font-size:18px}
 .depot-special-standard .steps span{font-size:19px;line-height:1.3;flex:1 1 150px;text-align:center}
 .depot-special-standard .box h2{font-size:32px;line-height:1.25}
 .depot-special-standard .box label{font-size:20px;line-height:1.4}
 .depot-special-standard .box :is(input:not([type="checkbox"]):not([type="file"]),select,textarea){font-size:20px!important;line-height:1.35}
 .depot-special-standard .box :is(p,small,.caption,.photo-quality){font-size:18px!important;line-height:1.5}
 .depot-special-standard .box button.main{font-size:21px}
 .depot-special-standard .immo-depot-criteria{margin:24px 0 18px}
 .depot-special-standard .immo-depot-options{border:1px solid #d5e0ec;border-radius:10px;margin:12px 0;padding:0 16px 10px;background:#f8fbff}
 .depot-special-standard .immo-depot-options summary{padding:14px 0;color:#174e90;font-size:21px;font-weight:800;cursor:pointer}
 .depot-special-standard .immo-depot-options summary span{font-size:15px;font-weight:600;margin-left:12px}
 .depot-special-standard .immo-depot-options-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:4px 14px}
 .depot-special-standard .immo-depot-options-grid label{display:flex;flex-direction:row;align-items:flex-start;gap:9px;font-size:18px;margin:6px 0}
 .depot-special-standard .immo-depot-options-grid input{width:20px;height:20px;margin-top:3px;flex-shrink:0;accent-color:#174e90}

 @media(max-width:700px){
 .depot-special-standard .head{aspect-ratio:1024/315;min-height:205px;padding:16px}
 .depot-special-standard .head h1{font-size:30px}
 .depot-special-standard .head p,.depot-special-standard .head a{font-size:16px}
 .depot-special-standard .box{padding:16px}
 .depot-special-standard .box h2{font-size:26px}
 .depot-special-standard .box label,.depot-special-standard .box :is(input:not([type="checkbox"]):not([type="file"]),select,textarea){font-size:18px!important}
 .depot-special-standard .steps span{font-size:17px;flex:1 1 125px}
 }
 
 .depot-special .steps span{background:#ffdb00!important;border:1px solid #e6bf00;color:#082b60!important;font-weight:850;font-size:clamp(16px,1.4vw,19px);border-radius:10px;padding:12px 14px}
 .depot-special .box h2{background:#082b60!important;color:#ffdb00!important;border-radius:11px;padding:14px 18px;font-weight:900;line-height:1.25}
 @media(max-width:600px){.depot-special .box h2{font-size:clamp(21px,5.7vw,26px);padding:11px 13px}.depot-special .steps span{font-size:16px;padding:10px}}

 /* Dépôt immobilier : offre de lancement mise en valeur au-dessus des étapes. */
 .depot-special-immo .immo-launch-offer{display:flex;flex-direction:column;align-items:center;gap:4px;background:#082b60;color:#ffdb00;border-radius:12px;padding:15px 20px;margin:12px 0;text-align:center;line-height:1.22}
 .depot-special-immo .immo-launch-offer>span:first-child{font-size:clamp(20px,1.9vw,27px);font-weight:850}
 .depot-special-immo .immo-launch-offer>strong{font-size:clamp(27px,3vw,42px);line-height:1.15;font-weight:900;color:#ffdb00}
 .depot-special-immo .immo-launch-offer>span:last-child{font-size:clamp(19px,1.65vw,24px);font-weight:750;color:#fff}
 @media(max-width:600px){.depot-special-immo .immo-launch-offer{padding:14px 12px}.depot-special-immo .immo-launch-offer>strong{font-size:clamp(25px,6.8vw,32px)}}

`}</style>
 {standardBanner?<header className="depot-approved-hero"><a className="depot-back-category" href="/deposer">← Choisir une autre catégorie</a><img src={"/depot/rubriques/"+slug+".webp"} alt={bannerTitle+" — TOUT ICI ANNONCES"}/><h1>{bannerTitle}</h1></header>:<header className="head"><a href="/deposer">← Choisir une autre catégorie</a><h1>{category.icone} Déposer une annonce : {category.nom}</h1><p>{category.resume} · 100 % gratuit pour les particuliers</p></header>}
 {slug==="immobilier"?<div className="immo-launch-offer"><span>OFFRE DE LANCEMENT</span><strong>VOTRE VIDÉO OFFERTE* — 30 secondes</strong><span>Pour un maximum d’efficacité</span></div>:<div style={{background:"#082b60",color:"#ffdb00",borderRadius:12,padding:"13px 18px",margin:"12px 0",textAlign:"center",fontSize:"clamp(17px,2vw,24px)",fontWeight:900}}>VOTRE VIDÉO OFFERTE* — 30 s gratuites · options à venir : 1 min / 1 € · 2 min / 2 €</div>}
<div className="steps">{(slug==="immobilier"?["1. Sous-catégorie","2. Renseignez les informations","3. Photos & vidéo","4. Vérification","5. Publication"]:["1. Sous-catégorie","2. Photos & vidéo","3. Informations","4. Vérification","5. Publication"]).map(x=><span key={x}>{x}</span>)}</div>
 <section className="box"><h2>1. Choisissez une sous-catégorie</h2>
 <label>Type d'annonce<select required value={sousCategorie} onChange={e=>{const next=e.target.value;setSousCategorie(next);if(slug==="emploi-services")setFields(prev=>({...prev,metier:""}));if(slug==="autres"&&!["Accessoires pour animaux","Services animaliers"].includes(next))setFields(prev=>({...prev,espece:""}));if(slug==="immobilier"){const nextPro=professionalTypes.includes(next);const valid=new Set(declarativeImmoGroups(nextPro).flatMap(g=>g.choices));setImmoOptions(prev=>prev.filter(x=>valid.has(x)));setFields(prev=>{const out={...prev};const tx=nextPro?professionalTransactions.slice(1):transactions.slice(1);if(out.transaction&&!tx.includes(out.transaction))delete out.transaction;if(!nextPro)for(const f of immoPreciseFields)if(!["charges","taxe_fonciere","rentabilite","depot_garantie","loyer_mensuel","revenus_locatifs"].includes(f.key))delete out[f.key];return out});}setParcel(emptyParcel);setNatureConfirmed(false);if(next==="Voyages")setStay(x=>({...x,unit:"sejour"}));else if(stay.unit==="voyageur"||next==="Location saisonnière")setStay(x=>({...x,unit:"nuit"}))}}><option value="">Choisir une sous-catégorie</option>{category.sousCategories.filter(s=>slug!=="loisirs-culture"||s!==natureGroup&&!natureSubcategories.includes(s)).map(s=><option key={s} value={s}>{slug==="loisirs-voyages"&&s==="Location saisonnière"?"Location saisonnière et séjour":s}</option>)}{slug==="loisirs-culture"&&<optgroup label={natureGroup}>{natureSubcategories.map(s=><option key={s}>{s}</option>)}</optgroup>}</select></label>
 {slug==="loisirs-culture"&&natureSubcategories.includes(sousCategorie)&&<div style={{background:"#ffdb00",border:"1px solid #ffdb00",padding:15,borderRadius:10,lineHeight:1.55}}><strong>Règlement Pêche & Nature</strong><p>Les armes, munitions, pièces d’armes et articles réglementés sont interdits. Les captures de pêche de loisir et les spécimens d’espèces protégées ne sont pas acceptés.</p><a href="/reglement-nature" target="_blank" rel="noopener noreferrer">Lire les règles de publication par catégorie</a><label style={{flexDirection:"row",alignItems:"flex-start",fontWeight:600}}><input type="checkbox" checked={natureConfirmed} onChange={e=>setNatureConfirmed(e.target.checked)}/> Je confirme que mon annonce respecte le règlement et que le matériel proposé est autorisé.</label></div>}
 {category.slug==="maison-bricolage-jardin"&&<p className="caption">Bricolage, matériaux de construction, outillage et jardinage disposent de sous-catégories distinctes.</p>}
 </section>
 {slug==="immobilier"?<>{informationSection}{photoSection}</>:<>{photoSection}{informationSection}</>}
 <section className="box"><h2>4. Vérifiez et prévisualisez</h2>
 <div style={{background:"#f5f8ff",padding:17,borderRadius:12}}><strong style={{fontSize:20}}>{titre||"Titre de votre annonce"}</strong><p>{slug==="loisirs-voyages"&&sousCategorie==="Location saisonnière"?"Location saisonnière et séjour":sousCategorie||"Sous-catégorie"} · {prix?Number(prix).toLocaleString("fr-FR")+" €"+(seasonal?" "+units[stay.unit]:""):"Prix non indiqué"} · {localisation?.nom||"Localisation à compléter"}</p>
 <p style={{whiteSpace:"pre-wrap"}}>{description||"Votre description apparaîtra ici."}</p>
 <p className="caption">{photos.length} photo(s){video?" · 1 vidéo":""}</p>{slug==="immobilier"&&immoOptions.length>0&&<p><strong>Équipements : </strong>{immoOptions.join(" · ")}</p>}{standardBanner&&slug!=="immobilier"&&<p>{categoryDetailFields(category,sousCategorie).filter(f=>fields[f.key]).map(f=>f.label+" : "+fields[f.key]).join(" · ")}{slug==="emploi-services"&&fields.metier?" · "+fields.metier:""}</p>}</div>
 <label style={{flexDirection:"row",alignItems:"start",fontWeight:500}}><input type="checkbox" checked={confirmed} onChange={e=>setConfirmed(e.target.checked)}/> <span>Je confirme l'exactitude de mon annonce et le respect du <a href="/reglement-annonces" target="_blank" rel="noopener noreferrer">règlement général des annonces</a> et de la législation applicable.</span></label>
 </section>
 <section className="box"><h2>5. Publiez votre annonce</h2>
 <p>Publication gratuite pour les particuliers. Votre annonce apparaîtra dans votre espace « Mes annonces ».</p>
 {auth?<p className="caption">Connecté : {email}</p>:<p>Connectez-vous dans <a href="/compte">Mon compte</a> avant publication.</p>}
 <button type="button" className="main" disabled={busy||Boolean(publishedId)||(nature&&!natureConfirmed)} onClick={()=>void publish()}>{busy?"Publication en cours…":publishedId?"✓ Annonce publiée":"Publier gratuitement"}</button>
 {message&&<p role="status" style={{fontWeight:700,marginTop:13}}>{message}</p>}
 {publishedId&&<p><a href={"/annonces/"+publishedId}>Voir mon annonce publiée →</a> · <a href="/compte/annonces">Mes annonces</a></p>}
 </section></main>;
}
