import type {Metadata} from "next";
import {notFound} from "next/navigation";
import PremiumAutoAnnonce from "../../../../components/PremiumAutoAnnonce";
import PhotoCredits from "../../../../components/PhotoCredits";
import {specimenPhotos} from "../../../../lib/specimenPhotos";
import SpecimenStock from "../../../../components/SpecimenStock";
import {autoSpecimens, specimenGroupHref, specimenGroups} from "../../../../lib/autoSpecimens";
import {colmarAddress, colmarPhone, colmarShowroomHref} from "../../../../lib/colmarStock";
import {colmarDetail} from "../../../../lib/colmarDetails";
import {showrooms,showroomDetails} from "../../../../lib/showrooms";
import {dealerMatch} from "../../../../lib/dealerMatches";

export const metadata: Metadata = {
  title: "Fiche automobile de démonstration | TOUT ICI ANNONCES",
  robots: {index: false, follow: false},
};

const labels: Record<string, string> = {
  "Energie": "Énergie",
  "Boite": "Boîte de vitesses",
  "Emission de CO2": "Émissions de CO₂",
  "Localisation": "Localisation",
};

export default async function Page({params}: {params: Promise<{id: string}>}) {
  const {id} = await params;
  const record = autoSpecimens.find(vehicle => vehicle.id === id);
  if (!record) notFound();

  const colmar = colmarDetail(id);
  const source = colmar ?? dealerMatch(id);
  const gallery = specimenPhotos(id);
  const photos = gallery.photos;
  const group = specimenGroups.find(item => item.name === record.g);
  const showroomSlug = colmar ? "seat-skoda-cupra-colmar" : group?.slug;
  const showroomDefinition=showrooms.find(item=>item.slug===showroomSlug);
  const contact=showroomDefinition?showroomDetails(showroomDefinition).contact:null;
  const matchingContact=colmar||contact?.name===record.shop?contact:null;
  const primary: [string, string][] = [
    ["Année", record.annee?.toString() ?? "Non renseignée"],
    ["Kilométrage", record.kilometrage == null ? "Non renseigné" : record.kilometrage.toLocaleString("fr-FR") + " km"],
    ["Énergie", record.carburant ?? "Non renseignée"],
    ["Boîte de vitesses", record.boite ?? "Non renseignée"],
  ];
  const details = new Map<string, string>([
    ["Marque", record.marque],
    ["Modèle", record.modele],
    ["Finition", record.finition || "Non renseignée"],
    ...primary,
  ]);
  for (const [label, value] of Object.entries(source?.specs ?? {})) {
    const key = labels[label] ?? label;
    if (!details.has(key) || details.get(key)?.startsWith("Non renseigné")) details.set(key, value);
  }

  return <>
    <PremiumAutoAnnonce
      key={id}
      id={id} ownerId="" title={record.title} price={record.price}
      location={record.city} photos={photos} photoCredit={gallery.specimen?"Photos spécimens du même modèle. La couleur, la finition et les équipements peuvent varier.":undefined} category={{slug: "voitures", title: "Voitures"}}
      primary={primary} details={[...details]}
      options={source?.equipment ?? []}
      description={`${record.title} · ${record.shop}, ${record.city}.${record.details ? "\n" + record.details : ""}\nFiche de démonstration. Prix relevé et disponibilité à vérifier auprès du vendeur.`}
      videoUrl={null} history={colmar?.warranty ? [["Garantie annoncée", colmar.warranty]] : []}
      sellerType="Professionnel" createdAt={null} reference={source?.specs["Référence"] ?? null}
      battery={[]} tax={{confirmed: false, rate: null, recuperable: null}}
      catalogue={{
        name: record.shop,
        group: record.g,
        address: colmar ? colmarAddress : matchingContact?.address??record.city,
        phone: colmar ? colmarPhone : matchingContact?.phone??null,
        hours: matchingContact?.hours,
        officialWebsite: matchingContact?.source,
        groupHref: specimenGroupHref(record.g),
        showroom: showroomSlug ? `/vitrines-auto/${showroomSlug}.webp` : null,
        showroomHref: colmar ? colmarShowroomHref : specimenGroupHref(record.g),
        sourceHref: source?.source ?? record.url,
        sourceLabel: source ? "Voir l’annonce chez le vendeur" : "Voir le catalogue du vendeur",
      }}
    />
    <div style={{maxWidth: 1200, margin: "0 auto", padding: "0 16px"}}>
      <PhotoCredits credits={gallery.credits}/>
      <SpecimenStock group={record.g} exclude={id} dealership={colmar ? record.shop : undefined} compact/>
    </div>
  </>;
}
