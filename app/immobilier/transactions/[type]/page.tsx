import {notFound} from "next/navigation";
import ImmobilierPageContent from "../../ImmobilierPageContent";
import {transactionRoutes} from "../../transactionRoutes";
export function generateStaticParams(){return transactionRoutes.map(t=>({type:t.slug}))}
export default async function Page({params}:{params:Promise<{type:string}>}){const {type}=await params;const item=transactionRoutes.find(t=>t.slug===type);if(!item)notFound();return <ImmobilierPageContent key={item.slug} initialTransaction={item.value}/>}
