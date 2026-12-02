# TOUT ICI ANNONCES — pilotage des missions IA
_Date : 2 décembre 2026 — document de préparation, branche isolée uniquement_

## Objectif
Préparer tous les modules du site français sans modifier le site public ni une maquette, un tarif, un nom ou un parcours validé sans autorisation.

## Les cinq postes de travail à coordonner

| Rôle de travail | Missions GitHub | Domaine |
|---|---|---|
| Automobile & Moto | [#2](https://github.com/Touticimarket/tout-ici-market/issues/2), [#3](https://github.com/Touticimarket/tout-ici-market/issues/3) | Catalogue, dépôt, filtres, photos, annonces réelles |
| Immobilier | [#4](https://github.com/Touticimarket/tout-ici-market/issues/4) | Parcours vente/location, dépôt, annonces réelles, DVF à étudier |
| Emploi | [#12](https://github.com/Touticimarket/tout-ici-market/issues/12) | Offres, métiers, filtres, annonce employeur, confidentialité |
| Autres rubriques | [#13](https://github.com/Touticimarket/tout-ici-market/issues/13) | Maison/Jardin, Loisirs, Téléphonie, Famille, Matériel pro, Bon plan, etc. |
| Qualité et coordination | [#5](https://github.com/Touticimarket/tout-ici-market/issues/5), [#14](https://github.com/Touticimarket/tout-ici-market/issues/14) | Navigation, mobile, logo, sécurité, tests et publication supervisée |

Ces « rôles IA » sont des périmètres et des consignes de travail, **pas** des processus autonomes actifs. Il faut relier ultérieurement un exécuteur (Work/Codex ou autre dispositif expressément autorisé) pour lancer une exécution sans intervention manuelle.

## État de départ constaté par lecture (sans modification)
- Projet GitHub : `Touticimarket/tout-ici-market`, branche publique `main`.
- Supabase : projet actif `touticimarket`. Des tables Automobile, Moto, Immobilier, Emploi et marketplace existent, la plupart non alimentées ; des modèles de véhicules sont présents.
- Dans le code : publication Supabase pour voiture, moto, catégories génériques ; messagerie et compte reliés à Supabase ; page Immobilier avec annonces fictives signalées ; page Emploi sans offres publiées reliées ; Paiement Confiance à l'état de présentation.
- Les fonctionnalités constatées dans le code **ne sont pas certifiées fonctionnelles** tant que les tests n'ont pas réussi avec un vrai utilisateur et une annonce réelle.

## Décisions à protéger
1. Nom actuel **TOUT ICI ANNONCES** ; ne pas renommer.
2. Logo et maquettes déjà validés inchangés.
3. Bandeaux identiques au format Immobilier : **2172 × 724 (3:1), largeur affichée maximale 1500 px**. **Sur Accueil et Véhicules**, la photo doit **remplir toute la bannière** (cadrage `cover`, sans bandes vides), comme demandé expressément le 02/12/2026. **Ne pas remplacer les photos** et ne pas modifier la bannière Immobilier ni Emploi sans demande particulière. Vérifier visuellement les éventuels recadrages.
4. Bouton « Déposer une annonce » dans l'en-tête, pas dans la colonne latérale Véhicules ; aucune publicité sur Déposer.
5. Pour les particuliers, décision de principe : **deux annonces gratuites dans Automobile et Immobilier, la troisième et les suivantes payantes**. Les tarifs et la période ne sont pas validés : **NE PAS activer**.
6. Version française prioritaire. « Europe Annonce » n'est qu'un nom de travail futur.
7. L'utilisateur est l'unique personne qui approuve les changements ; aucun agent ne peut accorder son propre feu vert.

## Processus avant chaque mise en ligne
1. Inventaire de l'existant et des dépendances sur GitHub/Supabase (lecture seule).
2. Proposition précise (fichiers impactés, écrans et validations de sécurité, effet attendu).
3. Accord explicite du propriétaire.
4. Modifications uniquement sur branche de travail isolée, pas de secrets dans le code.
5. Revue des changements, contrôles TS/build et tests fonctionnels, responsive, RLS/Storage selon le périmètre.
6. Validation des visuels en prévisualisation, puis accord explicite pour fusion et déploiement.
7. Après déploiement autorisé, confirmation Vercel **et** test de la page publique. En cas d'échec, retour au dernier état validé.

## Priorités de préparation
- **P0** Audit sécurité, parcours réels, stabilité navigation, photos et bannières (transversal).
- **P1** Automobile/Moto : dépôt -> publication -> recherche -> contact -> gestion.
- **P2** Immobilier : remplacer les simulations par de vraies annonces et préparer les formulaires.
- **P3** Emploi : brancher les offres réelles, fiches, filtres et dépôt employeur.
- **P4** Autres rubriques : terminer les pages et les parcours génériques, une catégorie à la fois.
- **P5** Monétisation, paiement en confiance, Europe : analyse uniquement jusqu'à nouvelles validations.

## Grille de suivi
Pour chaque ticket, documenter : statut (préparé / à approuver / en développement / à tester / approuvé / livré), branche, captures visuelles, scénarios passés/échoués, limites, risques.

**Statut actuel : missions préparées sur GitHub ; aucune exécution autonome continue, aucune fusion/deploiement initié par ce plan.**
