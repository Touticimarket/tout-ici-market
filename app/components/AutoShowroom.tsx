import SpecimenStock from "./SpecimenStock";
import ShowroomHero from "./ShowroomHero";
import {colmarShowroomHref} from "../lib/colmarStock";
import {showroomDetails, showroomIndexHref, showrooms} from "../lib/showrooms";
import {autoShowroomStyles} from "./autoShowroomStyles";

export default function AutoShowroom({showroom}: {showroom: (typeof showrooms)[number]}) {
  const {contact, records} = showroomDetails(showroom);
  const shops = [...new Map(records.map(record => [`${record.shop}|${record.city}`, record])).values()];
  const showroomPhone = contact.dial ?? contact.phone.replaceAll(" ", "");
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(contact.address)}`;
  const otherShowroom = showroom.dealership
    ? {href: `${showroomIndexHref}/passion-automobiles`, label: "Voir la vitrine Passion Automobiles"}
    : showroom.slug === "passion-automobiles"
      ? {href: colmarShowroomHref, label: "Voir le showroom SEAT, Škoda et CUPRA Colmar"}
      : null;

  return <main className="auto-showroom-page" data-auto-showroom>
    <style>{autoShowroomStyles}</style>
    <nav className="auto-showroom-nav" aria-label="Navigation de la vitrine">
      <a href={showroomIndexHref}>← Annuaire des concessionnaires et garages</a>
      <a href="#coordonnees">Coordonnées</a>
    </nav>
    <ShowroomHero slug={showroom.slug} title={showroom.title} photoLabel={`Concession ${contact.name}`}>
      <p>{contact.name !== showroom.title && `${contact.name} · `}{records.length} {records.length === 1 ? "véhicule référencé" : "véhicules référencés"}</p>
      <a className="auto-showroom-primary" href="#vehicules">Voir les véhicules ↓</a>
    </ShowroomHero>
    <section className="auto-showroom-contact" id="coordonnees" aria-label="Coordonnées de la concession en photo">
      <div>
        <h2>{contact.name}</h2>
        <p>{contact.address}</p>
        {contact.hours && <p className="auto-showroom-hours">Horaires de vente · {contact.hours}</p>}
      </div>
      <div className="auto-showroom-actions">
        <a href={`tel:${showroomPhone}`}>Appeler le {contact.phone}</a>
        <a href={directions}>Itinéraire</a>
        <a href="#vehicules">Voir les véhicules</a>
      </div>
    </section>
    <p className="auto-showroom-sample">Vitrine de démonstration indépendante. Prix et disponibilités à vérifier auprès des vendeurs.</p>
    {otherShowroom && <a className="auto-showroom-related" href={otherShowroom.href}>{otherShowroom.label} →</a>}
    <SpecimenStock group={showroom.group} dealership={showroom.dealership}/>
    {!showroom.dealership && <section className="auto-showroom-network" aria-labelledby="showroom-network">
      <div className="auto-showroom-network-heading">
        <h2 id="showroom-network">Concessions du catalogue</h2>
        <a href="#vehicules">Voir tout le stock du groupe</a>
      </div>
      <ul>
        {shops.map(shop => <li key={`${shop.shop}|${shop.city}`}>
          <strong>{shop.shop}</strong><span>{shop.city}</span><a href={`${showroomIndexHref}/${showroom.slug}?${new URLSearchParams({concession:shop.shop,ville:shop.city})}`}>Voir les véhicules de cette concession</a>
        </li>)}
      </ul>
    </section>}
  </main>;
}
