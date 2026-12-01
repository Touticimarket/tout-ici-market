# Pilote IA Moto — premier état du code

Mission GitHub : #3. Statut : **audit initial effectué ; vérification visuelle et corrections à prévoir**.

## Éléments vérifiés
- `app/automobile/deposer/motos/page.tsx` existe avec les catégories et le formulaire.
- Les miniatures Sportive, Trail, Custom, Enduro et Cross pointent vers `/moto-types/*.svg`.
- Roadster réutilise le fichier de Custom ; GT réutilise Trail ; Scooter et Quad réutilisent des photos d'autres types.
- Trike pointe vers une image hébergée sur un site externe ; sa disponibilité reste incertaine.

## Correctif envisagé, non appliqué
Créer **une vraie photo locale et spécifique à chaque type**, avec vignette sans découpage CSS ; vérifier le rendu sur ordinateur et mobile. Conserver intégralement le bandeau validé.
