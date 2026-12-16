import type {Metadata} from "next";
import {notFound} from "next/navigation";
import VehicleCover from "../../../../components/VehicleCover";
import PremiumAutoAnnonce from "../../../../components/PremiumAutoAnnonce";
import {regionalCategories, regionalCheckedOn, regionalVehicleHref, regionalVehicles} from "../../../../lib/regionalVehicles";

export const metadata: Metadata = {
  title: "Véhicule professionnel dans l’Est | TOUT ICI ANNONCES",
  robots: {index: false, follow: false},
};

export function generateStaticParams() {
  return regionalVehicles.map(({id}) => ({id}));
}

export default async function Page({params}: {params: Promise<{id: string}>}) {
  const {id} = await params;
  const vehicle = regionalVehicles.find(record => record.id === id);
  if (!vehicle) notFound();
  const otherVehicles = regionalVehicles.filter(item => item.id !== id && item.seller === vehicle.seller && item.sellerHref === vehicle.sellerHref).slice(0,6);
  const details = new Map<string,string>([["Marque",vehicle.brand],["Modèle",vehicle.model],...Object.entries(vehicle.specs)]);
  if(vehicle.year!=null)details.set("Année",String(vehicle.year));
  if(vehicle.km!=null)details.set("Kilométrage",vehicle.km.toLocaleString("fr-FR")+" km");
  if(vehicle.price!=null)details.set("Prix",vehicle.price.toLocaleString("fr-FR")+" €");
  const primary = ["Kilométrage","Année","Énergie","Boîte de vitesses","Puissance","Cylindrée","Marque","Modèle"].flatMap(label=>details.has(label)?[[label,details.get(label)!] as [string,string]]:[]).slice(0,8);
  const description=[vehicle.title, [vehicle.year!=null?"Année : "+vehicle.year:null,vehicle.km!=null?"Kilométrage : "+vehicle.km.toLocaleString("fr-FR")+" km":null].filter(Boolean).join(" · "),...Object.entries(vehicle.specs).filter(([k])=>k!=="Relevé vendeur").map(([k,v])=>k+" : "+v),vehicle.equipment.length?"Équipements renseignés : "+vehicle.equipment.join(", "):"", "Professionnel : "+vehicle.seller+" — "+vehicle.city].filter(Boolean).join("\n");
  return <>
    {vehicle.specs["Prix affiché par le vendeur"] && <p style={{maxWidth: 1200, margin: "10px auto", padding: "0 16px"}}>
      Prix communiqué par le vendeur · <strong>{vehicle.specs["Prix affiché par le vendeur"]}</strong>
    </p>}
    <PremiumAutoAnnonce key={vehicle.id} id={vehicle.id} ownerId="" title={vehicle.title}
      price={vehicle.price} location={[vehicle.postalCode,vehicle.city].filter(Boolean).join(" ")} photos={vehicle.photos}
      category={{slug: vehicle.category, title: regionalCategories[vehicle.category]}}
      primary={primary} details={[...details]} options={vehicle.equipment}
      description={description}
      photoCredit="Photos issues de l’annonce du vendeur."
      videoUrl={null} history={[]} sellerType="Professionnel" createdAt={null} reference={null}
      battery={[]} tax={{confirmed: false, rate: null, recuperable: null}}
      catalogue={{name: vehicle.seller, group: vehicle.seller, address: vehicle.address, phone: vehicle.phone || null,
        showroom: null, showroomHref: "/automobile/"+vehicle.category, sourceHref: vehicle.source, sourceLabel: "Voir l’annonce chez le vendeur"}}/>
    {otherVehicles.length>0&&<section style={{maxWidth:1200,margin:"24px auto",padding:"0 16px"}}>
      <h2>Autres véhicules de {vehicle.seller}</h2>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,240px),1fr))",gap:16}}>
        {otherVehicles.map(item=><a key={item.id} href={regionalVehicleHref(item.id)} style={{display:"grid",gap:8,color:"#09285a"}}>
          <VehicleCover photos={item.photos} title={item.title} style={{width:"100%",aspectRatio:"4 / 3",objectFit:"contain"}} fallback={<span>Photo non disponible</span>}/>
          <strong>{item.title}</strong>
        </a>)}
      </div>
    </section>}
  </>;
}
