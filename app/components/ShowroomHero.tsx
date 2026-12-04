import type {ReactNode} from "react";

const photoLabels: Record<string, string> = {
  "passion-automobiles": "La concession Passion Occasions à Sausheim",
  "seat-skoda-cupra-colmar": "La concession SEAT, Škoda et CUPRA à Horbourg-Wihr",
  "grand-est-automobiles": "La concession Volkswagen Strasbourg Nord à Bischheim",
  "hess-automobile": "La concession Hyundai HESS Automobile à Mulhouse",
  "espace-3000": "La concession Volkswagen Espace 3000 à Colmar",
  "theobald": "La concession Hyundai Théobald à Nancy",
  "kroely": "La concession Mercedes-Benz Kroely à Metz",
};

export default function ShowroomHero({slug, title, caption, children}: {
  slug: string;
  title: string;
  caption: string;
  children: ReactNode;
}) {
  return <header className="tim-showroom-hero">
    <img src={`/vitrines-auto/${slug}.webp`} alt={photoLabels[slug]??title} fetchPriority="high"/>
    <div className="tim-showroom-hero-copy">
      <p className="tim-showroom-hero-caption">{caption}</p>
      <h1>{title}</h1>
      {children}
    </div>
    <style>{`
      .tim-showroom-hero{position:relative;isolation:isolate;display:flex;align-items:end;overflow:hidden;min-height:clamp(340px,37vw,510px);margin-top:14px;border-radius:16px;background:#1f292a;color:#fff}
      .tim-showroom-hero>img,.tim-showroom-hero:after{position:absolute;inset:0;width:100%;height:100%}
      .tim-showroom-hero>img{object-fit:cover;object-position:50% 55%;z-index:-2}
      .tim-showroom-hero:after{content:"";z-index:-1;background:linear-gradient(0deg,#101919f2 0%,#1019197a 46%,transparent 86%)}
      .tim-showroom-hero-copy{padding:clamp(23px,4vw,54px);max-width:920px}
      .tim-showroom-hero-caption{margin:0 0 7px;font-size:.95rem;font-weight:750;color:#ffe36a}
      .tim-showroom-hero h1{font-size:clamp(2rem,4.2vw,4.25rem);line-height:1.04;letter-spacing:-.045em;margin:0 0 10px}
      .tim-showroom-hero p:last-child{margin-bottom:0}
      @media(max-width:600px){.tim-showroom-hero{min-height:365px}.tim-showroom-hero>img{object-position:center}.tim-showroom-hero:after{background:linear-gradient(0deg,#101919f5, #10191975 60%,transparent)}}
    `}</style>
  </header>;
}
