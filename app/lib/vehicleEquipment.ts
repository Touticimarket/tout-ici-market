export type EquipmentGroup={title:string;items:string[]};
const group=(title:string,items:string[]):EquipmentGroup=>({title,items});
export const ALLOY_WHEEL_OPTION="Jantes alu";
export const alloyWheelSizes=[...Array.from({length:12},(_,i)=>String(i+13)), "Plus de 24"] as const;
export const heavyAlloyWheelSizes=["17.5","19.5","22.5"] as const;
export function alloyWheelSizeTag(size:string){return "Jantes alu "+size+" pouces"}
export const alloyWheelSizeTags=[...alloyWheelSizes,...heavyAlloyWheelSizes].map(alloyWheelSizeTag);
export function isAlloyWheelSizeTag(value:string){return alloyWheelSizeTags.includes(value)}
export function selectedAlloyWheelSize(selected:readonly string[]){return [...alloyWheelSizes,...heavyAlloyWheelSizes].find(size=>selected.includes(alloyWheelSizeTag(size)))??""}
export function setAlloyWheelSize(selected:readonly string[],size:string):string[]{
 const next=selected.filter(v=>!isAlloyWheelSizeTag(v));
 if(!next.includes(ALLOY_WHEEL_OPTION))next.push(ALLOY_WHEEL_OPTION);
 if(size&&alloyWheelSizeTags.includes(alloyWheelSizeTag(size)))next.push(alloyWheelSizeTag(size));
 return next;
}
export function toggleEquipmentChoice(selected:readonly string[],item:string):string[]{
 if(item===ALLOY_WHEEL_OPTION&&(selected.includes(item)||selected.some(isAlloyWheelSizeTag)))return selected.filter(v=>v!==item&&!isAlloyWheelSizeTag(v));
 return selected.includes(item)?selected.filter(v=>v!==item):[...selected,item];
}
const eqEquipment=(v:string)=>v.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("fr").trim();
export function matchesEquipment(options:readonly string[]|null|undefined,selected:readonly string[]){
 return selected.every(wanted=>options?.some(actual=>eqEquipment(actual)===eqEquipment(wanted)||(wanted===ALLOY_WHEEL_OPTION&&isAlloyWheelSizeTag(actual)))??false);
}
const steeringOptions=["Volant cuir","Volant similicuir","Volant bois","Volant Alcantara","Volant cuir et bois","Volant cuir et Alcantara","Volant multifonction","Volant sport","Volant réglable en hauteur et profondeur","Volant à réglage électrique"];
const parkingExtras=["Caméra avant","Caméra latérale","Caméra 540° (vue sous le véhicule)","Vue panoramique 3D","Stationnement à distance","Alerte trafic transversal arrière","Alerte trafic transversal avant"];
const car=[
 group("Sécurité et aides à la conduite",["ABS","ESP","Airbags","Isofix","Régulateur","Régulateur adaptatif","Limiteur","Maintien dans la voie","Détecteur angle mort","Freinage d’urgence","Lecture panneaux","Caméra recul","Caméra 360","Radar avant","Radar arrière","Park Assist","Alerte fatigue","Appel SOS","Vision nocturne","Alarme",...parkingExtras,"Alerte collision avant","Freinage d’urgence en marche arrière","Détection piétons et cyclistes","Assistant embouteillages","Assistant autoroute","Alerte de franchissement de ligne","Reconnaissance feux de circulation","Surveillance attention conducteur","Détecteur pluie","Allumage automatique des feux","Contrôle de traction","Assistant démarrage en côte","Contrôle descente","Antidémarrage"]),
 group("Confort",["Climatisation","Clim auto","Clim bizone","Clim quatre zones","Sièges chauffants","Sièges ventilés","Sièges massants","Sièges arrière chauffants","Sièges électriques","Mémoire conducteur","Volant chauffant","Accès mains libres","Démarrage sans clé","Hayon électrique","Vitres électriques","Rétros rabattables","Sièges passager électriques","Mémoire passager","Soutien lombaire électrique","Sièges arrière ventilés","Climatisation arrière indépendante","Rétroviseurs chauffants","Rétroviseur intérieur électrochrome","Rétroviseurs extérieurs électrochromes","Fermeture assistée des portes","Démarrage à distance","Chauffage stationnaire","Pare-brise chauffant","Hayon mains libres"]),
 group("Multimédia et connectivité",["GPS","Écran tactile","Bluetooth","Apple CarPlay","Android Auto","USB","USB-C","Charge induction","Audio premium","Bose","Burmester","Harman Kardon","Bang & Olufsen","JBL","Commande vocale","Affichage tête haute","Cockpit digital","Wi-Fi","Apple CarPlay sans fil","Android Auto sans fil","Bluetooth audio","Double téléphone Bluetooth","Radio numérique DAB+","Navigation connectée","Services connectés","Écran passager","Écrans arrière","Mise à jour à distance"]),
 group("Intérieur",["Cuir","Semi-cuir","Alcantara","Sièges sport","Palettes au volant",...steeringOptions,"Éclairage ambiance","Banquette rabattable","Accoudoir","Banquette arrière coulissante","Sièges arrière réglables","Ciel de toit Alcantara","Inserts bois","Inserts aluminium","Inserts carbone","Pédalier sport","Stores pare-soleil arrière"]),
 group("Extérieur",["Jantes alu","Feux LED","Matrix LED","Xénon","Antibrouillards","Toit ouvrant","Toit ouvrant électrique","Toit panoramique","Toit panoramique ouvrant","Toit escamotable","Capote électrique","Vitres teintées","Barres de toit","Attelage","Peinture métallisée","Pack sport","Feux laser","Feux de route automatiques","Feux directionnels","Feux arrière LED","Phares adaptatifs","Attelage escamotable","Rétroviseurs caméra","Peinture nacrée","Peinture mate","Protection bas de caisse"]),
 group("Électrique et hybride",["Câble recharge","Charge rapide","Pompe à chaleur","Préconditionnement batterie","Modes conduite","Récupération énergie","Recharge bidirectionnelle","Prise de recharge AC","Prise de recharge DC","Planification de la recharge","Fonction V2L"]),
 group("Châssis et transmission",["Transmission intégrale","Suspension sport","Suspension pneumatique","Suspension adaptative","Quatre roues directrices","Différentiel autobloquant","Modes tout-terrain","Suspension à hauteur réglable","Direction active","Freins sport","Freins carbone-céramique"]),
 group("Roues et pneumatiques",["Jantes acier","Jantes forgées","Capteurs de pression","Pneus été","Pneus hiver","Pneus quatre saisons","Second jeu de roues","Roue de secours","Kit anticrevaison","Pneus Runflat","Pneus à faible résistance au roulement","Pneus tout-terrain","Écrous antivol"])
];
const leisure=[
 group("Cuisine et sanitaires",["Réfrigérateur","Congélateur","Plaque de cuisson","Four","Évier","Douche","WC","Eau chaude"]),
 group("Confort et couchages",["Chauffage stationnaire","Climatisation cellule","Lit pavillon","Lits jumeaux","Lit central","Toit relevable","Moustiquaires","Stores occultants"]),
 group("Autonomie et extérieur",["Panneau solaire","Batterie auxiliaire","Batterie lithium","Convertisseur 230 V","Réservoir eau propre","Réservoir eaux usées","Store extérieur","Porte-vélos","Attelage","Vérins de stabilisation"]),
 group("Conduite et multimédia",["ABS","ESP","GPS","Caméra recul","Régulateur","Climatisation","Apple CarPlay","Android Auto","Bluetooth","Caméra 360","Radar avant","Radar arrière",...parkingExtras]),
 group("Intérieur et extérieur",["Jantes alu","Palettes au volant",...steeringOptions,"Volant chauffant","Jantes acier","Capteurs de pression","Pneus été","Pneus hiver","Pneus quatre saisons","Roue de secours"])
];
const utility=[
 group("Conduite et sécurité",["ABS","ESP","Airbags","Régulateur","Régulateur adaptatif","Limiteur","Caméra recul","Radar arrière","Radar avant","Détecteur angle mort","Feux LED","GPS","Bluetooth","Climatisation","Apple CarPlay","Android Auto","Caméra 360",...parkingExtras]),
 group("Chargement et usage professionnel",["Attelage","Cloison de séparation","Porte latérale coulissante","Double porte latérale","Plancher bois","Habillage bois","Galerie de toit","Échelle","Hayon élévateur","Benne basculante","Cabine approfondie","Aménagement atelier","Groupe frigorifique","Prise de force","Rampe de chargement"]),
 group("Énergie et transmission",["Câble recharge","Charge rapide","Transmission intégrale","Blocage différentiel"]),
 group("Intérieur et extérieur",["Jantes alu","Palettes au volant",...steeringOptions,"Volant chauffant","Jantes acier","Capteurs de pression","Pneus été","Pneus hiver","Pneus quatre saisons","Roue de secours"])
];
const groups:Record<string,EquipmentGroup[]>={
 voitures:car,
 motos:[
 group("Sécurité et conduite",["ABS","ABS en virage","Antipatinage","Contrôle de traction","Modes conduite","Régulateur","Régulateur adaptatif","Quickshifter","Suspensions électroniques","Démarrage sans clé","Feux LED"]),
 group("Confort et voyage",["Poignées chauffantes","Selle chauffante","Bulle réglable","GPS","Écran TFT","Bluetooth","USB","Top case","Valises latérales","Sacoches","Porte-bagages","Béquille centrale"]),
 group("Protection et accessoires",["Pare-carters","Sabot moteur","Protège-mains","Alarme","Antidémarrage","Échappement homologué","Prise 12 V"])
 ],
 utilitaires:utility,camions:[...utility,group("Équipements poids lourds",["Ralentisseur","Suspension pneumatique","Cabine couchette","Tachygraphe","Grue auxiliaire","Sellette","Frein moteur"])],
 "vans-amenages":leisure,caravaning:leisure,
 remorques:[
 group("Sécurité et structure",["Frein à inertie","Frein de stationnement","Roue jockey","Roue de secours","Béquilles","Antivol","Plancher antidérapant","Anneaux d’arrimage"]),
 group("Chargement et aménagement",["Rampe de chargement","Treuil","Ridelles","Ridelles grillagées","Bâche","Capot","Basculement","Porte latérale","Pont arrière"])
 ],
 velos:[
 group("Transmission et freinage",["Freins à disque","Freins hydrauliques","Transmission électrique","Transmission par courroie","Moyeu à vitesses","Tige de selle télescopique"]),
 group("Assistance et confort",["Batterie amovible","Seconde batterie","Chargeur","Écran de commande","GPS","Suspension avant","Suspension arrière"]),
 group("Accessoires",["Éclairage","Garde-boue","Porte-bagages","Béquille","Antivol","Panier","Siège enfant","Sacoches"])
 ],
 nautisme:[
 group("Navigation et sécurité",["GPS","Traceur","Sondeur","Radar","VHF","AIS","Pilote automatique","Gilets de sauvetage","Pompe de cale","Propulseur d’étrave"]),
 group("Confort et équipement",["Cabine","WC marin","Douche","Réfrigérateur","Cuisine","Taud","Bimini","Plateforme de bain","Échelle de bain","Guindeau électrique","Panneau solaire","Prise de quai"]),
 group("Transport et mouillage",["Remorque incluse","Ancre","Chaîne de mouillage","Pare-battages","Housse de protection"])
 ],
 "autres-vehicules":[group("Équipements",["Attelage","Transmission intégrale","Prise de force","Climatisation","GPS","Chargeur frontal","Blocage différentiel"])]
};
export function vehicleEquipment(slug:string):EquipmentGroup[]{return groups[slug]??[]}
export function equipmentOptions(slug:string):string[]{const items=vehicleEquipment(slug).flatMap(g=>g.items);return [...new Set([...items,...(items.includes(ALLOY_WHEEL_OPTION)?[...alloyWheelSizes,...(slug==="camions"?heavyAlloyWheelSizes:[])].map(alloyWheelSizeTag):[])])]}
export function readEquipment(value:unknown):string[]{
 if(Array.isArray(value))return [...new Set(value.filter((x):x is string=>typeof x==="string").map(x=>x.trim()).filter(Boolean))];
 if(typeof value!=="string")return [];
 try{const parsed=JSON.parse(value);if(Array.isArray(parsed))return readEquipment(parsed)}catch{}
 return [...new Set(value.split(",").map(x=>x.trim()).filter(Boolean))];
}
