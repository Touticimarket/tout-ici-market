# TOUT ICI ANNONCES
Marketplace automobile, immobilier, emploi, services et loisirs.

### Catalogues véhicules de l’Est

Lancer `python scripts/importer-vehicules-est.py` avec Python 3.10+ et `lxml` pour relever les quatre catégories en un lot. Le fichier du catalogue est remplacé seulement après la collecte, la déduplication et la vérification d’au moins cinq images chez les vendeurs. Les références insuffisamment documentées sont écartées. Les prix HT sont identifiés comme tels. Vérifier le diff avant publication.

`npm run verify:vehicle-photos` contrôle la présence des bannières et des galeries de démonstration. La compilation de production exécute ce contrôle. Le catalogue ne constitue pas un flux direct de publication des vendeurs.
