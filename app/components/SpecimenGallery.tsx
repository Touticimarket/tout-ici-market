"use client";

import {useState} from "react";
import {specimenViews, specimenVisual} from "../lib/specimenVisuals";

export function SpecimenVisual({src, index = 0, title}: {src: string; index?: number; title?: string}) {
  return <div className="specimen-visual"
    role={title ? "img" : undefined}
    aria-label={title ? `${title}, ${specimenViews[index].toLowerCase()}, illustration` : undefined}
    aria-hidden={title ? undefined : true}
    style={{
      aspectRatio: "4 / 3",
      backgroundImage: `url("${src}")`,
      backgroundSize: "300% 200%",
      backgroundPosition: `${index % 3 * 50}% ${index < 3 ? 0 : 100}%`,
      backgroundColor: "#edf4fc",
    }}/>;
}

export default function SpecimenGallery({id, title}: {id: string; title: string}) {
  const [selected, setSelected] = useState(0);
  const src = specimenVisual(id);
  if (!src) return <p>Photographie exacte disponible auprès du vendeur ou sur le catalogue d’origine lorsqu’elle y figure.</p>;

  return <figure style={{margin: 0}}>
    <SpecimenVisual src={src} index={selected} title={title}/>
    <figcaption style={{padding: "8px 0", color: "#3d5573"}} aria-live="polite">
      {specimenViews[selected]} · {selected + 1} / {specimenViews.length} · Illustration du modèle
    </figcaption>
    <div role="group" aria-label="Choisir une vue" style={{display:"grid",gridTemplateColumns:"repeat(5,minmax(0,1fr))",gap:6}}>
      {specimenViews.map((label, index) => <button key={label} type="button" aria-label={label}
        aria-pressed={selected === index} onClick={() => setSelected(index)}
        style={{minWidth:0,minHeight:44,padding:2,cursor:"pointer",background:"white",borderRadius:6,border:selected === index ? "3px solid #9a7300" : "1px solid #c6d6e8"}}>
        <SpecimenVisual src={src} index={index}/>
      </button>)}
    </div>
    <p style={{fontSize:14}}>Visuels générés à titre illustratif. Les photos de l’exemplaire se vérifient auprès du vendeur.</p>
  </figure>;
}
