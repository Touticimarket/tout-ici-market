"use client";
import {useState} from "react";
export default function ProfessionalOfferBanner(){
 const [paused,setPaused]=useState(false);
 const message=<><span className="tim-pro-offer-label">OFFRE DE LANCEMENT</span><strong>Professionnels : <b>Gratuit 100 jours*</b></strong></>;
 return <section className="tim-pro-offer" aria-label="Offre de lancement pour les professionnels">
 <style>{`
 .tim-pro-offer{width:100%;margin:0 0 12px;box-sizing:border-box;font-family:Arial,Helvetica,sans-serif}
 .tim-pro-offer .tim-pro-offer-bar{display:flex;align-items:center;gap:10px;min-height:76px;background:#082b60;color:#fff;border-radius:9px;overflow:hidden;border:1px solid #082b60;padding:6px 8px}
 .tim-pro-offer .tim-pro-offer-window{flex:1;min-width:0;overflow:hidden}
 .tim-pro-offer .tim-pro-offer-track{display:flex;width:max-content;min-width:200%;animation:timProfessionalOfferScroll 22s linear infinite;will-change:transform}
 .tim-pro-offer .tim-pro-offer-item{display:flex;align-items:center;justify-content:center;flex:0 0 auto;min-width:50%;gap:18px;padding:10px 24px;white-space:nowrap;box-sizing:border-box;font-size:clamp(22px,2.4vw,32px)}
 .tim-pro-offer .tim-pro-offer-label{font-size:12px;letter-spacing:.08em;font-weight:800;border:1px solid #ffffff80;border-radius:4px;padding:4px 7px}
 .tim-pro-offer .tim-pro-offer-item b{color:#ffcf06;font-weight:900}
 .tim-pro-offer .tim-pro-offer-bar:hover .tim-pro-offer-track,.tim-pro-offer .tim-pro-offer-track[data-paused=true]{animation-play-state:paused}
 .tim-pro-offer .tim-pro-offer-action{display:flex;align-items:center;justify-content:center;flex:none;min-height:48px;padding:8px 15px;background:#ffcf06;color:#082b60;border-radius:6px;text-decoration:none;font-size:15px;font-weight:800}
 .tim-pro-offer .tim-pro-offer-pause{background:transparent;color:#fff;border:1px solid #ffffff60;border-radius:5px;width:36px;height:42px;flex:none;cursor:pointer;font-size:14px}
 .tim-pro-offer .tim-pro-offer-note{font-size:11px;color:#526781;line-height:1.4;margin:4px 2px 0}
 .tim-pro-offer a:focus-visible,.tim-pro-offer button:focus-visible{outline:2px solid #ffcf06;outline-offset:2px}
 @keyframes timProfessionalOfferScroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}
 @media(max-width:650px){.tim-pro-offer .tim-pro-offer-bar{min-height:60px;gap:6px;padding:4px 6px}.tim-pro-offer .tim-pro-offer-item{font-size:18px;gap:10px;padding:8px 14px}.tim-pro-offer .tim-pro-offer-label{display:none}.tim-pro-offer .tim-pro-offer-action{font-size:12px;padding:7px 8px;min-height:40px}.tim-pro-offer .tim-pro-offer-pause{height:36px;width:29px}.tim-pro-offer .tim-pro-offer-note{font-size:11px}}
 @media(prefers-reduced-motion:reduce){.tim-pro-offer .tim-pro-offer-track{animation:none;min-width:0;width:100%;transform:none}.tim-pro-offer .tim-pro-offer-item{min-width:0;width:100%;flex-shrink:1;white-space:normal;padding:8px 10px}.tim-pro-offer .tim-pro-offer-item[aria-hidden=true],.tim-pro-offer .tim-pro-offer-pause{display:none}.tim-pro-offer .tim-pro-offer-label{display:none}}
 `}</style>
 <div className="tim-pro-offer-bar"><div className="tim-pro-offer-window"><div className="tim-pro-offer-track" data-paused={paused}><div className="tim-pro-offer-item">{message}</div><div className="tim-pro-offer-item" aria-hidden="true">{message}</div></div></div><button className="tim-pro-offer-pause" type="button" aria-label={paused?"Reprendre le défilement":"Mettre le défilement en pause"} onClick={()=>setPaused(v=>!v)}>{paused?"▶":"Ⅱ"}</button><a className="tim-pro-offer-action" href="/compte/professionnel">Espace pro →</a></div>
 <p className="tim-pro-offer-note">* Offre de lancement annoncée : date d’activation et conditions d’éligibilité à confirmer. Offre non activée à ce stade.</p>
 </section>;
}
