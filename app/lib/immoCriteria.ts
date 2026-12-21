export const transactions=["Tous","Vente","Location","Colocation","Location saisonnière","Viager","Location-accession","Immobilier neuf","Autres transactions"];
export const professionalTypes=["Commerce","Bureaux","Local commercial ou professionnel","Fonds de commerce","Droit au bail","Entrepôt","Local industriel","Atelier","Terrain professionnel","Immeuble de rapport","Cabinet médical ou paramédical"];
export const propertyTypes=["Tous les biens","Appartement","Maison","Villa","Studio","Duplex","Loft","Terrain","Parking / garage","Immeuble","Commerce","Bureaux","Local commercial ou professionnel",...professionalTypes.slice(3),"Autres biens"];
export const optionGroups=[
{title:"Type de transaction",choices:transactions.slice(1)},
{title:"Type de bien",choices:propertyTypes.slice(1)},
{title:"Extérieurs & confort",choices:["Balcon","Terrasse","Jardin","Piscine","Garage","Parking privé","Ascenseur","Climatisation","Cheminée / poêle","Dépendance","Suite parentale","Dressing","Buanderie","Cellier","Cuisine équipée","Cuisine ouverte","Salle de bains supplémentaire","WC séparés","Sous-sol","Cave","Combles aménagés","Véranda","Pergola","Jardin clôturé","Terrain arboré","Piscine chauffée","Fibre optique","Borne de recharge","Plain-pied","Accessible PMR"]},
{title:"Énergie & construction",choices:["DPE A","DPE B","DPE C","DPE D","DPE E","DPE F","DPE G","Rénové","Travaux à prévoir","Neuf","Double vitrage","Chauffage électrique","Pompe à chaleur","Gaz","Exposition sud","Exposition est-ouest","Isolation renforcée","Chauffage au sol","Panneaux solaires","Logement BBC","RE2020"]},
{title:"Location & investissement",choices:["Meublé","Non meublé","Colocation acceptée","Disponible immédiatement","Charges comprises","Copropriété","Vendu loué","Taxe foncière précisée","Rentabilité affichée","Location saisonnière autorisée","Investissement locatif","Sans vis-à-vis","Faibles charges"]},
{title:"Annonces & vendeur",choices:["Particulier","Professionnel","Avec photos","Avec vidéo","Annonce vérifiée","Baisse de prix","Publiée cette semaine"]}
];
export const professionalGroups=[{"title":"Budget et conditions financières","choices":["Prix HT précisé","Prix TTC précisé","Loyer mensuel précisé","Loyer annuel précisé","Charges précisées","Dépôt de garantie précisé","Taxe foncière précisée"]},{"title":"Surfaces et aménagements","choices":["Surface commerciale précisée","Surface de bureaux précisée","Surface de stockage précisée","Réserve","Hauteur sous plafond précisée"]},{"title":"Emplacement et visibilité","choices":["Centre-ville","Zone commerciale","Zone industrielle","Vitrine","Axe passant"]},{"title":"Accessibilité et stationnement","choices":["Accessible PMR","Parking privé","Accès poids lourds","Quai de livraison"]},{"title":"Équipements et sécurité","choices":["Fibre optique","Climatisation","Chauffage","Alarme","Vidéosurveillance","Rideau métallique"]},{"title":"Bail et exploitation","choices":["Bail commercial 3/6/9","Bail professionnel","Libre","Occupé","Activités autorisées précisées","Extraction"]},{"title":"État et performance énergétique","choices":["Neuf","Rénové","Bon état","Travaux à prévoir","DPE A","DPE B","DPE C","DPE D","DPE E","DPE F","DPE G"]},{"title":"Investissement et rentabilité","choices":["Revenus locatifs précisés","Rentabilité affichée","Vendu loué","Immeuble de rapport"]},{"title":"Annonces et vendeurs","choices":["Particulier","Professionnel","Agence spécialisée","Avec photos","Avec vidéo","Baisse de prix"]}];
export const professionalTransactions=["Tous","Vente","Location","Cession","Autres transactions"];

/** Les critères vérifiables par les données ne sont pas des cases déclaratives. */
export const automaticImmoOptions = ["Particulier","Professionnel","Agence spécialisée","Avec photos","Avec vidéo","Annonce vérifiée","Baisse de prix","Publiée cette semaine","Immeuble de rapport"];
export const immoPreciseFields = [
 {key:"prix_ht",label:"Prix HT (€)",tag:"Prix HT précisé",type:"number"},
 {key:"prix_ttc",label:"Prix TTC (€)",tag:"Prix TTC précisé",type:"number"},
 {key:"loyer_mensuel",label:"Loyer mensuel (€)",tag:"Loyer mensuel précisé",type:"number"},
 {key:"loyer_annuel",label:"Loyer annuel (€)",tag:"Loyer annuel précisé",type:"number"},
 {key:"charges",label:"Charges mensuelles (€)",tag:"Charges précisées",type:"number"},
 {key:"depot_garantie",label:"Dépôt de garantie (€)",tag:"Dépôt de garantie précisé",type:"number"},
 {key:"taxe_fonciere",label:"Taxe foncière annuelle (€)",tag:"Taxe foncière précisée",type:"number"},
 {key:"surface_commerciale",label:"Surface commerciale (m²)",tag:"Surface commerciale précisée",type:"number"},
 {key:"surface_bureaux",label:"Surface de bureaux (m²)",tag:"Surface de bureaux précisée",type:"number"},
 {key:"surface_stockage",label:"Surface de stockage (m²)",tag:"Surface de stockage précisée",type:"number"},
 {key:"hauteur_sous_plafond",label:"Hauteur sous plafond (m)",tag:"Hauteur sous plafond précisée",type:"number"},
 {key:"activites_autorisees",label:"Activités autorisées",tag:"Activités autorisées précisées",type:"text"},
 {key:"revenus_locatifs",label:"Revenus locatifs annuels (€)",tag:"Revenus locatifs précisés",type:"number"},
 {key:"rentabilite",label:"Rentabilité affichée (%)",tag:"Rentabilité affichée",type:"number"}
] as const;
const fieldTags=new Set<string>(immoPreciseFields.map(f=>f.tag));
export function declarativeImmoGroups(professional:boolean){
 const groups=professional?[...optionGroups.slice(2,5),...professionalGroups]:optionGroups.slice(2,5);
 const seen=new Set<string>();
 return groups.map(g=>({title:g.title,choices:g.choices.filter(x=>{
  if(x.startsWith("DPE ")||automaticImmoOptions.includes(x)||fieldTags.has(x)||seen.has(x))return false;
  seen.add(x);return true;
 })})).filter(g=>g.choices.length);
}
export function immoSearchTags(c:Record<string,unknown>, ad:{sous_categorie?:string|null;prix?:number|null;prix_precedent?:number|null;video_url?:string|null;photos?:unknown;created_at?:string|null}):string[]{
 const tags=new Set<string>(Array.isArray(c.equipements)?c.equipements.filter((x):x is string=>typeof x==="string"):[]);
 for(const f of immoPreciseFields){
  const value=c[f.key];
  if(value!==undefined&&value!==null&&String(value).trim()!==""&&(f.type==="text"||Number.isFinite(Number(value))&&Number(value)>=0))tags.add(f.tag);
 }
 if(c.type_vendeur==="professionnel")tags.add("Professionnel");
 if(c.type_vendeur==="particulier")tags.add("Particulier");
 if(c.agence_specialisee===true&&c.type_vendeur==="professionnel")tags.add("Agence spécialisée");
 if(Array.isArray(ad.photos)&&ad.photos.some(Boolean))tags.add("Avec photos");
 if(ad.video_url||typeof c.video_url==="string"&&c.video_url)tags.add("Avec vidéo");
 if(typeof ad.prix==="number"&&typeof ad.prix_precedent==="number"&&ad.prix<ad.prix_precedent)tags.add("Baisse de prix");
 if(ad.created_at&&Date.now()-Date.parse(ad.created_at)<7*86400000)tags.add("Publiée cette semaine");
 if(ad.sous_categorie==="Immeuble de rapport")tags.add("Immeuble de rapport");
 return [...tags];
}
