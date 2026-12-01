# Pilote IA Automobile — premier état du code

Mission GitHub : #2. Statut : **audit initial effectué ; correctifs à préparer et à valider**.

## Éléments vérifiés
- `app/automobile/page.tsx` existe et contient le choix des catégories de véhicules.
- `app/automobile/[categorie]/page.tsx` contient la consultation des annonces, des filtres et un accès Supabase.
- `app/components/CollapsibleSiteShell.tsx` a été corrigé pour ne pas rediriger la navigation latérale vers le dépôt.

## Contrôles suivants
- Tester la navigation Voitures / Motos et le retour vers toutes les annonces.
- Tester les filtres avec et sans résultats, les images des annonces et la version mobile.
- Préparer les corrections sur cette branche, jamais sur main sans approbation.
