import type {ReactNode} from "react";

/**
 * Bandeau standard du site : référence Immobilier, ratio 2172 × 724 (3:1),
 * largeur maximale 1500 px. La classe commune tim-uniform-banner est
 * définie dans app/layout.tsx.
 *
 * Utiliser ce composant pour les futures pages de catégories et de rubriques :
 * les dimensions s'adaptent à l'écran sans agrandir ou déformer l'image.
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
