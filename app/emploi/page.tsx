"use client";

import {useState,type FormEvent} from "react";


type Secteur={id:string;nom:string;icone:string;metiers:string[]};

/* Catégories et sous-catégories de la maquette approuvée. */
const secteurs:Secteur[]=[
 {id:"commerce-vente",nom:"Commerce & Vente",icone:"🛒",metiers:["Vendeur","Commercial","Conseiller"]},
 {id:"administratif",nom:"Administratif",icone:"▣",metiers:["Assistant","Secrétaire","Comptable"]},
 {id:"btp-construction",nom:"BTP & Construction",icone:"⚒",metiers:["Maçon","Électricien","Conducteur de travaux"]},
 {id:"sante-social",nom:"Santé & Social",icone:"✚",metiers:["Infirmier","Aide-soignant","Auxiliaire de vie"]},
 {id:"transport-logistique",nom:"Transport & Logistique",icone:"▰",metiers:["Chauffeur","Préparateur","Cariste"]},
 {id:"informatique-numerique",nom:"Informatique & Numérique",icone:"▣",metiers:["Développeur","Support","Data"]},
 {id:"hotellerie-restauration",nom:"Hôtellerie & Restauration",icone:"♨",metiers:["Cuisinier","Serveur","Réception"]},
 {id:"industrie",nom:"Industrie",icone:"⚙",metiers:["Technicien","Maintenance","Production"]},
 {id:"services-personne",nom:"Services à la personne",icone:"♧",metiers:["Aide à domicile","Ménage","Garde"]},
 {id:"agriculture",nom:"Agriculture",icone:"♣",metiers:["Saisonnier","Élevage","Maraîchage"]},
 {id:"interim",nom:"Intérim",icone:"◷",metiers:["Missions rapides","Urgent","Courte durée"]},
 {id:"alternance",nom:"Alternance",icone:"◇",metiers:["Apprentissage","Stage","Contrat pro"]}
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
    <span className="emploi-symbol" aria-hidden="true">⌕</span>
    <span className="emploi-visually-hidden">Poste, entreprise ou compétences</span>
    <input type="search" placeholder="Mots-clés (poste, entreprise, compétences…)" value={motCle} onChange={e=>setMotCle(e.target.value)}/>
   </label>
   <label className="emploi-search-field emploi-search-location">
    <span className="emploi-symbol" aria-hidden="true">⌖</span>
    <span className="emploi-visually-hidden">Ville ou code postal</span>
    <input type="search" placeholder="Ville / Code postal" value={localisation} onChange={e=>setLocalisation(e.target.value)}/>
   </label>
   <label className="emploi-search-field emploi-search-contract">
    <span className="emploi-symbol" aria-hidden="true">▣</span>
    <span className="emploi-visually-hidden">Type de contrat</span>
    <select value={contrat} onChange={e=>setContrat(e.target.value)}>
     {contrats.map(c=><option key={c} value={c}>{c}</option>)}
    </select>
    <span className="emploi-symbol" aria-hidden="true">⌄</span>
   </label>
   <button className="emploi-search-btn" type="submit"><span className="emploi-symbol" aria-hidden="true">⌕</span><span>Rechercher</span></button>
  </form>

  <div className="emploi-content">
   <aside className="emploi-categories" aria-label="Catégories de l'emploi">
    <h2>Catégories</h2>
    <div className="emploi-categories-inner">
     <button type="button" className={categorie===""?"emploi-cat active":"emploi-cat"} onClick={toutAfficher}>
      <span className="emploi-symbol" aria-hidden="true">▣</span><span>Tous les emplois</span><span className="emploi-symbol" aria-hidden="true">›</span>
     </button>
     {secteurs.map(s=>{
      
      return <button type="button" key={s.id} aria-pressed={categorie===s.id} className={categorie===s.id?"emploi-cat active":"emploi-cat"} onClick={()=>choisirCategorie(s.id)}>
       <span className="emploi-symbol" aria-hidden="true">{s.icone}</span><span>{s.nom}</span><span className="emploi-symbol" aria-hidden="true">›</span>
      </button>;
     })}
    </div>
   </aside>

   <div className="emploi-main">
    <div className="emploi-section-heading">
     <h1>Explorez les offres d’emploi par secteur</h1>
     <span><span className="emploi-symbol" aria-hidden="true">▣</span> {secteurs.length} secteurs d’activité</span>
    </div>
    <div className="emploi-sector-grid">
     {secteurs.map((s,i)=>{
      
      const active=categorie===s.id;
      return <article className={active?"emploi-sector-card selected":"emploi-sector-card"} key={s.id}>
       <button className="emploi-sector-button" type="button" onClick={()=>choisirCategorie(s.id)} aria-pressed={active}>
        <span className="emploi-sector-photo" role="img" aria-label={"Photographie illustrant le secteur "+s.nom}
         style={{backgroundPosition:
          ((i%4)*100/3).toFixed(4)+"% "+(Math.floor(i/4)*50)+"%"}}/>
        <span className="emploi-sector-name"><span className="emploi-symbol" aria-hidden="true">{s.icone}</span><strong>{s.nom}</strong><span className="emploi-symbol" aria-hidden="true">›</span></span>
       </button>
       <div className="emploi-subcategories" aria-label={"Métiers : "+s.nom}>
        {s.metiers.map(m=><button type="button" key={m} className={categorie===s.id&&metier===m?"active":""} aria-pressed={categorie===s.id&&metier===m} onClick={()=>choisirMetier(s.id,m)}>{m}</button>)}
       </div>
      </article>;
     })}
    </div>

    {recherche&&<section className="emploi-results" aria-live="polite" id="resultats-emploi">
     <div className="emploi-results-heading"><h2>Votre recherche d’emploi</h2><button type="button" onClick={toutAfficher}><span className="emploi-symbol" aria-hidden="true">×</span> Effacer les filtres</button></div>
     {filtres.length>0&&<div className="emploi-active-filters">{filtres.map((f,i)=><span key={f+"-"+i}><span className="emploi-symbol" aria-hidden="true">✓</span>{f}</span>)}</div>}
     <p>Les offres d’emploi de cette rubrique ne sont pas encore publiées. Les catégories et les critères de recherche sont prêts ; les résultats apparaîtront lorsque des offres seront disponibles.</p>
     <a className="emploi-deposit-link" href="/deposer">Déposer une annonce <span className="emploi-symbol" aria-hidden="true">→</span></a>
    </section>}
   </div>
  </div>
 </main>;
}