import UniformCategoryBanner from "../components/UniformCategoryBanner";

const familles=[
  {nom:"Mode",description:"Vêtements pour femmes, hommes, chaussures, sacs, bijoux et articles de mode.",image:"/depot/photos-valides/mode-accessoires.jpg",consultation:"/mode",depot:"/deposer/mode-accessoires"},
  {nom:"Famille",description:"Puériculture, jouets, vêtements enfants et équipements pour la vie de famille.",image:"/depot/photos-valides/famille.jpg",consultation:"/famille",depot:"/deposer/famille"},
];

export default function ModeFamillePage(){
 return <main className="mode-famille">
 <style>{`
  .mode-famille{font-family:Arial,Helvetica,sans-serif;color:#09285a;background:#f7faff;min-height:75vh;padding:14px clamp(10px,2vw,30px) 45px}
  .mode-famille *{box-sizing:border-box}
  .mode-famille>h1{font-size:clamp(28px,3vw,40px);margin:18px 0 7px}
  .mode-famille>.intro{font-size:17px;margin:0 0 20px;color:#425b79}
  .mode-famille .rubriques{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
  .mode-famille article{min-width:0;background:#fff;border:1px solid #d6e5f5;border-radius:16px;overflow:hidden;box-shadow:0 3px 14px #143b6610}
  .mode-famille article img{display:block;width:100%;height:auto;aspect-ratio:2.55;object-fit:cover;object-position:center}
  .mode-famille .rubrique-copy{padding:18px}
  .mode-famille h2{margin:0 0 9px;font-size:23px}
  .mode-famille p{line-height:1.55}
  .mode-famille .links{display:flex;flex-wrap:wrap;gap:12px;margin-top:16px}
  .mode-famille .links a{padding:11px 15px;border-radius:10px;background:#082f74;color:#fff;text-decoration:none;font-weight:800}
  .mode-famille .links a.secondary{background:#ffcf11;color:#0a2b56}
  .mode-famille .links a:hover,.mode-famille .links a:focus-visible{outline:2px solid #f1b800;outline-offset:2px}
  @media(max-width:700px){.mode-famille .rubriques{grid-template-columns:1fr}}
 `}</style>
 <UniformCategoryBanner imageSrc="/accueil-originales/mode-famille.webp" alt="Mode et famille : vêtements, chaussures, maroquinerie et vie de famille"/>
 <h1>Mode et famille</h1>
 <p className="intro">Une seule rubrique pour retrouver les annonces de mode et de famille.</p>
 <div className="rubriques">{familles.map(c=><article key={c.nom}>
   <img src={c.image} alt={c.nom} loading="lazy"/>
   <div className="rubrique-copy"><h2>{c.nom}</h2><p>{c.description}</p>
   <div className="links"><a href={c.consultation}>Voir {c.nom.toLowerCase()}</a><a className="secondary" href={c.depot}>Déposer une annonce</a></div>
   </div>
 </article>)}</div>
 </main>
}