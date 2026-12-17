"use client";
import {usePathname} from "next/navigation";
import {Users,ShieldCheck,Zap,MapPin,ThumbsUp} from "lucide-react";
const advantages=[{Icon:ShieldCheck,label:"Annonces sécurisées"},{Icon:Zap,label:"Dépôt rapide et gratuit*"},{Icon:MapPin,label:"Près de chez vous"},{Icon:Users,label:"Particuliers & Professionnels"},{Icon:ThumbsUp,label:"Un large choix d’annonces"}];
export default function SiteBenefits({otherPagesOnly=false}:{otherPagesOnly?:boolean}={}){
 const pathname=usePathname();
 if(otherPagesOnly&&pathname==="/")return null;
 return <div className={"tim-home-benefits"+(otherPagesOnly?" tim-global-benefits":"")} aria-label="Les avantages de Tout Ici Annonces"><style>{`
 .tim-home-benefits{display:flex;align-items:center;justify-content:space-between;box-sizing:border-box;gap:8px;padding:10px 4px;margin:4px 0 10px;background:white;color:#09285a;width:100%;max-width:100%}
 .tim-home-benefits>div{display:flex;align-items:center;justify-content:center;gap:7px;flex:1;min-width:0;font-size:clamp(13px,1.12vw,18px);line-height:1.2}
 .tim-home-benefits>div+div{border-left:1px solid #cbd5e1}
 .tim-home-benefits svg{width:23px;height:23px;flex-shrink:0;fill:none!important;stroke:#09285a!important;stroke-width:1.75!important;background:#fff3b7;border-radius:5px;padding:2px;box-sizing:content-box}
 html body .tim-global-benefits{width:calc(100% - 32px);max-width:1564px;margin:4px auto 10px}
 @media(max-width:900px){.tim-home-benefits{flex-wrap:wrap}.tim-home-benefits>div{flex:1 1 28%;font-size:13px;border:0!important}}
 @media(max-width:760px){html body .tim-global-benefits{width:calc(100% - 16px)}}
 @media(max-width:560px){.tim-home-benefits>div{flex:1 1 45%}}
 `}</style>{advantages.map(({Icon,label})=><div key={label}><Icon aria-hidden="true"/><strong>{label}</strong></div>)}</div>
}
