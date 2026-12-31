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

## Automobile — mêmes passerelles automatiques que pour l'immobilier

**Périmètre** : voitures neuves et occasion (VN/VO), motos, scooters, utilitaires, poids lourds, camping-cars, vans aménagés et autres véhicules selon le logiciel source. Une catégorie source inconnue est placée en attente de correspondance et n'est jamais publiée automatiquement.

**Fournisseurs à étudier en France** : Ubiflow ; Bee2Link / Cardiff VO ; Selsia Planète VO (PlanetVO) ; Cargest ; Spider VO ; Auto-Gestion ; KeplerVO ; Winmotor Next ; et autres logiciels DMS/stock VO. Ce sont des **candidats de connecteurs**, non des partenariats actifs ou certifiés. Obtenir documentation et accord de chaque éditeur / professionnel.

**Protocoles envisagés** :
- Flux XML/CSV déposés en SFTP (le site lit un dépôt autorisé, sans accès public aux fichiers).
- API JSON sécurisée, lorsque l'éditeur le permet.
- Flux XML/JSON récupéré par HTTPS avec authentification, liste blanche d'hôtes et défenses SSRF.
- Poussée de fichiers ou webhook partenaire authentifié avec signature et protections anti-rejeu.

### Champs à faire correspondre
| Domaine | Champs attendus |
| --- | --- |
| Référence | Identifiant du professionnel + référence unique du véhicule + date de mise à jour |
| Identité | Catégorie, marque, modèle, génération, finition/version, carrosserie |
| Technique | Année, première mise en circulation, kilométrage, carburant/énergie, boîte, puissance, cylindrée, transmission, Crit'Air/CO₂ si disponibles |
| État | Neuf/occasion, garantie, entretien, contrôle technique, immatriculation à ne pas afficher publiquement |
| Commerce | Prix TTC, TVA récupérable si applicable, vendeur, téléphone professionnel autorisé, garantie |
| Visuels | Jusqu'aux limites de notre dépôt, photos ordonnées et droits de diffusion confirmés, vidéo facultative |
| Géographie | Localité, code postal, département ; adresse privée non exposée |
| Disponibilité | En stock, réservé, vendu, supprimé : dépublication contrôlée |

**Synchronisation** : une référence source stable sert à faire un upsert (nouveau / modification). Les véhicules vendus et retirés doivent être masqués rapidement. Les traitements doivent distinguer un flux *complet* d'un flux *différentiel* : l'absence d'une référence dans un simple delta ne signifie pas que le véhicule est vendu. Éviter les doublons en cas de réimport et journaliser les erreurs par vendeur et par lot.

### Exemple de lot automobile (fictif)
```json
{
  "source_id":"garage-exemple-01",
  "vertical":"automobile",
  "listings":[{
    "external_id":"VO-00042",
    "title":"Peugeot 3008 Allure Pack EAT8",
    "price":18990,
    "city":"Colmar",
    "postal_code":"68000",
    "status":"active",
    "images":["https://fournisseur.example/vehicules/VO-00042/1.jpg"],
    "attributes":{
      "category":"voiture",
      "brand":"Peugeot",
      "model":"3008",
      "trim":"Allure Pack",
      "year":2019,
      "mileage_km":92000,
      "fuel":"diesel",
      "gearbox":"automatique",
      "warranty_months":12
    }
  }]
}
```

Le JSON ci-dessus peut être vérifié par la route de prévalidation actuelle ; cela ne signifie **pas** que les données sont importées ou diffusées. Les connecteurs SFTP/XML/CSV et la synchronisation sont encore à construire, après vérification de Supabase et accord des fournisseurs.

