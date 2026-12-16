import type {Metadata} from "next";
import {notFound} from "next/navigation";
import AutoShowroom from "../../../components/AutoShowroom";
import {showrooms, showroomIndexHref} from "../../../lib/showrooms";
import {autoSpecimens} from "../../../lib/autoSpecimens";
import SpecimenStock from "../../../components/SpecimenStock";
import {autoShowroomStyles} from "../../../components/autoShowroomStyles";

export function generateStaticParams() {
  return showrooms.map(({slug}) => ({slug}));
}

export async function generateMetadata({params}: {params: Promise<{slug: string}>}): Promise<Metadata> {
  const {slug} = await params;
  const showroom = showrooms.find(item => item.slug === slug);
  return {title: showroom?.title ?? "Vitrine automobile", robots: {index: false, follow: false}};
}

export default async function Page({params,searchParams}: {params: Promise<{slug: string}>;searchParams: Promise<{concession?:string;ville?:string}>}) {
  const {slug} = await params;
  const showroom = showrooms.find(item => item.slug === slug);
  if (!showroom) notFound();
  const query=await searchParams;
  if(query.concession||query.ville){
    const branch=autoSpecimens.find(r=>r.g===showroom.group&&r.shop===query.concession&&r.city===query.ville);
    if(!branch) notFound();
    return <main className="auto-showroom-page"><style>{autoShowroomStyles}</style><nav className="auto-showroom-nav"><a href={showroomIndexHref}>← Annuaire des concessionnaires et garages</a></nav><header style={{background:"#082653",color:"white",padding:"clamp(20px,4vw,48px)",borderRadius:16,borderBottom:"5px solid #ffcf06"}}><h1>{branch.shop}</h1><p style={{fontSize:22,fontWeight:750}}>{branch.city} · {branch.g}</p><p>Photographie de l’établissement non vérifiée.</p><a className="auto-showroom-primary" href="#vehicules">Voir les véhicules ↓</a></header><SpecimenStock group={branch.g} dealership={branch.shop} branchCity={branch.city}/></main>;
  }
  return <AutoShowroom showroom={showroom}/>;
}
