import type {Metadata} from "next";
import ProfessionalShowcase from "../../components/ProfessionalShowcase";
export const metadata:Metadata={title:"Aperçu de vitrine professionnelle | TOUT ICI ANNONCES",robots:{index:false,follow:false}};
export default function Page(){return <ProfessionalShowcase demo/>;}
