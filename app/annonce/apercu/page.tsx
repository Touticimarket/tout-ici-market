import type {Metadata} from "next";
import {modelPhotoGallery} from "../../lib/specimenPhotos";
import PhotoCredits from "../../components/PhotoCredits";
import PremiumAutoAnnonce from "../../components/PremiumAutoAnnonce";
export const metadata:Metadata={title:"Aperçu fiche automobile premium | TOUT ICI ANNONCES",robots:{index:false,follow:false}};
export default function ApercuAnnonce(){
 const photos=modelPhotoGallery("ix1");
 return <><PremiumAutoAnnonce
  id="apercu" ownerId="" title="BMW iX1 xDrive30 xLine" price={35450} location="DE-56073 Koblenz (Allemagne)"
  photos={["https://img.classistatic.de/api/v1/mo-prod/images/09/095c1f6c-99d8-4d00-9ed1-8a57b775c790?rule=mo-1600",
   ...photos.map(p=>p.src)]}
  photoCredit="Première photo fournie pour cette annonce. Les autres vues sont des photos spécimens de BMW iX1."
  description="Démonstration visuelle de la fiche premium à partir de l’exemple BMW iX1 fourni. Ce véhicule n’est pas proposé à la vente sur notre site. La première photo provient de l’exemple source."
  details={[["Marque","BMW"],["Modèle","iX1"],["Finition","xDrive30 xLine"],["Énergie","Électrique"],["Transmission","4 roues motrices"],["Carrosserie","SUV"],["Couleur","Blanc"]]}
  options={[]} videoUrl={null} category={{slug:"voitures",title:"Voitures"}} primary={[["Marque","BMW"],["Modèle","iX1"],["Finition","xLine"],["Énergie","Électrique"],["Type","SUV"],["Transmission","4 roues motrices"],["Kilométrage","Non renseigné"],["Mise en circulation","Non renseignée"]]}
  history={[]} sellerType="Professionnel" createdAt={null} reference="174765" battery={[]} tax={{confirmed:true,rate:19,recuperable:true}}
  demo={{name:"HANKO Kraftfahrzeughandel GmbH",rating:4.6,reviews:187,years:23,count:209,recommendation:81,conformity:85,address:"Moselring 27-29 · DE-56073 Koblenz",showroom:["https://img.classistatic.de/api/v1/mo-prod/images/26/2698875f-e30d-4407-a57d-1504632bc371?rule=mo-1600","https://img.classistatic.de/api/v1/mo-prod/images/ab/abdf7f79-e192-406a-bf48-a850d67c01c3?rule=mo-1600","https://img.classistatic.de/api/v1/mo-prod/images/f5/f50c8dca-2e1a-4082-ada8-4987975b0cfe?rule=mo-1600"]}}/><PhotoCredits credits={photos}/></>;
}
