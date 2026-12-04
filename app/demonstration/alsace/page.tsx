import type {Metadata} from "next";
import DemoAlsace from "./DemoAlsace";
export const metadata:Metadata={title:"Laboratoire de démonstration Alsace | TOUT ICI ANNONCES",robots:{index:false,follow:false}};
export default function Page(){return <DemoAlsace/>}