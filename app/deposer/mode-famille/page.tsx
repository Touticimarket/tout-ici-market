import UniformCategoryBanner from "../../components/UniformCategoryBanner";

const categories=[
 {nom:"Mode",resume:"Vêtements femmes et hommes, chaussures, sacs, bijoux et articles de mode.",image:"/depot/photos-valides/mode-accessoires.jpg",href:"/deposer/mode-accessoires"},
 {nom:"Famille",resume:"Puériculture, jouets, vêtements enfants, équipements bébé et mobilier enfant.",image:"/depot/photos-valides/famille.jpg",href:"/deposer/famille"},
];

export default function DeposerModeFamillePage(){
 return <main className="deposer-mode-famille">
 <style>{`
  .deposer-mode-famille{padding:14px clamp(10px,2vw,30px) 45px;min-height:70vh;background:#f7faff;color:#09285a;font-family:Arial,Helvetica,sans-serif}
  .deposer-mode-famille *{box-sizing:border-box}
  .deposer-mode-famille h1{font-size:clamp(26px,3vw,38px);margin:18px 0 9px}
  .deposer-mode-famille p{font-size:16px;line-height:1.5;color:#465e79}
  .deposer-mode-famille .choix{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:20px}
  .deposer-mode-famille .choix a{display:block;background:#fff;border:1px solid #d7e4f4;border-radius:15px;overflow:hidden;text-decoration:none;color:#082e6d;box-shadow:0 3px 12px #1638690f}
  .deposer-mode-famille .choix a:hover,.deposer-mode-famille .choix a:focus-visible{border-color:#e4bb25;outline:2px solid #ffd32e}
  .deposer-mode-famille .choix img{display:block;width:100%;aspect-ratio:2.55;object-fit:cover}
  .deposer-mode-famille .choix .infos{padding:17px}
  .deposer-mode-famille h2{margin:0 0 9px;font-size:23px}
  .deposer-mode-famille .choix span{display:inline-block;background:#ffcf11;border-radius:8px;padding:10px 13px;font-weight:800;margin-top:10px}
  @media(max-width:700px){.deposer-mode-famille .choix{grid-template-columns:1fr}}
 `}</style>
 <UniformCategoryBanner imageSrc="/mode-famille/bandeau.svg" alt="Mode et famille"/>
 <a href="/deposer">← Retour aux catégories</a>
 <h1>Déposer une annonce — Mode et famille</h1>
 <p>Choisissez le type d'annonce : les formulaires Mode et Famille restent distincts et conservent leurs sous-catégories.</p>
 <div className="choix">{categories.map(c=><a href={c.href} key={c.nom}>
 <img src={c.image} alt="" loading="lazy"/>
 <div className="infos"><h2>{c.nom}</h2><p>{c.resume}</p><span>Déposer dans {c.nom.toLowerCase()} ›</span></div>
 </a>)}</div>
 </main>;
}