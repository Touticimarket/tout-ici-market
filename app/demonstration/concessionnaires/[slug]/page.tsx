import type {Metadata} from "next";
import {notFound} from "next/navigation";
import AutoShowroom from "../../../components/AutoShowroom";
import {showrooms} from "../../../lib/showrooms";

export function generateStaticParams() {
  return showrooms.map(({slug}) => ({slug}));
}

export async function generateMetadata({params}: {params: Promise<{slug: string}>}): Promise<Metadata> {
  const {slug} = await params;
  const showroom = showrooms.find(item => item.slug === slug);
  return {title: showroom?.title ?? "Vitrine automobile", robots: {index: false, follow: false}};
}

export default async function Page({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params;
  const showroom = showrooms.find(item => item.slug === slug);
  if (!showroom) notFound();
  return <AutoShowroom showroom={showroom}/>;
}
