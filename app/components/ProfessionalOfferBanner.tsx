"use client";

import {useState} from "react";

export default function ProfessionalOfferBanner() {
  const [paused, setPaused] = useState(false);
  const message = <>
    <span className="tim-pro-offer-label">OFFRE DE LANCEMENT</span>
    <strong>Professionnels&nbsp;: <b>Gratuit 100 jours*</b></strong>
  </>;

  return <section className="tim-pro-offer" aria-label="Offre de lancement pour les professionnels">
    <style>{`
      .tim-pro-offer {
        background: #082b60;
        color: #fff;
        border-bottom: 3px solid #ffcf06;
      }
      .tim-pro-offer-bar {
        display: flex;
        align-items: center;
        gap: 16px;
        min-height: 92px;
        max-width: 1776px;
        margin: 0 auto;
        padding: 0 clamp(12px, 2.5vw, 36px);
        box-sizing: border-box;
      }
      .tim-pro-offer-window {
        flex: 1;
        min-width: 0;
        overflow: hidden;
      }
      .tim-pro-offer-track {
        display: flex;
        width: max-content;
        min-width: 200%;
        animation: timProfessionalOfferScroll 12s linear infinite;
      }
      .tim-pro-offer-item {
        display: flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 auto;
        min-width: 50%;
        gap: 18px;
        padding: 8px 18px;
        white-space: nowrap;
        box-sizing: border-box;
        font-size: clamp(26px, 3.2vw, 44px);
      }
      .tim-pro-offer-item b {color: #ffcf06; font-weight: 900}
      .tim-pro-offer-label {
        font-size: 12px;
        letter-spacing: .08em;
        font-weight: 800;
        border: 1px solid #ffffff80;
        border-radius: 4px;
        padding: 5px 8px;
      }
      .tim-pro-offer-track[data-paused="true"] {animation-play-state: paused}
      @media (hover: hover) {
        .tim-pro-offer-window:hover .tim-pro-offer-track {animation-play-state: paused}
      }
      .tim-pro-offer-controls {display: flex; align-items: center; gap: 8px}
      .tim-pro-offer-action, .tim-pro-offer-pause {min-height: 44px; border-radius: 6px}
      .tim-pro-offer-action {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0 16px;
        background: #ffcf06;
        color: #082b60;
        text-decoration: none;
        white-space: nowrap;
        font-size: 15px;
        font-weight: 800;
      }
      .tim-pro-offer-pause {
        width: 44px;
        padding: 0;
        background: transparent;
        color: #fff;
        border: 1px solid #ffffff60;
        cursor: pointer;
        font-size: 14px;
      }
      .tim-pro-offer-note {
        max-width: 1776px;
        margin: 0 auto;
        padding: 0 12px 7px;
        color: #e2eaf8;
        font-size: 11px;
        line-height: 1.4;
        text-align: center;
        box-sizing: border-box;
      }
      .tim-pro-offer-action:focus-visible, .tim-pro-offer-pause:focus-visible {
        outline: 2px solid #fff;
        outline-offset: 2px;
      }
      @keyframes timProfessionalOfferScroll {
        to {transform: translateX(-50%)}
      }
      @media (max-width: 900px) {.tim-pro-offer-label {display: none}}
      @media (max-width: 600px) {
        .tim-pro-offer-bar {flex-wrap: wrap; justify-content: center; gap: 2px; padding: 3px 4px 5px}
        .tim-pro-offer-window {flex: 1 0 100%}
        .tim-pro-offer-track {animation-duration: 9s}
        .tim-pro-offer-item {font-size: clamp(20px, 5.3vw, 28px); padding: 6px 12px}
        .tim-pro-offer-action {font-size: 13px}
      }
      @media (prefers-reduced-motion: reduce) {
        .tim-pro-offer-track {animation: none; min-width: 0; width: 100%}
        .tim-pro-offer-item {
          width: 100%;
          flex-wrap: wrap;
          gap: 6px 18px;
          white-space: normal;
          text-align: center;
          padding: 8px 4px;
        }
        .tim-pro-offer-item[aria-hidden="true"], .tim-pro-offer-pause {display: none}
      }
      @media print {.tim-pro-offer {display: none}}
    `}</style>
    <div className="tim-pro-offer-bar">
      <div className="tim-pro-offer-window">
        <div className="tim-pro-offer-track" data-paused={paused}>
          <div className="tim-pro-offer-item">{message}</div>
          <div className="tim-pro-offer-item" aria-hidden="true">{message}</div>
        </div>
      </div>
      <div className="tim-pro-offer-controls">
        <button
          className="tim-pro-offer-pause"
          type="button"
          aria-label={paused ? "Reprendre le défilement" : "Mettre le défilement en pause"}
          onClick={() => setPaused(value => !value)}
        >{paused ? "▶" : "Ⅱ"}</button>
        <a className="tim-pro-offer-action" href="/compte/professionnel">Espace pro →</a>
      </div>
    </div>
    <p className="tim-pro-offer-note">* Offre de lancement annoncée : date d’activation et conditions d’éligibilité à confirmer. Offre non activée à ce stade.</p>
  </section>;
}
