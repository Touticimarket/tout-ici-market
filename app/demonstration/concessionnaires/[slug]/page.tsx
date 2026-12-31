import type {Metadata} from "next";
import {notFound} from "next/navigation";
import AutoShowroom from "../../../components/AutoShowroom";
import {showrooms} from "../../../lib/showrooms";
import {autoSpecimens} from "../../../lib/autoSpecimens";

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
    return <AutoShowroom showroom={showroom} branch={{shop:branch.shop,city:branch.city}}/>;
  }
  return <AutoShowroom showroom={showroom}/>;
}
