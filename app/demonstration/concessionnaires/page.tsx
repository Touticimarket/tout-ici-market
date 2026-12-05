import type {Metadata} from "next";
import {showroomDetails, showroomIndexHref, showrooms} from "../../lib/showrooms";
import {autoShowroomStyles} from "../../components/autoShowroomStyles";

export const metadata: Metadata = {title: "Vitrines automobiles", robots: {index: false, follow: false}};

export default function Page() {
  return <main className="auto-showroom-page">
    <style>{autoShowroomStyles}</style>
    <nav className="auto-showroom-nav" aria-label="Navigation automobile"><a href="/automobile/voitures">← Voir toutes les voitures</a></nav>
    <h1>Vitrines automobiles</h1>
    <p className="auto-showroom-sample">Vitrines de démonstration. Consultez les véhicules et les coordonnées de chaque concession.</p>
    <div className="auto-showroom-directory">
      {showrooms.map(showroom => {
        const {contact, records} = showroomDetails(showroom);
        return <a className="auto-showroom-directory-card" href={`${showroomIndexHref}/${showroom.slug}`} key={showroom.slug}>
          <img src={`/vitrines-auto/${showroom.slug}.webp`} alt={`Concession ${contact.name}`} loading="lazy" width={600} height={300}/>
          <div>
            <h2>{showroom.title}</h2>
            <p>{records.length} véhicules référencés <span aria-hidden="true">→</span></p>
          </div>
        </a>;
      })}
    </div>
  </main>;
}
