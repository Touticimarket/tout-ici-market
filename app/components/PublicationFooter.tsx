import TransparentHeaderLogo from "./TransparentHeaderLogo";
import AudiencePreferencesLink from "./AudiencePreferencesLink";
import {publicationRules} from "../lib/publicationRules";
const categories=[
["Véhicules","/automobile"],["Immobilier","/immobilier"],["Emploi","/emploi"],["Matériel pro","/materiel-pro"],["Maison, Bricolage & Jardin","/maison-jardin"],["TV, Téléphonie & Informatique","/telephones"],["Voyages & Séjours","/vacances-loisirs"],["Loisirs & Culture","/loisirs-culture"],["Mode & Famille","/mode-famille"],["Bons plans","/bon-plan"],["Autres","/autres"]
];
const groups=[
{title:"TOUT ICI ANNONCES",links:[["Accueil","/"],["Qui sommes-nous ?","/aide#presentation"],["Plan du site","#tim-footer-categories"],["Toutes nos catégories","#tim-footer-categories"]]},
{title:"Mon espace & services",links:[["Déposer une annonce","/deposer"],["Mon compte","/compte"],["Mes annonces","/compte/annonces"],["Mes favoris","/favoris"],["Mes recherches","/compte/recherches"],["Messagerie","/compte/messages"]]},
{title:"Espace professionnel",links:[["Annuaire des professionnels","/annuaire-professionnels"],["Mon espace professionnel","/compte/professionnel"],["Annonces automobiles","/automobile"],["Annonces immobilières","/immobilier"],["Emploi & recrutement","/emploi"],["Matériel professionnel","/materiel-pro"]]},
{title:"Aide & sécurité",links:[["Aide et questions fréquentes","/aide"],["Conseils pour acheter et vendre","/aide#securite"],["Paiement Confiance","/paiement-confiance"],["Règlement Pêche & Nature","/reglement-nature"]]},
{title:"Informations légales",links:[["Conditions générales de publication","/reglement-annonces"],["Responsabilité des utilisateurs et de la plateforme","/reglement-annonces#responsabilite"],["Produits et annonces interdits","/reglement-annonces#general"],["Règlements par catégorie","#tim-footer-rules"]]}
];
export default function PublicationFooter(){return <footer className="tim-publication-footer" aria-label="Pied de page TOUT ICI ANNONCES">
<style>{`
html body .tim-publication-footer{box-sizing:border-box;width:100%;margin-top:16px;padding:0;background:#082b60;color:#fff;border-top:3px solid #fef30e;font:13px/1.35 Arial,Helvetica,sans-serif}
.tim-publication-footer *{box-sizing:border-box}
.tim-publication-footer .tim-pf-inner{max-width:1450px;margin:auto;padding:17px clamp(14px,2.4vw,32px) 12px}
.tim-publication-footer .tim-pf-columns{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:16px}
.tim-publication-footer .tim-pf-column{min-width:0}
.tim-publication-footer .tim-pf-column h2{color:#fef30e;font-size:14px;line-height:1.3;font-weight:800;margin:0 0 6px;padding:0 0 5px;border-bottom:1px solid #ffffff40}
.tim-publication-footer .tim-pf-column a,.tim-publication-footer .tim-pf-index a{color:#fff;text-decoration:none;overflow-wrap:anywhere;display:block;padding:3px 0;font-size:12px;line-height:1.35}
.tim-publication-footer a:hover,.tim-publication-footer a:focus-visible{color:#fef30e;text-decoration:underline}
.tim-publication-footer a:focus-visible,.tim-publication-footer summary:focus-visible{outline:2px solid #fef30e;outline-offset:3px}
.tim-publication-footer .tim-pf-section{border-top:1px solid #ffffff30;margin:9px 0 0;padding-top:5px;scroll-margin-top:135px}
.tim-publication-footer .tim-pf-section summary{cursor:pointer;color:#fff;font-size:13px;font-weight:750;line-height:1.4;padding:5px 0}
.tim-publication-footer .tim-pf-section summary::marker{color:#fef30e}\n.tim-publication-footer .tim-pf-section:target{outline:1px solid #fef30e;outline-offset:3px}
.tim-publication-footer .tim-pf-index{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:2px 14px;padding:5px 0}
.tim-publication-footer .tim-pf-bottom{background:#fef30e;color:#082b60;border-top:0;width:100%;margin:0;padding:0}.tim-publication-footer .tim-pf-bottom-inner{max-width:1450px;margin:auto;padding:12px clamp(14px,2.4vw,32px);display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}.tim-publication-footer .tim-pf-bottom a,.tim-publication-footer .tim-pf-bottom button{color:#082b60!important}.tim-publication-footer .tim-pf-bottom a:hover,.tim-publication-footer .tim-pf-bottom button:hover{text-decoration:underline}.tim-publication-footer .tim-pf-bottom a:focus-visible,.tim-publication-footer .tim-pf-bottom button:focus-visible{outline:2px solid #082b60;outline-offset:3px}.tim-publication-footer .tim-pf-bottom .tim-pf-slogan{font-size:clamp(14px,1.3vw,18px);font-weight:800;color:#082b60}
.tim-publication-footer .tim-pf-brand{display:flex;align-items:center;gap:8px;min-width:0}
.tim-publication-footer .tim-pf-brand img{display:block;width:94px!important;max-width:100%;height:auto;background:transparent;border-radius:0;padding:0}
.tim-publication-footer .tim-pf-bottom p{font-size:11px;color:#082b60;margin:2px 0}
.tim-publication-footer .tim-pf-country{display:inline-flex;align-items:center;gap:5px;color:#082b60;font-weight:700;font-size:12px}
@media(max-width:1100px){.tim-publication-footer .tim-pf-columns{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.tim-publication-footer .tim-pf-index{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:650px){.tim-publication-footer .tim-pf-inner{padding:14px 12px 10px}.tim-publication-footer .tim-pf-columns{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.tim-publication-footer .tim-pf-column h2{font-size:13px;margin-bottom:4px}.tim-publication-footer .tim-pf-column a,.tim-publication-footer .tim-pf-index a{display:flex;align-items:center;min-height:32px;font-size:12px;padding:4px 0}.tim-publication-footer .tim-pf-index{grid-template-columns:repeat(2,minmax(0,1fr));gap:2px 10px}.tim-publication-footer .tim-pf-bottom-inner{align-items:flex-start;padding:12px}.tim-publication-footer .tim-pf-brand img{width:80px!important}.tim-publication-footer .tim-pf-section summary{min-height:36px}}
@media(max-width:340px){.tim-publication-footer .tim-pf-columns,.tim-publication-footer .tim-pf-index{grid-template-columns:1fr}}
@media(min-width:1051px){.tim-publication-footer .tim-pf-inner{padding:25px clamp(18px,2.4vw,36px) 20px}.tim-publication-footer .tim-pf-columns{gap:22px}.tim-publication-footer .tim-pf-column h2{font-size:18px;line-height:1.35;margin-bottom:10px;padding-bottom:8px}.tim-publication-footer .tim-pf-column a,.tim-publication-footer .tim-pf-index a{font-size:15px;line-height:1.5;padding:5px 0}.tim-publication-footer .tim-pf-section summary{font-size:16px;padding:8px 0}}
@media print{.tim-publication-footer{display:none!important}}
`}</style>
<div className="tim-pf-inner">
<nav className="tim-pf-columns" aria-label="Navigation de pied de page">{groups.map(g=><section className="tim-pf-column" key={g.title}><h2>{g.title}</h2>{g.links.map(([label,href])=><a href={href} key={label}>{label}</a>)}</section>)}</nav>
<details className="tim-pf-section" id="tim-footer-categories"><summary>Nos catégories d’annonces</summary><nav className="tim-pf-index" aria-label="Toutes les catégories">{categories.map(([label,href])=><a key={href} href={href}>{label}</a>)}</nav></details>
<details className="tim-pf-section" id="tim-footer-rules"><summary>Conditions de publication par catégorie</summary><nav className="tim-pf-index" aria-label="Règlements par catégorie">{publicationRules.map(r=><a key={r.id} href={"/reglement-annonces#"+r.id}>{r.title}</a>)}</nav></details>
</div><div className="tim-pf-bottom"><div className="tim-pf-bottom-inner"><div className="tim-pf-brand"><a href="/" aria-label="Accueil TOUT ICI ANNONCES"><TransparentHeaderLogo/></a><div><p className="tim-pf-slogan">Tout vendre, tout trouver, tout ici.</p><p>© 2026 TOUT ICI ANNONCES</p></div></div><div className="tim-pf-country">🇫🇷 France · Français</div><AudiencePreferencesLink/></div>
</div></footer>}
