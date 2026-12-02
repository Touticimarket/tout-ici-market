import type {ReactNode} from "react";

/**
 * Bandeau commun définitif : référence 1500 × 320 pixels (ratio 75:16),
 * largeur maximale de 1500 pixels. La règle partagée tim-uniform-banner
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
  return (
    <header className={("tim-uniform-banner "+className).trim()}>
      <img src={imageSrc} alt={alt} />
      {children}
    </header>
  );
}
