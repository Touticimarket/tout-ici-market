export const vehicleColors = [
 "Blanc", "Noir", "Gris", "Argent", "Bleu", "Rouge", "Vert", "Jaune", "Orange", "Marron",
 "Beige", "Bordeaux", "Violet", "Rose", "Doré", "Bronze", "Cuivre", "Multicolore", "Autre",
];

const colorPatterns: [string, RegExp][] = [
 ["Blanc", /\b(blancs?|blanche?s?|white|ivoire)\b/],
 ["Noir", /\b(noirs?|noires?|black)\b/],
 ["Gris", /\b(gris|grise?s?|grey|gray|anthracite|graphite)\b/],
 ["Argent", /\b(argent|argente[es]?|silver)\b/],
 ["Bleu", /\b(bleus?|bleue?s?|blue|turquoise|marine)\b/],
 ["Rouge", /\b(rouges?|red)\b/],
 ["Vert", /\b(verts?|verte?s?|green|kaki)\b/],
 ["Jaune", /\b(jaunes?|yellow)\b/],
 ["Orange", /\boranges?\b/],
 ["Marron", /\b(marrons?|brun[es]?|brown|chocolat)\b/],
 ["Beige", /\b(beiges?|creme|sable)\b/],
 ["Bordeaux", /\b(bordeaux|burgundy)\b/],
 ["Violet", /\b(violets?|violettes?|purple|mauve)\b/],
 ["Rose", /\b(roses?|pink)\b/],
 ["Doré", /\b(dore[es]?|or|gold)\b/],
 ["Bronze", /\bbronze\b/],
 ["Cuivre", /\b(cuivre[es]?|copper)\b/],
];

const normalize = (value:string) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
const unknown = /^(non renseign(?:e|ee)|non communiqu(?:e|ee)|non precis(?:e|ee)|sans objet|n\/?a|inconnue?|[-–—]+)$/;

export function recordedVehicleColor(value?:string|null, description?:string|null):string {
 const color = value?.trim();
 if(color&&!unknown.test(normalize(color)))return color;
 const recorded = description?.match(/^[ \t]*(?:couleur(?: extérieure)?|coloris|teinte)[ \t]*:[ \t]*([^\r\n]+)/im)?.[1]?.trim();
 return recorded&&!unknown.test(normalize(recorded))?recorded:"";
}

export function matchesVehicleColor(value:string, selected:string):boolean {
 if(!selected)return true;
 if(!value)return false;
 const input=normalize(value), wanted=normalize(selected);
 if(input===wanted)return true;
 if(unknown.test(input))return false;
 const colors=colorPatterns.filter(([,pattern])=>pattern.test(input)).map(([label])=>normalize(label));
 const multicolor=/\b(multi[- ]?colore|bi[- ]?colore|two[- ]?tone)\b/.test(input);
 if(wanted==="multicolore")return multicolor||(colors.length>1&&/[/+]|\b(toit|et)\b/.test(input));
 if(wanted==="autre")return !multicolor&&colors.length===0;
 return colors.includes(wanted);
}
