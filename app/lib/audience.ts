import {supabase} from "./supabaseClient";
export const consentKey="tim_audience_choice_v1";
export function audienceAllowed(){try{return typeof window!=="undefined"&&localStorage.getItem(consentKey)==="yes"}catch{return false}}
export function audienceSection(path:string){
 const first=path.split("/").filter(Boolean)[0]||"";
 return ({"":"accueil",automobile:"automobile",moto:"automobile",immobilier:"immobilier",emploi:"emploi-services","materiel-pro":"materiel-pro","maison-jardin":"maison-bricolage-jardin",bricolage:"maison-bricolage-jardin",telephones:"tv-telephonie-informatique","jeux-consoles":"tv-telephonie-informatique","vacances-loisirs":"loisirs-voyages","mode-famille":"mode-famille",mode:"mode-famille",famille:"mode-famille","bon-plan":"bons-plans",autres:"autres","annuaire-professionnels":"annuaire",professionnel:"professionnel",deposer:"deposer",compte:"compte",favoris:"compte",aide:"aide",annonce:"automobile",annonces:"autre"} as Record<string,string>)[first]??"autre";
}
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export function audienceTarget(path:string){const [root,id]=path.split("/").filter(Boolean);if(!id||!uuid.test(id))return null;if(root==="annonces")return {id,source:"market",kind:"annonce"};if(root==="annonce")return {id,source:"auto",kind:"annonce"};if(root==="professionnel")return {id,source:"",kind:"vitrine"};return null}
export async function countAudience(event:string,section:string,target?:{id:string;source:string}|null){if(!audienceAllowed())return;try{const width=window.innerWidth;await supabase.rpc("tim_count_audience",{p_event:event,p_section:section,p_listing:target?.id??null,p_source:target?.source??"",p_device:width<600?"mobile":width<1000?"tablette":"ordinateur"})}catch{}}
