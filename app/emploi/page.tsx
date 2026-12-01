"use client";

import {useState,type FormEvent} from "react";
import {
  ArrowRight, BriefcaseBusiness, Check, ChevronDown, ChevronRight,
  Clock3, Cross, Factory, GraduationCap, HardHat,
  Laptop, Leaf, MapPin, Search, ShoppingCart, Truck,
  UtensilsCrossed, UsersRound, X,
  type LucideIcon
} from "lucide-react";
import "./emploi.css";

type Secteur={id:string;nom:string;icone:LucideIcon;metiers:string[]};

/* Catégories et sous-catégories de la maquette approuvée. */
const secteurs:Secteur[]=[
 {id:"commerce-vente",nom:"Commerce & Vente",icone:ShoppingCart,metiers:["Vendeur","Commercial","Conseiller"]},
 {id:"administratif",nom:"Administratif",icone:BriefcaseBusiness,metiers:["Assistant","Secrétaire","Comptable"]},
 {id:"btp-construction",nom:"BTP & Construction",icone:HardHat,metiers:["Maçon","Électricien","Conducteur de travaux"]},
 {id:"sante-social",nom:"Santé & Social",icone:Cross,metiers:["Infirmier","Aide-soignant","Auxiliaire de vie"]},
 {id:"transport-logistique",nom:"Transport & Logistique",icone:Truck,metiers:["Chauffeur","Préparateur","Cariste"]},
 {id:"informatique-numerique",nom:"Informatique & Numérique",icone:Laptop,metiers:["Développeur","Support","Data"]},
 {id:"hotellerie-restauration",nom:"Hôtellerie & Restauration",icone:UtensilsCrossed,metiers:["Cuisinier","Serveur","Réception"]},
 {id:"industrie",nom:"Industrie",icone:Factory,metiers:["Technicien","Maintenance","Production"]},
 {id:"services-personne",nom:"Services à la personne",icone:UsersRound,metiers:["Aide à domicile","Ménage","Garde"]},
 {id:"agriculture",nom:"Agriculture",icone:Leaf,metiers:["Saisonnier","Élevage","Maraîchage"]},
 {id:"interim",nom:"Intérim",icone:Clock3,metiers:["Missions rapides","Urgent","Courte durée"]},
 {id:"alternance",nom:"Alternance",icone:GraduationCap,metiers:["Apprentissage","Stage","Contrat pro"]}
];

const contrats=["Tous les contrats","CDI","CDD","Intérim","Alternance","Apprentissage","Stage","Indépendant / Freelance"];

export default function EmploiPage(){
 const [motCle,setMotCle]=useState("");
 const [localisation,setLocalisation]=useState("");
 const [contrat,setContrat]=useState("Tous les contrats");
 const [categorie,setCategorie]=useState("");
 const [metier,setMetier]=useState("");
 const [recherche,setRecherche]=useState(false);
 const current=secteurs.find(s=>s.id===categorie);
 const filtres=[motCle.trim(),localisation.trim(),contrat!=="Tous les contrats"?contrat:"",current?.nom||"",metier].filter(Boolean);

 function choisirCategorie(id:string){
  setCategorie(id);setMetier("");setRecherche(id!=="");
 }
 function choisirMetier(id:string,nom:string){
  setCategorie(id);setMetier(nom);setRecherche(true);
 }
 function chercher(e:FormEvent<HTMLFormElement>){e.preventDefault();setRecherche(true);}
 function toutAfficher(){
  setCategorie("");setMetier("");setMotCle("");setLocalisation("");
  setContrat("Tous les contrats");setRecherche(false);
 }

 return <main className="emploi-page">
  <header className="emploi-hero tim-uniform-banner" aria-label="Emploi — Trouvez votre prochain poste">
   <img src="/emploi/bandeau-emploi.webp" width={1672} height={361} alt="EMPLOI — Trouvez votre prochain poste, avec des professionnels de la vente, du bâtiment, de la santé, des transports, de la restauration et de l'industrie" />
  </header>

  <form className="emploi-search" role="search" onSubmit={chercher}>
   <label className="emploi-search-field emploi-search-keywords">
    <Search size={22} aria-hidden="true"/>
    <span className="emploi-visually-hidden">Poste, entreprise ou compétences</span>
    <input type="search" placeholder="Mots-clés (poste, entreprise, compétences…)" value={motCle} onChange={e=>setMotCle(e.target.value)}/>
   </label>
   <label className="emploi-search-field emploi-search-location">
    <MapPin size={22} aria-hidden="true"/>
    <span className="emploi-visually-hidden">Ville ou code postal</span>
    <input type="search" placeholder="Ville / Code postal" value={localisation} onChange={e=>setLocalisation(e.target.value)}/>
   </label>
   <label className="emploi-search-field emploi-search-contract">
    <BriefcaseBusiness size={20} aria-hidden="true"/>
    <span className="emploi-visually-hidden">Type de contrat</span>
    <select value={contrat} onChange={e=>setContrat(e.target.value)}>
     {contrats.map(c=><option key={c} value={c}>{c}</option>)}
    </select>
    <ChevronDown size={17} aria-hidden="true"/>
   </label>
   <button className="emploi-search-btn" type="submit"><Search size={22}/><span>Rechercher</span></button>
  </form>

  <div className="emploi-content">
   <aside className="emploi-categories" aria-label="Catégories de l'emploi">
    <h2>Catégories</h2>
    <div className="emploi-categories-inner">
     <button type="button" className={categorie===""?"emploi-cat active":"emploi-cat"} onClick={toutAfficher}>
      <BriefcaseBusiness size={21}/><span>Tous les emplois</span><ChevronRight size={17}/>
     </button>
     {secteurs.map(s=>{
      const Icon=s.icone;
      return <button type="button" key={s.id} aria-pressed={categorie===s.id} className={categorie===s.id?"emploi-cat active":"emploi-cat"} onClick={()=>choisirCategorie(s.id)}>
       <Icon size={20}/><span>{s.nom}</span><ChevronRight size={17}/>
      </button>;
     })}
    </div>
   </aside>

   <div className="emploi-main">
    <div className="emploi-section-heading">
     <h1>Explorez les offres d’emploi par secteur</h1>
     <span><BriefcaseBusiness size={17}/> {secteurs.length} secteurs d’activité</span>
    </div>
    <div className="emploi-sector-grid">
     {secteurs.map((s,i)=>{
      const Icon=s.icone;
      const active=categorie===s.id;
      return <article className={active?"emploi-sector-card selected":"emploi-sector-card"} key={s.id}>
       <button className="emploi-sector-button" type="button" onClick={()=>choisirCategorie(s.id)} aria-pressed={active}>
        <span className="emploi-sector-photo" role="img" aria-label={"Photographie illustrant le secteur "+s.nom}
         style={{backgroundPosition:
          ((i%4)*100/3).toFixed(4)+"% "+(Math.floor(i/4)*50)+"%"}}/>
        <span className="emploi-sector-name"><Icon size={22}/><strong>{s.nom}</strong><ChevronRight size={20}/></span>
       </button>
       <div className="emploi-subcategories" aria-label={"Métiers : "+s.nom}>
        {s.metiers.map(m=><button type="button" key={m} className={categorie===s.id&&metier===m?"active":""} aria-pressed={categorie===s.id&&metier===m} onClick={()=>choisirMetier(s.id,m)}>{m}</button>)}
       </div>
      </article>;
     })}
    </div>

    {recherche&&<section className="emploi-results" aria-live="polite" id="resultats-emploi">
     <div className="emploi-results-heading"><h2>Votre recherche d’emploi</h2><button type="button" onClick={toutAfficher}><X size={17}/> Effacer les filtres</button></div>
     {filtres.length>0&&<div className="emploi-active-filters">{filtres.map((f,i)=><span key={f+"-"+i}><Check size={14}/>{f}</span>)}</div>}
     <p>Les offres d’emploi de cette rubrique ne sont pas encore publiées. Les catégories et les critères de recherche sont prêts ; les résultats apparaîtront lorsque des offres seront disponibles.</p>
     <a className="emploi-deposit-link" href="/deposer">Déposer une annonce <ArrowRight size={17}/></a>
    </section>}
   </div>
  </div>
 </main>;
}