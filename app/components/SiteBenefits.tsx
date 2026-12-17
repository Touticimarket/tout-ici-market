import {Users,ShieldCheck,Zap,MapPin,ThumbsUp} from "lucide-react";
const advantages=[{Icon:ShieldCheck,label:"Annonces sécurisées"},{Icon:Zap,label:"Dépôt rapide et gratuit*"},{Icon:MapPin,label:"Près de chez vous"},{Icon:Users,label:"Particuliers & Professionnels"},{Icon:ThumbsUp,label:"Un large choix d’annonces"}];
export default function SiteBenefits(){
 return <div className="tim-home-benefits tim-global-benefits" aria-label="Les avantages de Tout Ici Annonces"><style>{`
 .tim-home-benefits{display:flex;align-items:center;justify-content:space-between;box-sizing:border-box;gap:8px;padding:6px 4px;margin:4px 0 10px;background:white;color:#09285a;width:100%;max-width:100%}
 .tim-home-benefits>div{display:flex;align-items:center;justify-content:center;gap:8px;flex:1;min-width:0;font-size:clamp(13px,1.18vw,19px);line-height:1.2}
 .tim-home-benefits>div+div{border-left:1px solid #09285a}
 .tim-home-benefits svg{width:clamp(23px,2.38vw,38px);height:clamp(23px,2.38vw,38px);flex-shrink:0;fill:none;stroke:#09285a;stroke-width:1.8;background:transparent;padding:0;box-sizing:border-box}
 .tim-home-benefits .lucide-shield-check path:last-child{stroke:#ffd000;stroke-width:2.5}
 .tim-home-benefits .lucide-zap{fill:#ffd000;stroke:#09285a}
 .tim-home-benefits .lucide-map-pin circle,.tim-home-benefits .lucide-users circle{fill:#ffd000;stroke:#09285a}
 html body .tim-global-benefits{width:calc(100% - 32px);max-width:1200px;margin:0 auto 0}
 @media(max-width:900px){.tim-home-benefits{flex-wrap:wrap}.tim-home-benefits>div{flex:1 1 28%;font-size:13px;border:0!important}}
 @media(min-width:1051px){html body .tim-global-benefits{max-width:1564px}}
 @media(max-width:760px){html body .tim-global-benefits{width:calc(100% - 16px)}}
 @media(max-width:560px){.tim-home-benefits>div{flex:1 1 45%}}
 `}</style>{advantages.map(({Icon,label})=><div key={label}><Icon aria-hidden="true"/><strong>{label}</strong></div>)}</div>
}
