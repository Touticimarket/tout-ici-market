# TOUT ICI ANNONCES — Mission dédiée « Agent Flux »
**État : prototype fonctionnel non publié, branche `pilote/agent-flux-import-export`.**
**Source d'inspiration :** Ronpoin (documentation publique « Pros » et « Flux d'annonces »). Le tableau de bord authentifié n'a pas été visualisé.

## Travail déjà réalisé
- `/compte/import-export` : aperçu local des fichiers CSV/XML, détection des colonnes, mappage métier, contrôles de base, export du stock normalisé au format CSV et téléchargement d'un fichier modèle.
- Zéro transmission au serveur lors du chargement d'un fichier dans cette première version. Pas de publication automatique.
- Inspection en lecture seule des tables existantes `annonces_auto`, `annonces_marketplace` et de leurs règles RLS.
- Pas de migration Supabase, pas de secrets, pas de flux externe connecté.

## Vision cible par étapes

### P0 — Prévisualisation et preuve de fonctionnement
Déposer un fichier CSV/XML autorisé, analyser les champs, associer les colonnes, contrôler erreurs, doublons et valeurs obligatoires, exporter le résultat. Le contrôle doit être possible sans expertise technique.

### P1 — Import depuis logiciel professionnel autorisé
Gestion d'une source : identifiant propriétaire, type `fichier`/`https`/`sftp`/`api`, URL ou identifiant de connexion sécurisé, fréquence de synchronisation, consentement et droits de republication. Aucune connexion au site d'un tiers sans licence/droit de reprise. Fonctionnalité XLSX et import XML/JSON à compléter si demandé.

### P2 — Agent dédié à la synchronisation
Exécution serveur planifiée après activation explicite : téléchargement/validation -> staging -> mappage -> contrôle droits -> dédoublonnage par (source, id_externe) -> aperçu du différentiel -> publication/rejet selon configuration -> journal de chaque lot.
- Chaque professionnel ne peut affecter que ses propres annonces.
- Ne pas supprimer toutes les annonces en cas de flux vide ou d'erreur ; employer une période de grâce, un seuil et une validation avant retrait massif.
- Actualisation prix, descriptions et photos si les droits le permettent. Conservation des corrections manuelles selon règles de priorité.
- Statuts `nouveau`/`modifié`/`inchangé`/`vendu`/`erreur`/`ignoré`.
- Logs des flux, compteurs, erreurs, notifications et possibilité de mettre en pause la source.

### P3 — Déclinaison des autres univers
Immobilier : transaction, prix, surface, pièces, localisation, DPE. Emploi : poste, type de contrat, salaire, lieu et date d'expiration. Marketplaces : catégorie, état, prix, stock et photos. Chaque type possède sa propre validation et ses règles de publication.

### P4 — Export des annonces
Export CSV/XML des annonces appartenant réellement au compte connecté, avec limites et sans divulgation des données de contact privées. Les exports destinés à des sites tiers nécessitent un accord de ces sites et leur format documenté.

## Modèle de données proposé (non créé)
- `feed_sources` : id, owner_user_id, scope, kind, credentials_reference, source_url, consent_timestamp, consent_scope, enabled, sync_interval, last_success_at, error_state.
- `feed_runs` : id, source_id, started_at, completed_at, status, counts, error_summary, raw_reference.
- `feed_items` : source_id, external_id, listing_id, listing_type, checksum, first_seen, last_seen, last_published_at, status, draft_payload.
- `feed_field_maps` : source_id, target_field, source_field, transform_type, required.
La configuration réelle dépendra des politiques et relations existantes. En `public`, RLS obligatoire avec contrôle du propriétaire et séparations strictes des identifiants de services.

## Protection indispensable
- Authentification et contrôle propriétaire avant import/export serveur.
- Les clefs fournisseurs et tokens restent côté serveur, dans un coffre de secrets ; jamais dans `NEXT_PUBLIC_*`.
- Protection contre SSRF : URL HTTPS validée, DNS et adresses IP privées/boucle locale bloquées, redirections vérifiées, taille/durée/fichiers limités, analyse antivirus lorsque nécessaire.
- Données personnelles minimisées, photos réutilisées uniquement avec droit documenté, modération des annonces, traçabilité, RGPD.
- L'agent ne travaille **pas en autonomie actuellement** : son périmètre et une interface sont créés, mais aucune tâche planifiée de synchronisation n'est active.

## Validation du propriétaire
Ce plan n'autorise ni collecte sauvage sur Leboncoin/La Centrale/SeLoger, ni branchement des comptes partenaires, ni paiement, ni publication automatique en production. Chaque nouveau connecteur activé nécessite un droit d'accès valide et l'accord du propriétaire.

## Tests attendus
- CSV standard, CSV français `;`, guillemets, virgules et retours lignes, UTF-8 ; XML simple structuré en annonces.
- Plus de 3 000 entrées et fichiers > 2 Mo refusés pour l'aperçu.
- Lignes sans marque, modèle ou prix identifiées.
- Export correct, protection contre l'injection de formules dans les tableurs.
- Isolation de 2 comptes professionnels distincts avant tout import serveur.
- Source indisponible : conservation du dernier stock validé, pas de suppressions massives.
