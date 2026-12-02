import CategorieVehicules from "./[categorie]/page";

/** Page Automobile principale : recherche réelle avec filtres et annonces.
 * L'ancienne grille de catégories reste disponible sur /automobile/vehicules.
 */
export default function AutomobilePage(){
  return <CategorieVehicules forcedSlug="voitures"/>;
}
