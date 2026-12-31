import Link from "next/link";
export const metadata={title:"Déposer une annonce gratuite | TOUT ICI ANNONCES",description:"Découvrez les cinq étapes du dépôt gratuit et choisissez une catégorie pour publier votre annonce."};

const naturalHomeAsset="/accueil-valide/accueil-reference-17dec.webp";
const naturalHomeTiles=[["Immobilier","/immobilier",18,491,311,163,311],["Véhicules","/automobile",338,491,305,163,305],["Emploi","/emploi",654,491,297,163,297],["Matériel pro","/materiel-pro",961,491,294,163,294],["Voyage & Séjour","/vacances-loisirs",1264,491,312,163,312],["Maison, Bricolage & Jardin","/maison-jardin",12,664,272,114,272],["High-Tech & Électro","/telephones",292,664,265,114,265],["Loisirs & Culture","/loisirs-culture",565,664,235,114,235],["Mode & Famille","/mode-famille",810,664,239,114,239],["Autres et bons plans","/autres",1322,664,255,114,255]] as const;
const depotOrder=["immobilier","automobile","emploi-services","materiel-pro","loisirs-voyages","maison-bricolage-jardin","tv-telephonie-informatique","loisirs-culture","mode-famille","autres"];
const etapes=[
 {titre:"Choisissez votre catégorie",description:"Véhicules, immobilier, nautisme, bricolage…",icone:"▦"},
 {titre:"Ajoutez vos photos et/ou vidéo",description:"Présentez votre bien sous plusieurs angles.",icone:"▣"},
 {titre:"Renseignez les informations",description:"Description, caractéristiques, prix et lieu.",icone:"✎"},
 {titre:"Vérifiez et prévisualisez",description:"Relisez votre annonce avant publication.",icone:"◉"},
 {titre:"Publiez votre annonce",description:"Confirmez votre dépôt gratuitement.",icone:"✓"}
];
const officialLogo="/accueil-valide/logo-tout-ici-annonces-horizontal-20261222.webp";
// Les photos d'origine restent intactes. Les écrans reprennent exactement le logo de l'en-tête.
function MiaBanner({suffix}:{suffix:string}){
 const screen="mia-laptop-"+suffix, phone="mia-phone-"+suffix;
 return <div className="mia-banner-frame"><svg className="mia-screen-branding" viewBox="0 0 1500 440" role="img" aria-label="MIA vous accompagne : une annonce claire et complète, plus de visibilité et plus de contacts. Logo officiel TOUT ICI ANNONCES sur l’ordinateur et le téléphone.">
  <defs><clipPath id={screen}><polygon points="1048,194 1338,181 1330,247 1320,250 1308,389 1020,378"/></clipPath><clipPath id={phone}><polygon points="1331,256 1413,259 1400,441 1317,437"/></clipPath></defs>
  <image href="/depot/mia-bandeau-valide.webp" width="1500" height="500"/>
  <g clipPath={`url(#${screen})`}><polygon points="1048,194 1338,181 1330,247 1320,250 1308,389 1020,378" fill="#f7f9fa"/><image href={officialLogo} width="270" height="152" transform="matrix(1,-.047,-.12,1,1045,216)"/></g>
  <g clipPath={`url(#${phone})`}><polygon points="1331,256 1413,259 1400,441 1317,437" fill="#f9fafb"/><image href={officialLogo} width="84" height="47.25" transform="matrix(1,.035,-.08,1,1326,319)"/></g>
 </svg></div>
}
export default function ChoisirCategorie(){
return <main className="depot-entry">
<style>{`
body:has(.depot-entry){background:#f8fafe!important}
/* Page de dépôt : la liste Rubriques reste compacte à gauche, sans occuper la page. */
html body:has(.depot-entry) .tim-shell{display:grid!important;grid-template-columns:255px minmax(0,1fr)!important;gap:14px!important;max-width:1564px!important;padding:12px 0!important;margin:0 auto!important;align-items:start!important}
html:root body .tim-shell.tim-no-sidebar:has(>.tim-content .depot-entry){box-sizing:border-box!important;width:calc(100% - 32px)!important;max-width:1564px!important;padding:12px 0 25px!important;margin-inline:auto!important}
@media(max-width:760px){html:root body .tim-shell.tim-no-sidebar:has(>.tim-content .depot-entry){width:calc(100% - 16px)!important;padding:8px 0 25px!important}}
html body:has(.depot-entry) .tim-sidebar{display:block!important;position:sticky!important;top:12px!important;width:auto!important;max-width:255px!important;padding:8px!important;border-radius:12px!important}
html body:has(.depot-entry) .tim-sidebar-title{display:block!important;font-size:16px!important;padding:12px 8px!important}
html body:has(.depot-entry) .tim-sidebar a:not(.tim-auto-sidebar-post){min-height:53px!important;padding:10px 7px!important;gap:9px!important;font-size:clamp(14px,1.05vw,17px)!important;line-height:1.25!important}
html body:has(.depot-entry) .tim-sidebar .tim-sidebar-image{width:42px!important;height:38px!important;border-radius:6px!important;flex-shrink:0!important}
html body:has(.depot-entry) .tim-sidebar .tim-sidebar-icon{display:none!important}
html body:has(.depot-entry) .tim-content{display:block!important;min-width:0!important;width:100%!important}
html body:has(.depot-entry) .depot-entry{padding:0 0 24px!important;min-width:0!important}
@media(max-width:850px){
 html body:has(.depot-entry) .tim-shell{grid-template-columns:1fr!important;padding:8px!important}
 html body:has(.depot-entry) .tim-sidebar{display:flex!important;position:static!important;max-width:100%!important;width:100%!important;overflow-x:auto!important;gap:6px!important}
 html body:has(.depot-entry) .tim-sidebar-title{display:none!important}
 html body:has(.depot-entry) .tim-sidebar a:not(.tim-auto-sidebar-post){flex:0 0 auto!important;white-space:nowrap!important}
}
.depot-entry .reference-top{width:100%;margin:0;padding:0;overflow:hidden;background:#f9fbfe}
.depot-entry .reference-top img{display:block;width:100%;height:auto;object-fit:contain}
.depot-entry .reference-top img:first-child{border-radius:0}
.depot-entry .hero,.depot-entry .intro-heading,.depot-entry .steps{display:none}
.depot-entry{color:#071c4c;font-family:Arial,Helvetica,sans-serif;padding:0 14px 28px}
.depot-entry *{box-sizing:border-box}
.depot-entry .hero{display:grid;grid-template-columns:35% minmax(0,65%);align-items:stretch;position:relative;overflow:hidden;background:#071d4a;box-shadow:0 5px 15px #13234f1b;border-radius:0 0 17px 17px;min-height:330px}
.depot-entry .hero-visual{position:relative;display:flex;align-items:center;justify-content:center;min-width:0;background:#bdd5de}
.depot-entry .hero-visual img{display:block;width:100%;height:auto;object-fit:contain}
.depot-entry .hero-stamp{position:absolute;top:13px;right:14px;background:#fff;border-radius:12px;color:#09502f;box-shadow:0 3px 12px #0002;padding:11px 13px;font-size:13px;font-weight:800;max-width:185px;line-height:1.35}
.depot-entry .hero-copy{padding:33px clamp(15px,2.2vw,35px);color:#fff;align-self:center;min-width:0;max-width:none}
.depot-entry .eyebrow{font-size:13px;color:#11743e;background:#daf5e5;border-radius:30px;font-weight:900;padding:9px 14px;display:inline-block}
.depot-entry .hero h1{font-size:clamp(33px,3.35vw,56px);font-weight:900;line-height:1.05;color:white;letter-spacing:-.04em;margin:15px 0}
.depot-entry .hero h1 em{font-style:normal;color:#ffdb00}
.depot-entry .hero p{font-size:17px;line-height:1.45;margin:12px 0 16px}
.depot-entry .benefits{display:flex;flex-wrap:wrap;gap:0;background:#fffffff0;box-shadow:0 2px 5px #0002;border-radius:14px;max-width:490px;padding:8px 6px;color:#08255a}
.depot-entry .benefits span{flex:1;min-width:100px;text-align:center;padding:7px;border-right:1px solid #dce5ef;font-weight:800;font-size:11px}
.depot-entry .benefits span:last-child{border:0}
.depot-entry .benefits b{display:block;color:#1041ba;font-size:21px;margin-bottom:3px}
.depot-entry .section-title{text-align:center;margin:20px 0 14px}
.depot-entry .section-title h2{font-size:clamp(23px,2.45vw,34px);line-height:1.2;color:#081b53;margin:0 0 8px;font-weight:900}
.depot-entry .section-title h2::after{content:"";display:block;width:125px;height:4px;background:#ffdb00;border-radius:10px;margin:10px auto}
.depot-entry .section-title p{font-size:15px;color:#375074;margin:0}
.depot-entry .steps{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0;border:1px solid #ccd9f0;border-radius:17px;padding:15px 8px;background:#f5f9ff}
.depot-entry .step{min-width:0;text-align:center;padding:6px 12px;position:relative}
.depot-entry .step:not(:last-child)::after{content:"›";font-size:26px;color:#10409b;position:absolute;right:-6px;top:30%}
.depot-entry .number{display:inline-grid;place-items:center;background:#1041a9;color:#fff;font-size:18px;font-weight:900;width:36px;height:36px;border-radius:50%;margin-right:6px}
.depot-entry .step-icon{font-size:28px;color:#163db0;vertical-align:middle}
.depot-entry .step strong{display:block;max-width:180px;margin:7px auto 5px;font-size:16px;line-height:1.18}
.depot-entry .step small{display:block;font-size:12px;color:#466181;line-height:1.4}
.depot-entry .start-wrap{text-align:center;padding:19px 0 4px}
.depot-entry .start-button{display:inline-flex;align-items:center;justify-content:center;gap:11px;background:#ffdb00;color:#071a46;padding:17px 26px;border-radius:40px;font-weight:900;text-decoration:none;font-size:clamp(15px,1.6vw,21px);box-shadow:0 3px 5px #071d481e}
.depot-entry .start-button:hover,.depot-entry .start-button:focus-visible{background:#ffdb00}
.depot-entry .categories-wrap{background:#f3f7fe;border-radius:22px;padding:14px 15px 18px;margin-top:15px}
.depot-entry .cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:13px}
.depot-entry .card{display:flex;flex-direction:column;text-decoration:none;color:#092254;border:1px solid #d1dced;background:#fff;border-radius:14px;overflow:hidden;min-width:0;box-shadow:0 3px 6px #10264d15;transition:border-color .15s,transform .15s}
.depot-entry .card:hover,.depot-entry .card:focus-visible{border-color:#ffdb00;transform:translateY(-2px)}
.depot-entry .card img{display:block;width:100%;height:auto;aspect-ratio:2.65/1;object-fit:fill;object-position:center;background:#e7f1fb}
.depot-entry .card .fallback{aspect-ratio:261/119;display:grid;place-items:center;background:linear-gradient(125deg,#ffdb00,#edf5ff);font-size:45px}
.depot-entry .card-text{display:flex;flex-direction:column;flex:1;padding:10px}
.depot-entry .card strong{font-size:14px;line-height:1.2;min-height:32px}
.depot-entry .card small{font-size:12px;color:#425679;line-height:1.35;margin-top:4px;flex:1}
.depot-entry .card .go{font-size:12px;color:#0b49aa;font-weight:800;margin-top:7px}
.depot-entry .other{text-align:center;padding-top:13px;font-size:13px}
.depot-entry .other a{color:#1247a2;font-weight:800}
.depot-entry .approved-lower{display:flex;flex-direction:column;gap:13px;margin:17px 0 0}
.depot-entry .approved-lower img{display:block;width:100%;height:auto;object-fit:contain}
.depot-entry .mobile-lower{display:none}
.depot-entry .mia-approved-mobile{display:block;width:100%;height:auto;object-fit:contain;object-position:center center;border-radius:12px;}
.depot-entry .mia{display:grid;grid-template-columns:auto 1.6fr 1fr;gap:20px;align-items:center;background:linear-gradient(100deg,#e2f8e9,#effff5);border:1px solid #d3ecdd;border-radius:17px;margin:15px 0;padding:21px}
.depot-entry .mia-icon{width:75px;height:75px;border:3px solid #87dcaa;display:grid;place-items:center;font-size:36px;border-radius:50%;background:#fff}
.depot-entry .mia h2{margin:0 0 7px;font-size:22px;color:#08713b}
.depot-entry .mia p{font-size:13px;line-height:1.5;margin:0}
.depot-entry .mia ul{padding-left:18px;margin:0;font-size:13px;line-height:1.75}
.depot-entry .trust{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;background:#eff5fe;border:1px solid #dfebf7;border-radius:14px;padding:16px 10px}
.depot-entry .trust div{text-align:center;font-size:12px;color:#10264a;border-right:1px solid #cfdaec;padding:5px}
.depot-entry .trust div:last-child{border-right:0}
.depot-entry .trust b{color:#0a35a0;display:block;font-size:12px;margin-bottom:6px}
@media(max-width:1200px){.depot-entry .cards{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(max-width:820px){.depot-entry .cards{grid-template-columns:repeat(3,minmax(0,1fr))}.depot-entry .hero{min-height:270px;grid-template-columns:39% minmax(0,61%)}.depot-entry .hero-copy{max-width:none}.depot-entry .steps{grid-template-columns:repeat(5,minmax(0,1fr))}.depot-entry .step{padding:5px}.depot-entry .step strong{font-size:12px}.depot-entry .step small{font-size:11px}}
@media(max-width:600px){
.depot-entry .reference-top{display:block}
.depot-entry{padding:0 8px 24px}
.depot-entry .hero{min-height:0;border-radius:0 0 13px 13px;grid-template-columns:1fr}.depot-entry .hero-visual{order:2}.depot-entry .hero-visual img{width:100%;height:auto}.depot-entry .hero-stamp{font-size:10px;top:6px;right:6px;padding:7px;max-width:125px}
.depot-entry .hero-copy{padding:20px 16px;max-width:100%;width:100%;order:1}
.depot-entry .hero h1{font-size:31px;max-width:335px}
.depot-entry .hero p{font-size:13px;max-width:330px}
.depot-entry .benefits{padding:6px;max-width:none;margin-top:14px}.depot-entry .benefits span{min-width:0;font-size:9px}.depot-entry .benefits b{font-size:17px}
.depot-entry .section-title h2{font-size:22px}.depot-entry .section-title p{font-size:12px}
.depot-entry .steps{display:flex;overflow-x:auto;padding:9px 6px;gap:0;scroll-snap-type:x proximity}
.depot-entry .step{flex:0 0 33%;scroll-snap-align:start;padding:7px 11px}.depot-entry .step strong{font-size:11px}.depot-entry .step small{font-size:10px}.depot-entry .step:not(:last-child)::after{top:22%}
.depot-entry .number{height:28px;width:28px;font-size:14px}.depot-entry .step-icon{font-size:17px}
.depot-entry .start-button{width:100%;font-size:15px;padding:15px 7px}
.depot-entry .categories-wrap{padding:9px;border-radius:15px}
.depot-entry .cards{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.depot-entry .card img,.depot-entry .card .fallback{height:auto;aspect-ratio:2.65/1}
.depot-entry .card-text{padding:9px}.depot-entry .card strong{font-size:12px}.depot-entry .card small{font-size:10px}
.depot-entry .approved-lower{display:none}.depot-entry .mobile-lower{display:block}
.depot-entry .mia{grid-template-columns:auto 1fr;gap:10px;padding:12px}.depot-entry .mia-icon{width:51px;height:51px;font-size:25px}.depot-entry .mia h2{font-size:17px}.depot-entry .mia ul{grid-column:1/-1;font-size:12px}
.depot-entry .trust{grid-template-columns:repeat(2,1fr);row-gap:12px}
}

/* Photos : préserver les proportions, ne jamais étirer ni couper les sujets. */
.depot-entry .reference-top img{width:100%!important;height:auto!important;object-fit:contain!important;display:block!important}
.depot-entry .cards .card img{display:block!important;width:100%!important;height:155px!important;aspect-ratio:auto!important;object-fit:contain!important;object-position:center center!important;background:#edf3fa!important;padding:5px!important}
.depot-entry .approved-lower img{width:100%!important;height:auto!important;object-fit:contain!important}
@media(max-width:600px){.depot-entry .cards .card img{height:115px!important;padding:3px!important}}

.depot-entry .depot-clear-steps{background:#f7faff;border:1px solid #d2dfef;border-radius:18px;padding:18px 15px;margin-top:12px}
.depot-entry .depot-clear-steps h2{text-align:center;margin:0 0 15px;font-size:clamp(23px,2.3vw,33px);color:#081e54;font-weight:900}
.depot-entry .depot-clear-steps-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}
.depot-entry .depot-clear-step{display:flex;flex-direction:column;align-items:center;text-align:center;gap:7px;min-width:0;padding:12px 8px;border-radius:12px;background:#fff;border:1px solid #dae4f3}
.depot-entry .depot-step-number{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;color:#fff;background:#0b4097;font-size:21px;font-weight:900}
.depot-entry .depot-clear-step strong{font-size:15px;line-height:1.25;color:#082b6b}
.depot-entry .depot-clear-step small{font-size:12px;line-height:1.35;color:#4b6080}
@media(max-width:760px){.depot-entry .depot-clear-steps-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}

/* Reprendre le bandeau exact validé : icônes, micro-typographie et 5 étapes d'origine. */
.depot-entry .depot-reference-steps{margin:0!important;padding:6px 0 0!important;background:#f6f8ff!important;text-align:center!important;border:0!important}
.depot-entry .depot-reference-steps h2{margin:0 auto 3px!important;color:#071957!important;font-size:clamp(18px,2.1vw,27px)!important;font-weight:900!important;font-style:italic!important;line-height:1.15!important}
.depot-entry .depot-reference-steps p{margin:1px 0 5px!important;color:#0b1b4c!important;font-size:clamp(9px,1vw,12px)!important;font-weight:700!important;line-height:1.25!important}
.depot-entry .depot-reference-steps-image{display:block!important;width:100%!important;aspect-ratio:1024/173!important;background-image:url('/depot/reference-etapes.webp')!important;background-repeat:no-repeat!important;background-position:center bottom!important;background-size:100% auto!important}
.depot-entry .start-wrap{padding:11px 0 9px!important;background:#f6f8ff!important}
.depot-entry .start-button{background:#ffdb00!important;color:#071c40!important;font-size:clamp(14px,1.45vw,18px)!important;padding:12px 27px!important;border-radius:30px!important}
@media(max-width:600px){.depot-entry .depot-reference-steps h2{font-size:17px!important}.depot-entry .depot-reference-steps p{font-size:9px!important}.depot-entry .start-button{width:auto!important;max-width:98%!important;padding:12px 14px!important;font-size:13px!important}}
/* Bandeau MIA : 12 % moins haut, largeur et tailles des textes conservées.
   Recadrage uniquement du bas du bureau, sans toucher au titre, aux visages ou aux logos. */
.depot-entry .mia-banner-frame{position:relative;display:block;width:100%;aspect-ratio:75 / 22;overflow:hidden;border-radius:12px}
html body .depot-entry .mia-banner-frame > img,
html body .depot-entry .approved-lower .mia-banner-frame > img,
html body .depot-entry .mobile-lower .mia-banner-frame > img{
  display:block!important;position:absolute!important;inset:0!important;
  width:100%!important;height:100%!important;
  max-height:none!important;object-fit:cover!important;
  object-position:center top!important;margin:0!important;padding:0!important;
}
 .depot-entry .reference-top .depot-hero-branding{display:block;width:100%;height:auto;aspect-ratio:1024/315} .depot-entry .mia-banner-frame .mia-screen-branding{display:block;width:100%;height:100%}
 .depot-entry .cards.depot-home-tiles{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:10px!important}
.depot-entry .depot-home-tiles .card{position:relative!important;display:block!important;aspect-ratio:1.55!important;width:100%!important;overflow:hidden!important;border-radius:10px!important;background:#174e90!important;border:0!important}
.depot-entry .depot-home-photo{position:absolute;top:0;left:0;display:block;width:100%;height:calc(100% - 38px);background:white;overflow:hidden}
.depot-entry .depot-home-label{position:absolute;bottom:0;left:0;right:0;height:38px;display:grid;place-items:center;background:#174e90;color:#ffdb00;text-align:center;font-size:clamp(11px,1.2vw,17px);font-weight:750;padding:2px;line-height:1.1}
@media(max-width:760px){.depot-entry .cards.depot-home-tiles{grid-template-columns:repeat(2,minmax(0,1fr))!important}}

/* Dépôt : renforcer l'invitation et le choix de catégorie sur tous les écrans. */
@layer timUniformReadability {
  body .tim-content .depot-entry .depot-reference-steps {padding:14px 10px 3px !important;}
  body .tim-content .depot-entry .depot-reference-steps h2 {
    font-size:clamp(25px,2.6vw,36px) !important;line-height:1.22 !important;margin:0 auto 8px !important;
  }
  body .tim-content .depot-entry .depot-reference-steps p {
    font-size:clamp(20px,1.75vw,25px) !important;line-height:1.45 !important;margin:0 auto 12px !important;
  }
  body .tim-content .depot-entry .start-button {font-size:clamp(19px,1.65vw,23px) !important;line-height:1.3 !important;white-space:normal !important;}
  body .tim-content .depot-entry .section-title h2 {font-size:clamp(25px,2.3vw,34px) !important;line-height:1.25 !important;}
  body .tim-content .depot-entry .section-title p {font-size:clamp(20px,1.55vw,23px) !important;line-height:1.4 !important;}
}

`}</style>
<div className="reference-top" aria-label="Présentation du dépôt d’annonce et ses cinq étapes"><svg className="depot-hero-branding" viewBox="0 0 1024 315" role="img" aria-label="Publiez votre annonce en quelques minutes sur TOUT ICI ANNONCES : voiture, maison, bateau, vélo et mobilier ; dépôt gratuit pour les particuliers"><defs><linearGradient id="depot-brand-bg" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#052044"/><stop offset="1" stopColor="#092d49"/></linearGradient><linearGradient id="depot-brand-mask" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="white" stopOpacity="0"/><stop offset=".18" stopColor="white"/><stop offset=".82" stopColor="white"/><stop offset="1" stopColor="white" stopOpacity="0"/></linearGradient><mask id="depot-brand-fade"><rect x="201" y="191" width="94" height="22" fill="url(#depot-brand-mask)"/></mask></defs><image href="/depot/reference-haut.webp" width="1024" height="315"/><rect x="201" y="191" width="94" height="22" fill="url(#depot-brand-bg)" mask="url(#depot-brand-fade)"/><text x="202" y="207" fontFamily="Arial, Helvetica, sans-serif" fontSize="15.3" fontWeight="bold" fontStyle="italic" fill="#fff">ANNONCES</text></svg></div>
<section className="depot-reference-steps" aria-label="Les cinq étapes pour déposer votre annonce">
  <h2>Déposez maintenant votre annonce.</h2>
  <p>Consultez les rubriques ci-dessous, choisissez votre catégorie et publiez votre annonce en toute simplicité.</p>
  <div className="depot-reference-steps-image" role="img" aria-label="1 Choisissez votre catégorie ; 2 Ajoutez vos photos et/ou vidéo ; 3 Renseignez les informations ; 4 Vérifiez et prévisualisez ; 5 Publiez votre annonce" />
</section>
<div className="start-wrap"><a href="#categories-depot" className="start-button">Commencer à déposer votre annonce <span aria-hidden="true">›</span></a></div>
<section className="categories-wrap" id="categories-depot">
<div style={{background:"#082b60",color:"#ffdb00",borderRadius:12,padding:"13px 18px",margin:"12px 0",textAlign:"center",fontSize:"clamp(17px,2vw,24px)",fontWeight:900}}>VOTRE VIDÉO OFFERTE* — 30 s gratuites · options à venir : 1 min / 1 € · 2 min / 2 €</div>
<div className="section-title"><h2>Choisissez votre catégorie</h2><p>Cliquez sur une rubrique pour ouvrir sa page de dépôt spécialisée.</p></div>
<div className="cards depot-home-tiles">{naturalHomeTiles.map(([label,href,x,y,w],i)=><Link className="card" href={depotOrder[i]==="automobile"?"/automobile/deposer":"/deposer/"+depotOrder[i]} key={href} aria-label={label}><svg className="depot-home-photo" viewBox={`${x} ${y} ${w} ${y===491?126:81}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href={naturalHomeAsset} width="1592" height="780"/></svg><span className="depot-home-label">{label}</span></Link>)}</div>
</section>
<div className="approved-lower">
<MiaBanner suffix="pc"/>
<img src="/depot/garanties-reference.webp" alt="Paiement sécurisé, support 7 jours sur 7, annonces vérifiées, zéro commission et communauté fiable" />
</div>
<div className="mobile-lower">
<MiaBanner suffix="mobile"/>
<div className="trust"><div><b>🔒 CONFIDENTIALITÉ</b>Gardez la maîtrise de vos informations</div><div><b>📷 PHOTOS & VIDÉO</b>Présentez votre bien simplement</div><div><b>✓ INFORMATIONS EXACTES</b>Relisez vos informations avant publication</div><div><b>♡ GRATUIT POUR LES PARTICULIERS</b>Déposez gratuitement votre annonce</div></div></div>
<p style={{textAlign:"center",fontSize:14,margin:"18px 0"}}><a href="/reglement-annonces">Règlement général des annonces et produits interdits</a></p></main>;
}