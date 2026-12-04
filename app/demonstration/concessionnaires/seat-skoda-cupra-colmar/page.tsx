import type {Metadata} from "next";
import SpecimenStock from "../../../components/SpecimenStock";
import ShowroomHero from "../../../components/ShowroomHero";
import {colmarAddress, colmarPhone, colmarSource, colmarStock} from "../../../lib/colmarStock";

export const metadata: Metadata = {
  title:"SEAT, Škoda et CUPRA Colmar | TOUT ICI ANNONCES",
  robots:{index:false,follow:false},
};

export default function Page() {
  const count = colmarStock.length;
  return <main style={{maxWidth:1400,margin:"auto",padding:16,color:"#082b60",font:"16px/1.5 Arial,sans-serif"}}>
    <a href="/demonstration/concessionnaires/passion-automobiles">Vitrine Passion Automobiles</a>
    <ShowroomHero slug="seat-skoda-cupra-colmar" title="SEAT, Škoda et CUPRA Colmar" caption="Passion Automobiles · Horbourg-Wihr">
      <p style={{marginBottom:8}}>{colmarAddress} · <a href={`tel:${colmarPhone}`} style={{color:"inherit"}}>03 89 21 99 70</a></p>
      <p>{count} annonces d’occasion relevées auprès de la concession</p>
      <a href="#vehicules" style={{display:"inline-block",background:"#ffcf06",color:"#082b60",padding:"10px 14px",borderRadius:8,fontWeight:800}}>Voir les véhicules</a>
    </ShowroomHero>
    <section style={{background:"white",border:"1px solid #d5e0ec",borderRadius:12,padding:18,marginTop:18}}>
      <h2>Venir à la concession</h2>
      <p>Lundi au vendredi, 8h–12h et 14h–19h. Samedi, 9h–12h et 14h–18h.</p>
      <p><a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(colmarAddress)}`}>Itinéraire</a> · <a href={colmarSource}>Catalogue officiel et disponibilités</a></p>
    </section>
    <SpecimenStock group="Passion Automobiles" dealership="SEAT / Škoda / CUPRA Colmar"/>
    <p>Les prix, caractéristiques et photos proviennent du catalogue du concessionnaire. Relevé du 4 décembre 2026. Vérifiez le prix et la disponibilité sur l’annonce source.</p>
  </main>;
}
