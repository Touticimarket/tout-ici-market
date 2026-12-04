import type {Metadata} from "next";
import ImmoPublicDossier from "../../components/ImmoPublicDossier";
export const metadata:Metadata={title:"Dossier immobilier gratuit | TOUT ICI ANNONCES",description:"Risques, urbanisme, données communales et services publics pour votre projet immobilier."};
export default function Page(){return <main style={{maxWidth:1200,margin:"0 auto"}}><p><a href="/immobilier">← Retour à l’immobilier</a></p><ImmoPublicDossier/></main>}
