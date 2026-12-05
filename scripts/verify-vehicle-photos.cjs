const fs = require('node:fs');
const path = require('node:path');
const referenceSpecimens = require('../app/lib/referenceSpecimens.json');
const colmarStock = require('../app/lib/colmarCatalog.json');
const {vehicles: regionalVehicles} = require('../app/lib/regionalVehicles.json');
const illustrations = require('../app/lib/specimenGalleries.json');
const dealerMatches = Object.assign({}, ...[1, 2, 3, 4, 5].map(part => require(`../app/lib/dealerMatches-${part}.json`)));
const colmarDetails = Object.assign({}, ...['seat', 'skoda', 'cupra'].map(brand => require(`../app/lib/colmarDetails-${brand}.json`)));
const showroomSlugs = new Set(referenceSpecimens.map(({g}) => g.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replaceAll(' ', '-')));
showroomSlugs.add('seat-skoda-cupra-colmar');
const publicDir = path.resolve(__dirname, '../public');
const errors = [];
const ids = new Set();
const totals = new Map(['motos', 'utilitaires', 'camions', 'velos'].map(category => [category, 0]));

function hasLocalImage(url) {
  const file = path.resolve(publicDir, `.${url}`);
  return file.startsWith(`${publicDir}${path.sep}`) && fs.existsSync(file) && fs.statSync(file).isFile();
}

function uniquePhotoCount(urls) {
  const distinct = new Set();
  for (const url of urls) {
    if (/^\/(?!\/)/.test(url) && hasLocalImage(url)) distinct.add(url);
    else if (/^https:\/\//.test(url)) {
      const address = new URL(url);
      address.hash = '';
      distinct.add(address.href);
    }
  }
  return distinct.size;
}

const cars = [...referenceSpecimens, ...colmarStock];
for (const item of cars) {
  if (ids.has(item.id)) errors.push(`Référence répétée : ${item.id}`);
  ids.add(item.id);
  const colmar = colmarDetails[item.id];
  const count = colmar ? new Set(colmar.photoIds).size : uniquePhotoCount(dealerMatches[item.id]?.photos ?? []);
  if (count >= 5) continue;
  const legacy = `/specimen-auto/${item.id}.webp`;
  const gallery = illustrations[item.id];
  const capacity = gallery ? (gallery.rows - gallery.row) * gallery.columns : 0;
  if (!hasLocalImage(legacy) && (!gallery || !hasLocalImage(gallery.src) || capacity < 5)) {
    errors.push(`Galerie incomplète : ${item.id} – ${item.title}`);
  }
}

for (const slug of showroomSlugs) {
  if (!hasLocalImage(`/vitrines-auto/${slug}.webp`)) errors.push(`Bannière manquante : ${slug}`);
}

for (const item of regionalVehicles) {
  if (ids.has(item.id)) errors.push(`Référence répétée : ${item.id}`);
  ids.add(item.id);
  if (!totals.has(item.category)) errors.push(`Catégorie inconnue : ${item.id}`);
  else totals.set(item.category, totals.get(item.category) + 1);
  if (uniquePhotoCount(item.photos) < 5) errors.push(`Galerie vendeur incomplète : ${item.id} – ${item.title}`);
  if (!item.seller || !item.title || !/^https:\/\//.test(item.source)) errors.push(`Source incomplète : ${item.id}`);
}

for (const [category, total] of totals) {
  if (!total) errors.push(`Catégorie sans véhicule : ${category}`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Photos vérifiées dans le catalogue : ${showroomSlugs.size} bannières, ${cars.length} voitures, ${regionalVehicles.length} autres véhicules.`);
}
