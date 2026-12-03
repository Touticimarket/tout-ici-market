import type {ReactNode} from "react";

/**
 * Bandeau commun des catégories : 1200 × 320 pixels sur PC (ratio 15:4),
 * largeur maximale de 1200 pixels. La règle partagée tim-uniform-banner
 * figure dans app/layout.tsx. Utiliser systématiquement ce composant
 * sur les futures pages de catégories, sans créer de règles de hauteur locales.
 * La photographie conserve ses proportions et aucun fond flou n'est appliqué.
 */
type UniformCategoryBannerProps={
  imageSrc:string;
  alt:string;
  className?:string;
  children?:ReactNode;
};

export default function UniformCategoryBanner({
  imageSrc,alt,className="",children
}:UniformCategoryBannerProps){
  const featured=imageSrc.startsWith("/accueil-originales/")&&!["vehicules","immobilier","emploi"].some(x=>imageSrc.endsWith("/"+x+".webp"));
  return (
    <header className={("tim-uniform-banner "+(featured?"tim-photo-feature ":"")+className).trim()}>
      {featured&&<div className="tim-feature-copy"><span>TOUT ICI ANNONCES</span><strong>{alt.replace(/^Bannière\s+/i,"").split(" : ")[0]}</strong><i aria-hidden="true"/></div>}
      <img src={imageSrc} alt={alt} />
      {children}
    </header>
  );
}
