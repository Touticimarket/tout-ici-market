import VehicleReferenceHero from "./VehicleReferenceHero";
const labels:Record<string,[string,string]>={"accueil":["Véhicules et automobiles","Vendez ou achetez tous types de véhicules et équipements"],"voitures":["Automobile","Rechercher une voiture"],"motos":["Motos & Scooters","Motos, scooters, trois-roues et quads"],"caravaning":["Caravaning & Camping-car","Camping-cars, caravanes, vans et fourgons aménagés"],"vans-amenages":["Véhicule van aménagé","Vans et fourgons aménagés"],"utilitaires":["Utilitaires","Fourgons, camionnettes et pick-up"],"velos":["Vélos & Trottinettes","Vélos, VAE, VTT et trottinettes"],"nautisme":["Nautisme","Bateaux, jet-skis, voiliers et remorques bateau"],"camions":["Camions","Poids lourds et tracteurs routiers"],"remorques":["Remorques","Bagagères, plateaux et porte-véhicules"],"autres-vehicules":["Autres véhicules","Tracteurs, engins et véhicules spécifiques"]};
export default function VehicleBanner({slug,title}:{slug:string;title?:string}){
 const canonical=slug==="camping-cars"?"caravaning":slug;
 const known=Object.prototype.hasOwnProperty.call(labels,canonical),[heading,subtitle]=labels[canonical]??[title??"Équipements et accessoires","Retrouvez les annonces de cette rubrique"];
 const customPhotos:Record<string,string>={"equipement-auto":"/equipements.png","equipement-caravaning":"/eaquipements%20camping%20car%20caravaning.png","equipement-nautisme":"/equipements%20nautique.png","equipement-velos":"/equipements%20velos%20et%20trotinettes.png","pneus-jantes":"/pneus%20et%20jantes.png","pieces-accessoires":"/equipents%20pieces%20autos.png","entretien-consommables":"/entretien%20et%20consommables.png","services-mecaniques":"/services%20et%20reparation%20mecanique.png",caravaning:"/caravaning%20et%20camping%20car.png",nautisme:"/nautisme.png","autres-vehicules":"/autres%20vehicules.png",motos:"/e145a25f-1997-44c7-a69e-447406de830d.png",camions:"/CAMIONS.png",remorques:"/REMORQUES.png",utilitaires:"/UTILITAIRES.png",velos:"/VELOS%202.png"};
 const custom=customPhotos[canonical];
 const compact=!custom&&["camions","remorques","autres-vehicules"].includes(canonical);
 const main=canonical==="accueil";
 if(main)return <VehicleReferenceHero/>;
 const source=custom??(main?"/50c94326-6640-45a6-a388-93b1308a9d49.png":canonical==="voitures"?"/automobiles.png":known?"/vehicules-bannieres/photos/"+canonical+".svg":"/auto-reel/bandeau.svg");
 return <section className={"tim-vehicle-banner-v4"+(compact?" tim-banner-compact":"")+(main?" tim-banner-main":"")+(custom?" tim-banner-custom":"")} aria-label={heading}>
 <style>{`
 html body .tim-vehicle-banner-v4{box-sizing:border-box;display:flex!important;flex-direction:column;justify-content:space-between;width:100%!important;max-width:none!important;min-width:0!important;aspect-ratio:75/16;overflow:hidden;border:1px solid #d5e0ed;border-radius:12px;background:#fff;margin:0 0 14px!important;padding:0!important;position:relative}
 html body .tim-vehicle-banner-v4 .tim-banner-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;flex:1 1 auto;padding:10px 24px;color:#09285a;background:#fff;min-width:0}
 html body .tim-vehicle-banner-v4 .tim-banner-heading strong{font:800 clamp(22px,2.4vw,36px)/1.15 Arial,Helvetica,sans-serif;overflow-wrap:anywhere;display:inline-block;border-left:7px solid #ffcf00;padding-left:13px}
 html body .tim-vehicle-banner-v4 .tim-banner-heading span{font:600 clamp(14px,1.3vw,19px)/1.35 Arial,Helvetica,sans-serif;color:#31496a;text-align:right}
 html body .tim-vehicle-banner-v4 .tim-banner-photo{display:block;width:100%!important;height:auto!important;max-width:100%!important;max-height:none!important;object-fit:contain!important;object-position:center!important;transform:none!important;filter:none!important;flex:0 1 auto;min-height:0}
 html body .tim-vehicle-banner-v4.tim-banner-compact{flex-direction:row}
 html body .tim-vehicle-banner-v4.tim-banner-compact .tim-banner-heading{flex-direction:column;align-items:flex-start;justify-content:center;flex:1}
 html body .tim-vehicle-banner-v4.tim-banner-compact .tim-banner-heading span{text-align:left}
 html body .tim-vehicle-banner-v4.tim-banner-compact .tim-banner-photo{height:100%!important;width:auto!important;max-width:64%!important;object-fit:contain!important}
 html body .tim-vehicle-banner-v4.tim-banner-main .tim-banner-photo{position:absolute;inset:0;width:100%!important;height:100%!important;object-fit:contain!important}
 html body .tim-vehicle-banner-v4.tim-banner-main .tim-banner-heading{position:absolute;z-index:1;top:10px;left:12px;display:block;padding:7px 12px;background:#ffcf00;border-radius:7px}
 html body .tim-vehicle-banner-v4.tim-banner-main .tim-banner-heading strong{border:0;padding:0;font-size:clamp(20px,2vw,30px)}
 html body .tim-vehicle-banner-v4.tim-banner-main .tim-banner-heading span{display:none}
 @media(max-width:760px){html body .tim-vehicle-banner-v4,html body .tim-vehicle-banner-v4.tim-banner-compact{aspect-ratio:auto!important;flex-direction:column!important;border-radius:10px;margin-bottom:12px!important}html body .tim-vehicle-banner-v4 .tim-banner-heading,html body .tim-vehicle-banner-v4.tim-banner-compact .tim-banner-heading,html body .tim-vehicle-banner-v4.tim-banner-main .tim-banner-heading{position:static;flex-direction:column;display:flex;align-items:flex-start;justify-content:flex-start;gap:6px;padding:14px 12px;background:#fff;border-radius:0}html body .tim-vehicle-banner-v4 .tim-banner-heading strong,html body .tim-vehicle-banner-v4.tim-banner-main .tim-banner-heading strong{font-size:23px;border-left:5px solid #ffcf00;padding-left:10px}html body .tim-vehicle-banner-v4 .tim-banner-heading span,html body .tim-vehicle-banner-v4.tim-banner-main .tim-banner-heading span{display:block;font-size:14px;text-align:left}html body .tim-vehicle-banner-v4 .tim-banner-photo,html body .tim-vehicle-banner-v4.tim-banner-compact .tim-banner-photo,html body .tim-vehicle-banner-v4.tim-banner-main .tim-banner-photo{position:static;height:auto!important;width:100%!important;max-width:100%!important;flex:none}}
 html body #tim-category-shell[data-banner-standard] main.auto-home>.tim-vehicle-banner-v4.tim-banner-main{display:flex!important;flex-direction:column!important;background:#fff}
 html body #tim-category-shell[data-banner-standard] main.auto-home>.tim-vehicle-banner-v4.tim-banner-main>.tim-banner-heading{position:static!important;align-self:stretch;display:flex;align-items:center;padding:1% 3%;background:#fff;flex:1}
 html body #tim-category-shell[data-banner-standard] main.auto-home>.tim-vehicle-banner-v4.tim-banner-main>.tim-banner-photo{position:static!important;display:block;width:100%!important;height:auto!important;flex:none}
 html body #tim-category-shell.tim-category-shell[data-banner-standard]>.tim-content main.auto-home>.tim-vehicle-banner-v4.tim-banner-main{position:relative!important;aspect-ratio:3/1!important;overflow:hidden!important;padding:0!important}
 html body #tim-category-shell.tim-category-shell[data-banner-standard]>.tim-content main.auto-home>.tim-vehicle-banner-v4.tim-banner-main>.tim-banner-photo{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-height:none!important;object-fit:cover!important;object-position:center!important;border:0!important}
 html body #tim-category-shell.tim-category-shell[data-banner-standard]>.tim-content main.auto-home>.tim-vehicle-banner-v4.tim-banner-main>.tim-banner-heading{position:absolute!important;z-index:2;top:8px;left:8px;right:auto;bottom:auto;display:block!important;align-self:auto!important;background:#ffcf00;padding:5px 10px;border-radius:6px;max-width:calc(100% - 16px)}
 html body #tim-category-shell.tim-category-shell[data-banner-standard]>.tim-content main.auto-home>.tim-vehicle-banner-v4.tim-banner-main>.tim-banner-heading strong{border:0;padding:0;font-size:clamp(12px,2vw,26px)}
 html body #tim-category-shell.tim-category-shell[data-banner-standard]>.tim-content main.auto-home>.tim-vehicle-banner-v4.tim-banner-main>.tim-banner-heading span{display:none!important}
 html body #tim-category-shell .tim-vehicle-banner-v4.tim-banner-custom{position:relative!important;aspect-ratio:3/1!important;background:#fff!important;display:block!important;overflow:hidden!important}
 html body #tim-category-shell .tim-vehicle-banner-v4.tim-banner-custom>.tim-banner-heading{display:none!important}
 html body #tim-category-shell .tim-vehicle-banner-v4.tim-banner-custom>.tim-banner-photo{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-width:none!important;object-fit:contain!important;object-position:center!important}
 @media(max-width:760px){
 html body #tim-category-shell.tim-category-shell.tim-shell[data-banner-standard]>.tim-content>main.auto-home.auto-home>.tim-vehicle-banner-v4.tim-banner-main{width:100cqw!important;height:calc(100cqw / 3)!important;min-height:calc(100cqw / 3)!important;max-height:calc(100cqw / 3)!important;aspect-ratio:3/1!important;background:#fff!important}
 html body #tim-category-shell.tim-category-shell.tim-shell[data-banner-standard]>.tim-content>main.auto-home.auto-home>.tim-vehicle-banner-v4.tim-banner-main>.tim-banner-heading{display:none!important}
 html body #tim-category-shell.tim-category-shell.tim-shell[data-banner-standard]>.tim-content>main.auto-home.auto-home>.tim-vehicle-banner-v4.tim-banner-main>img.tim-banner-photo.tim-banner-photo{position:absolute!important;inset:0!important;display:block!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;object-fit:contain!important;object-position:center!important;aspect-ratio:auto!important;margin:0!important;padding:0!important;transform:none!important}
 /* Photos avec texte intégré : conserver toute l’image dans le cadre mobile commun 3:1. */
 html body #tim-category-shell.tim-category-shell.tim-shell[data-banner-standard]>.tim-content>main.vehicles-sub>:is(.cars-search > .tim-vehicle-banner-v4,.tim-vehicle-banner-v4.tim-banner-custom)>.tim-banner-heading{display:none!important}
 html body #tim-category-shell.tim-category-shell.tim-shell[data-banner-standard]>.tim-content>main.vehicles-sub>:is(.cars-search > .tim-vehicle-banner-v4,.tim-vehicle-banner-v4.tim-banner-custom)>img.tim-banner-photo{
   position:absolute!important;inset:0!important;display:block!important;
   width:100%!important;height:100%!important;max-width:100%!important;max-height:100%!important;
   object-fit:contain!important;object-position:center!important;margin:0!important;padding:0!important;
 }
 }
 `}</style>
 <img className="tim-banner-photo" src={source} alt={heading} decoding="async"/>
 </section>;
}
