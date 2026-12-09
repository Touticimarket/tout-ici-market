export default function ProfessionalOfferBanner() {
  const message = <>
    <span className="tim-pro-offer-label">OFFRE DE LANCEMENT</span>
    <strong><b>180 jours offerts</b> pour les professionnels*</strong>
  </>;

  return <section className="tim-pro-offer" aria-label="Offre de lancement pour les professionnels">
    <style>{`
      .tim-pro-offer {
        background: #ffcf06;
        color: #082b60;
        border-bottom: 3px solid #082b60;
      }
      .tim-pro-offer-bar {
        display: flex;
        align-items: center;
        min-height: 70px;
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
        padding: 6px 18px;
        white-space: nowrap;
        box-sizing: border-box;
        font-size: clamp(22px, 2.6vw, 36px);
      }
      .tim-pro-offer-item b {color: #082b60; font-weight: 900}
      .tim-pro-offer-label {
        font-size: 12px;
        letter-spacing: .08em;
        font-weight: 800;
        border: 1px solid #082b6080;
        border-radius: 4px;
        padding: 5px 8px;
      }
      @media (hover: hover) {
        .tim-pro-offer-window:hover .tim-pro-offer-track {animation-play-state: paused}
      }
      .tim-pro-offer-note {
        max-width: 1776px;
        margin: 0 auto;
        padding: 0 12px 7px;
        color: #082b60;
        font-size: 11px;
        line-height: 1.4;
        text-align: center;
        box-sizing: border-box;
      }
      @keyframes timProfessionalOfferScroll {
        to {transform: translateX(-50%)}
      }
      @media (max-width: 600px) {
        .tim-pro-offer-bar {padding: 3px 4px 5px}
        .tim-pro-offer-track {animation-duration: 9s}
        .tim-pro-offer-item {
          flex-direction: column;
          gap: 5px;
          padding: 6px 10px;
          font-size: clamp(17px, 4.3vw, 22px);
          text-align: center;
        }
        .tim-pro-offer-item strong {max-width: min(calc(100vw - 32px), 420px); white-space: normal}
        .tim-pro-offer-label {font-size: 11px}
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
        .tim-pro-offer-item[aria-hidden="true"] {display: none}
      }
      @media print {.tim-pro-offer {display: none}}
    `}</style>
    <div className="tim-pro-offer-bar">
      <div className="tim-pro-offer-window">
        <div className="tim-pro-offer-track">
          <div className="tim-pro-offer-item">{message}</div>
          <div className="tim-pro-offer-item" aria-hidden="true">{message}</div>
        </div>
      </div>
    </div>
    <p className="tim-pro-offer-note">* Offre de lancement annoncée : date d’activation et conditions d’éligibilité à confirmer. Offre non activée à ce stade.</p>
  </section>;
}
