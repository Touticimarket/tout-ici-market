"""Importe en une passe les catalogues publics de démonstration de l’Est.

Python 3.10+ et lxml. Les annonces restent liées à leur vendeur d’origine.
Une source indisponible interrompt le lot et préserve le catalogue précédent.
"""

from concurrent.futures import ThreadPoolExecutor
from datetime import datetime
from html import unescape
import json
from pathlib import Path
import re
from tempfile import NamedTemporaryFile
from urllib.parse import urljoin, urlsplit
from urllib.request import Request, urlopen
from zoneinfo import ZoneInfo

from lxml import html

ROOT = Path(__file__).resolve().parents[1]
EUROPE = 'https://www.europe-camions.com'
DARIO = 'https://www.motosdario.fr'
MOULIN = 'https://www.lemoulinavelos.com'
PAGES = {
    'camions': ('/camion/alsace/~a1b32nFRoFR-A/occasion.html', 4),
    'utilitaires': ('/vehicule-utilitaire/alsace/~a1b37nFRoFR-A/occasion.html', 2),
}


def load(url):
    request = Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    with urlopen(request, timeout=30) as response:
        return response.read()


def tree(content):
    return html.fromstring(content, parser=html.HTMLParser(encoding='utf-8'))


def clean(value):
    return ' '.join(unescape(str(value or '')).split())


def text(node):
    return clean(' '.join(node.itertext()))


def first(values):
    return values[0] if values else None


def number(value):
    match = re.search(r'\d[\d\s]*', str(value or ''))
    return int(re.sub(r'\s', '', match[0])) if match else None


def photos(urls):
    result = {}
    for url in urls:
        if isinstance(url, str) and url.startswith('https://'):
            result.setdefault(urlsplit(url)._replace(query='', fragment='').geturl(), url)
    return list(result.values())[:20]


def motorcycle(item):
    offer = first([v for v in item['variants'] if v['available']])
    images = photos(i['src'] for i in item['images'])
    if not offer or len(images) < 5:
        return None
    title = clean(item['title'])
    brand, _, model = title.partition(' ')
    specs = {}
    equipment = []
    for node in tree('<div>' + item['body_html'] + '</div>').xpath('.//p|.//li'):
        line = text(node)
        key, sep, value = line.partition(':')
        if sep and key in ('Année', 'Cylindrée', 'Date de mise en circulation', 'Kilométrage', 'Garantie constructeur', 'Couleur') and value.strip():
            specs[key] = value.strip()
        if line.startswith(('- ', '• ')):
            equipment.append(line[2:])
    return dict(id=f'regional-dario-{item["id"]}', category='motos', title=title, brand=brand, model=model,
                year=number(specs.get('Année')), km=number(specs.get('Kilométrage')), price=float(offer['price']),
                city='Horbourg-Wihr', postalCode='68180', seller='Motos Dario', address='6 impasse de Neuchâtel, 68180 Horbourg-Wihr',
                phone='+33389796465', sellerHref=DARIO + '/collections/occasions',
                source=f'{DARIO}/products/{item["handle"]}', photos=images, specs=specs, equipment=equipment)


def bicycle(item):
    if not item['is_in_stock'] or not any(c['slug'] == 'velos-occasion-strasbourg' for c in item['categories']):
        return None
    images = photos(urljoin(MOULIN, urlsplit(i['src']).path) for i in item['images'])
    if len(images) < 5:
        return None
    title = clean(item['name'])
    specs = {}
    for attr in item['attributes']:
        value = ', '.join(term['name'] for term in attr.get('terms', []))
        if value:
            specs[clean(attr['name'])] = clean(value)
    brand = specs.get('Marque') or next((label for label in ('Gazelle', 'Cube', 'Koga', 'Batavus', 'Kalkhoff')
                                       if re.search(rf'\b{label}\b', title, re.I)), '')
    model = re.split(rf'\b{re.escape(brand)}\b\s*', title, maxsplit=1, flags=re.I)[-1] if brand else title
    prices = item['prices']
    price = int(prices['price']) / 10 ** prices['currency_minor_unit'] if prices['price'] else None
    return dict(id=f'regional-moulin-{item["id"]}', category='velos', title=title, brand=brand, model=model or title,
                year=None, km=None, price=price, city='Strasbourg', postalCode='67000', seller='Le Moulin à Vélos',
                address='Réseau du vendeur · retrait à confirmer', source=item['permalink'],
                sellerHref=MOULIN + '/categorie-produit/velos-occasion-strasbourg/', photos=images, specs=specs, equipment=[])


MOTO_DEALERS = ('https://free-bike68.com', 'https://motos-jost.fr')


def showroom_motos(domain):
    doc = tree(load(domain + '/occasion'))
    links = dict.fromkeys(urljoin(domain, url).split('#', 1)[0] for url in doc.xpath('//a/@href')
                          if re.search(r'/occasion/\d+-', url))
    if not links:
        raise ValueError(f'Catalogue moto introuvable : {domain}')
    return list(links)


def showroom_moto(source):
    doc = tree(load(source))
    payload = first(doc.xpath('//script[@type="application/ld+json" and contains(text(),"Motorcycle")]/text()'))
    if not payload:
        return None
    data = json.loads(payload)
    images = photos(url for url in doc.xpath('//a/@href') if '/nas/commun/annonces/' in url)
    if len(images) < 5:
        return None
    offer = data.get('offers') or {}
    seller = offer.get('offeredBy') or {}
    contact = seller.get('address') or {}
    city = clean(contact.get('addressLocality')).split(',')[0].title()
    postal = clean(contact.get('postalCode'))
    registration = clean(data.get('dateVehicleFirstRegistered'))
    km = number(data.get('mileageFromOdometer'))
    year = number(registration[:4])
    specs = {label: clean(value) for label, value in (
        ('Mise en circulation', registration), ('Couleur', data.get('color')), ('Garantie annoncée', offer.get('warranty')),
        ('Kilométrage', f'{km:,} km'.replace(',', ' ') if km is not None else ''),
    ) if value}
    price = number(offer.get('price'))
    if not price or not city or not seller.get('name'):
        return None
    seller_id = urlsplit(source).hostname.split('.')[0]
    return dict(id=f'regional-{seller_id}-{data["productID"]}', category='motos', title=clean(data['name']),
                brand=clean(data.get('brand')), model=clean(data.get('model')), year=year, km=km, price=price,
                city=city, postalCode=postal, seller=clean(seller['name']),
                address=clean(f'{contact.get("streetAddress") or ""} {postal} {city}'), phone=clean(seller.get('telephone')),
                source=source, sellerHref=clean(seller.get('url')) or source, photos=images, specs=specs, equipment=[])


def cards(category):
    path, max_pages = PAGES[category]
    result = {}
    for page in range(1, max_pages + 1):
        doc = tree(load(EUROPE + path + (f'?p={page}' if page > 1 else '')))
        found = doc.xpath('//*[@id="listingVehicles"]/*[@data-vehicule and @data-href]')
        if page == 1 and not found:
            raise ValueError(f'Catalogue vide ou structure modifiée : {category}')
        for card in found:
            count = number(' '.join(card.xpath('.//*[contains(@class,"picture-count")]/text()')))
            title = first(card.xpath('.//h2[contains(@class,"card-title")]'))
            if title is None or not count or count < 5:
                continue
            if category == 'utilitaires' and re.search(r'camping.car|combi / van', text(title), re.I):
                continue
            result[card.get('data-vehicule')] = (category, card)
        if not doc.xpath(f'//a[contains(@href,"{path}?p={page + 1}")]'):
            break
    return list(result.values())


def commercial(entry):
    category, card = entry
    stock_id = card.get('data-vehicule')
    source = urljoin(EUROPE, card.get('data-href'))
    doc = tree(load(source))
    data = None
    for payload in doc.xpath('//script[@type="application/ld+json"]/text()'):
        try:
            candidate = json.loads(payload)
        except json.JSONDecodeError:
            continue
        if isinstance(candidate, dict) and candidate.get('@type') == 'Vehicle' and str(candidate.get('sku')) == stock_id:
            data = candidate
            break
    if not data:
        return None
    offer = data.get('offers') or {}
    seller = offer.get('seller') or {}
    if not seller.get('name') or not str(offer.get('availability')).endswith('/InStock'):
        return None
    raw_images = data.get('image') or []
    images = photos([*doc.xpath('//*[@data-fancybox="gallery"]/@data-src'), *(raw_images if isinstance(raw_images, list) else [raw_images])])
    if len(images) < 5:
        return None
    postal = seller.get('address') or {}
    code = clean(postal.get('postalCode'))
    department = 'Haut-Rhin' if code.startswith('68') else 'Bas-Rhin' if code.startswith('67') else ''
    location = clean(postal.get('addressLocality')) or department
    if not location:
        return None
    address = clean(f'{postal.get("streetAddress") or ""} {code} {location}')
    metas = [text(x) for x in card.xpath('.//*[contains(@class,"metas-row-2")]/span')]
    year = first([int(value) for value in metas if re.fullmatch(r'(19|20)\d{2}', value)])
    km = number((data.get('mileageFromOdometer') or {}).get('value'))
    specs = {}
    if km is not None:
        specs['Kilométrage'] = f'{km:,} km'.replace(',', ' ')
    if weight := (data.get('weightTotal') or {}).get('value'):
        specs['Poids total'] = f'{weight} t'
    if transmission := data.get('vehicleTransmission'):
        specs['Boîte de vitesses'] = clean(transmission)
    if power := ((data.get('vehicleEngine') or {}).get('enginePower') or {}).get('value'):
        specs['Puissance'] = f'{power} ch'
    if color := data.get('color'):
        specs['Couleur'] = clean(color)
    if year:
        specs['Année'] = str(year)
    price_src = text(first(card.xpath('.//*[contains(@class,"meta-price") and not(contains(@class,"meta-price-suffix"))]'))) if card.xpath('.//*[contains(@class,"meta-price")]') else ''
    price = number(offer.get('price'))
    if price and re.search(r'\bHT\b', price_src):
        specs['Prix affiché par le vendeur'] = f'{price:,} € HT'.replace(',', ' ')
        price = None
    name = clean(data.get('name'))
    return dict(id=f'regional-viamobilis-{stock_id}', category=category, title=name,
                brand=clean((data.get('brand') or {}).get('name')), model=clean(data.get('model')) or name,
                year=year, km=km, price=price or None, city=location, postalCode=code, seller=clean(seller['name']),
                address=address, phone=clean(seller.get('telephone')), source=source, sellerHref=clean(seller.get('url')) or source, photos=images, specs=specs,
                equipment=[item for item in metas if item in ('Grue', 'Hayon', 'Bâché', 'Climatisation')])


def reachable_image(url):
    try:
        request = Request(url, method='HEAD', headers={'User-Agent': 'Mozilla/5.0'})
        with urlopen(request, timeout=12) as result:
            return result.headers.get_content_type().startswith('image/')
    except OSError:
        return False


def main():
    with ThreadPoolExecutor(max_workers=16) as pool:
        moto_future = pool.submit(load, DARIO + '/collections/occasions/products.json?limit=250')
        bike_future = pool.submit(load, MOULIN + '/wp-json/wc/store/v1/products?per_page=100')
        cards_futures = [pool.submit(cards, category) for category in PAGES]
        moto_dealers = [pool.submit(showroom_motos, domain) for domain in MOTO_DEALERS]
        motos = [motorcycle(item) for item in json.loads(moto_future.result())['products']]
        velos = [bicycle(item) for item in json.loads(bike_future.result())]
        candidates = [entry for future in cards_futures for entry in future.result()]
        dealer_motos = [url for future in moto_dealers for url in future.result()]
        commercial_futures = [pool.submit(commercial, candidate) for candidate in candidates]
        dealer_futures = [pool.submit(showroom_moto, url) for url in dealer_motos]
        listings = [item for item in [*motos, *velos, *(future.result() for future in commercial_futures + dealer_futures)] if item]
    print(f"{len(listings)} véhicules à vérifier", flush=True)
    urls = list(dict.fromkeys(url for listing in listings for url in listing['photos'][:8]))
    with ThreadPoolExecutor(max_workers=28) as pool:
        live = set(url for url, okay in zip(urls, pool.map(reachable_image, urls)) if okay)
    records = {}
    for item in listings:
        item['photos'] = [url for url in item['photos'] if url in live]
        if len(item['photos']) >= 5:
            records[item['id']] = item
    counts = {category: sum(item['category'] == category for item in records.values()) for category in ('motos', 'utilitaires', 'camions', 'velos')}
    if not all(counts.values()):
        raise ValueError(f'Lot arrêté, catégorie sans galerie complète : {counts}')
    output = ROOT / 'app/lib/regionalVehicles.json'
    data = {'checkedOn': datetime.now(ZoneInfo('Europe/Paris')).date().isoformat(), 'vehicles': list(records.values())}
    with NamedTemporaryFile('w', encoding='utf-8', dir=output.parent, delete=False) as handle:
        json.dump(data, handle, ensure_ascii=False, indent=2)
        handle.write('\n')
    Path(handle.name).replace(output)
    print(counts, flush=True)


if __name__ == '__main__':
    main()
