"use client";
import {usePathname} from "next/navigation";
import Link from "next/link";
type Crumb={label:string;href?:string};
const names:Record<string,string>={automobile:"Automobile",immobilier:"Immobilier",emploi:"Emploi","materiel-pro":"Matériel pro","maison-jardin":"Maison, bricolage & jardin",telephones:"High-tech & électro","vacances-loisirs":"Voyages & séjours","loisirs-culture":"Loisirs & culture","mode-famille":"Mode & famille","bon-plan":"Bons plans",autres:"Autres",compte:"Mon compte",annonces:"Mes annonces",annonce:"Annonce",favoris:"Favoris",messages:"Messages",recherches:"Recherches enregistrées",profil:"Mon profil",pro:"Compte professionnel",professionnel:"Vitrine professionnelle","annuaire-professionnels":"Annuaire des professionnels",deposer:"Déposer une annonce",apercu:"Aperçu",specimens:"Démonstrations",references:"Références immobilières",agences:"Agences",demonstration:"Démonstrations",alsace:"Alsace","groupes-auto":"Groupes automobiles",concessionnaires:"Concessionnaires",est:"Grand Est",vehicules:"Véhicules",voitures:"Voitures",motos:"Motos",nautisme:"Nautisme",transactions:"Transactions",journal:"Journal immobilier","recherche-personnalisee":"Recherche personnalisée",paiements:"Paiements",flux:"Flux d’annonces",aide:"Aide"};
export function Breadcrumbs({items}:{items:Crumb[]}){
 return <nav className="tim-breadcrumbs" aria-label="Fil d’Ariane" style={{display:"flex",alignItems:"center",flexWrap:"wrap",gap:"4px 8px",padding:"7px 0 10px",fontSize:"clamp(11px,1vw,13px)",lineHeight:1.55,color:"#52637a",minWidth:0,overflowWrap:"anywhere"}}>{items.map((item,i)=><span key={i} style={{display:"inline-flex",alignItems:"center",gap:8,maxWidth:"100%"}}>{i>0&&<span aria-hidden="true">›</span>}{item.href&&i<items.length-1?<Link style={{color:"#174e90",textDecoration:"none",fontWeight:600}} href={item.href}>{item.label}</Link>:<span aria-current={i===items.length-1?"page":undefined}>{item.label}</span>}</span>)}</nav>
}
export default function SiteBackLink(){
 const path=usePathname()||"/";
 if(path==="/"||/^\/(?:annonces?|demonstration\/alsace\/groupes-auto|demonstration\/est\/vehicules)\/[^/]+\/?$/.test(path))return null;
 const parts=path.split("/").filter(Boolean);
 const items:Crumb[]=[{label:"Accueil",href:"/"}];
 if(path.startsWith("/automobile/deposer"))return <Breadcrumbs items={[...items,{label:"Déposer une annonce",href:"/deposer"},{label:"Automobile et véhicules",href:parts.length>2?"/automobile/deposer":undefined},...(parts.length>2?[{label:names[parts[2]]||parts[2].replace(/-/g," ")}]:[])]}/>;
 if(path.startsWith("/immobilier/specimens/agences/"))return <Breadcrumbs items={[...items,{label:"Immobilier",href:"/immobilier"},{label:"Références immobilières",href:"/immobilier/specimens/references"},{label:"Vitrine de l’agence"}]}/>;
 if(path.startsWith("/immobilier/journal/"))return <Breadcrumbs items={[...items,{label:"Immobilier",href:"/immobilier"},{label:"Journal immobilier",href:"/immobilier/dossier#journal"},{label:parts[2].replace(/-/g," ")}]}/>;
 if(path.startsWith("/demonstration/concessionnaires/"))return <Breadcrumbs items={[...items,{label:"Automobile",href:"/automobile"},{label:"Concessionnaires et garages",href:"/demonstration/concessionnaires"},{label:"Vitrine professionnelle"}]}/>;
 if(parts[0]==="favoris")return <Breadcrumbs items={[...items,{label:"Mon compte",href:"/compte"},{label:"Favoris"}]}/>;
 if(parts[0]==="professionnel")return <Breadcrumbs items={[...items,{label:"Annuaire des professionnels",href:"/annuaire-professionnels"},{label:parts[1]==="apercu"?"Vitrine de démonstration":"Vitrine professionnelle"}]}/>;
 for(let i=0;i<parts.length;i++){
  const p=parts[i];if(["transactions","agences","est","demonstration"].includes(p)&&i<parts.length-1)continue;
  const last=i===parts.length-1;
  const label=/^[0-9a-f-]{36}$/i.test(p)?"Détail":names[p]||p.replace(/-/g," ").replace(/^./,c=>c.toUpperCase());
  items.push({label,href:last?undefined:"/"+parts.slice(0,i+1).join("/")});
 }
 return <Breadcrumbs items={items}/>;
}
