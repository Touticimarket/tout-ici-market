import MarketplaceCategoryResults from "../components/MarketplaceCategoryResults";
const categories=[
 {nom:"Commerce & Vente",id:"commerce-vente",icone:"▣",sous:["Vendeur","Commercial","Conseiller"]},
 {nom:"Administratif",id:"administratif",icone:"▤",sous:["Assistant","Secrétaire","Comptable"]},
 {nom:"BTP & Construction",id:"btp-construction",icone:"⚒",sous:["Maçon","Électricien","Conducteur de travaux"]},
 {nom:"Santé & Social",id:"sante-social",icone:"✚",sous:["Infirmier","Aide-soignant","Auxiliaire de vie"]},
 {nom:"Transport & Logistique",id:"transport-logistique",icone:"▰",sous:["Chauffeur","Préparateur","Cariste"]},
 {nom:"Informatique & Numérique",id:"informatique-numerique",icone:"▣",sous:["Développeur","Support","Data"]},
 {nom:"Hôtellerie & Restauration",id:"hotellerie-restauration",icone:"♨",sous:["Cuisinier","Serveur","Réception"]},
 {nom:"Industrie",id:"industrie",icone:"⚙",sous:["Technicien","Maintenance","Production"]},
 {nom:"Services à la personne",id:"services-personne",icone:"♧",sous:["Aide à domicile","Ménage","Garde"]},
 {nom:"Agriculture",id:"agriculture",icone:"♣",sous:["Saisonnier","Élevage","Maraîchage"]},
 {nom:"Intérim",id:"interim",icone:"◷",sous:["Missions rapides","Urgent","Courte durée"]},
 {nom:"Alternance",id:"alternance",icone:"◇",sous:["Apprentissage","Stage","Contrat pro"]}
];
const contrats=["Tous les contrats","CDI","CDD","Intérim","Alternance","Stage"];
export default function EmploiPage(){
 return <main className="emploi-reel">
 <style>{`
 .emploi-reel{max-width:1800px;margin:0 auto;padding:10px 20px 38px;background:#fff;color:#0b285e;font-family:Arial,Helvetica,sans-serif;min-height:100vh}
 .emploi-reel *{box-sizing:border-box}
 html body .emploi-reel .emploi-banniere.tim-uniform-banner.tim-uniform-banner{display:block!important;position:relative!important;width:100%!important;max-width:1500px!important;margin:0 auto!important;height:auto!important;min-height:0!important;aspect-ratio:3/1!important;overflow:hidden!important;border-radius:16px!important;background:#0b2f6d!important}
 html body .emploi-reel .emploi-banniere.tim-uniform-banner.tim-uniform-banner>img{display:block!important;position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-height:none!important;aspect-ratio:auto!important;object-fit:cover!important;object-position:center center!important;margin:0!important}
 .emploi-reel .emploi-form{display:grid;grid-template-columns:1.75fr 1.1fr 1fr auto;align-items:center;gap:12px;background:#fff;box-shadow:0 6px 19px #123b6225;border-radius:16px;padding:13px 15px;margin:-12px 20px 23px;position:relative;z-index:1;border:1px solid #e3eaf5}
 .emploi-reel .emploi-form input,.emploi-reel .emploi-form select{min-width:0;width:100%;height:46px;background:#f1f5fc;border:1px solid #c1d0e7;border-radius:25px;padding:0 15px;font-family:inherit;font-size:15px;color:#0e285b}
 .emploi-reel .emploi-form button{background:#ffcb07;color:#0c2550;height:46px;border:0;border-radius:25px;font-size:16px;font-weight:900;padding:0 22px;cursor:pointer}
 .emploi-reel .emploi-body{display:grid;grid-template-columns:265px minmax(0,1fr);align-items:start;gap:23px}
 .emploi-reel .emploi-left{border:1px solid #c7d7e9;border-radius:13px;background:#f7faff;overflow:hidden}
 .emploi-reel .emploi-left h2{margin:0;padding:11px 16px;font-size:23px;color:#fff;background:#07377b}
 .emploi-reel .emploi-left>div{padding:9px}
 .emploi-reel .emploi-left a{display:flex;align-items:center;gap:9px;min-height:37px;padding:7px 8px;color:#112956;text-decoration:none;font-size:14px;font-weight:750;border-bottom:1px solid #e1e9f4;border-radius:6px}
 .emploi-reel .emploi-left a span:first-child{width:24px;text-align:center;color:#0a3777}
 .emploi-reel .emploi-left a span:last-child{margin-left:auto}
 .emploi-reel .emploi-left a:hover,.emploi-reel .emploi-left a:first-child{background:#ffe5a0}
 .emploi-reel .emploi-section-title{display:flex;align-items:center;gap:10px;margin:4px 0 17px;color:#09285e;font-size:clamp(23px,1.9vw,31px);font-weight:900}
 .emploi-reel .emploi-section-title:before{content:'';height:35px;width:8px;flex-shrink:0;border-radius:6px;background:#ffca0d}
 .emploi-reel .emploi-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:15px 13px}
 .emploi-reel .emploi-card{min-width:0;border:1px solid #dde5f1;border-radius:12px;overflow:hidden;box-shadow:0 3px 9px #102e5c21;background:#fff}
 .emploi-reel .emploi-photo{display:block;width:100%;aspect-ratio:304/105;background-image:url('/emploi/photos-secteurs.webp');background-repeat:no-repeat;background-size:400% 300%;background-color:#e4edf7}
 .emploi-reel .emploi-card-title{display:flex;align-items:center;gap:8px;background:linear-gradient(90deg,#003d88,#07295b);color:white;min-height:46px;padding:8px 10px;font-size:clamp(13px,1vw,16px);font-weight:900;text-decoration:none}
 .emploi-reel .emploi-card-title span:first-child{color:#ffcb09;font-size:22px;flex:0 0 24px;text-align:center}
 .emploi-reel .emploi-card-title strong{min-width:0;flex:1;line-height:1.2}
 .emploi-reel .emploi-card-title span:last-child{color:#ffcb09;font-size:24px}
 .emploi-reel .emploi-card-title:hover{background:#0b4ea8}
 .emploi-reel .emploi-chips{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;padding:8px 6px}
 .emploi-reel .emploi-chips a{flex:1 1 auto;padding:6px 7px;background:#e8eef9;border-radius:20px;text-align:center;color:#142d5c;text-decoration:none;font-weight:800;font-size:clamp(11px,.73vw,12px);white-space:nowrap}
 .emploi-reel .emploi-chips a:hover{background:#ffe16e}
 .emploi-reel .emploi-notice{margin:25px 0 0;border-radius:12px;padding:17px 20px;background:#f3f7fd;color:#405675;font-size:14px;line-height:1.6}
 @media(max-width:1370px){.emploi-reel .emploi-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
 @media(max-width:1050px){.emploi-reel .emploi-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.emploi-reel .emploi-form{grid-template-columns:1fr 1fr}}
 @media(max-width:800px){.emploi-reel .emploi-body{grid-template-columns:1fr}.emploi-reel .emploi-left>div{display:flex;overflow:auto;gap:6px}.emploi-reel .emploi-left a{flex:0 0 auto}}
 @media(max-width:540px){.emploi-reel{padding:8px 12px}.emploi-reel .emploi-form{grid-template-columns:1fr;margin:12px 0 19px}.emploi-reel .emploi-grid{grid-template-columns:1fr}.emploi-reel .emploi-section-title{font-size:23px}}
 `}</style>
 <header className="emploi-banniere tim-uniform-banner"><img src="/emploi/bandeau-emploi-2172x724.webp" width="2172" height="724" alt="EMPLOI — Trouvez votre prochain poste, avec les métiers de la vente, de la santé, du bâtiment et des services"/></header>
 <form className="emploi-form" action="/emploi" method="GET" role="search">
  <input name="q" type="search" aria-label="Mots-clés" placeholder="Mots-clés (poste, entreprise, compétences…)"/>
  <input name="ville" type="search" aria-label="Ville ou code postal" placeholder="Ville / Code postal"/>
  <select name="contrat" aria-label="Type de contrat">{contrats.map(c=><option key={c} value={c}>{c}</option>)}</select>
  <button type="submit">⌕ Rechercher</button>
 </form>
 <div className="emploi-body"><aside className="emploi-left" aria-label="Catégories Emploi"><h2>Catégories</h2><div>
  <a href="/emploi"><span>▣</span> Tous les emplois <span>›</span></a>
  {categories.map(c=><a href={"/emploi?categorie="+encodeURIComponent(c.id)} key={c.id}><span>{c.icone}</span>{c.nom}<span>›</span></a>)}
 </div></aside><div>
  <h1 className="emploi-section-title">Explorez les offres d’emploi par secteur</h1>
  <div className="emploi-grid">{categories.map((c,i)=><article className="emploi-card" key={c.id}>
   <a className="emploi-photo" href={"/emploi?categorie="+encodeURIComponent(c.id)} role="img" aria-label={"Photo du secteur "+c.nom} style={{backgroundPosition:((i%4)*100/3).toFixed(4)+"% "+(Math.floor(i/4)*50)+"%"}}/>
   <a className="emploi-card-title" href={"/emploi?categorie="+encodeURIComponent(c.id)}><span>{c.icone}</span><strong>{c.nom}</strong><span>›</span></a>
   <div className="emploi-chips">{c.sous.map(s=><a key={s} href={"/emploi?categorie="+encodeURIComponent(c.id)+"&metier="+encodeURIComponent(s)}>{s}</a>)}</div>
  </article>)}</div>
  <MarketplaceCategoryResults slug="emploi-services" hideFilters sectorAliases={Object.fromEntries(categories.map(c=>[c.id,c.nom]))}/>
 </div></div>
 </main>;
}