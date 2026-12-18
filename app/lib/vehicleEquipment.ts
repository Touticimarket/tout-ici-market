export type EquipmentGroup={title:string;items:string[]};
const group=(title:string,items:string[]):EquipmentGroup=>({title,items});
const car=[
 group("Sécurité et aides à la conduite",["ABS","ESP","Airbags","Isofix","Régulateur","Régulateur adaptatif","Limiteur","Maintien dans la voie","Détecteur angle mort","Freinage d’urgence","Lecture panneaux","Caméra recul","Caméra 360","Radar avant","Radar arrière","Park Assist","Alerte fatigue","Appel SOS","Vision nocturne","Alarme"]),
 group("Confort",["Climatisation","Clim auto","Clim bizone","Clim quatre zones","Sièges chauffants","Sièges ventilés","Sièges massants","Sièges arrière chauffants","Sièges électriques","Mémoire conducteur","Volant chauffant","Accès mains libres","Démarrage sans clé","Hayon électrique","Vitres électriques","Rétros rabattables"]),
 group("Multimédia et connectivité",["GPS","Écran tactile","Bluetooth","Apple CarPlay","Android Auto","USB","USB-C","Charge induction","Audio premium","Bose","Burmester","Harman Kardon","Bang & Olufsen","JBL","Commande vocale","Affichage tête haute","Cockpit digital","Wi-Fi"]),
 group("Intérieur",["Cuir","Semi-cuir","Alcantara","Sièges sport","Palettes au volant","Éclairage ambiance","Banquette rabattable","Accoudoir"]),
 group("Extérieur",["Jantes alu","Feux LED","Matrix LED","Xénon","Antibrouillards","Toit ouvrant","Toit ouvrant électrique","Toit panoramique","Toit panoramique ouvrant","Toit escamotable","Capote électrique","Vitres teintées","Barres de toit","Attelage","Peinture métallisée","Pack sport"]),
 group("Électrique et hybride",["Câble recharge","Charge rapide","Pompe à chaleur","Préconditionnement batterie","Modes conduite","Récupération énergie","Recharge bidirectionnelle"]),
 group("Châssis et transmission",["Transmission intégrale","Suspension sport","Suspension pneumatique","Suspension adaptative","Quatre roues directrices","Différentiel autobloquant"]),
 group("Roues et pneumatiques",["Jantes acier","Jantes forgées","Capteurs de pression","Pneus été","Pneus hiver","Pneus quatre saisons","Second jeu de roues","Roue de secours","Kit anticrevaison"])
];
const leisure=[
 group("Cuisine et sanitaires",["Réfrigérateur","Congélateur","Plaque de cuisson","Four","Évier","Douche","WC","Eau chaude"]),
 group("Confort et couchages",["Chauffage stationnaire","Climatisation cellule","Lit pavillon","Lits jumeaux","Lit central","Toit relevable","Moustiquaires","Stores occultants"]),
 group("Autonomie et extérieur",["Panneau solaire","Batterie auxiliaire","Batterie lithium","Convertisseur 230 V","Réservoir eau propre","Réservoir eaux usées","Store extérieur","Porte-vélos","Attelage","Vérins de stabilisation"]),
 group("Conduite et multimédia",["ABS","ESP","GPS","Caméra recul","Régulateur","Climatisation","Apple CarPlay","Android Auto"])
];
const utility=[
 group("Conduite et sécurité",["ABS","ESP","Airbags","Régulateur","Régulateur adaptatif","Limiteur","Caméra recul","Radar arrière","Radar avant","Détecteur angle mort","Feux LED","GPS","Bluetooth","Climatisation","Apple CarPlay","Android Auto"]),
 group("Chargement et usage professionnel",["Attelage","Cloison de séparation","Porte latérale coulissante","Double porte latérale","Plancher bois","Habillage bois","Galerie de toit","Échelle","Hayon élévateur","Benne basculante","Cabine approfondie","Aménagement atelier","Groupe frigorifique","Prise de force","Rampe de chargement"]),
 group("Énergie et transmission",["Câble recharge","Charge rapide","Transmission intégrale","Blocage différentiel"])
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
export function equipmentOptions(slug:string):string[]{return [...new Set(vehicleEquipment(slug).flatMap(g=>g.items))]}
export function readEquipment(value:unknown):string[]{
 if(Array.isArray(value))return [...new Set(value.filter((x):x is string=>typeof x==="string").map(x=>x.trim()).filter(Boolean))];
 if(typeof value!=="string")return [];
 try{const parsed=JSON.parse(value);if(Array.isArray(parsed))return readEquipment(parsed)}catch{}
 return [...new Set(value.split(",").map(x=>x.trim()).filter(Boolean))];
}
