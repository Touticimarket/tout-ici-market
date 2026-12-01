# Passerelles professionnelles — pilote Automobile + Immobilier

**Statut : socle de prévalidation prêt ; aucune synchronisation ni publication automatique activée.**

## Contrat V1
`POST /api/passerelles/preview`, `Authorization: Bearer <secret serveur>`, `Content-Type: application/json`.

```json
{
  "source_id":"agence-exemple-01",
  "vertical":"immobilier",
  "listings":[
    {
      "external_id":"REF-145",
      "title":"Appartement T3",
      "description":"Appartement avec balcon",
      "price":245000,
      "city":"Colmar",
      "postal_code":"68000",
      "images":["https://fournisseur.example/photos/145.jpg"],
      "status":"active",
      "updated_at":"2026-12-01T10:00:00Z",
      "attributes":{"surface_m2":74,"rooms":3,"dpe":"C"}
    }
  ]
}
```

Le même contrat accepte `vertical: "automobile"` et des attributs tels que `brand`, `model`, `year`, `mileage_km`. Une annonce retirée se représente par `"status":"removed"` avec une référence externe déjà connue.

**Sécurité** : `FEED_IMPORT_PREVIEW_TOKEN` (secret >=32 caractères), jamais de variable publique. La route refuse les appels non autorisés, les contenus non-JSON, les lots >1 Mo, les tableaux >500, les annonces sans identifiant/titre/prix, et les photos non-HTTPS. La validation des URL ne signifie PAS téléchargement : aucun fetch externe n'est effectué, évitant les risques SSRF dans cette version.

**Important** : ce point d'entrée est un simulateur de validation des flux, PAS une API d'import effectif. Aucun traitement périodique ni publication.

## Étapes à réaliser après cette première version
1. Obtenir l'accord écrit du professionnel et les spécifications de sa passerelle (Apimo / Ubiflow / autre).
2. Contrôler le schéma Supabase existant et faire relire puis appliquer `supabase/imports_passerelles.sql`.
3. Implémenter l'authentification *par fournisseur*, quotas et protections anti-rejeu.
4. Mettre les annonces en staging par (source, external_id) avec mise à jour idempotente et historique.
5. Validation des informations, conformité des droits photos, champs obligatoires, signalement et modération.
6. Conversion vers les vraies tables auto et immobilier en cas d'approbation ; retrait contrôlé des annonces vendues.
7. Tâches planifiées uniquement après vérification des accès et consentement, journal d'erreurs, alertes et tableau de bord.

Un fournisseur peut livrer XML, JSON, CSV ou API. Cette V1 n'accepte **que JSON** : les adaptateurs de formats seront ajoutés sur la base de spécifications confirmées.
