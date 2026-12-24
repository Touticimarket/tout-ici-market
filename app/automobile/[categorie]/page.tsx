"use client";
import VehicleBanner from "../../components/VehicleBanner";
import {automobileCharacteristics,readAutomobileFilters,matchesAutomobileCharacteristics,type AutomobileFilters,type AutomobileCharacteristic} from "../../lib/automobileCharacteristics";
import {useEffect,useMemo,useRef,useState} from "react";
import SaveSearchButton from "../../components/SaveSearchButton";
import FavoriteAnnonceButton,{recordAutoEvent} from "../../components/FavoriteAnnonceButton";
import BrandAutocomplete from "../../components/BrandAutocomplete";
import {truckModelsByBrand,vehicleBrandSuggestions} from "../../lib/vehicleBrandSuggestions";
import {matchesVehicleColor,recordedVehicleColor,vehicleColors} from "../../lib/vehicleColors";
import CommuneSelect,{type CommuneOption} from "../../components/CommuneSelect";
import AroundMeButton,{type SearchCenter} from "../../components/AroundMeButton";
import {SEARCH_RADIUS_OPTIONS,distanceKm} from "../../lib/searchRadius";
import {useParams} from "next/navigation";
import VehicleSearchPage from "../VehicleSearchPage";
import VehicleCategoryNav from "../../components/VehicleCategoryNav";
import VehicleQuickSearch from "../../components/VehicleQuickSearch";
import VehicleResultsLayout from "../../components/VehicleResultsLayout";
import VehicleEquipmentPicker from "../../components/VehicleEquipmentPicker";
import {vehicleEquipment} from "../../lib/vehicleEquipment";
import {type VehicleHistory,historyValue,origins,ownerCounts,brandKey,sameBrand,norm,matchesModel,configs as dedicatedVehicleConfigs} from "../../lib/vehicleSearchFilters";
import {supabase} from "../../lib/supabaseClient";
import ShareLinks from "../../components/ShareLinks";
import {CircleDot, Caravan, Sailboat, Bike, Wrench, Disc3, Armchair, Droplet, CarFront, LayoutGrid, List as ListIcon, MapPin, Fuel, Gauge, CalendarDays, Settings2} from "lucide-react";

import {loadVehicleCatalogue,type VehicleOption} from "../../lib/vehicleCatalogue";
type Option=VehicleOption;
import {autoSpecimens,specimenHref,specimenPrefix,specimenGroupHref} from "../../lib/autoSpecimens";
import SpecimenCover from "../../components/SpecimenCover";
import VehicleCover from "../../components/VehicleCover";
import {colmarReference,colmarShowroomHref} from "../../lib/colmarStock";
import {dealerMatch} from "../../lib/dealerMatches";
import {isRegionalVehicle, regionalVehicleHref, regionalVehicles} from "../../lib/regionalVehicles";

const oldTestId="f5e52f36-abef-41ce-b0ee-db277bd6da06";
const isSpecimen=(id:string)=>id.startsWith(specimenPrefix);
const adHref=(id:string)=>isSpecimen(id)?specimenHref(id):isRegionalVehicle(id)?regionalVehicleHref(id):"/annonce/"+id;
type Annonce=VehicleHistory & {transmission?:string|null;norme_euro?:string|null;id:string;marque:string|null;modele:string|null;finition:string|null;prix:number|null;annee:number|null;kilometrage:number|null;ville:string|null;carburant:string|null;boite:string|null;puissance_ch:number|null;departement:string|null;options:string[]|null;description:string|null;photos?:string[]|null;code_postal?:string|null;couleur?:string|null;nombre_portes?:number|null;nombre_places?:number|null;carrosserie?:string|null;latitude?:number|null;longitude?:number|null;type_vendeur?:string|null};
const categories:Record<string,{title:string;icon:string;dbTypes:string[]}>={
"voitures":{title:"Automobile",icon:"🚘",dbTypes:["voiture","voitures","automobile"]},
"utilitaires":{title:"Utilitaires",icon:"🚐",dbTypes:["utilitaire","utilitaires"]},
"camions":{title:"Camions",icon:"🚚",dbTypes:["camion","camions","poids-lourd"]},
"caravaning":{title:"Caravaning & Camping-car",icon:"🚍",dbTypes:["caravaning","camping-car","camping-cars","caravane"]},
"camping-cars":{title:"Caravaning & Camping-car",icon:"🚍",dbTypes:["caravaning","camping-car","camping-cars","caravane"]},
"remorques":{title:"Remorques",icon:"🛻",dbTypes:["remorque","remorques"]},
"motos":{title:"Motos, Scooters & Quads",icon:"🏍️",dbTypes:["moto","motos","scooter","scooters","quad","quads"]},
"velos":{title:"Vélos & Trottinettes",icon:"🚲",dbTypes:["velo","velos","vélo","vélos","vae"]},
"nautisme":{title:"Nautisme",icon:"⛵",dbTypes:["nautisme","bateau","bateaux","jet-ski","voilier"]},
"vans-amenages":{title:"Vans & Aménagés",icon:"🚐",dbTypes:["van","van-amenage","vans-amenages","fourgon-amenage"]},
"autres-vehicules":{title:"Autres véhicules",icon:"🚜",dbTypes:["autres-vehicules","tracteur","tracteurs","engin"]},
"equipement-auto":{title:"Équipements, pièces et entretien auto",icon:"⚙️",dbTypes:["equipement-auto","pieces-accessoires","entretien-consommables"]},
"equipement-moto":{title:"Équipements et accessoires moto",icon:"🏍️",dbTypes:["equipement-moto","equipement-motos"]},
"equipement-caravaning":{title:"Équipements camping-car et caravaning",icon:"🚍",dbTypes:["equipement-caravaning"]},
"equipement-nautisme":{title:"Équipements nautiques",icon:"⛵",dbTypes:["equipement-nautisme"]},
"equipement-velos":{title:"Équipements vélos et trottinettes",icon:"🚲",dbTypes:["equipement-velos"]},
"services-mecaniques":{title:"Services et réparation mécanique",icon:"🛠️",dbTypes:["services-mecaniques"]},
"pneus-jantes":{title:"Pneus et jantes",icon:"⚙️",dbTypes:["pneus-jantes"]},
"pieces-accessoires":{title:"Équipements, pièces et entretien auto",icon:"⚙️",dbTypes:["equipement-auto","pieces-accessoires","entretien-consommables"]},
"entretien-consommables":{title:"Équipements, pièces et entretien auto",icon:"⚙️",dbTypes:["equipement-auto","pieces-accessoires","entretien-consommables"]},
"autres-equipements":{title:"Autres équipements & services",icon:"⚙️",dbTypes:["autres-equipements"]}
};
const vehiculeTabs=[
 {slug:"voitures",label:"Automobiles",image:"/auto-reel/voitures.svg"},
 {slug:"motos",label:"Motos, Scooters & Quads",image:"/auto-reel/motos.svg"},
 {slug:"caravaning",label:"Caravaning & Camping-car",image:"/auto-reel/caravaning.svg"},
 {slug:"utilitaires",label:"Utilitaires",image:"/auto-reel/utilitaires.svg"},
 {slug:"camions",label:"Camions",image:"/auto-reel/camions.svg"},
 {slug:"remorques",label:"Remorques",image:"/auto-reel/remorques.svg"},
 {slug:"velos",label:"Vélos",image:"/auto-reel/velos.svg"},
 {slug:"nautisme",label:"Nautisme",image:"/auto-reel/nautisme.svg"},
 {slug:"autres-vehicules",label:"Autres véhicules",image:"https://images.unsplash.com/photo-1618346976725-71ee4a1ecc89?auto=format&fit=crop&w=960&h=560&q=85"}
];
const equipementTabs=[
 {slug:"equipement-auto",label:"Équipements, pièces et entretien auto",Icon:Armchair,photo:"/equipements-hd/auto.webp"},
 {slug:"equipement-moto",label:"Équipements et accessoires moto",Icon:Wrench,photo:"/equipements-hd/moto.webp"},
 {slug:"equipement-nautisme",label:"Équipements nautiques",Icon:Sailboat,photo:"/equipements-hd/nautisme.webp"},
 {slug:"equipement-caravaning",label:"Équipements camping-car et caravaning",Icon:Caravan,photo:"/equipements-hd/caravaning.webp"},
 {slug:"equipement-velos",label:"Équipements vélos et trottinettes",Icon:Bike,photo:"/equipements-hd/velos.webp"},
 {slug:"pneus-jantes",label:"Pneus et jantes",Icon:CircleDot,photo:"/equipements-hd/pneus.webp"},
 {slug:"services-mecaniques",label:"Services et réparation mécanique",Icon:Wrench,photo:"/equipements-hd/services.webp"},
];
/* Positions identiques à la grille Automobile validée : 5 colonnes x 2 rangées. */
const tabPhotoPositions={
 voitures:"0% 0%",utilitaires:"25% 0%",camions:"50% 0%",
 caravaning:"75% 0%",remorques:"100% 0%",motos:"0% 100%",
 velos:"25% 100%",nautisme:"50% 100%",
 "vans-amenages":"75% 100%"
} as const;
const regionalAds: (Annonce & {category:string;regionalTitle:string;sourcePrice?:string})[]=regionalVehicles.map(vehicle=>({
 id:vehicle.id,category:vehicle.category,regionalTitle:vehicle.title,sourcePrice:vehicle.specs["Prix affiché par le vendeur"],
 marque:vehicle.brand,modele:vehicle.model,finition:null,prix:vehicle.price,annee:vehicle.year,kilometrage:vehicle.km,
 ville:vehicle.city,code_postal:vehicle.postalCode,departement:vehicle.postalCode.slice(0,2),carburant:null,
 boite:vehicle.specs["Boîte de vitesses"]??null,couleur:vehicle.specs.Couleur??null,puissance_ch:null,options:vehicle.equipment,
 description:`${vehicle.seller} · Catalogue du vendeur`,photos:vehicle.photos,type_vendeur:"professionnel",
}));
const regionalAdsById=new Map(regionalAds.map(record=>[record.id,record]));

export default function CategorieVehicules({forcedSlug}:{forcedSlug?:string}={}){
 const params=useParams();const requested=forcedSlug||(typeof params.categorie==="string"?params.categorie:"");
 const dedicated=["camping-cars","vans-amenages"].includes(requested)?"caravaning":requested;
 if(Object.prototype.hasOwnProperty.call(dedicatedVehicleConfigs,dedicated))return <VehicleSearchPage key={dedicated} slug={dedicated}/>;
 return <LegacyCategorieVehicules key={requested} forcedSlug={requested}/>;
}
function matchesPartReference(description:string|null,model:string|null,input:string){
 const normalize=(text:string)=>text.toUpperCase().replace(/[\s.\-/]/g,"");
 const expected=normalize(input);
 if(!expected)return false;
 const labels=/^(?:Référence constructeur \(OEM\)|Référence de la pièce|Référence du produit|Référence OEM|Référence constructeur)\s*:\s*(.+)$/gim;
 const candidates=Array.from((description??"").matchAll(labels),m=>m[1]);
 return (candidates.length?candidates:[model??""]).some(value=>normalize(value)===expected);
}
const stockOptionPrefix="stock:";
function searchOptions(references:Option[], values:(string|null|undefined)[], key:(v:string)=>string, activeId=""){
 const counts=new Map<string,number>();
 const merged=new Map<string,Option>();
 for(const row of references){const k=key(row.nom);if(!merged.has(k)||row.id===activeId)merged.set(k,row);}
 for(const value of values){
  if(!value?.trim())continue;
  const k=key(value);counts.set(k,(counts.get(k)??0)+1);
  const localId=stockOptionPrefix+value;
  if(!merged.has(k)||localId===activeId)merged.set(k,{id:localId,nom:value});
 }
 return [...merged].map(([k,row])=>({...row,count:counts.get(k)})).sort((a,b)=>Number(Boolean(b.count))-Number(Boolean(a.count))||a.nom.localeCompare(b.nom,"fr",{numeric:true,sensitivity:"base"}));
}
const optionName=(id:string)=>id.startsWith(stockOptionPrefix)?id.slice(stockOptionPrefix.length):"";

function LegacyCategorieVehicules({forcedSlug}:{forcedSlug?:string}={}){
const params=useParams();const slug=forcedSlug||(typeof params.categorie==="string"?params.categorie:"");
const tabsScrollRef=useRef<HTMLElement|null>(null);
const category=categories[slug];
const catalogueKind=slug==="motos"?"moto":"auto";
const [marques,setMarques]=useState<Option[]>([]);
const [modeles,setModeles]=useState<Option[]>([]);
const [finitions,setFinitions]=useState<Option[]>([]);
const [annonces,setAnnonces]=useState<Annonce[]>([]);
const [marqueId,setMarqueId]=useState("");const [modeleId,setModeleId]=useState("");
const [finitionId,setFinitionId]=useState("");
const [prixMin,setPrixMin]=useState("");const [prixMax,setPrixMax]=useState("");
const [anneeMin,setAnneeMin]=useState("");const [anneeMax,setAnneeMax]=useState("");
const [kmMin,setKmMin]=useState("");const [kmMax,setKmMax]=useState("");const [carburant,setCarburant]=useState("");
const [puissanceMin,setPuissanceMin]=useState("");const [puissanceMax,setPuissanceMax]=useState("");
const [departement,setDepartement]=useState("");const [reference,setReference]=useState("");const [motCle,setMotCle]=useState("");
const [equipements,setEquipements]=useState<string[]>([]);
const [couleur,setCouleur]=useState("");const [portes,setPortes]=useState("");const [places,setPlaces]=useState("");const [carrosserie,setCarrosserie]=useState("");
const carrosseries=["Citadine","Berline","Break","SUV","Crossover","Coupé","Cabriolet","Monospace","4x4","Pick-up","Collection","Autre"];
const listeEquipements=["GPS","Apple CarPlay","Android Auto","Caméra recul","Caméra 360","Radar arrière","Sièges chauffants","Toit panoramique","Régulateur adaptatif","Attelage","Feux LED","Jantes alu"];
const toggleEquipement=(item:string)=>setEquipements(old=>old.includes(item)?old.filter(x=>x!==item):[...old,item]);
const [boite,setBoite]=useState("");const [ville,setVille]=useState("");const [tri,setTri]=useState("recent");
const [displayMode,setDisplayMode]=useState<"grid"|"list">("list");
const [typeVendeur,setTypeVendeur]=useState("");const [rayon,setRayon]=useState("france");const [commune,setCommune]=useState<CommuneOption|null>(null);const [myPosition,setMyPosition]=useState<SearchCenter|null>(null);
const [origineVehicule,setOrigineVehicule]=useState("");
const [proprietaires,setProprietaires]=useState("");
const [carFilters,setCarFilters]=useState<AutomobileFilters>({});
const setCarFilter=(key:keyof AutomobileFilters,value:string)=>setCarFilters(old=>({...old,[key]:value}));
const reset=()=>{setCarFilters({});setReference("");setOrigineVehicule("");setProprietaires("");setMarqueId("");setModeleId("");setFinitionId("");setPrixMin("");setPrixMax("");setAnneeMin("");setAnneeMax("");setKmMin("");setKmMax("");setCarburant("");setBoite("");setVille("");setTri("recent");setPuissanceMin("");setPuissanceMax("");setDepartement("");setMotCle("");setEquipements([]);setCouleur("");setPortes("");setPlaces("");setCarrosserie("");setTypeVendeur("");setRayon("france");setCommune(null);setMyPosition(null)};
const [loading,setLoading]=useState(true);const [error,setError]=useState("");
const restoreModelId=useRef("");const restoreFinitionId=useRef("");
const freeQuery=useRef("");
const [listingsUnavailable,setListingsUnavailable]=useState(false);
useEffect(()=>{
 const params=new URLSearchParams(window.location.search);const search=params.get("f");
 const plain=(params.get("q")||"").trim();
 const requestedColor=params.get("couleur")||"";if(vehicleColors.includes(requestedColor))setCouleur(requestedColor);
 if(plain){freeQuery.current=plain;const q=plain.toLocaleLowerCase("fr");
 if(/diesel|gazole/.test(q))setCarburant("Diesel");else if(/hybride rechargeable|phev/.test(q))setCarburant("Hybride rechargeable");else if(/hybride/.test(q))setCarburant("Hybride");else if(/electrique|électrique/.test(q))setCarburant("Électrique");else if(/essence/.test(q))setCarburant("Essence");
 if(/automatique|\bauto\b|\beat8\b|\bdsg\b/.test(q))setBoite("Automatique");else if(/manuelle|\bbvm\b/.test(q))setBoite("Manuelle");
 }
 if(!search)return;
 try{
 const x=JSON.parse(search) as Record<string,unknown>;
 const read=(key:string)=>typeof x[key]==="string"?String(x[key]):"";
 restoreModelId.current=read("modeleId");restoreFinitionId.current=read("finitionId");
 setMarqueId(read("marqueId"));setPrixMin(read("prixMin"));setPrixMax(read("prixMax"));
 setAnneeMin(read("anneeMin"));setAnneeMax(read("anneeMax"));setKmMin(read("kmMin"));setKmMax(read("kmMax"));
 setCarburant(read("carburant"));setBoite(read("boite"));setVille(read("ville"));setDepartement(read("departement"));
 setPuissanceMin(read("puissanceMin"));setPuissanceMax(read("puissanceMax"));setMotCle(read("motCle"));setReference(read("reference"));
 setCouleur(requestedColor||read("couleur"));setPortes(read("portes"));setPlaces(read("places"));setCarrosserie(read("carrosserie"));
 setOrigineVehicule(read("origineVehicule"));setProprietaires(read("proprietaires"));setCarFilters(readAutomobileFilters(x.carFilters));
 setTypeVendeur(read("typeVendeur"));setRayon(read("rayon")||"france");
 if(x.commune&&typeof x.commune==="object"){const c=x.commune as CommuneOption;if(typeof c.latitude==="number"&&typeof c.longitude==="number")setCommune(c);}
 if(Array.isArray(x.equipements))setEquipements(x.equipements.filter((e):e is string=>typeof e==="string"));
 }catch{setError("Les critères de la recherche enregistrée sont invalides.");}
},[]);

useEffect(()=>{if(!category){setLoading(false);return;}let mounted=true;
async function loadListings(){
 const rows:Annonce[]=[]; const pageSize=200;
 for(let start=0;;start+=pageSize){
  const {data,error}=await supabase.from("annonces_auto").select("id,marque,modele,finition,prix,annee,kilometrage,ville,carburant,boite,puissance_ch,departement,options,description,couleur,nombre_portes,nombre_places,carrosserie,photos,code_postal,latitude,longitude,type_vendeur,vehicule_importe,premiere_main,details_complementaires,transmission,norme_euro").eq("statut","publiee").neq("id",oldTestId).in("type_vehicule",category.dbTypes).order("created_at",{ascending:false}).order("id").range(start,start+pageSize-1);
  if(error||!mounted)return {data:rows,error};
  rows.push(...(data??[]));
  if((data?.length??0)<pageSize)return {data:rows,error:null};
 }
}
async function load(){setLoading(true);const [m,a]=await Promise.all([
(slug==="voitures"?loadVehicleCatalogue(catalogueKind,"marque"):Promise.resolve([] as Option[])).then(data=>({data,error:null as Error|null})).catch((error:Error)=>({data:[] as Option[],error})),
loadListings()
]);if(!mounted)return;
if(m.error||a.error)setError("Impossible de récupérer toutes les données. Vérifiez la connexion et les autorisations de lecture Supabase.");
setListingsUnavailable(Boolean(a.error));setMarques(m.data??[]);setAnnonces(a.error?[]:a.data??[]);setLoading(false);
 if(freeQuery.current&&m.data?.length){const q=" "+freeQuery.current.toLocaleLowerCase("fr")+" ";
 const found=[...m.data].sort((x,y)=>y.nom.length-x.nom.length).find(b=>q.includes(" "+b.nom.toLocaleLowerCase("fr")+" "));
 if(found)setMarqueId(found.id);else setMotCle(freeQuery.current);
 }}
void load();return()=>{mounted=false;};},[slug]);
useEffect(()=>{let mounted=true;setModeles([]);setModeleId("");setFinitions([]);setFinitionId("");if(!marqueId)return;
async function loadModels(){let data:Option[]=[];let error:Error|null=null;const id=optionName(marqueId)?marques.find(row=>sameBrand(row.nom,optionName(marqueId)))?.id:marqueId;try{if(id)data=await loadVehicleCatalogue(catalogueKind,"modele",id);}catch(e){error=e instanceof Error?e:new Error("Chargement des modèles impossible");}
if(!mounted)return;if(error)setError("Impossible de charger les modèles.");else {setModeles(data??[]);if(restoreModelId.current){setModeleId(restoreModelId.current);restoreModelId.current="";}
 else if(freeQuery.current){const q=" "+freeQuery.current.toLocaleLowerCase("fr")+" ";
 const found=[...(data??[])].sort((x,y)=>y.nom.length-x.nom.length).find(m=>q.includes(" "+m.nom.toLocaleLowerCase("fr")+" "));if(found)setModeleId(found.id);}
 }}
void loadModels();return()=>{mounted=false;};},[marqueId,catalogueKind]);
useEffect(()=>{let mounted=true;setFinitions([]);setFinitionId("");if(!modeleId)return;
async function loadFinitions(){let data:Option[]=[];let error:Error|null=null;try{if(!optionName(modeleId))data=await loadVehicleCatalogue(catalogueKind,"finition",modeleId);}catch(e){error=e instanceof Error?e:new Error("Chargement des finitions impossible");}if(!mounted)return;if(error)setError("Impossible de charger les finitions.");else {setFinitions(data??[]);if(restoreFinitionId.current){setFinitionId(restoreFinitionId.current);restoreFinitionId.current="";}}}
void loadFinitions();return()=>{mounted=false;};},[modeleId,catalogueKind]);
const finition=(finitions.find(x=>x.id===finitionId)?.nom||optionName(finitionId)).toLocaleLowerCase("fr");
const marque=marques.find(x=>x.id===marqueId)?.nom??optionName(marqueId);
const modele=modeles.find(x=>x.id===modeleId)?.nom??optionName(modeleId);
const criteres=useMemo(()=>({marqueId,modeleId,finitionId,prixMin,prixMax,anneeMin,anneeMax,kmMin,kmMax,puissanceMin,puissanceMax,carburant,boite,ville,departement,motCle,reference,equipements,couleur,portes,places,carrosserie,origineVehicule,proprietaires,typeVendeur,rayon,commune,carFilters}),[marqueId,modeleId,finitionId,prixMin,prixMax,anneeMin,anneeMax,kmMin,kmMax,puissanceMin,puissanceMax,carburant,boite,ville,departement,motCle,reference,equipements,couleur,portes,places,carrosserie,origineVehicule,proprietaires,typeVendeur,rayon,commune,carFilters]);

const bmwDemoId="b9a2c202-8c6b-4dd1-9cab-b5c27c217465";
const bmwDemo:Annonce={id:bmwDemoId,marque:"BMW",modele:"iX1",finition:"xDrive30 xLine",prix:35450,annee:null,kilometrage:null,ville:"Koblenz (Allemagne)",carburant:"Électrique",boite:"Automatique",puissance_ch:null,departement:null,options:[],description:"Annonce de test, démonstration uniquement, non à vendre.",photos:["https://img.classistatic.de/api/v1/mo-prod/images/09/095c1f6c-99d8-4d00-9ed1-8a57b775c790?rule=mo-1600"],code_postal:"DE-56073",couleur:"Blanc",nombre_portes:null,nombre_places:null,carrosserie:"SUV",latitude:null,longitude:null,type_vendeur:"professionnel"};
const specimenAds:Annonce[]=autoSpecimens.map(r=>{
 const official=colmarReference(r.id);
 return {id:r.id,marque:r.marque,modele:r.modele,finition:r.finition,prix:r.price,annee:r.annee,kilometrage:r.kilometrage,ville:r.city,carburant:r.carburant,boite:r.boite,puissance_ch:official?.power??null,departement:official?"68":null,code_postal:official?"68180":null,couleur:official?.color??null,options:[],description:r.g+" · "+r.shop+(official?" · Catalogue vendeur":" · SPÉCIMEN non à vendre"),photos:official?[official.cover]:dealerMatch(r.id)?.photos.slice(0,1)??[],type_vendeur:"professionnel"};
});
const publishedIds=useMemo(()=>new Set(annonces.map(a=>a.id)),[annonces]);
const stock=useMemo(()=>{
 const examples=slug==="voitures"?[bmwDemo,...specimenAds]:regionalAds.filter(a=>a.category===slug);
 return [...examples.filter(a=>!publishedIds.has(a.id)),...annonces];
},[slug,annonces,publishedIds]);
const fallbackBrands=(vehicleBrandSuggestions[slug]??[]).map(nom=>({id:stockOptionPrefix+nom,nom}));
const stockBrands=searchOptions([...marques,...fallbackBrands],stock.map(a=>a.marque),brandKey,marqueId);
const truckModels=slug==="camions"?(Object.entries(truckModelsByBrand).find(([name])=>sameBrand(name,marque))?.[1]??[]):[];
const stockModels=searchOptions([...modeles,...truckModels.map(nom=>({id:stockOptionPrefix+nom,nom}))],marque?stock.filter(a=>sameBrand(a.marque,marque)).map(a=>a.modele):[],norm,modeleId);
const stockFinitions=searchOptions(finitions,modele?stock.filter(a=>sameBrand(a.marque,marque)&&norm(a.modele)===norm(modele)).map(a=>a.finition):[],norm,finitionId);
const filtered=useMemo(()=>stock.filter(a=>
(slug!=="voitures"||matchesAutomobileCharacteristics(a,carFilters))&&
(!origineVehicule||historyValue(a,"origineVehicule")===origineVehicule)&&
(!proprietaires||historyValue(a,"proprietaires")===proprietaires)&&
(!typeVendeur||a.type_vendeur===typeVendeur)&&
(rayon==="france"||((myPosition??commune)!=null&&a.latitude!=null&&a.longitude!=null&&distanceKm((myPosition??commune)!.latitude,(myPosition??commune)!.longitude,a.latitude,a.longitude)<=Number(rayon)))&&
(!marque||sameBrand(a.marque,marque))&&
(!modele||matchesModel(a.modele,modele))&&
(!finition||a.finition?.toLocaleLowerCase("fr")===finition)&&
(!prixMin||(a.prix!==null&&a.prix>=Number(prixMin)))&&
(!prixMax||(a.prix!==null&&a.prix<=Number(prixMax)))&&
(!anneeMin||(a.annee!==null&&a.annee>=Number(anneeMin)))&&
(!anneeMax||(a.annee!==null&&a.annee<=Number(anneeMax)))&&
(!kmMin||(a.kilometrage!==null&&a.kilometrage>=Number(kmMin)))&&
(!kmMax||(a.kilometrage!==null&&a.kilometrage<=Number(kmMax)))&&
(!puissanceMin||(a.puissance_ch!==null&&a.puissance_ch>=Number(puissanceMin)))&&
(!puissanceMax||(a.puissance_ch!==null&&a.puissance_ch<=Number(puissanceMax)))&&
(!departement||a.departement?.toLocaleLowerCase("fr").includes(departement.toLocaleLowerCase("fr")))&&
(!reference.trim()||matchesPartReference(a.description,a.modele,reference))&&
(!motCle||norm(motCle).split(/\s+/).filter(Boolean).every(word=>norm([a.marque,a.modele,a.finition,a.description,a.carburant,a.boite,a.couleur].filter(Boolean).join(" ")).includes(word)))&&
equipements.every(e=>a.options?.some(o=>o.toLocaleLowerCase("fr")===e.toLocaleLowerCase("fr")))&&
matchesVehicleColor(recordedVehicleColor(a.couleur,a.description),couleur)&&
(!portes||a.nombre_portes===Number(portes))&&
(!places||a.nombre_places===Number(places))&&
(!carrosserie||a.carrosserie?.toLocaleLowerCase("fr")===carrosserie.toLocaleLowerCase("fr"))&&
(!carburant||norm(a.carburant)===norm(carburant))&&
(!boite||norm(a.boite)===norm(boite))&&
(rayon!=="france"||!ville||a.ville?.toLocaleLowerCase("fr").includes(ville.toLocaleLowerCase("fr")))
).sort((a,b)=>tri==="prix-asc"?(a.prix??Infinity)-(b.prix??Infinity):tri==="prix-desc"?(b.prix??0)-(a.prix??0):tri==="annee-desc"?(b.annee??0)-(a.annee??0):0),
[stock,marque,modele,finition,prixMin,prixMax,anneeMin,anneeMax,kmMin,kmMax,carburant,boite,ville,tri,puissanceMin,puissanceMax,departement,motCle,reference,equipements,couleur,portes,places,carrosserie,origineVehicule,proprietaires,typeVendeur,rayon,commune,myPosition,carFilters,slug]);
const displayCount=filtered.length;
const demoCount=filtered.filter(a=>!publishedIds.has(a.id)).length;
const countStatus=loading?"Chargement des véhicules…":listingsUnavailable?"Nombre de véhicules indisponible.":rayon!=="france"&&!myPosition&&!commune?"Choisissez une commune pour appliquer le rayon.":"";
if(!category)return <main style={{padding:40}}><h1>Catégorie introuvable</h1><a href="/automobile">Retour aux catégories</a></main>;
const carChoice=(key:AutomobileCharacteristic)=><label>{automobileCharacteristics[key].label}<select value={carFilters[key]??""} onChange={e=>setCarFilter(key,e.target.value)}><option value="">Tous / indifférent</option>{automobileCharacteristics[key].values.map(v=><option key={v}>{v}</option>)}</select></label>;
const selectedCriteria=[
 ...Object.entries(automobileCharacteristics).map(([key,field])=>({label:field.label,value:carFilters[key as AutomobileCharacteristic]??""})),{label:"Puissance (kW)",value:[carFilters.puissanceKwMin?"De "+carFilters.puissanceKwMin:"",carFilters.puissanceKwMax?"À "+carFilters.puissanceKwMax:""].filter(Boolean).join(" ")},
 {label:"Origine du véhicule",value:origineVehicule},{label:"Nombre de propriétaires",value:proprietaires},
 {label:"Marque",value:marque},
 {label:"Modèle",value:modele},
 {label:"Finition",value:finitions.find(x=>x.id===finitionId)?.nom||optionName(finitionId)},
 {label:"Prix (€)",value:[prixMin?"De "+prixMin:"",prixMax?"À "+prixMax:""].filter(Boolean).join(" ")},
 {label:"Année",value:[anneeMin?"De "+anneeMin:"",anneeMax?"À "+anneeMax:""].filter(Boolean).join(" ")},
 {label:"Kilométrage (km)",value:[kmMin?"De "+kmMin:"",kmMax?"À "+kmMax:""].filter(Boolean).join(" ")},
 {label:"Puissance (ch)",value:[puissanceMin?"De "+puissanceMin:"",puissanceMax?"À "+puissanceMax:""].filter(Boolean).join(" ")},
 {label:"Énergie",value:carburant},{label:"Boîte",value:boite},{label:"Carrosserie",value:carrosserie},{label:"Couleur",value:couleur},{label:"Portes",value:portes},{label:"Places",value:places},{label:"Vendeur",value:typeVendeur},{label:"Localisation",value:[ville,departement].filter(Boolean).join(" · ")},{label:"Rayon",value:rayon==="france"?"":rayon+" km"+(myPosition?" · Autour de moi":commune?" · "+commune.nom:"")},{label:"Mot-clé",value:motCle},{label:"Équipements",value:equipements.join(", ")}
].filter(c=>Boolean(c.value));
const searchForm=(
<div id="filtres-vehicules"><VehicleQuickSearch advanced={<>

<details className="filter-group"><summary>Carrosserie et caractéristiques</summary><div className="filters">
<label>Type de carrosserie<select value={carrosserie} onChange={e=>setCarrosserie(e.target.value)}><option value="">Toutes les carrosseries</option>{carrosseries.map(x=><option key={x}>{x}</option>)}</select></label>
<label>Nombre de portes<select value={portes} onChange={e=>setPortes(e.target.value)}><option value="">Toutes</option>{[2,3,4,5,6].map(x=><option key={x} value={x}>{x}</option>)}</select></label>
<label>Nombre de places<select value={places} onChange={e=>setPlaces(e.target.value)}><option value="">Toutes</option>{[2,3,4,5,6,7,8,9].map(x=><option key={x} value={x}>{x}</option>)}</select></label>
</div></details>
<details className="filter-group"><summary>Motorisation</summary><div className="filters">
{slug==="voitures"&&<>{carChoice("transmission")}{carChoice("norme_euro")}</>}
<label>Énergie<select value={carburant} onChange={e=>setCarburant(e.target.value)}><option value="">Toutes les énergies</option>{["Essence","Diesel","Hybride","Hybride rechargeable","Électrique","GPL"].map(x=><option key={x}>{x}</option>)}</select></label>
<label>Boîte de vitesses<select value={boite} onChange={e=>setBoite(e.target.value)}><option value="">Toutes</option><option>Automatique</option><option>Manuelle</option></select></label>
<label>Puissance minimum (ch)<input type="number" min="0" placeholder="Puissance min." value={puissanceMin} onChange={e=>setPuissanceMin(e.target.value)}/></label>
<label>Puissance maximum (ch)<input type="number" min="0" placeholder="Puissance max." value={puissanceMax} onChange={e=>setPuissanceMax(e.target.value)}/></label>
{slug==="voitures"&&<><label>Puissance minimum (kW)<input type="number" min="0" step="0.1" value={carFilters.puissanceKwMin??""} onChange={e=>setCarFilter("puissanceKwMin",e.target.value)}/></label><label>Puissance maximum (kW)<input type="number" min="0" step="0.1" value={carFilters.puissanceKwMax??""} onChange={e=>setCarFilter("puissanceKwMax",e.target.value)}/></label></>}
</div></details>

{slug==="voitures"&&<details className="filter-group"><summary>Intérieur et disponibilité</summary><div className="filters">{carChoice("sellerie")}{carChoice("climatisation")}{carChoice("disponibilite")}</div></details>}
<details className="filter-group"><summary>Options et équipements{equipements.length?" ("+equipements.length+")":""}</summary><div className="filters">
{vehicleEquipment(slug).length?<VehicleEquipmentPicker slug={slug} selected={equipements} onChange={setEquipements}/>:<div className="equip-list">{listeEquipements.map(e=><label key={e}><input type="checkbox" checked={equipements.includes(e)} onChange={()=>toggleEquipement(e)}/>{e}</label>)}</div>}
</div></details>
<details className="filter-group"><summary>Type de vendeur</summary><div className="filters">
<label>Annonce de <select value={typeVendeur} onChange={e=>setTypeVendeur(e.target.value)}>
<option value="">Particuliers et professionnels</option><option value="particulier">Particulier</option><option value="professionnel">Professionnel</option></select></label>
</div></details>
<details className="filter-group"><summary>Recherche par mot-clé</summary><div className="filters">
<label>Mot-clé<input value={motCle} onChange={e=>setMotCle(e.target.value)} placeholder="Ex. GT, sport, première main"/></label>
</div></details>
</>} footer={<SaveSearchButton categorie={slug} criteres={criteres} titre={[category.title,marques.find(x=>x.id===marqueId)?.nom,modeles.find(x=>x.id===modeleId)?.nom,carburant,boite,ville||departement].filter(Boolean).join(" · ")}/>} onSearch={()=>document.getElementById("tim-vehicle-results")?.scrollIntoView({behavior:"smooth",block:"start"})} onReset={reset} count={countStatus?null:displayCount} total={stock.length} specimens={demoCount} countStatus={countStatus}>
{["pieces-accessoires","equipement-auto","equipement-caravaning","equipement-nautisme","equipement-velos","pneus-jantes","entretien-consommables","autres-equipements"].includes(slug)&&<label>Référence constructeur (OEM)<input value={reference} onChange={e=>setReference(e.target.value)} placeholder="Référence exacte de la pièce"/></label>}
<label>Marque<BrandAutocomplete commitExact brands={stockBrands} value={marqueId} onChange={setMarqueId} label="Saisir ou choisir une marque" allLabel="Toutes les marques" placeholder="Écrivez une lettre ou ouvrez la liste complète"/></label>
<div className="tim-model-finish"><label>Modèle<BrandAutocomplete commitExact brands={stockModels} value={modeleId} onChange={setModeleId} label="Saisir ou choisir un modèle" allLabel="Tous les modèles" placeholder={marqueId?"Écrivez un modèle ou ouvrez la liste complète":"Choisissez d’abord une marque"} disabled={!marqueId}/></label>
<label>{catalogueKind==="moto"?"Version / finition":"Finition"}<BrandAutocomplete commitExact brands={stockFinitions} value={finitionId} onChange={setFinitionId} label={catalogueKind==="moto"?"Saisir ou choisir une version moto":"Saisir ou choisir une finition"} allLabel={catalogueKind==="moto"?"Toutes les versions":"Toutes les finitions"} placeholder={modeleId?"Saisir quelques lettres ou voir toute la liste":"Choisissez d’abord un modèle"} disabled={!modeleId}/></label></div>
{!slug.includes("equipement")&&<><label>Origine du véhicule<select value={origineVehicule} onChange={e=>setOrigineVehicule(e.target.value)}><option value="">Toutes les origines</option>{origins.map(o=><option key={o}>{o}</option>)}</select></label>
<label>Nombre de propriétaires<select value={proprietaires} onChange={e=>setProprietaires(e.target.value)}><option value="">Tous</option>{ownerCounts.map(n=><option key={n}>{n}</option>)}</select></label></>}
<label>Couleur<select value={couleur} onChange={e=>setCouleur(e.target.value)}><option value="">Toutes les couleurs</option>{vehicleColors.map(x=><option key={x}>{x}</option>)}</select></label>
<div className="tim-quick-field"><label>Prix (€)</label><div className="tim-quick-range"><input aria-label="Prix minimum" type="number" min="0" placeholder="Prix minimum" value={prixMin} onChange={e=>setPrixMin(e.target.value)}/><input aria-label="Prix maximum" type="number" min="0" placeholder="Prix maximum" value={prixMax} onChange={e=>setPrixMax(e.target.value)}/></div></div>
<div className="tim-quick-field"><label>Année</label><div className="tim-quick-range"><input aria-label="Année minimum" type="number" min="1900" max="2100" placeholder="Année min." value={anneeMin} onChange={e=>setAnneeMin(e.target.value)}/><input aria-label="Année maximum" type="number" min="1900" max="2100" placeholder="Année max." value={anneeMax} onChange={e=>setAnneeMax(e.target.value)}/></div></div>
<div className="tim-quick-field"><label>Kilométrage (km)</label><div className="tim-quick-range"><input aria-label="Kilométrage minimum" type="number" min="0" placeholder="Km minimum" value={kmMin} onChange={e=>setKmMin(e.target.value)}/><input aria-label="Kilométrage maximum" type="number" min="0" placeholder="Km maximum" value={kmMax} onChange={e=>setKmMax(e.target.value)}/></div></div>
<div className="tim-quick-field">
<label>Rayon de recherche<select value={rayon} onChange={e=>{setRayon(e.target.value);if(e.target.value!=="france"){setVille("");setDepartement("");}else{setMyPosition(null);}}}>
{SEARCH_RADIUS_OPTIONS.map(option=><option key={option.value} value={option.value}>{option.label}</option>)}</select></label>
{rayon!=="france"?<><label>Commune de départ{myPosition?<span style={{fontWeight:800}}>Position actuelle utilisée</span>:<CommuneSelect value={commune} onChange={setCommune}/>}</label>{!commune&&!myPosition&&<small>Choisissez une commune ou utilisez « Autour de moi » pour appliquer le rayon.</small>}</>:<>
<label>Ville<input value={ville} onChange={e=>setVille(e.target.value)} placeholder="Ville recherchée"/></label>
<label>Département<input value={departement} onChange={e=>setDepartement(e.target.value)} placeholder="Nom ou numéro de département"/></label></>}
<AroundMeButton active={myPosition!==null} onLocate={position=>{setMyPosition(position);setCommune(null);setVille("");setDepartement("");if(rayon==="france")setRayon("1");}} onClear={()=>setMyPosition(null)}/>
</div>
</VehicleQuickSearch></div>
);
return <main className={"vehicles-sub"+(slug==="voitures"?" cars-search":"")}>
<style>{`
.vehicles-sub{min-height:100vh;background:#f1f5fa;color:#061c40;font-family:Arial,sans-serif}
.vehicles-sub *{box-sizing:border-box}
.vehicles-sub .hero{background:linear-gradient(110deg,#051335,#0757a7);padding:32px clamp(20px,4vw,60px);color:white}
.vehicles-sub .hero a{color:#ffdb00;text-decoration:none;font-weight:700}
.vehicles-sub h1{font-size:clamp(34px,4vw,54px);margin:18px 0}
.vehicles-sub .inner{width:100%;max-width:none;margin:0;padding:16px clamp(8px,1vw,20px)}
.vehicles-sub .search-layout{display:grid;grid-template-columns:minmax(260px,310px) minmax(0,1fr);gap:26px;align-items:start}
.vehicles-sub .search-sidebar{background:white;border-radius:18px;padding:22px;box-shadow:0 5px 20px #122b4d14;position:sticky;top:16px}
.vehicles-sub .filters{display:grid;grid-template-columns:1fr;gap:17px}
.vehicles-sub .search-results{min-width:0}
.vehicles-sub .filter-group{border:1px solid #dbe5f1;border-radius:13px;overflow:hidden;background:#fff;margin-bottom:12px}
.vehicles-sub .filter-group summary{cursor:pointer;list-style:none;padding:15px 14px;font-weight:900;color:#073777;display:flex;justify-content:space-between;align-items:center;background:#f5f8fe}
.vehicles-sub .filter-group summary::-webkit-details-marker{display:none}
.vehicles-sub .filter-group summary::after{content:"⌄";font-size:21px}
.vehicles-sub .filter-group[open] summary::after{content:"⌃"}
.vehicles-sub .filter-group .filters{padding:14px;gap:13px}
.vehicles-sub .equip-list{padding:14px;display:grid;gap:10px}
.vehicles-sub .equip-list label{display:flex;flex-direction:row;gap:10px;align-items:center;font-size:13px;font-weight:600}
.vehicles-sub .equip-list input{width:16px;height:16px;flex-shrink:0}
.vehicles-sub label{font-weight:700;display:flex;flex-direction:column;gap:8px}
.vehicles-sub select,.vehicles-sub input{border:1px solid #becde1;border-radius:10px;padding:14px;width:100%;font-size:15px;background:white;color:#071d42}
.vehicles-sub .ads{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:18px}
.vehicles-sub article,.vehicles-sub .notice{background:white;padding:24px;border-radius:17px;box-shadow:0 4px 16px #122b4d13}
.vehicles-sub .price{color:#0756b7;font-size:26px;font-weight:900}
.vehicles-sub .filter-heading{display:flex;flex-direction:column;align-items:stretch;gap:12px;margin:0 0 20px}
.vehicles-sub .filter-heading h2{font-size:24px;margin:0}
.vehicles-sub .reset{padding:12px 18px;background:#e4eeff;border:1px solid #adc7ee;border-radius:25px;font-weight:800;color:#082454;cursor:pointer}
.vehicles-sub .results-bar{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin:28px 0 18px}
.vehicles-sub .results-bar h2{margin:0;background:#ffdb00;color:#09285a;padding:12px 16px;border-radius:9px}
.vehicles-sub .results-bar select{width:auto;min-width:200px}
.vehicles-sub article{border:1px solid #d9e5f1}
.vehicles-sub article h3{font-size:21px}
.vehicles-sub .placeholder-photo{height:145px;background:linear-gradient(125deg,#e7f0fd,#d4e0f2);border-radius:12px;display:flex;align-items:center;justify-content:center;color:#496b9b;font-size:52px}
.vehicles-sub .gold{display:inline-block;background:#ffdb00;color:#061636!important;padding:14px 22px;border-radius:40px;text-decoration:none;font-weight:900}
@media(max-width:900px){.vehicles-sub .search-layout{grid-template-columns:1fr}.vehicles-sub .search-sidebar{position:static}.vehicles-sub .filters{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:540px){.vehicles-sub .filters{grid-template-columns:1fr}.vehicles-sub .results-bar select{min-width:0;width:100%}}

.vehicles-sub .vehicles-photo-hero{position:relative;padding:0!important;background:#eaf3ff!important;border-radius:14px;overflow:hidden}
.vehicles-sub .vehicles-photo-hero img{display:block;width:100%;height:100%;aspect-ratio:auto;object-fit:contain}
.vehicles-sub .vehicles-hero-back{position:absolute;top:8px;left:13px}
.vehicles-sub .vehicles-hero-back a{color:#092456!important;background:#fffef1ed;padding:6px 10px;border-radius:8px;font-size:12px}
.vehicles-sub .vehicles-search-callout{display:flex;align-items:center;gap:20px;background:linear-gradient(110deg,#075bbb,#062e7b 53%,#071e5c);color:#fff;padding:15px 24px;border-radius:15px;margin:9px 0}
.vehicles-sub .vehicles-search-brand{display:flex;align-items:center;gap:10px;border-right:1px solid #ffffff8a;padding-right:20px;min-width:240px}
.vehicles-sub .vehicles-search-brand>span{font-size:50px;color:#ffdb00}
.vehicles-sub .vehicles-search-brand strong{font-size:clamp(20px,2vw,30px);font-style:italic;line-height:1.06}
.vehicles-sub .vehicles-search-brand em{display:block;color:#ffdb00;font-style:italic}
.vehicles-sub .vehicles-search-copy{display:flex;flex-direction:column;flex:1;gap:6px;line-height:1.4}
.vehicles-sub .vehicles-search-copy strong{font-size:clamp(17px,1.5vw,23px)}
.vehicles-sub .vehicles-search-copy span{font-size:14px}
.vehicles-sub .vehicles-search-callout>a{background:#ffdb00;color:#081e52;border-radius:22px;font-weight:900;max-width:260px;padding:15px 18px;text-align:center;text-decoration:none}
.vehicles-sub .vehicles-search-callout>a:hover{background:#ffdb00}
.vehicles-sub .vehicles-search-explain{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));padding:15px;background:#f4f8ff;border:1px solid #dce7f6;border-radius:12px;gap:8px;color:#0c2c63;text-align:center;font-weight:800;font-size:13px}
.vehicles-sub .inner{padding-top:14px!important}
@media(max-width:880px){.vehicles-sub .vehicles-search-callout{flex-wrap:wrap}.vehicles-sub .vehicles-search-brand{min-width:0}.vehicles-sub .vehicles-search-explain{grid-template-columns:repeat(2,1fr)}}
@media(max-width:600px){.vehicles-sub .vehicles-search-callout>a{max-width:none;width:100%}.vehicles-sub .vehicles-search-brand{border-right:0}.vehicles-sub .vehicles-search-explain{font-size:11px}}

.vehicles-sub .vehicle-tabs{display:flex;align-items:stretch;gap:8px;overflow-x:auto;max-width:100%;padding:10px 12px 9px;background:#fff;scrollbar-width:thin;border-bottom:1px solid #e5edf5}
.vehicles-sub .vehicle-tab{flex:0 0 125px;min-height:100px;display:flex;align-items:center;flex-direction:column;gap:0;text-decoration:none;color:#091f4f;background:#fff;border:1px solid #d9e3ed;border-radius:11px;padding:5px 7px 9px;position:relative;text-align:center;box-shadow:0 1px 2px #062b5c10;transition:background .15s,border-color .15s,box-shadow .15s}
.vehicles-sub .vehicle-tab-photo{display:block;width:100%;height:58px;object-fit:contain;object-position:center;background:#f6faff;border-radius:7px;mix-blend-mode:multiply}
.vehicles-sub .vehicle-tab strong{display:flex;align-items:center;justify-content:center;flex:1;min-height:27px;font-size:12px;line-height:1.15;font-weight:850;padding:5px 13px 0 1px}
.vehicles-sub .vehicle-tab .vehicle-tab-chevron{position:absolute;right:7px;bottom:6px;color:#1447a8;font-size:20px;line-height:1}
.vehicles-sub .vehicle-tab.selected,.vehicles-sub .vehicle-tab:hover,.vehicles-sub .vehicle-tab:focus-visible{background:#ffdb00;border-color:#ffdb00;box-shadow:0 2px 8px #af7c001c;outline:none}
.vehicles-sub .vehicle-tab.selected .vehicle-tab-photo{background:#ffdb00}
.vehicles-sub .search-layout{grid-template-columns:minmax(245px,290px) minmax(0,1fr);gap:14px}
.vehicles-sub .search-sidebar{padding:15px;border:1px solid #d6e2ef;border-radius:13px}
.vehicles-sub .filter-heading h2{font-size:21px}
.vehicles-sub .results-bar{margin:10px 0 14px}
.vehicles-sub .results-bar h2{font-size:clamp(19px,1.7vw,26px);color:#08265a}
.vehicles-sub .ads{grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}
.vehicles-sub .ads article{padding:10px;border-radius:12px}
.vehicles-sub .ads article h3{font-size:16px;line-height:1.25;margin:9px 0 6px}
.vehicles-sub .ads .price{font-size:21px}
@media(max-width:900px){.vehicles-sub .search-layout{grid-template-columns:1fr}}

/* Lecture améliorée — filtres et catégories dimensionnés comme les rubriques de gauche. */
.vehicles-sub .vehicle-tabs-wrap{display:flex;align-items:stretch;min-width:0;width:100%;padding:9px 8px;gap:6px;background:#fff;border-bottom:1px solid #dae6f5}
.vehicles-sub .vehicle-tabs{flex:1;min-width:0;max-width:none;scroll-behavior:smooth;scroll-snap-type:x proximity;padding:3px 2px 8px;gap:11px;scrollbar-width:thin}
.vehicles-sub .vehicle-tab{flex:0 0 151px;min-height:132px;padding:7px 10px 11px;scroll-snap-align:start}
.vehicles-sub .vehicle-tab-photo{height:82px;width:100%;object-fit:contain;border-radius:8px}
.vehicles-sub .vehicle-tab strong{font-size:15px;line-height:1.18;min-height:35px;padding-top:6px}
.vehicles-sub .vehicle-tab .vehicle-tab-chevron{font-size:22px;bottom:7px}
.vehicles-sub .vehicle-tabs-arrow{flex:0 0 39px;align-self:center;height:68px;display:flex;align-items:center;justify-content:center;border:1px solid #cad9ed;border-radius:10px;background:#eaf3ff;color:#0a3d86;font-size:36px;font-weight:900;cursor:pointer;transition:background .15s}
.vehicles-sub .vehicle-tabs-arrow:hover,.vehicles-sub .vehicle-tabs-arrow:focus-visible{background:#ffdb00;color:#082653;border-color:#ffdb00}
.vehicles-sub .search-layout{grid-template-columns:minmax(295px,320px) minmax(0,1fr);gap:16px}
.vehicles-sub .search-sidebar{padding:18px}
.vehicles-sub .filter-heading h2{font-size:clamp(25px,2vw,30px);line-height:1.2}
.vehicles-sub .filter-group summary{font-size:17px;padding:16px 14px}
.vehicles-sub .filter-group label,.vehicles-sub .search-sidebar label{font-size:15px;line-height:1.3}
.vehicles-sub .search-sidebar select,.vehicles-sub .search-sidebar input{font-size:15px;padding:12px 11px}
.vehicles-sub .equip-list label{font-size:14px}
.vehicles-sub .vehicles-search-callout{min-height:121px;gap:23px;padding:21px 27px}
.vehicles-sub .vehicles-search-brand{min-width:280px}
.vehicles-sub .vehicles-search-brand strong{font-size:clamp(25px,2.5vw,36px);line-height:1.1}
.vehicles-sub .vehicles-search-brand>span{font-size:60px}
.vehicles-sub .vehicles-search-copy strong{font-size:clamp(20px,1.8vw,27px)}
.vehicles-sub .vehicles-search-copy span{font-size:clamp(15px,1.2vw,18px);line-height:1.45}
.vehicles-sub .vehicles-search-callout>a{font-size:16px;max-width:285px;line-height:1.3}
.vehicles-sub .vehicles-search-explain{font-size:15px;line-height:1.35}
@media(max-width:1050px){.vehicles-sub .vehicles-search-brand{min-width:0}.vehicles-sub .vehicles-search-callout{flex-wrap:wrap}}
@media(max-width:900px){.vehicles-sub .search-layout{grid-template-columns:1fr}.vehicles-sub .search-sidebar{position:static}}
@media(max-width:600px){
.vehicles-sub .vehicle-tab{flex-basis:133px;min-height:121px}
.vehicles-sub .vehicle-tab-photo{height:72px}
.vehicles-sub .vehicle-tab strong{font-size:13px}
.vehicles-sub .vehicle-tabs-arrow{flex-basis:32px;height:54px;font-size:30px}
.vehicles-sub .vehicles-search-callout{padding:16px}
.vehicles-sub .vehicles-search-brand strong{font-size:25px}
.vehicles-sub .vehicles-search-copy strong{font-size:21px}
}

/* Recherche véhicules : occuper réellement toute la largeur du moniteur. */
html body:has(.vehicles-sub) .tim-shell.tim-sidebar-collapsed,
html body:has(.vehicles-sub) .tim-shell.tim-sidebar-expanded{
  width:100%!important;
  max-width:none!important;
  box-sizing:border-box!important;
  margin:0!important;
  padding:8px clamp(4px,.55vw,12px)!important;
}
html body:has(.vehicles-sub) .tim-shell.tim-sidebar-collapsed{
  grid-template-columns:44px minmax(0,1fr)!important;
  gap:7px!important;
}
html body:has(.vehicles-sub) .tim-shell.tim-sidebar-expanded{
  grid-template-columns:255px minmax(0,1fr)!important;
  gap:10px!important;
}
html body:has(.vehicles-sub) .tim-shell>.tim-content{
  width:100%!important;
  max-width:none!important;
  min-width:0!important;
}
.vehicles-sub{width:100%;max-width:none;margin:0!important}
.vehicles-sub .inner{width:100%!important;max-width:none!important;margin:0!important;padding:12px clamp(6px,.8vw,18px)!important}
.vehicles-sub .search-layout{width:100%;max-width:none;grid-template-columns:minmax(295px,320px) minmax(0,1fr);gap:clamp(12px,1vw,20px)}
.vehicles-sub .search-results{width:100%;max-width:none;min-width:0}
@media(max-width:900px){
  .vehicles-sub .search-layout{grid-template-columns:1fr}
  html body:has(.vehicles-sub) .tim-shell.tim-sidebar-expanded{grid-template-columns:1fr!important}
}

/* Même jeu de photographies que les 10 grandes cartes Automobile. */
.vehicles-sub .vehicle-tab .vehicle-tab-photo{
 display:block!important;
 width:100%!important;
 height:88px!important;
 flex:0 0 88px!important;
 border-radius:8px!important;
 background-repeat:no-repeat!important;
 mix-blend-mode:normal!important;
 background-color:#eef5fd!important;
}
.vehicles-sub .vehicle-tab .vehicle-tab-photo-exact{
 background-image:url('/auto-reel/photos-maquette-exactes.svg')!important;
 background-size:500% 200%!important;
}
.vehicles-sub .vehicle-tab{flex-basis:164px!important;min-height:146px!important}
.vehicles-sub .vehicle-tab strong{font-size:15px!important}
@media(max-width:600px){
 .vehicles-sub .vehicle-tab{flex-basis:143px!important;min-height:136px!important}
 .vehicles-sub .vehicle-tab .vehicle-tab-photo{height:78px!important;flex-basis:78px!important}
 .vehicles-sub .vehicle-tab strong{font-size:13px!important}
}

/* Distinct row for equipment and services: dedicated icon navigation, not mixed with photo vehicles. */
.vehicles-sub .vehicle-equipment-section{padding:12px clamp(8px,1vw,18px) 15px;background:#fff;border-bottom:1px solid #dce7f4}
.vehicles-sub .vehicle-equipment-section h2{margin:0 0 11px;color:#092858;font-size:17px;font-weight:900;line-height:1.3}
.vehicles-sub .vehicle-equipment-tabs{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:9px}
.vehicles-sub .vehicle-equipment-tab{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;min-height:116px;padding:11px 8px;text-align:center;text-decoration:none;border-radius:14px;border:1px solid #e2ebf5;background:linear-gradient(145deg,#e9f3ff,#f4f8ff);color:#092c69;transition:border-color .15s,background .15s}
.vehicles-sub .vehicle-equipment-tab svg{flex-shrink:0;color:#0c4699}
.vehicles-sub .vehicle-equipment-tab span{font-weight:850;font-size:13px;line-height:1.25}
.vehicles-sub .vehicle-equipment-tab:hover,.vehicles-sub .vehicle-equipment-tab:focus-visible,.vehicles-sub .vehicle-equipment-tab.selected{background:#ffdb00;border-color:#ffdb00;color:#092858;outline:none}
@media(max-width:1350px){.vehicles-sub .vehicle-equipment-tabs{display:flex;overflow-x:auto;gap:9px;padding-bottom:7px;scrollbar-width:thin}.vehicles-sub .vehicle-equipment-tab{flex:0 0 150px;min-height:108px}}
@media(max-width:600px){.vehicles-sub .vehicle-equipment-tab{flex-basis:135px;min-height:103px}.vehicles-sub .vehicle-equipment-tab span{font-size:12px}}

/* Photo, pictogramme et libellé : cartes d'équipement de style homogène. */
.vehicles-sub .vehicle-equipment-tabs{align-items:stretch}
.vehicles-sub .vehicle-equipment-tab{justify-content:flex-start;min-height:170px!important;padding:7px 7px 12px!important;gap:7px!important;overflow:hidden}
.vehicles-sub .cars-ad-card .specimen-cover-label{display:inline-block;background:#ffdb00;color:#052764;font-weight:800;font-size:12px;padding:5px 9px;border-radius:6px}.vehicles-sub .cars-photo-frame .specimen-cover-label{position:absolute;top:8px;left:8px;z-index:1}
.vehicles-sub .vehicle-equipment-tab .vehicle-equipment-photo{display:block;width:100%;height:89px;flex:0 0 89px;object-fit:cover;border-radius:9px;background:#e9f2fb}
.vehicles-sub .vehicle-equipment-tab svg{height:25px;width:25px}
.vehicles-sub .vehicle-equipment-tab span{font-size:13px;line-height:1.18;font-weight:850}
.vehicles-sub .vehicle-tab:not(.selected) .vehicle-tab-photo:not(.vehicle-tab-photo-exact){background-size:cover!important}
@media(max-width:600px){.vehicles-sub .vehicle-equipment-tab{min-height:157px!important}.vehicles-sub .vehicle-equipment-tab .vehicle-equipment-photo{height:78px;flex-basis:78px}}

/* Bandeaux de catégories : même largeur de cases et même cadrage photo. */
.vehicles-sub .vehicle-tabs-wrap{padding-block:10px!important}
.vehicles-sub .vehicle-tab,.vehicles-sub .vehicle-equipment-tab{box-sizing:border-box!important;flex:0 0 164px!important;width:164px!important;min-width:164px!important;min-height:159px!important;height:159px!important;border-radius:12px!important;justify-content:flex-start!important;align-items:center!important;gap:5px!important;padding:7px 7px 9px!important}
.vehicles-sub .vehicle-tab .vehicle-tab-photo,.vehicles-sub .vehicle-equipment-tab .vehicle-equipment-photo{display:block!important;width:100%!important;height:86px!important;flex:0 0 86px!important;border-radius:8px!important;background-color:#e8f1fc!important;object-fit:cover!important;object-position:center!important}
.vehicles-sub .vehicle-tab strong,.vehicles-sub .vehicle-equipment-tab span{font-size:14px!important;line-height:1.2!important;font-weight:850!important;text-align:center!important}
.vehicles-sub .vehicle-equipment-tab svg{width:22px!important;height:22px!important;flex-shrink:0!important}
.vehicles-sub .vehicle-equipment-tabs{display:flex!important;gap:11px!important;align-items:stretch!important;overflow-x:auto!important;padding-bottom:8px!important;scrollbar-width:thin!important;scroll-snap-type:x proximity!important}
.vehicles-sub .vehicle-equipment-tab{scroll-snap-align:start!important}
@media(max-width:600px){.vehicles-sub .vehicle-tab,.vehicles-sub .vehicle-equipment-tab{flex-basis:146px!important;min-width:146px!important;width:146px!important;height:147px!important;min-height:147px!important}.vehicles-sub .vehicle-tab .vehicle-tab-photo,.vehicles-sub .vehicle-equipment-tab .vehicle-equipment-photo{height:76px!important;flex-basis:76px!important}.vehicles-sub .vehicle-tab strong,.vehicles-sub .vehicle-equipment-tab span{font-size:12px!important}}


/* Same centered crops as the Automobile main categories. */
.vehicles-sub .vehicle-equipment-tab-equipement-caravaning .vehicle-equipment-photo,
.vehicles-sub .vehicle-equipment-tab-equipement-nautisme .vehicle-equipment-photo,
.vehicles-sub .vehicle-equipment-tab-equipement-velos .vehicle-equipment-photo{object-fit:contain!important;object-position:center!important;padding:3px!important;background:#eaf2fc!important}
.vehicles-sub .vehicle-equipment-tab-pneus-jantes .vehicle-equipment-photo{object-fit:contain!important;object-position:center!important;padding:2px!important;background:#edf3f8!important}
.vehicles-sub .vehicle-tab:not(.selected) .vehicle-tab-photo:not(.vehicle-tab-photo-exact){background-position:50% 43%!important;background-size:cover!important}

/* Consistent framing for thumbnail photos: native 15:8 aspect ratio, no stretched imagery. */
.vehicles-sub .vehicle-tab .vehicle-tab-photo,
.vehicles-sub .vehicle-equipment-tab .vehicle-equipment-photo{
 box-sizing:border-box!important;
 width:100%!important;
 height:auto!important;
 aspect-ratio:15 / 8!important;
 flex:0 0 auto!important;
 border-radius:8px!important;
 background-color:#edf4fd!important;
 object-position:50% 50%!important;
}
.vehicles-sub .vehicle-tab .vehicle-tab-photo-exact{
 background-image:url('/auto-reel/photos-maquette-exactes.svg')!important;
 background-size:500% 200%!important;
 background-repeat:no-repeat!important;
}
.vehicles-sub .vehicle-equipment-tab .vehicle-equipment-photo{object-fit:cover!important;padding:0!important}
.vehicles-sub .vehicle-equipment-tab-equipement-caravaning .vehicle-equipment-photo,
.vehicles-sub .vehicle-equipment-tab-equipement-nautisme .vehicle-equipment-photo,
.vehicles-sub .vehicle-equipment-tab-equipement-velos .vehicle-equipment-photo,
.vehicles-sub .vehicle-equipment-tab-pneus-jantes .vehicle-equipment-photo{
 object-fit:contain!important;padding:2px!important;
}
.vehicles-sub .vehicle-tab,.vehicles-sub .vehicle-equipment-tab{height:auto!important;min-height:159px!important}
@media(max-width:600px){.vehicles-sub .vehicle-tab,.vehicles-sub .vehicle-equipment-tab{min-height:146px!important}}
/* Présentation Recherche automobile validée : la bannière du site reste inchangée. */
.vehicles-sub.cars-search{background:#f5f8fe!important;color:#071e52}
.vehicles-sub.cars-search .cars-category-switch{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:10px clamp(8px,1vw,20px);background:#fff;border-bottom:1px solid #e4ebf6}
.vehicles-sub.cars-search .cars-category-switch label{display:flex;flex-direction:row;align-items:center;gap:10px;font-weight:800;font-size:14px;color:#0b3473}
.vehicles-sub.cars-search .cars-category-switch select{width:auto;min-width:220px;max-width:100%;padding:8px 12px;border:1px solid #c4d2e7;border-radius:9px;font-weight:700}
.vehicles-sub.cars-search .cars-category-switch a{font-size:16px;font-weight:800;color:#07428e;text-decoration:none}
.vehicles-sub.cars-search .inner{padding:10px clamp(8px,1vw,18px) 25px!important}
.vehicles-sub.cars-search .search-layout{display:grid!important;grid-template-columns:minmax(255px,310px) minmax(0,1fr)!important;gap:14px!important;align-items:start}
.vehicles-sub.cars-search .search-sidebar{position:sticky;top:10px;padding:8px!important;overflow:hidden;border:1px solid #ccd9ed;border-radius:15px!important;box-shadow:0 3px 12px #0f32691a!important;background:#fff!important}
.vehicles-sub.cars-search .filter-heading{gap:9px;margin:0 0 9px!important}
.vehicles-sub.cars-search .filter-heading h2{margin:0!important;border-radius:10px;padding:15px 12px;background:linear-gradient(100deg,#071d68,#082f9c);color:#fff!important;font-size:clamp(23px,1.6vw,27px)!important;line-height:1.2}
.vehicles-sub.cars-search .filter-heading>div{padding:9px!important;border-radius:9px!important}
.vehicles-sub.cars-search .filter-heading strong{font-size:23px!important}
.vehicles-sub.cars-search .filter-heading .reset{border-radius:8px;padding:8px 12px;font-size:12px}
.vehicles-sub.cars-search .filter-group{margin-bottom:5px!important;border:0!important;border-bottom:1px solid #e2e8f4!important;border-radius:0!important}
.vehicles-sub.cars-search .filter-group summary{padding:11px!important;font-size:15px!important;background:#fff!important;color:#0a2d70!important}
.vehicles-sub.cars-search .filter-group[open] summary{background:#f5f8ff!important}
.vehicles-sub.cars-search .filter-group .filters,.vehicles-sub.cars-search .equip-list{padding:8px 10px 13px!important;gap:9px!important}
.vehicles-sub.cars-search .search-sidebar select,.vehicles-sub.cars-search .search-sidebar input{padding:9px!important;font-size:13px!important}
.vehicles-sub.cars-search .search-sidebar label{font-size:13px!important;line-height:1.4}
.vehicles-sub.cars-search .search-results{min-width:0!important}
.vehicles-sub.cars-search .cars-results-bar{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;margin:0 0 11px!important;padding:16px!important;background:#fff;border:1px solid #d6e0ef;border-radius:15px;box-shadow:0 3px 12px #16356214}
.vehicles-sub.cars-search .cars-results-bar h2{display:flex;align-items:center;gap:10px;font-size:clamp(25px,2.1vw,34px)!important;color:#071b65!important}
.vehicles-sub.cars-search .cars-results-bar .cars-controls{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.vehicles-sub.cars-search .cars-results-bar .cars-sort-label{display:flex;flex-direction:row;align-items:center;gap:6px;font-size:13px}
.vehicles-sub.cars-search .cars-results-bar .cars-sort-label select{min-width:0!important;width:auto!important;padding:10px!important;background:#082a88;color:#fff;border:0;border-radius:8px;font-size:13px;font-weight:850}
.vehicles-sub.cars-search .cars-results-bar button{width:auto;display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:10px!important;border:1px solid #cad6e9;border-radius:9px;background:#fff;color:#09285d;cursor:pointer;font-size:12px;font-weight:800}
.vehicles-sub.cars-search .cars-results-bar button[aria-pressed="true"]{background:#ffdb00;color:#062460;border-color:#ffdb00}
.vehicles-sub.cars-search .cars-results-count{font-size:15px;color:#345071;margin:4px 3px 15px}
.vehicles-sub.cars-search .cars-results-count strong{font-size:20px;color:#071e70}
.vehicles-sub.cars-search .cars-ads{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:14px!important}
.vehicles-sub.cars-search .cars-ads.cars-list-mode{grid-template-columns:minmax(0,1fr)!important}
.vehicles-sub.cars-search .cars-ad-card{padding:0!important;display:flex;flex-direction:column;min-width:0;overflow:hidden;border:1px solid #d5dfec!important;border-radius:14px!important;background:#fff;box-shadow:0 3px 9px #0b29591a}
.vehicles-sub.cars-search .cars-photo-frame{height:auto;aspect-ratio:1.75;position:relative;background:#e8eff8;overflow:hidden}
.vehicles-sub.cars-search .cars-photo-frame>a{display:block;width:100%;height:100%}
.vehicles-sub.cars-search .cars-photo-frame .specimen-visual{height:100%;width:auto;margin:auto;max-width:100%}
.vehicles-sub.cars-search .cars-photo-frame img{display:block;width:100%;height:100%;object-fit:contain!important;object-position:center;background:#f4f6f9}
.vehicles-sub.cars-search .cars-photo-frame .placeholder-photo{height:100%;border-radius:0}
.vehicles-sub.cars-search .cars-favorite{position:absolute;top:9px;right:9px;z-index:2}
.vehicles-sub.cars-search .cars-favorite button{display:grid!important;place-items:center!important;width:42px!important;height:42px!important;min-width:42px!important;padding:0!important;border-radius:50%!important;box-shadow:0 1px 5px #0003!important;font-size:0!important;color:#082554!important}
.vehicles-sub.cars-search .cars-favorite button::before{content:"♡";font-size:31px;line-height:1}
.vehicles-sub.cars-search .cars-favorite button[aria-pressed="true"]::before{content:"♥";color:#c62c4b}
.vehicles-sub.cars-search .cars-ad-body{display:flex;flex-direction:column;flex:1;padding:13px 15px 14px;min-width:0}
.vehicles-sub.cars-search .cars-ad-body h3{margin:0 0 10px!important;font-size:clamp(16px,1.15vw,19px)!important;line-height:1.32;color:#081d68}
.vehicles-sub.cars-search .cars-ad-body h3 a{color:inherit;text-decoration:none}
.vehicles-sub.cars-search .cars-ad-body .price{align-self:flex-start;border-radius:9px;background:#ffdb00!important;color:#09234e!important;padding:6px 11px;margin:0 0 10px;font-size:clamp(19px,1.5vw,25px)!important}
.vehicles-sub.cars-search .cars-facts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px 10px;margin-bottom:12px}
.vehicles-sub.cars-search .cars-facts span{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:750;color:#183059;min-width:0}
.vehicles-sub.cars-search .cars-facts svg{width:16px;height:16px;flex-shrink:0;color:#061f66}
.vehicles-sub.cars-search .cars-location{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;align-items:center;margin-top:auto;padding-top:12px;border-top:1px solid #e2e9f2;font-size:12px;font-weight:800;color:#14305d}
.vehicles-sub.cars-search .cars-location>span:first-child{display:flex;align-items:center;gap:5px}
.vehicles-sub.cars-search .cars-location svg{width:16px;height:16px;flex-shrink:0}
.vehicles-sub.cars-search .cars-location .seller-type{padding:5px 8px;background:#eaf0fa;border-radius:7px}
.vehicles-sub.cars-search .cars-ad-actions{display:flex;gap:9px;align-items:center;justify-content:space-between;margin-top:12px;flex-wrap:wrap}
.vehicles-sub.cars-search .cars-ad-actions>a{font-size:12px;font-weight:850;text-decoration:none;border:1px solid #ccdaf0;border-radius:8px;padding:8px 12px;color:#09438e}
@media(max-width:1500px){.vehicles-sub.cars-search .cars-ads{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
@media(min-width:1200px) and (max-width:1500px){.vehicles-sub.cars-search .cars-ads{grid-template-columns:repeat(3,minmax(0,1fr))!important}}
@media(max-width:1100px){.vehicles-sub.cars-search .cars-ads{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
@media(max-width:900px){.vehicles-sub.cars-search .search-layout{grid-template-columns:1fr!important}.vehicles-sub.cars-search .search-sidebar{position:static}.vehicles-sub.cars-search .cars-ads{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
@media(max-width:650px){.vehicles-sub.cars-search .cars-ads{grid-template-columns:1fr!important}.vehicles-sub.cars-search .cars-results-bar{padding:12px!important}.vehicles-sub.cars-search .cars-results-bar .cars-controls{width:100%}.vehicles-sub.cars-search .cars-results-bar .cars-sort-label{flex:1}.vehicles-sub.cars-search .cars-results-bar .cars-sort-label select{max-width:185px}.vehicles-sub.cars-search .cars-category-switch label{width:100%;justify-content:space-between}.vehicles-sub.cars-search .cars-category-switch select{min-width:0;flex:1}.vehicles-sub.cars-search .cars-favorite button{width:40px!important;height:40px!important}}
@media(min-width:901px){.vehicles-sub.cars-search .cars-list-mode .cars-ad-card{flex-direction:row}.vehicles-sub.cars-search .cars-list-mode .cars-photo-frame{width:36%;flex:0 0 36%;aspect-ratio:1.65}}

/* Rechercher Automobile : nouveau bandeau de six voitures fourni par l'utilisateur.
   Seule la recherche Voitures reçoit cette image ; les autres rubriques gardent l'ancienne. */
html body .vehicles-sub.cars-search .vehicles-photo-hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner{
  width:100vw!important;
  max-width:none!important;
  margin-left:calc(50% - 50vw)!important;
  margin-right:0!important;
  margin-top:0!important;
  margin-bottom:0!important;
  aspect-ratio:75 / 16!important;
  border-radius:0!important;
  overflow:hidden!important;
  background:#e8f2f7!important;
}
html body .vehicles-sub.cars-search .vehicles-photo-hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner > img{
  object-fit:contain!important;
  object-position:center center!important;
  width:100%!important;
  height:100%!important;
}
html body .vehicles-sub.cars-search .inner{
  box-sizing:border-box!important;
  width:100vw!important;
  max-width:none!important;
  margin:0 0 0 calc(50% - 50vw)!important;
  padding:0 12px 25px!important;
}
html body .vehicles-sub.cars-search .search-layout{
  grid-template-columns:minmax(325px,345px) minmax(0,1fr)!important;
  gap:12px!important;
}
html body .vehicles-sub.cars-search .search-sidebar{
  margin-top:0!important;
  margin-left:-12px!important;
  position:relative!important;
  z-index:5!important;
  border-radius:0 15px 15px 0!important;
}
html body .vehicles-sub.cars-search .cars-category-switch{
  padding:5px 3px 10px!important;
  border-bottom:0!important;
  background:transparent!important;
}
html body .vehicles-sub.cars-search .cars-category-switch label{font-size:16px!important;font-weight:900!important}
html body .vehicles-sub.cars-search .cars-category-switch select{padding:10px 13px!important;font-size:15px!important;min-width:205px!important}
@media(max-width:900px){
 /* Sur mobile, l'ancien compteur fictif intégré à la capture est écarté.
    Seul le vrai compteur Supabase reste visible dans les filtres. */
 html body .vehicles-sub.cars-search .vehicles-photo-hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner{
   aspect-ratio:75 / 16!important;
 }
 html body .vehicles-sub.cars-search .vehicles-photo-hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner > img{
   object-fit:contain!important;
   object-position:center center!important;
 }
 html body .vehicles-sub.cars-search .search-layout{grid-template-columns:1fr!important}
 html body .vehicles-sub.cars-search .search-sidebar{margin-top:0!important;margin-left:0!important;border-radius:13px!important}
 html body .vehicles-sub.cars-search .inner{padding:10px 12px 25px!important}
}

html body .vehicles-sub .search-layout,html body .vehicles-sub.cars-search .search-layout{display:block!important;grid-template-columns:none!important;width:100%!important}
html body .vehicles-sub .search-results,html body .vehicles-sub.cars-search .search-results{width:100%!important;max-width:none!important;min-width:0!important}
html body .vehicles-sub .tim-vehicle-quick .filter-group .filters{grid-template-columns:repeat(3,minmax(0,1fr))}
@media(max-width:950px){html body .vehicles-sub .tim-vehicle-quick .filter-group .filters{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:540px){html body .vehicles-sub .tim-vehicle-quick .filter-group .filters{grid-template-columns:1fr}}

/* Vignettes : même cadre 15:8, aucune coupe ni zoom. */
html body .vehicles-sub .vehicle-tab .vehicle-tab-photo,html body .vehicles-sub .vehicle-equipment-tab .vehicle-equipment-photo{width:100%!important;height:auto!important;aspect-ratio:15/8!important;flex:0 0 auto!important;object-fit:contain!important;object-position:center!important;padding:0!important;transform:none!important}
html body .vehicles-sub .vehicle-tab .vehicle-tab-photo-exact{background-size:500% 200%!important}
html body .vehicles-sub .vehicle-tab .vehicle-tab-photo:not(.vehicle-tab-photo-exact){background-size:contain!important;background-position:center!important}
html body .vehicles-sub .vehicle-equipment-tab img.vehicle-equipment-photo{aspect-ratio:2048/682!important;height:auto!important;object-fit:contain!important;background:transparent!important;flex:0 0 auto!important}
 `}</style>
<VehicleBanner slug={slug} title={category.title}/>
<VehicleCategoryNav query={motCle} onQueryChange={setMotCle} onSearch={()=>document.getElementById("tim-vehicle-results")?.scrollIntoView({block:"start",behavior:"smooth"})}/>

<div className="inner">
<VehicleResultsLayout filters={searchForm} criteria={selectedCriteria} onReset={reset} onRemove={label=>{switch(label){case 'Origine du véhicule':setOrigineVehicule('');break;case 'Nombre de propriétaires':setProprietaires('');break;case 'Marque':setMarqueId('');setModeleId('');setFinitionId('');break;case 'Modèle':setModeleId('');setFinitionId('');break;case 'Finition':setFinitionId('');break;case 'Prix (€)':setPrixMin('');setPrixMax('');break;case 'Année':setAnneeMin('');setAnneeMax('');break;case 'Kilométrage (km)':setKmMin('');setKmMax('');break;case 'Puissance (ch)':setPuissanceMin('');setPuissanceMax('');break;case 'Énergie':setCarburant('');break;case 'Boîte':setBoite('');break;case 'Carrosserie':setCarrosserie('');break;case 'Couleur':setCouleur('');break;case 'Portes':setPortes('');break;case 'Places':setPlaces('');break;case 'Vendeur':setTypeVendeur('');break;case 'Localisation':setVille('');setDepartement('');break;case 'Rayon':setRayon('france');setCommune(null);setMyPosition(null);break;case 'Mot-clé':setMotCle('');break;case 'Équipements':setEquipements([]);break;}}}>{<div className="search-layout">

<section id="tim-vehicle-results" className="search-results" aria-label={"Annonces "+category.title}>
{error&&<p role="alert">{error}</p>}
{slug==="voitures"? <>
 <div className="results-bar cars-results-bar">
  <h2>Annonces Automobiles</h2>
  <a href="/demonstration/concessionnaires" style={{fontWeight: 750, color: "#154d9f"}}>Vitrines des concessionnaires →</a>
  <div className="cars-controls">
   <label className="cars-sort-label">Trier par :
    <select value={tri} onChange={e=>setTri(e.target.value)} aria-label="Trier les annonces de voitures">
     <option value="recent">Plus récentes</option><option value="prix-asc">Prix croissant</option>
     <option value="prix-desc">Prix décroissant</option><option value="annee-desc">Année récente</option>
    </select>
   </label>
   <button type="button" aria-pressed={tri==="prix-asc"} onClick={()=>setTri("prix-asc")}>Prix croissant</button>
   <button type="button" aria-pressed={tri==="prix-desc"} onClick={()=>setTri("prix-desc")}>Prix décroissant</button>
   <button type="button" aria-label="Afficher les annonces en grille" title="Grille" aria-pressed={displayMode==="grid"} onClick={()=>setDisplayMode("grid")}><LayoutGrid size={18}/></button>
   <button type="button" aria-label="Afficher les annonces en liste" title="Liste" aria-pressed={displayMode==="list"} onClick={()=>setDisplayMode("list")}><ListIcon size={18}/></button>
  </div>
 </div>
 
 <p className="cars-results-count" aria-live="polite">
  {countStatus || <><strong>{displayCount.toLocaleString("fr-FR")}</strong> annonce{displayCount===1?"":"s"} correspondant à votre recherche{demoCount>0&&<span> · dont {demoCount} spécimen(s) de démonstration</span>}</>}
 </p>
 {loading?<p>Chargement des annonces…</p>:filtered.length?
  <div className={"ads cars-ads"+(displayMode==="list"?" cars-list-mode":"")}>
   {filtered.map(a=><article className="cars-ad-card" key={a.id}>
    <div className="cars-photo-frame">
     <a href={adHref(a.id)} onClick={()=>{if(a.id===bmwDemoId||isSpecimen(a.id))return;try{sessionStorage.setItem("tim_pending_click",a.id)}catch{}void recordAutoEvent(a.id,"clic")}} aria-label={"Voir l'annonce "+[a.marque,a.modele,a.finition].filter(Boolean).join(" ")}>
      {isSpecimen(a.id) ? <SpecimenCover id={a.id} title={[a.marque,a.modele].filter(Boolean).join(" ")} labelClass="specimen-cover-label"/> : <VehicleCover photos={a.photos??[]} title={"Photo de "+[a.marque,a.modele].filter(Boolean).join(" ")} fallback={<div className="placeholder-photo" role="img" aria-label="Photo non disponible">🚘</div>}/>}
     </a>
     {a.id!==bmwDemoId&&!isSpecimen(a.id)&&<div className="cars-favorite"><FavoriteAnnonceButton annonceId={a.id}/></div>}
    </div>
    <div className="cars-ad-body">
     {a.id===bmwDemoId&&<span className="specimen-cover-label">SPÉCIMEN</span>}
     <h3><a href={adHref(a.id)}>{[a.marque,a.modele,a.finition].filter(Boolean).join(" ")||"Annonce automobile"}</a></h3>
     <strong className="price">{a.prix===null?"Prix non renseigné":a.prix.toLocaleString("fr-FR")+" €"}</strong>
     <div className="cars-facts">
      {a.carburant&&<span><Fuel aria-hidden="true"/>{a.carburant}</span>}
      {a.boite&&<span><Settings2 aria-hidden="true"/>{a.boite}</span>}
      {a.annee!==null&&<span><CalendarDays aria-hidden="true"/>{a.annee}</span>}
      {a.kilometrage!==null&&<span><Gauge aria-hidden="true"/>{a.kilometrage.toLocaleString("fr-FR")} km</span>}
      {a.carrosserie&&<span><CarFront aria-hidden="true"/>{a.carrosserie}</span>}
      {recordedVehicleColor(a.couleur,a.description)&&<span>{recordedVehicleColor(a.couleur,a.description)}</span>}
      {a.puissance_ch!==null&&<span><CarFront aria-hidden="true"/>{a.puissance_ch} ch</span>}
     </div>
     <div className="cars-location">
      <span><MapPin aria-hidden="true"/>{[a.ville,a.departement||a.code_postal].filter(Boolean).join(" (")+(a.departement||a.code_postal?")":"")||"Localisation non renseignée"}</span>
      {a.type_vendeur&&<span className="seller-type">{a.type_vendeur==="professionnel"?"Professionnel":a.type_vendeur==="particulier"?"Particulier":a.type_vendeur}</span>}
     </div>
     {isSpecimen(a.id)&&<a style={{fontWeight:800,color:"#164caa"}} href={colmarReference(a.id)?colmarShowroomHref:specimenGroupHref(autoSpecimens.find(r=>r.id===a.id)?.g||"")}>{autoSpecimens.find(r=>r.id===a.id)?.g} · Voir la vitrine test →</a>}
     <div className="cars-ad-actions">
      <a href={adHref(a.id)} onClick={()=>{if(a.id===bmwDemoId||isSpecimen(a.id))return;try{sessionStorage.setItem("tim_pending_click",a.id)}catch{}void recordAutoEvent(a.id,"clic")}}>{(a.id===bmwDemoId||isSpecimen(a.id))?"Voir la fiche test":"Voir l’annonce"}</a>
      {!isSpecimen(a.id)&&<ShareLinks compact url={"/annonce/"+a.id} title={[a.marque,a.modele,a.finition].filter(Boolean).join(" ")+" — TOUT ICI ANNONCES"} label="Partager"/>}
     </div>
    </div>
   </article>)}
  </div>
  :<div className="notice">Aucune annonce publiée correspondant à vos critères pour le moment. Modifiez les filtres pour élargir votre recherche.</div>}
 </> : <><div className="results-bar"><h2>Annonces — {category.title} ({countStatus?"…":displayCount})</h2><label>Trier par <select value={tri} onChange={e=>setTri(e.target.value)}><option value="recent">Ordre d'affichage</option><option value="prix-asc">Prix croissant</option><option value="prix-desc">Prix décroissant</option><option value="annee-desc">Année récente</option></select></label><div style={{display:"flex",gap:6}}><button type="button" aria-label="Afficher les annonces en grille" aria-pressed={displayMode==="grid"} onClick={()=>setDisplayMode("grid")}><LayoutGrid size={18}/></button><button type="button" aria-label="Afficher les annonces en liste" aria-pressed={displayMode==="list"} onClick={()=>setDisplayMode("list")}><ListIcon size={18}/></button></div></div>
{loading&&!filtered.length?<p>Chargement des annonces…</p>:filtered.length? <div className={"ads"+(displayMode==="list"?" tim-legacy-list":"")}>{filtered.map(a=>{
 const regional=isRegionalVehicle(a.id) ? regionalAdsById.get(a.id) : undefined;
 const title=regional?.regionalTitle??[a.marque,a.modele].filter(Boolean).join(" ");
 const href=adHref(a.id);
 return <article key={a.id}>
  <a href={href} aria-label={`Voir la fiche ${title}`}><VehicleCover photos={a.photos??[]} title={`Photo de ${title}`}
    style={{width:"100%",height:145,objectFit:"contain",objectPosition:"center",background:"#f4f6f9",borderRadius:12}}
    fallback={<div className="placeholder-photo" aria-label="Photo non disponible">{regional?"Voir le catalogue du vendeur":"🚘"}</div>}/></a>
  <h3><a href={href}>{title}</a></h3>
  <div className="price">{regional?.sourcePrice??(a.prix==null?"Prix non renseigné":a.prix.toLocaleString("fr-FR")+" €")}</div>
  <p>{[a.finition,a.annee,a.carburant,recordedVehicleColor(a.couleur,a.description),a.kilometrage==null?null:a.kilometrage.toLocaleString("fr-FR")+" km"].filter(Boolean).join(" · ")}</p>
  <p>📍 {a.ville??"Lieu non renseigné"} {a.code_postal??""}</p>
  {regional&&<p>{regional.description}</p>}
  <div style={{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",marginTop:14}}>
    <a href={href} onClick={()=>{if(regional)return;try{sessionStorage.setItem("tim_pending_click",a.id)}catch{}void recordAutoEvent(a.id,"clic")}}
      style={{display:"inline-block",borderRadius:10,background:"#e1ecfd",color:"#07417b",padding:"9px 12px",fontWeight:800,textDecoration:"none",fontSize:13}}>Voir l’annonce →</a>
    {!regional&&<FavoriteAnnonceButton annonceId={a.id}/>}
    <ShareLinks compact url={href} title={title+" — TOUT ICI ANNONCES"} label="Partager"/>
  </div>
 </article>;
})}</div>:<div className="notice">Aucune annonce publiée dans cette catégorie pour le moment. Modifiez vos filtres ou revenez plus tard.</div>}</>}
</section></div>}</VehicleResultsLayout>
<p style={{textAlign:"right",fontSize:11,color:"#627489",margin:"15px 8px 0"}}>
 Données véhicules complémentaires : <a href="https://vehiclesdb.com" target="_blank" rel="noopener noreferrer">VehiclesDB</a> (CC BY 4.0) · <a href="/donnees-vehicules">Sources et crédits</a>
</p>
</div>
{slug!=="voitures"&&<>
<section className="vehicles-search-callout"><div className="vehicles-search-brand"><span aria-hidden="true">⌕</span><strong>TOUT ICI <em>TROUVE POUR VOUS</em></strong></div><div className="vehicles-search-copy"><strong>Vous recherchez un véhicule ?</strong><span>Filtrez les annonces selon votre marque, votre budget et votre localisation.</span></div><a href="#filtres-vehicules">◎ Créer ma recherche personnalisée</a></section>
<div className="vehicles-search-explain"><span>◎ Décrivez votre recherche</span><span>⌕ Nous cherchons les annonces</span><span>♧ Enregistrez vos critères</span><span>✓ Contactez les vendeurs</span></div>
<div className="vehicle-tabs-wrap" aria-label="Parcourir les catégories de véhicules">
 <button className="vehicle-tabs-arrow" type="button" aria-label="Voir les catégories précédentes" onClick={()=>tabsScrollRef.current?.scrollBy({left:-480,behavior:"smooth"})}>‹</button>
 <nav ref={tabsScrollRef} className="vehicle-tabs" aria-label="Choisir le type de véhicule">
 {vehiculeTabs.map(t=><a key={t.slug} href={"/automobile/"+t.slug} className={"vehicle-tab "+(slug===t.slug?"selected":"")} aria-current={slug===t.slug?"page":undefined}><span className={"vehicle-tab-photo"+(Object.prototype.hasOwnProperty.call(tabPhotoPositions,t.slug)?" vehicle-tab-photo-exact":"")} style={Object.prototype.hasOwnProperty.call(tabPhotoPositions,t.slug)?{backgroundPosition:tabPhotoPositions[t.slug as keyof typeof tabPhotoPositions]}:{backgroundImage:"url("+t.image+")",backgroundSize:t.slug==="autres-vehicules"?"cover":"contain"}} role="img" aria-label={"Illustration : "+t.label}/><strong>{t.label}</strong><span className="vehicle-tab-chevron" aria-hidden="true">›</span></a>)}
 </nav>
 <button className="vehicle-tabs-arrow" type="button" aria-label="Voir les catégories suivantes" onClick={()=>tabsScrollRef.current?.scrollBy({left:480,behavior:"smooth"})}>›</button>
</div>
<section className="vehicle-equipment-section" aria-label="Équipements et services de véhicules">
 <h2>Équipements &amp; Services</h2>
 <nav className="vehicle-equipment-tabs" aria-label="Choisir un équipement ou service">
 {equipementTabs.map(t=><a key={t.slug} href={"/automobile/"+t.slug} className={"vehicle-equipment-tab vehicle-equipment-tab-"+t.slug+(slug===t.slug?" selected":"")} aria-current={slug===t.slug?"page":undefined}><img className="vehicle-equipment-photo" src={t.photo} alt="" loading="lazy" onError={e=>{e.currentTarget.style.display="none"}}/><t.Icon size={27} strokeWidth={2.2} aria-hidden="true"/><span>{t.label}</span></a>)}
 </nav>
</section>
</>}
</main>;
}
