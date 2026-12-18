import CategoryReferenceHero from "../components/CategoryReferenceHero";
import MarketplaceCategoryResults from "../components/MarketplaceCategoryResults";
const categories=[
 {nom:"Commerce & Vente",id:"commerce-vente",icone:"▣",sous:["Vendeur","Commercial","Conseiller de vente","Chef des ventes","Directeur commercial","Responsable commercial","Technico-commercial","Chargé d’affaires","Business developer","Responsable grands comptes","Chef de rayon","Directeur de magasin","Acheteur","Assistant commercial","Responsable export","Merchandiseur"]},
 {nom:"Administratif",id:"administratif",icone:"▤",sous:["Assistant administratif","Secrétaire","Comptable","Gestionnaire de paie","Assistant RH","Contrôleur de gestion","Juriste","Office manager"]},
 {nom:"BTP & Construction",id:"btp-construction",icone:"⚒",sous:["Maçon","Électricien","Conducteur de travaux","Plombier","Charpentier","Couvreur","Architecte","Chef de chantier","Peintre","Carreleur"]},
 {nom:"Santé & Social",id:"sante-social",icone:"✚",sous:["Infirmier","Aide-soignant","Auxiliaire de vie","Médecin","Pharmacien","Éducateur spécialisé","Psychologue"]},
 {nom:"Transport & Logistique",id:"transport-logistique",icone:"▰",sous:["Chauffeur","Préparateur de commandes","Cariste","Conducteur routier","Magasinier","Responsable logistique","Exploitant transport"]},
 {nom:"Informatique & Numérique",id:"informatique-numerique",icone:"▣",sous:["Développeur","Support informatique","Data analyst","Administrateur systèmes","Ingénieur cybersécurité","Chef de projet","UX designer"]},
 {nom:"Hôtellerie & Restauration",id:"hotellerie-restauration",icone:"♨",sous:["Cuisinier","Serveur","Réceptionniste","Chef de cuisine","Barman","Gouvernant","Directeur hôtelier"]},
 {nom:"Industrie",id:"industrie",icone:"⚙",sous:["Technicien","Maintenance","Production","Soudeur","Automaticien","Ingénieur industriel","Responsable qualité"]},
 {nom:"Services à la personne",id:"services-personne",icone:"♧",sous:["Aide à domicile","Agent de ménage","Garde d’enfants","Auxiliaire de vie","Assistant familial"]},
 {nom:"Agriculture",id:"agriculture",icone:"♣",sous:["Saisonnier","Élevage","Maraîchage","Viticulteur","Conducteur agricole","Horticulteur"]},
 {nom:"Intérim",id:"interim",icone:"◷",sous:["Missions rapides","Courte durée","Manutentionnaire","Agent de production"]},
 {nom:"Alternance",id:"alternance",icone:"◇",sous:["Apprentissage","Stage","Contrat de professionnalisation"]}
];
const contrats=["Tous les contrats","CDI","CDD","Intérim","Alternance","Apprentissage","Contrat de professionnalisation","Stage","Saisonnier","Étudiant","Freelance/Indépendant","Autre"];
export default async function EmploiPage({searchParams}:{searchParams:Promise<{categorie?:string;q?:string;ville?:string;contrat?:string}>}){ const p=await searchParams;const selected=categories.find(c=>c.id===p.categorie);
 return <main className="emploi-reel">
 <style>{`
 .emploi-reel{max-width:1800px;margin:0 auto;padding:10px 20px 38px;background:#fff;color:#0b285e;font-family:Arial,Helvetica,sans-serif;min-height:100vh}
 .emploi-reel *{box-sizing:border-box}
 html body .emploi-reel .emploi-banniere.tim-uniform-banner.tim-uniform-banner{display:block!important;position:relative!important;width:100%!important;max-width:1500px!important;margin:0 auto!important;height:auto!important;min-height:0!important;aspect-ratio:3/1!important;overflow:hidden!important;border-radius:16px!important;background:#0b2f6d!important}
 html body .emploi-reel .emploi-banniere.tim-uniform-banner.tim-uniform-banner>img{display:block!important;position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-height:none!important;aspect-ratio:auto!important;object-fit:cover!important;object-position:center center!important;margin:0!important}
 .emploi-reel .emploi-form{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1.4fr) minmax(0,1fr) minmax(0,1fr) auto;align-items:center;gap:12px;background:#fff;box-shadow:0 6px 19px #123b6225;border-radius:16px;padding:13px 15px;margin:-12px 20px 23px;position:relative;z-index:1;border:1px solid #e3eaf5}
 .emploi-reel .emploi-form input,.emploi-reel .emploi-form select{min-width:0;width:100%;height:46px;background:#f1f5fc;border:1px solid #c1d0e7;border-radius:25px;padding:0 15px;font-family:inherit;font-size:15px;color:#0e285b}
 .emploi-reel .emploi-form button{background:#ffcb07;color:#0c2550;height:46px;border:0;border-radius:25px;font-size:16px;font-weight:900;padding:0 22px;cursor:pointer}
 .emploi-reel .emploi-sector-label{display:grid;gap:6px;background:#174e90;color:#fef30e;font-weight:850;font-size:clamp(23px,2.2vw,30px);padding:14px;border-radius:12px;grid-column:1/-1}.emploi-reel .emploi-sector-label select{width:100%;min-height:48px;font-size:clamp(19px,1.8vw,24px);font-weight:850;color:#174e90;background:#fff}.emploi-reel .emploi-actions{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:16px 0 24px}.emploi-reel .emploi-actions a{display:block;border:1px solid #d5e0ec;border-top:4px solid #fef30e;border-radius:12px;padding:16px;color:#174e90;text-decoration:none;background:#fff}.emploi-reel .emploi-actions strong{display:block;font-size:19px;margin-bottom:6px}.emploi-reel .emploi-actions span{font-size:14px;line-height:1.5;color:#465b76}@media(max-width:650px){.emploi-reel .emploi-actions{grid-template-columns:1fr}}\n .emploi-reel .emploi-body{display:grid;grid-template-columns:265px minmax(0,1fr);align-items:start;gap:23px}
 .emploi-reel .emploi-left{border:1px solid #c7d7e9;border-radius:13px;background:#f7faff;overflow:hidden}
 .emploi-reel .emploi-left h2{margin:0;padding:11px 16px;font-size:23px;color:#fff;background:#07377b}
 .emploi-reel .emploi-left>div{padding:9px}
 .emploi-reel .emploi-left a{display:flex;align-items:center;gap:9px;min-height:37px;padding:7px 8px;color:#112956;text-decoration:none;font-size:14px;font-weight:750;border-bottom:1px solid #e1e9f4;border-radius:6px}
 .emploi-reel .emploi-left a span:first-child{width:24px;text-align:center;color:#0a3777}
 .emploi-reel .emploi-left a span:last-child{margin-left:auto}
 .emploi-reel .emploi-left a:hover,.emploi-reel .emploi-left a[aria-current="page"]{background:#ffe5a0}.emploi-reel a:focus-visible,.emploi-reel button:focus-visible,.emploi-reel select:focus-visible,.emploi-reel input:focus-visible{outline:3px solid #164a8b;outline-offset:3px}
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
 <CategoryReferenceHero slug="emploi-services"/><div style={{margin:"12px 0",textAlign:"right"}}><a href="/emploi/annuaire" style={{display:"inline-block",background:"#fef30e",color:"#174e90",padding:"10px 16px",borderRadius:8,fontWeight:800}}>Annuaire des agences et cabinets de recrutement</a></div>
 <form className="emploi-form" action="/emploi" method="GET" role="search">
  <label className="emploi-sector-label">Choisissez votre sous-catégorie<select name="categorie" aria-label="Choisissez votre secteur professionnel" defaultValue={selected?.id||""}><option value="">Tous les secteurs professionnels</option>{categories.map(c=><option key={c.id} value={c.id}>{c.nom}</option>)}</select></label><input defaultValue={p.q||""} name="q" type="search" aria-label="Mots-clés" placeholder="Que recherchez-vous ?"/>
  <input defaultValue={p.ville||""} name="ville" type="search" aria-label="Département, ville ou code postal" placeholder="Département (ex. 68), ville"/>
  <select defaultValue={p.contrat||contrats[0]} name="contrat" aria-label="Type de contrat">{contrats.map(c=><option key={c} value={c}>{c}</option>)}</select>
  <button type="submit">⌕ Rechercher</button>
 </form>
 <nav className="emploi-actions" aria-label="Services emploi"><a href="/compte"><strong>Espace candidat</strong><span>Accédez à votre compte et à vos annonces favorites.</span></a><a href="/deposer"><strong>Vous recrutez ?</strong><span>Déposez une offre d’emploi et présentez votre besoin.</span></a><a href="/emploi/annuaire"><strong>Agences et cabinets</strong><span>Découvrez notre annuaire de professionnels du recrutement.</span></a></nav>\n <div className="emploi-body"><aside className="emploi-left" aria-label="Catégories Emploi"><h2>Catégories</h2><div>
  <a href={"/emploi?"+new URLSearchParams({q:p.q||"",ville:p.ville||"",contrat:p.contrat||""}).toString()} aria-current={!selected?"page":undefined}><span>▣</span> Tous les emplois <span>›</span></a>
  {categories.map(c=><a href={"/emploi?"+new URLSearchParams({categorie:c.id,q:p.q||"",ville:p.ville||"",contrat:p.contrat||""}).toString()} key={c.id} aria-current={selected?.id===c.id?"page":undefined}><span>{c.icone}</span>{c.nom}<span>›</span></a>)}
 </div></aside><div>
  <h1 className="emploi-section-title">{selected?selected.nom:"Explorez les offres d’emploi par secteur"}</h1>{selected&&<section className="emploi-notice"><h2>Les métiers du secteur</h2><div className="emploi-chips">{selected.sous.map(m=><a key={m} href={"/emploi?"+new URLSearchParams({categorie:selected.id,q:m,ville:p.ville||"",contrat:p.contrat||""}).toString()}>{m}</a>)}</div></section>}
  {!selected&&<div className="emploi-grid">{categories.map((c,i)=><article className="emploi-card" key={c.id}>
   <a className="emploi-photo" href={"/emploi?categorie="+encodeURIComponent(c.id)} role="img" aria-label={"Photo du secteur "+c.nom} style={{backgroundPosition:((i%4)*100/3).toFixed(4)+"% "+(Math.floor(i/4)*50)+"%"}}/>
   <a className="emploi-card-title" href={"/emploi?categorie="+encodeURIComponent(c.id)}><span>{c.icone}</span><strong>{c.nom}</strong><span>›</span></a>
   
  </article>)}</div>}
  <MarketplaceCategoryResults slug="emploi-services" hideFilters sectorAliases={Object.fromEntries(categories.map(c=>[c.id,c.nom]))}/>
 {selected&&<section className="emploi-notice"><h2>Élargir votre recherche</h2><a href={"/emploi?"+new URLSearchParams({categorie:selected.id,q:p.q||"",contrat:p.contrat||""}).toString()}>Toute la France</a><h3>Autres secteurs professionnels</h3><div className="emploi-chips">{categories.filter(c=>c.id!==selected.id).map(c=><a key={c.id} href={"/emploi?"+new URLSearchParams({categorie:c.id,ville:p.ville||"",contrat:p.contrat||""}).toString()}>{c.nom}</a>)}</div></section>}
 </div></div>
 </main>;
}