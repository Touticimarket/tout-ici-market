const asset="/immobilier/estimez-votre-bien.webp.png";
export default function ImmoEstimateBanner({expanded=false}:{expanded?:boolean}={}){
 return <div className={"tim-estimate-banner-image"+(expanded?" tim-estimate-banner-expanded":"")} role="img" aria-label="Estimez votre bien immobilier. Maison, appartement, loft, duplex, triplex. Estimation rapide et personnalisée, basée sur les prix de votre secteur et vos critères.">
  <style>{`
   .tim-estimate-banner-image{width:100%;overflow:hidden;container-type:inline-size}
   .tim-estimate-banner-image .tim-estimate-banner-panorama{display:grid;grid-template-columns:47.5% 52.5%;align-items:stretch}
   .tim-estimate-banner-image .tim-estimate-banner-photos,.tim-estimate-banner-image .tim-estimate-banner-details{position:relative;overflow:hidden}
   .tim-estimate-banner-image .tim-estimate-banner-photos{aspect-ratio:1672/494}
   .tim-estimate-banner-image .tim-estimate-banner-details{aspect-ratio:1672/447}
   .tim-estimate-banner-image .tim-estimate-banner-panorama img{position:absolute;display:block;width:100%;max-width:none;height:auto;left:0}
   .tim-estimate-banner-image .tim-estimate-banner-photos img{top:0}
   .tim-estimate-banner-image .tim-estimate-banner-details img{bottom:0}
   .tim-estimate-banner-image .tim-estimate-banner-mobile{display:none;width:100%;height:auto}
   .tim-estimate-banner-expanded .tim-estimate-banner-panorama{display:none}
   .tim-estimate-banner-expanded .tim-estimate-banner-mobile{display:block;width:100%;height:auto;max-height:none}
   @container (max-width:740px){.tim-estimate-banner-image .tim-estimate-banner-panorama{display:none}.tim-estimate-banner-image .tim-estimate-banner-mobile{display:block}}
  `}</style>
  <div className="tim-estimate-banner-panorama" aria-hidden="true">
   <div className="tim-estimate-banner-photos"><img src={asset} alt=""/></div>
   <div className="tim-estimate-banner-details"><img src={asset} alt=""/></div>
  </div>
  <img className="tim-estimate-banner-mobile" src={asset} alt=""/>
 </div>;
}
