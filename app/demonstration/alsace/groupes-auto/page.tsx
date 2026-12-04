import type {Metadata} from "next";
import GroupesAuto from "./GroupesAuto";
export const metadata:Metadata={title:"Spécimens automobiles Alsace",robots:{index:false,follow:false}};
export default function Page(){return <GroupesAuto/>}