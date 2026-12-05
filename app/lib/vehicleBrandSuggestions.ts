const tools=["Bosch","Facom","KS Tools","Makita","Milwaukee","Valeo"];
const tyres=["Bridgestone","Continental","Dunlop","Goodyear","Hankook","Michelin","Pirelli"];
const bicycle=["B'Twin","Bianchi","BMC","Brompton","Cannondale","Cube","Gazelle","Giant","Lapierre","Scott","Specialized","Trek"];
const nautical=["Bénéteau","Bombard","Brig","Dufour","Jeanneau","Quicksilver","Yamaha","Zodiac"];
const caravans=["Adria","Bavaria","Benimar","Burstner","Challenger","Dethleffs","Hobby","Hymer","Rapido","Trigano"];

export const vehicleBrandSuggestions:Record<string,string[]>={
 motos:["Aprilia","Benelli","Beta","Bimota","BMW","Honda","Kawasaki","KTM","Suzuki","Triumph","Yamaha"],
 utilitaires:["Citroën","Fiat","Ford","Iveco","Mercedes-Benz","Nissan","Opel","Peugeot","Renault","Toyota","Volkswagen"],
 camions:["DAF","Fuso","Iveco","MAN","Mercedes-Benz","Renault Trucks","Scania","Volvo"],
 caravaning:caravans,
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
