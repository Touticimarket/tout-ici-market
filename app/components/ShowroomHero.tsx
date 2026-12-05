import type {ReactNode} from "react";

export default function ShowroomHero({slug, title, photoLabel, children}: {
  slug: string;
  title: string;
  photoLabel: string;
  children: ReactNode;
}) {
  return <header className="showroom-hero">
    <img src={`/vitrines-auto/${slug}.webp`} alt={photoLabel} fetchPriority="high" width={1400} height={440}/>
    <div className="showroom-hero-copy">
      <h1>{title}</h1>
      {children}
    </div>
  </header>;
}
