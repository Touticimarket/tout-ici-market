const tools=["Bosch","Facom","KS Tools","Makita","Milwaukee","Valeo"];
const tyres=["Bridgestone","Continental","Dunlop","Goodyear","Hankook","Michelin","Pirelli"];
const bicycle=["B'Twin","Bianchi","BMC","Brompton","Cannondale","Cube","Gazelle","Giant","Lapierre","Scott","Specialized","Trek"];
const nautical=["Bénéteau","Bombard","Brig","Dufour","Jeanneau","Quicksilver","Yamaha","Zodiac"];
const caravans=["Adria","Bavaria","Benimar","Burstner","Challenger","Dethleffs","Hobby","Hymer","Rapido","Trigano"];

// Catalogue de recherche. Les modèles proposés peuvent aussi provenir du référentiel ou des annonces.
export const utilityModelsByBrand:Record<string,string[]>={
 Aixam:["D-Truck", "Pro D-Truck"],
 Citroën:["Berlingo", "ë-Berlingo", "Jumper", "ë-Jumper", "Jumpy", "ë-Jumpy", "Nemo", "C15"],
 Dacia:["Dokker Van", "Dokker"],
 DFSK:["C31", "EC31"],
 Fiat:["Doblò", "E-Doblò", "Ducato", "E-Ducato", "Fiorino", "Fullback", "Scudo", "E-Scudo", "Talento", "Strada"],
 Ford:["Transit", "E-Transit", "Transit Courier", "E-Transit Courier", "Transit Connect", "Transit Custom", "E-Transit Custom", "Ranger", "Ranger Raptor"],
 Fuso:["Canter", "eCanter"],
 Goupil:["G2", "G4", "G6"],
 Hyundai:["H-1", "H100"],
 Isuzu:["D-Max", "N-Series"],
 Iveco:["Daily", "eDaily", "Daily 4x4"],
 KGM:["Musso", "Musso Grand"],
 MAN:["TGE", "eTGE"],
 Maxus:["Deliver 9", "eDeliver 3", "eDeliver 5", "eDeliver 7", "eDeliver 9", "T90 EV", "eTerron 9"],
 "Mercedes-Benz":["Citan", "eCitan", "Vito", "eVito", "Sprinter", "eSprinter", "Vario", "X-Class"],
 Mitsubishi:["L200", "Canter"],
 Nissan:["Townstar", "Primastar", "Interstar", "NV200", "e-NV200", "NV250", "NV300", "NV400", "Navara", "Cabstar", "NT400"],
 Opel:["Combo", "Combo Electric", "Vivaro", "Vivaro Electric", "Movano", "Movano Electric"],
 Peugeot:["Partner", "E-Partner", "Expert", "E-Expert", "Boxer", "E-Boxer", "Bipper"],
 Piaggio:["Porter", "Porter NP6"],
 Renault:["Kangoo", "Kangoo Van", "Kangoo Express", "Kangoo E-Tech", "Express", "Trafic", "Trafic Van", "Master", "Master E-Tech", "Alaskan"],
 "Renault Trucks":["Master", "Trafic", "Maxity"],
 SsangYong:["Actyon Sports", "Korando Sports", "Musso"],
 Suzuki:["Jimny Utilitaire", "Carry"],
 Toyota:["Proace City", "Proace City Electric", "Proace", "Proace Electric", "Proace Max", "Proace Max Electric", "Hilux", "Hiace", "Dyna"],
 Volkswagen:["Caddy", "Caddy Cargo", "Caddy Van", "Transporter", "e-Transporter", "Multivan", "Crafter", "e-Crafter", "ID. Buzz Cargo", "Amarok", "LT"],
};

export const truckModelsByBrand:Record<string,string[]>={
 DAF:["XB","XD","XF","XG","XG+"], Fuso:["Canter","eCanter"],
 Iveco:["Eurocargo","S-Way","T-Way","X-Way"], MAN:["TGL","TGM","TGS","TGX"],
 "Mercedes-Benz":["Actros","Actros L","Arocs","Atego"], "Renault Trucks":["C","D","D Wide","K","T","T High"],
 Scania:["G","L","P","R","S"], Volvo:["FE","FH","FH Aero","FM","FMX"]
};
export const vehicleBrandSuggestions:Record<string,string[]>={
 motos:["Aprilia","Benelli","Beta","Bimota","BMW","Honda","Kawasaki","KTM","Suzuki","Triumph","Yamaha"],
 utilitaires:Object.keys(utilityModelsByBrand),
 camions:Object.keys(truckModelsByBrand),
 caravaning:[...new Set([...caravans,"Adria","Bavaria","Campérêve","Font Vendôme","Mercedes-Benz","Volkswagen"])],
 "vans-amenages":["Adria","Bavaria","Campérêve","Font Vendôme","Mercedes-Benz","Volkswagen"],
 remorques:["Anssems","Brenderup","Eduard","Humbaur","Ifor Williams","Lider","Mécanorem","Trigano"],
 velos:bicycle,
 nautisme:nautical,
 "autres-vehicules":["Bobcat","Case IH","Claas","Deutz-Fahr","Fendt","John Deere","Kubota","Massey Ferguson","New Holland"],
 "equipement-auto":tools,
 "equipement-caravaning":["Al-Ko","Dometic","Fiamma","Thetford","Truma"],
 "equipement-nautisme":["Garmin","Lowrance","Plastimo","Raymarine"],
 "equipement-velos":["BBB","Bosch","Campagnolo","Shimano","SRAM",...bicycle],
 "pneus-jantes":tyres,
 "pieces-accessoires":tools,
 "entretien-consommables":["Bosch","Castrol","Elf","Motul","Shell","TotalEnergies"],
 "autres-equipements":tools,
};
