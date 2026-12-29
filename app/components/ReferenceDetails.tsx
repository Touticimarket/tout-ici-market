import ImmoDescription from "./ImmoDescription";
import ImmoStandardDetails from "./ImmoStandardDetails";
import {verifiedDetails,type rows} from "../lib/immoReferences";
type Item=(typeof rows)[number];
export function referenceDescription(r:Item,index:number){const v=verifiedDetails[index];return v?.description||r.title+" à "+r.city+", surface annoncée "+r.area+" m². Descriptif détaillé de la source restant à vérifier.";}
export default function ReferenceDetails({item:r,index}:{item:Item,index:number}){
const postal:Record<string,string>={"Colmar":"68000","Mulhouse":"68100","Strasbourg":"67000","Saint-Louis":"68300","Sélestat":"67600","Guebwiller":"68500","Ingersheim":"68040","Ungersheim":"68190","Biesheim":"68600","Wintzenheim":"68920","Bennwihr":"68630","Metzeral":"68380"};
const v=verifiedDetails[index];const fields:Record<string,string>={"Type de bien":r.title.startsWith("Maison")?"Maison":r.title.startsWith("Duplex")?"Duplex":"Appartement","Transaction":"Vente","Région":"Grand Est","Département":["Strasbourg","Sélestat"].includes(r.city)?"Bas-Rhin (67)":"Haut-Rhin (68)","Commune":r.city,"Code postal":postal[r.city]||"À confirmer","Surface annoncée":r.area+" m²","Pièces":r.rooms==null?"Non renseigné":String(r.rooms),"Chambres":r.beds==null?"Non renseigné":String(r.beds),"Prix au m²":r.price!==null&&r.area>0?Math.round(r.price/r.area).toLocaleString("fr-FR")+" €/m²":"Non renseigné","Prix relevé":r.price==null?"À confirmer":r.price.toLocaleString("fr-FR")+" €",...v?.fields};
return <><ImmoDescription description={referenceDescription(r,index)}/>{v&&<p><a href={v.source} target="_blank" rel="noopener noreferrer">Source des caractéristiques relevées</a></p>}<ImmoStandardDetails fields={fields}/></>}
