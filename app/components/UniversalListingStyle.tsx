export default function UniversalListingStyle(){return <style>{`
/* Gabarit commun des fiches annonces : galerie et prix à gauche, identité et vitrine à droite. */
@media screen {
 html:root body :is(.premium-auto-ad .tim-ad-v3,.market-ad .columns,.refdemo .split,.em-private .em-columns).tim-universal-columns {
  display:grid!important;grid-template-columns:minmax(0,3fr) minmax(245px,1fr)!important;gap:18px!important;align-items:start!important;
 }
 html:root body .tim-universal-columns>.tim-universal-primary,html:root body .tim-universal-columns>.tim-universal-side{min-width:0!important;max-width:100%!important}
 html:root body .premium-auto-ad .tim-feature-grid.tim-universal-lead{display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:14px!important}
 html:root body .premium-auto-ad .tim-ad-v3.tim-universal-columns>.tim-dealer-rail{display:block!important;grid-template-columns:none!important;min-width:0}
 html:root body .premium-auto-ad .tim-universal-lead .seller{position:static!important;max-height:none!important;overflow:visible!important}
 html:root body .tim-universal-identity{min-width:0;margin-bottom:15px}
 html:root body .tim-universal-identity .seller-pro{margin:0}
 html:root body .tim-universal-lead .tim-universal-price{background:#fff;border:1px solid #d5e0ec;border-radius:12px;padding:15px;margin:12px 0 16px;min-width:0}
 html:root body .tim-universal-lead .tim-universal-price .price{display:block;color:#083eaa;font-weight:900}
 html:root body .tim-universal-lead .tim-universal-price-actions{display:flex;flex-wrap:wrap;gap:9px;align-items:center;margin-top:12px}
 html:root body .premium-auto-ad .tim-universal-lead .seller-actions{grid-template-columns:repeat(3,minmax(0,1fr))}
 html:root body .premium-auto-ad .tim-universal-lead .seller-actions .seller-print{grid-column:auto}
 html:root body .premium-auto-ad .tim-universal-lead .tim-gallery-stage.has-photo-rail,
 html:root body .tim-market-gallery .mg-stage.mg-has-rail,
 html:root body .em-private .em-stage.em-has-rail{display:grid!important;grid-template-columns:minmax(0,2fr) minmax(0,1fr)!important;gap:8px;aspect-ratio:16/9;min-width:0;overflow:hidden;border-radius:10px}
 html:root body .premium-auto-ad .tim-universal-lead .tim-gallery-stage.has-photo-rail .hero-frame,
 html:root body .tim-market-gallery .mg-stage.mg-has-rail .mg-frame,
 html:root body .em-private .em-stage.em-has-rail .em-photo{width:100%!important;height:100%!important;max-height:none!important;aspect-ratio:auto!important;min-height:0;overflow:hidden;border-radius:9px}
 html:root body .tim-market-gallery .mg-stage.mg-has-rail .mg-frame>img{width:100%!important;height:100%!important;max-height:none!important;aspect-ratio:auto!important;object-fit:contain!important}
 html:root body .premium-auto-ad .tim-universal-lead .tim-photo-rail,
 html:root body .tim-market-gallery .mg-rail,
 html:root body .em-private .em-rail{display:grid!important;grid-template-rows:repeat(2,minmax(0,1fr));gap:8px;min-width:0;min-height:0}
 html:root body :is(.tim-photo-rail,.mg-rail,.em-rail):has(>button:only-child){grid-template-rows:minmax(0,1fr)}
 html:root body :is(.mg-rail,.em-rail)>button{padding:0!important;border:0!important;border-radius:8px!important;overflow:hidden;background:#eef2f6!important;min-height:0;min-width:0;position:relative}
 html:root body :is(.mg-rail,.em-rail)>button>img{display:block;width:100%;height:100%;object-fit:contain!important}
 html:root body .tim-universal-side .tim-seller-other img{display:block;width:100%;aspect-ratio:16/10;object-fit:contain;background:#eef2f6;border-radius:7px}
 html:root body .tim-universal-side .tim-seller-other a{display:block;text-decoration:none;color:#082b60;border:1px solid #d5e0ec;border-radius:8px;margin:10px 0;padding:8px;overflow-wrap:anywhere}
 html:root body .tim-universal-side .tim-seller-other a strong{display:block;margin:6px 0}
 @media(max-width:999px){
  html:root body :is(.premium-auto-ad .tim-ad-v3,.market-ad .columns,.refdemo .split,.em-private .em-columns).tim-universal-columns{grid-template-columns:minmax(0,1fr)!important;gap:12px!important}
  html:root body .tim-universal-columns>.tim-universal-primary,html:root body .tim-universal-columns>.tim-universal-side{display:contents!important}
  html:root body .tim-universal-columns .tim-universal-lead{order:-3}
  html:root body .tim-universal-columns .tim-universal-identity{order:-2}
  html:root body .premium-auto-ad .tim-ad-v3.tim-universal-columns>.tim-dealer-rail.tim-universal-side{display:contents!important}
  html:root body .tim-universal-columns :is(.dealer-overview,.tim-seller-other){order:-1}
 }
 @media(max-width:760px){
  html:root body .premium-auto-ad .tim-universal-lead .tim-gallery-stage.has-photo-rail,
  html:root body .tim-market-gallery .mg-stage.mg-has-rail,
  html:root body .em-private .em-stage.em-has-rail{grid-template-columns:minmax(0,1fr)!important;aspect-ratio:auto!important;overflow:visible}
  html:root body .premium-auto-ad .tim-universal-lead .tim-gallery-stage.has-photo-rail .hero-frame,
  html:root body .tim-market-gallery .mg-stage.mg-has-rail .mg-frame,
  html:root body .em-private .em-stage.em-has-rail .em-photo{height:auto!important;aspect-ratio:4/3!important}
  html:root body .premium-auto-ad .tim-universal-lead .tim-photo-rail,
  html:root body .tim-market-gallery .mg-rail,
  html:root body .em-private .em-rail{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:none;grid-auto-rows:auto}
  html:root body :is(.tim-photo-rail,.mg-rail,.em-rail)>button{aspect-ratio:4/3}
  html:root body .premium-auto-ad .tim-universal-lead .seller-actions{grid-template-columns:repeat(2,minmax(0,1fr))}
  html:root body .premium-auto-ad .tim-universal-lead .seller-actions .seller-print{grid-column:1/-1}
 }
}
@media(max-width:999px){html:root body :is(.premium-auto-ad,.market-ad,.refdemo) .tim-universal-identity :is(p,small,a,button){font-size:14px!important;line-height:1.45!important}html:root body :is(.premium-auto-ad,.market-ad,.refdemo) .tim-universal-identity :is(h2,h3,.tim-pro-name){font-size:18px!important;line-height:1.3!important}html:root body :is(.premium-auto-ad,.market-ad,.refdemo) .tim-universal-identity .tim-pro-eyebrow{font-size:12px!important}html:root body .premium-auto-ad .tim-credit :is(p,label,button,small){font-size:14px!important}html:root body .premium-auto-ad .tim-vehicle-highlights :is(small,strong){font-size:13px!important}}
@media print{.tim-universal-columns{display:block!important}.mg-rail,.em-rail,.tim-universal-price-actions{display:none!important}}

/* Carte professionnelle automobile : mêmes dimensions de texte pour tous les vendeurs. */
@media screen {
 html:root body .tim-content .premium-auto-ad .tim-universal-identity{font-size:17px!important;line-height:1.55!important;overflow-wrap:anywhere;--tim-copy:17px;--tim-label:17px;--tim-small:15px;--tim-type-h2:24px;--tim-type-h3:22px}
 html:root body .tim-content .premium-auto-ad .tim-universal-identity h2{font-size:24px!important;line-height:1.3!important}
 html:root body .tim-content .premium-auto-ad .tim-universal-identity :is(h3,.tim-pro-name){font-size:22px!important;line-height:1.35!important}
 html:root body .tim-content .premium-auto-ad .tim-universal-identity :is(p,li,a,button,label,.seller-pro){font-size:17px!important;line-height:1.5!important}
 html:root body .tim-content .premium-auto-ad .tim-universal-identity :is(small,.seller-hint,.tim-rating-line,.tim-pro-eyebrow,.seller-location){font-size:15px!important;line-height:1.5!important}
 html:root body .tim-content .premium-auto-ad .tim-universal-identity :is(.action,.demo-contact,.demo-phone){min-height:44px;white-space:normal!important;text-align:center;overflow-wrap:anywhere;padding:10px 12px!important;font-weight:720}
 html:root body .tim-content .premium-auto-ad .tim-universal-identity .dealer-metrics strong{font-size:25px!important;line-height:1.2!important}
 html:root body .tim-content .premium-auto-ad .tim-universal-identity .dealer-overview-top>div{min-width:0}
 html:root body .tim-content .premium-auto-ad .tim-universal-identity .dealer-overview-top img{flex-shrink:0}
 @media(min-width:1000px){html:root body .tim-content .premium-auto-ad .tim-ad-v3.tim-universal-columns{grid-template-columns:minmax(0,1fr) minmax(290px,27%)!important}}
}
@layer timResponsiveTypography{
 @media (max-width:1100px), (max-width:1366px) and (hover:none) and (pointer:coarse){
  body .tim-content .premium-auto-ad .tim-universal-identity{--tim-copy:17px!important;--tim-label:17px!important;--tim-small:15px!important;--tim-type-h2:24px!important;--tim-type-h3:22px!important}
  body .tim-content .premium-auto-ad .tim-universal-identity :is(.action,.demo-contact,.demo-phone){font-size:17px!important;line-height:1.5!important}
  body .tim-content .premium-auto-ad .tim-universal-identity .dealer-metrics strong{font-size:25px!important}
 }
 @media(max-width:760px){body .tim-content .premium-auto-ad .tim-universal-identity{--tim-copy:16px!important;--tim-label:16px!important;--tim-small:15px!important;--tim-type-h2:23px!important;--tim-type-h3:21px!important}body .tim-content .premium-auto-ad .tim-universal-identity :is(.action,.demo-contact,.demo-phone){font-size:16px!important}}
}
`}</style>}
