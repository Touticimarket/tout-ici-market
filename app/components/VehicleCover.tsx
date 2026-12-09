"use client";

import {useState, type CSSProperties, type ReactNode} from "react";

export default function VehicleCover({photos, title, fallback, style, sellerLabel}: {
  photos: readonly string[];
  title: string;
  fallback: ReactNode;
  style?: CSSProperties;
  sellerLabel?: ReactNode;
}) {
  const [unavailable, setUnavailable] = useState<string[]>([]);
  const photo = photos.find(url => typeof url === "string" && url.trim().length > 0 && !unavailable.includes(url));
  if (!photo) return fallback;
  return <>
    {sellerLabel}
    <img key={photo} src={photo} alt={title} loading="lazy" decoding="async" style={style}
      onError={() => setUnavailable(previous => previous.includes(photo) ? previous : [...previous, photo])}/>
  </>;
}
