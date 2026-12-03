import type {Metadata} from "next";
import ProfessionalDirectory from "../components/ProfessionalDirectory";
export const metadata:Metadata={title:"Annuaire des professionnels | TOUT ICI ANNONCES",description:"Retrouvez les professionnels et leurs vitrines par rubrique, catégorie et localisation."};
export default function Page(){return <ProfessionalDirectory/>}
