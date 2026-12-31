const advantages=["Annonces sécurisées","Dépôt rapide et gratuit*","Près de chez vous","Particuliers & Professionnels","Un large choix d’annonces"];
export default function SiteBenefits(){
 return <div className="tim-home-benefits tim-global-benefits" role="group" aria-label="Les avantages de Tout Ici Annonces"><style>{`
 .tim-home-benefits{display:flex;align-items:center;justify-content:space-between;box-sizing:border-box;gap:8px;padding:6px 4px;margin:4px 0 10px;background:white;color:#09285a;width:100%;max-width:100%}
 .tim-home-benefits>div{display:flex;align-items:center;justify-content:center;min-width:0;text-align:center;flex:1;font-family:Arial,Helvetica,sans-serif;font-size:clamp(13px,1.18vw,19px);line-height:1.2}
 .tim-home-benefits>div+div{border-left:1px solid #09285a}
 html body .tim-global-benefits{width:calc(100% - 32px);max-width:1200px;margin:0 auto 0}
 @media(max-width:900px){.tim-home-benefits{flex-wrap:wrap}.tim-home-benefits>div{flex:1 1 28%;font-size:13px;border:0!important}}
 @media(min-width:1051px){html body .tim-global-benefits{max-width:1564px}}
 @media(max-width:760px){html body .tim-global-benefits{width:calc(100% - 16px)}}
 @media(max-width:560px){.tim-home-benefits>div{flex:1 1 45%}}
 @media(min-width:1000px){
  html body .tim-global-benefits.tim-home-benefits{display:grid!important;grid-template-columns:326fr 332fr 265fr 358fr 311fr;align-items:center;aspect-ratio:1592/58;padding:0!important;gap:0!important}
  html body .tim-global-benefits.tim-home-benefits>div{padding:0 6px;min-height:55%;font-size:clamp(13px,1.25vw,19px);white-space:nowrap;line-height:1.2}
  html body:has(.tim-home) .tim-global-benefits{width:calc(min(100%,1600px) - 2 * clamp(8px,1.5vw,24px));max-width:none}
 }

 @layer timResponsiveTypography {
  @media(max-width:599px), (max-width:950px) and (max-height:500px) and (hover:none) and (pointer:coarse){
   html body .tim-global-benefits.tim-home-benefits,html body .tim-mobile-home-benefits{display:none!important}
  }
 }
 `}</style>{advantages.map(label=><div key={label}><strong>{label}</strong></div>)}</div>
}
