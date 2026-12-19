const asset="/immobilier/estimez-votre-bien.webp.png";
export default function ImmoEstimateBanner({expanded=false}:{expanded?:boolean}={}){
 return <div className={"tim-estimate-banner-image"+(expanded?" tim-estimate-banner-expanded":"")} role="img" aria-label="Estimez votre bien immobilier. Estimez mon bien gratuitement. Maison, appartement, loft, duplex, triplex. Estimation rapide et personnalisée, basée sur les prix de votre secteur et vos critères.">
  <style>{`
   .tim-estimate-banner-image{width:100%;overflow:hidden;container-type:inline-size}
   .tim-estimate-banner-image .tim-estimate-banner-panorama{display:grid;grid-template-columns:47.5% 52.5%;align-items:stretch}
   .tim-estimate-banner-image .tim-estimate-banner-photos,.tim-estimate-banner-image .tim-estimate-banner-details{position:relative;overflow:hidden}
   .tim-estimate-banner-image .tim-estimate-banner-photos{aspect-ratio:1672/494}
   .tim-estimate-banner-image .tim-estimate-banner-details{aspect-ratio:1672/447}
   .tim-estimate-banner-image .tim-estimate-banner-panorama img{position:absolute;display:block;width:100%;max-width:none;height:auto;left:0}
   .tim-estimate-banner-image .tim-estimate-banner-photos img{top:0}
   .tim-estimate-banner-image .tim-estimate-banner-details img{bottom:0}
   .tim-estimate-banner-image .tim-estimate-banner-mobile{display:none;position:relative;width:100%;height:auto}\n   .tim-estimate-banner-image .tim-estimate-banner-mobile img{display:block;width:100%;height:auto}\n   .tim-estimate-banner-image .tim-estimate-free-cta{position:absolute;z-index:2;left:50%;transform:translateX(-50%);top:61%;height:25%;width:61%;box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:.45em;background:#ffdb00;border:1px solid #ffdb00;border-radius:999px;box-shadow:0 2px 3px #0005;color:#09285a;font:800 clamp(12px,1.7cqw,28px)/1 Arial,Helvetica,sans-serif;white-space:nowrap}\n   .tim-estimate-banner-mobile .tim-estimate-free-cta{top:81.4%;height:12%;width:65%;font-size:clamp(10px,3.2cqw,30px)}
   .tim-estimate-banner-expanded .tim-estimate-banner-panorama{display:none}
   .tim-estimate-banner-expanded .tim-estimate-banner-mobile{display:block;width:100%;height:auto;max-height:none}
   @container (max-width:740px){.tim-estimate-banner-image .tim-estimate-banner-panorama{display:none}.tim-estimate-banner-image .tim-estimate-banner-mobile{display:block}}
  `}</style>
  <div className="tim-estimate-banner-panorama" aria-hidden="true">
   <div className="tim-estimate-banner-photos"><img src={asset} alt=""/></div>
   <div className="tim-estimate-banner-details"><img src={asset} alt=""/><span className="tim-estimate-free-cta">Estimez mon bien gratuitement <span aria-hidden="true">›</span></span></div>
  </div>
  <div className="tim-estimate-banner-mobile" aria-hidden="true"><img src={asset} alt=""/><span className="tim-estimate-free-cta">Estimez mon bien gratuitement <span aria-hidden="true">›</span></span></div>
 </div>;
}
