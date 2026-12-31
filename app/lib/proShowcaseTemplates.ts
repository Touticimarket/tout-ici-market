import {directoryCategories} from "./proDirectory";

export type ShowcaseTemplate={id:string;label:string;category:string;sub?:string;name:string;activity:string;cover:string;card:string;href:string;catalogue:string;cta:string};
const asset=(key:string)=>"/vitrines-professionnelles/"+key+".webp";
const base=(id:string,label:string,category:string,name:string,activity:string,cover:string,card:string,href:string,catalogue:string,cta:string):ShowcaseTemplate=>({id,label,category,name,activity,cover:asset(cover),card,href,catalogue,cta});
const auto="/automobile",autoCard="/accueil-originales/vehicules.webp",naut="/automobile/nautisme";
const primary:ShowcaseTemplate[]=[
 base("automobile","Concession automobile","automobile","Easy Motors Europa","Concession automobile multimarque","automobile",autoCard,auto,"Véhicules en vente","Voir les véhicules"),
 base("motos","Concession motos & scooters","automobile","Moto Horizon","Motos et scooters","motos","/vehicules-vignettes-hd/motos.webp",auto+"/motos","Motos en vente","Voir les motos"),
 base("utilitaires","Concession utilitaires","automobile","Utilitaires Horizon","Véhicules utilitaires","utilitaires","/vehicules-vignettes-hd/utilitaires.webp",auto+"/utilitaires","Utilitaires en vente","Voir les utilitaires"),
 base("camions","Concession poids lourds","automobile","Poids Lourds Horizon","Camions et poids lourds","camions","/vehicules-vignettes-hd/camions.webp",auto+"/camions","Camions en vente","Voir les camions"),
 base("caravaning","Camping-cars, caravanes & vans","automobile","Caravaning Horizon","Camping-cars et caravanes","caravaning","/vehicules-vignettes-hd/caravaning.webp",auto+"/caravaning","Véhicules de loisirs","Voir les véhicules"),
 base("remorques","Remorques & attelages","automobile","Remorques Horizon","Remorques et attelages","remorques","/vehicules-vignettes-hd/remorques.webp",auto+"/remorques","Remorques en vente","Voir les remorques"),
 base("velos","Magasin cycles & trottinettes","automobile","Cycles Horizon","Vélos et trottinettes","velos","/vehicules-vignettes-hd/velos.webp",auto+"/velos","Cycles et équipements","Voir les cycles"),
 base("garage","Garage & atelier mécanique","automobile","Atelier Auto Horizon","Garage, entretien et pièces","garage","/equipements-hd/moto.webp",auto,"Services et équipements","Voir les services"),
 base("nautisme","Concession nautique","nautisme","Nautic Horizon","Professionnel du nautisme","nautisme","/vehicules-vignettes-hd/nautisme.webp",naut,"Bateaux et équipements","Voir les bateaux"),
 base("immobilier","Agence immobilière","immobilier","Immobilier Horizon","Agence immobilière","immobilier","/depot/photos-valides/immobilier.jpg","/immobilier","Biens immobiliers","Voir les biens"),
 base("emploi","Recrutement & emploi","emploi-services","Talents Horizon","Recrutement et emploi","emploi","/depot/photos-valides/emploi-services.jpg","/emploi","Offres d’emploi","Voir les offres"),
 base("artisan","Maison, travaux & rénovation","maison-bricolage-jardin","Maison & Services Horizon","Artisan et rénovation","artisan","/depot/photos-valides/maison-bricolage-jardin.jpg","/maison-jardin","Services et réalisations","Voir les services"),
 base("materiel","Matériel professionnel","materiel-pro","Matériel Pro Horizon","Outillage et matériel professionnel","materiel","/depot/photos-valides/materiel-pro.jpg","/materiel-pro","Matériel en vente","Voir le matériel"),
 base("hightech","High-tech & électroménager","tv-telephonie-informatique","Tech Horizon","High-tech et électroménager","hightech","/depot/photos-valides/tv-telephonie-informatique.jpg","/telephones","Articles en vente","Voir les articles"),
 base("voyages","Agence de voyages","loisirs-voyages","Voyages Horizon","Agence de voyages","voyages","/depot/photos-valides/loisirs-voyages.jpg","/vacances-loisirs","Voyages et séjours","Voir les séjours"),
 base("hotellerie","Hôtels, gîtes & hébergements","loisirs-voyages","Séjours Horizon","Hôtellerie et hébergement touristique","hotellerie","/depot/photos-valides/loisirs-voyages.jpg","/vacances-loisirs","Hébergements et séjours","Voir les séjours"),
 base("loisirs","Loisirs, sport & culture","loisirs-culture","Loisirs Horizon","Loisirs, sport et culture","loisirs","/depot/rubriques/loisirs-culture.webp","/loisirs-culture","Articles et activités","Voir les annonces"),
 base("mode","Mode & famille","mode-famille","Mode & Famille Horizon","Boutique de mode et famille","mode","/depot/photos-valides/mode-accessoires.jpg","/mode-famille","Articles en vente","Voir les articles"),
 base("bonsplans","Déstockage & bons plans","bons-plans","Bons Plans Horizon","Déstockage et bonnes affaires","commerce","/depot/photos-valides/bons-plans.jpg","/autres","Offres et bonnes affaires","Voir les offres"),
 base("animaux","Accessoires & services animaliers","animaux","Compagnons Horizon","Accessoires et services animaliers","animaux","/depot/photos-valides/animaux.jpg","/autres","Articles et services","Voir les annonces"),
 base("commerce","Commerce & autres activités","autres","Boutique Horizon","Commerce multirubrique","commerce","/accueil-originales/autres.webp","/autres","Annonces et offres","Voir les annonces")
];
const byId=new Map(primary.map(t=>[t.id,t]));
const norm=(v:string)=>v.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("fr").trim();
const slug=(v:string)=>norm(v).replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
function vehicleTemplate(sub:string){const s=norm(sub);return byId.get(/moto|scooter|quad/.test(s)?"motos":/camion|poids lourd/.test(s)?"camions":/utilitaire|fourgon(?! amenag)/.test(s)?"utilitaires":/caravan|camping.car|van|amenage/.test(s)?"caravaning":/remorque|attelage/.test(s)?"remorques":/velo|cycle|trottinette/.test(s)?"velos":/equipement|piece|accessoire|mecan|garage|atelier/.test(s)?"garage":"automobile")!}
function categoryTemplate(category:string,sub=""):ShowcaseTemplate{
 if(category==="automobile")return vehicleTemplate(sub);
 if(category==="loisirs-voyages"&&/hotel|gite|chambre|camping|location|appartement|villa|chalet|residence|hebergement/.test(norm(sub)))return byId.get("hotellerie")!;
 if(category==="autres"&&/animali|animal/.test(norm(sub)))return byId.get("animaux")!;
 if(category==="autres"&&/promo|offre|destock|bonne affaire|concours/.test(norm(sub)))return byId.get("bonsplans")!;
 return primary.find(t=>t.category===category)||byId.get("commerce")!;
}
export const showcaseTemplates:ShowcaseTemplate[]=[...primary,...directoryCategories.flatMap(c=>c.subs.map(sub=>{
 const t=categoryTemplate(c.id,sub);
 return {...t,id:c.id+"--"+slug(sub),label:sub,category:c.id,sub,name:sub+" Horizon",activity:sub};
}))];
export function getShowcaseTemplate(id:string){return showcaseTemplates.find(t=>t.id===id)??byId.get("commerce")!}
export const showcaseGroups=directoryCategories.map(c=>({id:c.id,label:c.label,items:showcaseTemplates.filter(t=>t.category===c.id)})).filter(c=>c.items.length);
export function showcaseForProfile(type:string,codes:string[]=[]):ShowcaseTemplate{
 const activity=norm(type);
 const match=(id:string)=>byId.get(id)!;
 if(/nauti|bateau|voilier|jet.ski/.test(activity))return match("nautisme");
 if(/moto|scooter|quad/.test(activity))return match("motos");
 if(/poids lourd|camion/.test(activity))return match("camions");
 if(/utilitaire|fourgon(?! amenag)/.test(activity))return match("utilitaires");
 if(/camping.car|caravan|van amenag/.test(activity))return match("caravaning");
 if(/remorque|attelage/.test(activity))return match("remorques");
 if(/velo|cycle|trottinette/.test(activity))return match("velos");
 if(/garage|mecani|pieces auto/.test(activity))return match("garage");
 if(/automob|concession|vehicule|multimarque/.test(activity))return match("automobile");
 if(/voyage|tourisme|tour.operateur/.test(activity))return match("voyages");
 if(/hotel|gite|hebergement|chambre d.hote/.test(activity))return match("hotellerie");
 if(/immob|mandataire|promoteur/.test(activity))return match("immobilier");
 if(/recrut|interim|emploi|ressources humaines|formation|prestations professionnelles/.test(activity))return match("emploi");
 if(/materiel pro|machine|outillage|industri|agricole/.test(activity))return match("materiel");
 if(/artisan|travaux|renov|plomb|electricien|bricolage|jardin|construction|maison/.test(activity))return match("artisan");
 if(/high.tech|electromenager|informatique|telephonie|electronique/.test(activity))return match("hightech");
 if(/toilettage|animali|animal/.test(activity))return match("animaux");
 if(/mode|vetement|couture|puericulture|bijou|chaussure/.test(activity))return match("mode");
 if(/loisir|culture|sport|musiqu|librair/.test(activity))return match("loisirs");
 if(/destock|bons plans|promotion/.test(activity))return match("bonsplans");
 const code=codes.find(c=>c.includes("|"))??codes[0];if(code){const [category,sub]=code.split("|");return categoryTemplate(category,sub)}
 return match("commerce");
}
