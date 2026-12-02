/** Charte des bannières de TOUT ICI ANNONCES — contrôle automatique. */
import {readFileSync} from "node:fs";
import {existsSync} from "node:fs";
const read=path=>readFileSync(path,"utf8");
const layout=read("app/layout.tsx");
const component=read("app/components/UniformCategoryBanner.tsx");
const routes=[
 "app/page.tsx", "app/automobile/page.tsx",
 "app/automobile/[categorie]/page.tsx", "app/immobilier/page.tsx",
 "app/emploi/page.tsx", "app/maison-jardin/page.tsx",
 "app/materiel-pro/page.tsx", "app/telephones/page.tsx",
 "app/vacances-loisirs/page.tsx", "app/famille/page.tsx",
 "app/bon-plan/page.tsx", "app/autres/page.tsx",
 "app/mode/page.tsx", "app/moto/page.tsx",
 "app/bricolage/page.tsx", "app/jeux-consoles/page.tsx",
 "app/automobile/deposer/motos/page.tsx"
];
let problems=[];
if (!layout.includes("aspect-ratio:75 / 16!important;")) problems.push("Le format commun 1500 × 320 a disparu.");
if (layout.includes("filter:blur(16px)")) problems.push("L'ancien fond de bannière flou est revenu.");
if(!component.includes("1500 × 320")) problems.push("La référence du composant n'est plus conforme.");
for(const path of routes){
 if(!existsSync(path)){problems.push("Page manquante : "+path);continue;}
 const source=read(path);
 if(!source.includes("tim-uniform-banner")&&!source.includes("UniformCategoryBanner"))
  problems.push("Bannière commune absente : "+path);
}
if(problems.length){console.error("Contrôle des bannières :\n"+problems.join("\n"));process.exitCode=1;}
else console.log("Bannières OK : charte 1500 × 320, sans fond flou, sur "+routes.length+" pages de référence.");
