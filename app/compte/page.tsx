"use client";
import {useEffect,useMemo,useState} from "react";
import {supabase} from "../lib/supabaseClient";
import {Search,Heart,MessageSquare,UserRound,Plus,House,CarFront,Ship,BriefcaseBusiness,Sofa,Tag,Home,Eye,CalendarDays,Lightbulb,ChevronDown,ChartNoAxesCombined,Gift,ShieldCheck,LockKeyhole,UsersRound,Headset,LogOut,Settings,Star,Bell,CreditCard,HelpCircle,Pencil,Rocket,MoreVertical,CheckCircle2,ArrowRight} from "lucide-react";

type Ad={id:string;titre:string;prix:number|null;statut:string;photos:string[];created_at:string;source:"auto"|"marketplace";ville:string};
type Favorite={id:string;annonce_id:string};
type FavAd={id:string;marque?:string|null;modele?:string|null;titre?:string|null;prix:number|null;photos:string[]|null;ville:string|null};
type Daily={annonce_id:string;jour:string;vues:number;clics:number};
type Profile={nom:string|null;prenom:string|null;type_compte:string|null;created_at:string|null};
const isLive=(s:string)=>["publiee","publiée","en_ligne","en ligne","active","actif"].includes(s.toLowerCase());
const price=(v:number|null)=>v==null?"Prix non renseigné":Number(v).toLocaleString("fr-FR")+" €";
export default function MonCompte(){
 const [userId,setUserId]=useState("");const [email,setEmail]=useState("");const [person,setPerson]=useState<Profile|null>(null);const [avatarUrl,setAvatarUrl]=useState("");
 const [ads,setAds]=useState<Ad[]>([]);const [favCount,setFavCount]=useState(0);const [favorites,setFavorites]=useState<FavAd[]>([]);const [conversationCount,setConversationCount]=useState(0);const [savedCount,setSavedCount]=useState(0);const [stats,setStats]=useState<Daily[]>([]);
 const [busy,setBusy]=useState(true);const [issue,setIssue]=useState("");const [signingOut,setSigningOut]=useState(false);
 useEffect(()=>{let mounted=true;async function load(){
   try{
    const {data:{user}}=await supabase.auth.getUser();if(!mounted)return;
    if(!user){setBusy(false);return}
    setUserId(user.id);setEmail(user.email??"");const avatar=user.user_metadata?.avatar_url;setAvatarUrl(typeof avatar==="string"&&avatar.startsWith("https://")?avatar:"");
    const [profile,auto,market,favs,convos,saved,statistics]=await Promise.all([
      supabase.from("profiles").select("nom,prenom,type_compte,created_at").eq("id",user.id).maybeSingle(),
      supabase.from("annonces_auto").select("id,titre,marque,modele,prix,statut,photos,created_at,ville").eq("user_id",user.id).order("created_at",{ascending:false}).limit(150),
      supabase.from("annonces_marketplace").select("id,titre,prix,statut,photos,created_at,ville").eq("user_id",user.id).order("created_at",{ascending:false}).limit(150),
      supabase.from("favoris").select("id,annonce_id").eq("user_id",user.id).order("created_at",{ascending:false}).limit(100),
      supabase.from("conversations_auto").select("id",{count:"exact",head:true}).or("acheteur_id.eq."+user.id+",vendeur_id.eq."+user.id),
      supabase.from("recherches_sauvegardees").select("id",{count:"exact",head:true}).eq("user_id",user.id),
      supabase.rpc("mes_statistiques_annonces_auto")
    ]);
    if(!mounted)return;
    setPerson((profile.data??null) as Profile|null);
    const vehicles=(auto.data??[]).map((a:{id:string;titre:string|null;marque:string|null;modele:string|null;prix:number|null;statut:string;photos:string[]|null;created_at:string;ville:string|null})=>({id:a.id,titre:a.titre||[a.marque,a.modele].filter(Boolean).join(" ")||"Annonce véhicule",prix:a.prix,statut:a.statut,photos:a.photos??[],created_at:a.created_at,ville:a.ville??"",source:"auto" as const}));
    const others=(market.data??[]).map((a:{id:string;titre:string;prix:number|null;statut:string;photos:string[]|null;created_at:string;ville:string|null})=>({id:a.id,titre:a.titre,prix:a.prix,statut:a.statut,photos:a.photos??[],created_at:a.created_at,ville:a.ville??"",source:"marketplace" as const}));
    setAds([...vehicles,...others].sort((a,b)=>b.created_at.localeCompare(a.created_at)));
    setFavCount((favs.data??[]).length);setConversationCount(convos.count??0);setSavedCount(saved.count??0);
    setStats((statistics.data??[]) as Daily[]);
    const ids=(favs.data??[] as Favorite[]).map(x=>x.annonce_id).slice(0,8);
    if(ids.length){
      const {data}=await supabase.from("annonces_auto").select("id,marque,modele,titre,prix,photos,ville").eq("statut","publiee").in("id",ids);
      if(mounted)setFavorites((data??[]) as FavAd[]);
    } else setFavorites([]);
    if(auto.error||market.error||favs.error)setIssue("Certaines informations sont momentanément indisponibles.");
   }catch{if(mounted)setIssue("Impossible de charger toutes les données du compte.")}
   finally{if(mounted)setBusy(false)}
  }void load();return()=>{mounted=false}},[]);
 const online=useMemo(()=>ads.filter(a=>isLive(a.statut)),[ads]);
 const totalViews=stats.reduce((v,s)=>v+Number(s.vues??0),0);
 const adViews=(id:string)=>stats.filter(s=>s.annonce_id===id).reduce((n,s)=>n+Number(s.vues??0),0);
 const avgAge=ads.length?Math.round(ads.reduce((v,a)=>v+Math.max(0,Date.now()-new Date(a.created_at).getTime())/86400000,0)/ads.length):0;
 const displayName=[person?.prenom,person?.nom].filter(Boolean).join(" ")||email.split("@")[0]||"Mon compte";
 const initials=[person?.prenom?.[0],person?.nom?.[0]].filter(Boolean).join("").toUpperCase()||"👤";
 const isPro=["pro","professionnel","entreprise"].includes((person?.type_compte??"").toLowerCase());
 const menu=[
  {name:"Tableau de bord",href:"/compte",icon:<Home size={18}/>,current:true},
  {name:"Mes favoris",href:"/favoris",icon:<Heart size={18}/>},
  {name:"Mes annonces",href:"/compte/annonces",icon:<CreditCard size={18}/>},
  {name:"Mes messages",href:"/compte/messages",icon:<MessageSquare size={18}/>,number:conversationCount},
  {name:"Mes alertes",href:"/compte/recherches",icon:<Bell size={18}/>,number:savedCount},
  {name:"Mes avis",href:"",icon:<Star size={18}/>,disabled:true},
  {name:"Paiement Confiance",href:"/compte/paiements",icon:<ShieldCheck size={18}/>},
  {name:"Paramètres",href:"/compte/profil",icon:<Settings size={18}/>},
  {name:"Aide & support",href:"",icon:<HelpCircle size={18}/>,disabled:true}
 ];
 async function logout(){setSigningOut(true);await supabase.auth.signOut();setUserId("");setSigningOut(false);window.location.href="/compte";}
 return <main className="tim-account-dashboard">
 <style>{`
/* Page Mon compte uniquement — référence visuelle reçue, sans menu de rubriques à gauche. */
html body:has(.tim-account-dashboard)>.tim-header,
html body:has(.tim-account-dashboard)>.tim-navbar{display:none!important}
html body .tim-account-shell,
html body:has(.tim-account-dashboard) .tim-shell.tim-account-shell{display:block!important;grid-template-columns:none!important;max-width:none!important;width:100%!important;padding:0!important;margin:0!important}
html body .tim-account-shell>.tim-content{display:block!important;width:100%!important;min-width:0!important}
html body:has(.tim-account-dashboard){background:#fff!important}
.tim-account-dashboard{font-family:Arial,Helvetica,sans-serif;color:#071b49;background:#fff;min-height:100vh;padding:0 20px 26px;max-width:1800px;margin:0 auto}
.tim-account-dashboard *{box-sizing:border-box}
.tim-account-dashboard a{text-decoration:none;color:inherit}
.tim-account-dashboard a:focus-visible,.tim-account-dashboard button:focus-visible{outline:3px solid #ffc928;outline-offset:3px}
.tim-account-dashboard .account-topbar{min-height:80px;display:flex;align-items:center;gap:clamp(10px,1.8vw,25px);padding:7px 4px 12px;background:#fff}
.tim-account-dashboard .account-brand{display:block;flex:0 0 clamp(166px,13vw,208px);width:clamp(166px,13vw,208px)}
.tim-account-dashboard .account-brand img{display:block;width:100%;height:62px;object-fit:contain;object-position:left center}
.tim-account-dashboard .account-mainnav{display:flex;flex:1;align-items:center;justify-content:space-evenly;min-width:0;gap:clamp(8px,1vw,18px)}
.tim-account-dashboard .account-mainnav a{font-size:clamp(11px,.82vw,14px);color:#071842;font-weight:800;white-space:nowrap;line-height:1.3;padding:11px 6px;border-radius:8px}
.tim-account-dashboard .account-mainnav a:hover,.tim-account-dashboard .account-quick a:not(.account-post):hover{background:#fff1b8}
.tim-account-dashboard .account-quick{display:flex;align-items:center;gap:clamp(8px,1vw,15px);flex-shrink:0}
.tim-account-dashboard .account-quick a{display:flex;align-items:center;gap:6px;color:#0736b0;font-size:12px;font-weight:800;white-space:nowrap;padding:9px 5px;border-radius:8px}
.tim-account-dashboard .account-quick a.account-post{background:#0b37c8;color:#fff;padding:13px 15px;border-radius:8px;box-shadow:0 2px 6px #163c9633}
.tim-account-dashboard .account-quick .tiny-avatar{width:35px;height:35px;border-radius:50%;display:grid;place-items:center;overflow:hidden;background:#e8effb;color:#0b3f94;font-weight:900;border:1px solid #d5e0f0}
.tim-account-dashboard .account-quick .tiny-avatar img{width:100%;height:100%;object-fit:cover}
.tim-account-dashboard .dash-hero{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(390px,44%);align-items:center;gap:22px;min-height:236px;margin:0 0 15px;border-radius:19px;padding:22px clamp(20px,3vw,48px);background:linear-gradient(90deg,rgba(248,251,255,.97) 0%,rgba(248,251,255,.84) 22%,rgba(249,251,253,.12) 64%,rgba(249,251,253,.2) 100%),url('/compte/paysage-reference.svg') center 53%/cover no-repeat;overflow:hidden}
.tim-account-dashboard .dash-hero h1{font-size:clamp(34px,3vw,48px);line-height:1.05;letter-spacing:-.7px;margin:0 0 17px;font-weight:900}
.tim-account-dashboard .dash-hero p{font-size:clamp(15px,1.13vw,19px);font-weight:500;line-height:1.65;max-width:370px;margin:0}
.tim-account-dashboard .identity{min-width:0;display:flex;align-items:center;gap:18px;background:rgba(255,255,255,.96);border:1px solid #dce5f1;border-radius:17px;padding:clamp(17px,1.7vw,25px);box-shadow:0 6px 21px #10305524}
.tim-account-dashboard .avatar{width:clamp(75px,7vw,118px);height:clamp(75px,7vw,118px);border-radius:50%;flex:none;display:grid;place-items:center;object-fit:cover;background:#dce7f5;color:#103a86;font-size:32px;font-weight:900;overflow:hidden}
.tim-account-dashboard .identity h2{margin:0 0 7px;font-size:clamp(20px,1.7vw,28px);line-height:1.15;overflow-wrap:anywhere}
.tim-account-dashboard .identity .id-small{font-size:clamp(11px,.82vw,13px);line-height:1.85;color:#3b4e6f}
.tim-account-dashboard .identity .id-small>div{overflow-wrap:anywhere}
.tim-account-dashboard .profile-controls{display:flex;flex-direction:column;gap:10px;margin-left:auto;min-width:150px;align-self:center}
.tim-account-dashboard .profile-link{display:block;text-align:center;padding:11px 10px;border:1px solid #b9c9e2;border-radius:8px;background:#fff;color:#0b3398;font-size:12px;font-weight:850;white-space:nowrap}
.tim-account-dashboard .profile-link:hover{background:#f0f5ff}
.tim-account-dashboard .sign-in-notice{display:flex;align-items:center;justify-content:space-between;gap:15px;margin-bottom:15px;padding:17px 20px;border:1px solid #dbe5f2;background:#f8fbff;border-radius:12px}
.tim-account-dashboard .sign-in-notice a{background:#ffcf06;color:#14295a;border-radius:9px;padding:11px 16px;font-weight:850}
.tim-account-dashboard .workarea{display:grid;grid-template-columns:clamp(235px,17vw,282px) minmax(0,1fr);gap:22px;align-items:start}
.tim-account-dashboard .dash-nav{display:flex;flex-direction:column;gap:5px;min-height:560px;border:1px solid #e8edf5;border-radius:13px;background:#fff;box-shadow:0 2px 14px #143b6d0a;padding:14px}
.tim-account-dashboard .dash-nav a,.tim-account-dashboard .dash-nav .disabled,.tim-account-dashboard .dash-nav>button{display:flex;align-items:center;gap:12px;min-height:44px;padding:10px 12px;border-radius:9px;font-size:13px;font-weight:780;color:#091c49}
.tim-account-dashboard .dash-nav a:hover,.tim-account-dashboard .dash-nav a:focus-visible{background:#fff0aa}
.tim-account-dashboard .dash-nav a.active{background:#e8eeff;color:#0739b9;font-weight:900}
.tim-account-dashboard .dash-nav .disabled{color:#66758f;cursor:default}
.tim-account-dashboard .dash-nav .symbol{display:grid;place-items:center;flex:none;width:25px;height:25px;color:#0a2b77}
.tim-account-dashboard .dash-nav .count{margin-left:auto;background:#0d3bd6;color:#fff;padding:3px 7px;border-radius:12px;font-size:11px}
.tim-account-dashboard .dash-nav>button{cursor:pointer;background:transparent;border:0;text-align:left;color:#c92226;font-weight:900;margin-top:8px}
.tim-account-dashboard .dash-nav>button:hover{background:#fff0ef}
.tim-account-dashboard .work-content{min-width:0}
.tim-account-dashboard .overview{font-size:14px;font-weight:900;margin:10px 0 14px}
.tim-account-dashboard .stats-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:13px;margin:0 0 19px}
.tim-account-dashboard .stat{min-width:0;min-height:91px;display:flex;align-items:center;gap:11px;border:1px solid #e1e9f3;border-radius:12px;padding:14px 11px;background:#f5faff}
.tim-account-dashboard .stat:nth-child(2){background:#f1fbf5}.tim-account-dashboard .stat:nth-child(3){background:#f8f6ff}.tim-account-dashboard .stat:nth-child(4){background:#fffaf0}.tim-account-dashboard .stat:nth-child(5){background:#f7f9ff}
.tim-account-dashboard .stat-icon{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:#fff;flex:none;color:#0b40bf}
.tim-account-dashboard .stat:nth-child(2) .stat-icon,.tim-account-dashboard .stat:nth-child(2) b{color:#078144}
.tim-account-dashboard .stat:nth-child(3) .stat-icon,.tim-account-dashboard .stat:nth-child(3) b{color:#612cb4}
.tim-account-dashboard .stat:nth-child(4) .stat-icon,.tim-account-dashboard .stat:nth-child(4) b{color:#a46b1b}
.tim-account-dashboard .stat b{display:block;font-size:clamp(19px,1.5vw,25px);line-height:1.1;margin-bottom:4px}
.tim-account-dashboard .stat small{display:block;font-size:clamp(10px,.72vw,12px);line-height:1.4;color:#53617b}
.tim-account-dashboard .dash-columns{display:grid;grid-template-columns:minmax(0,1.48fr) minmax(0,1fr);gap:16px}
.tim-account-dashboard .panel{border:1px solid #e6ecf4;background:#fff;border-radius:12px;box-shadow:0 1px 10px #123b6910;padding:16px 17px;margin-bottom:15px;min-width:0}
.tim-account-dashboard .panel-header{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:13px}
.tim-account-dashboard .panel h2{margin:0;font-size:15px;color:#0a1f4a}
.tim-account-dashboard .panel-header a{font-size:12px;color:#0a3db0;font-weight:850;white-space:nowrap}
.tim-account-dashboard .panel-header a:hover{text-decoration:underline}
.tim-account-dashboard .adrow{display:flex;align-items:center;gap:12px;padding:9px 0;border-bottom:1px solid #edf1f7;min-height:86px}
.tim-account-dashboard .adrow:last-of-type{border-bottom:0}
.tim-account-dashboard .adrow img{width:clamp(94px,8.5vw,130px);height:76px;object-fit:cover;border-radius:8px;flex-shrink:0}
.tim-account-dashboard .picture-empty{display:grid;place-items:center;background:#e8eff8;border-radius:9px;width:clamp(94px,8.5vw,130px);height:76px;flex:none}
.tim-account-dashboard .adtext{flex:1;min-width:100px}
.tim-account-dashboard .adtext strong{font-size:13px;line-height:1.4;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tim-account-dashboard .adtext b{display:block;color:#0939b2;margin:5px 0;font-size:14px}
.tim-account-dashboard .adtext small{font-size:11px;color:#4d627e;line-height:1.45}
.tim-account-dashboard .account-admetrics{display:grid;gap:8px;font-size:11px;min-width:93px;color:#324767}
.tim-account-dashboard .account-admetrics span{display:flex;align-items:center;gap:6px}
.tim-account-dashboard .ad-actions{display:flex;align-items:center;gap:6px;flex-shrink:0}
.tim-account-dashboard .ad-actions a{display:inline-flex;align-items:center;gap:5px;padding:9px 10px;font-size:11px;border:1px solid #c9d6ec;border-radius:7px;color:#173b89;background:#fff;white-space:nowrap;font-weight:850}
.tim-account-dashboard .ad-actions a:hover{background:#fff1b8}
.tim-account-dashboard .ad-actions .boost-action{color:#2849bb;border-color:#7896ea}
.tim-account-dashboard .ad-actions .reactivate-action{color:#0a8a54;border-color:#8ad0aa}
.tim-account-dashboard .ad-actions .more-action{padding:9px}
.tim-account-dashboard .favgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}
.tim-account-dashboard .fav-card{min-width:0;overflow:hidden;border:1px solid #dfe7f1;border-radius:10px;background:#fff;box-shadow:0 2px 7px #122c6413}
.tim-account-dashboard .fav-card img{display:block;width:100%;height:100px;object-fit:cover}
.tim-account-dashboard .fav-card div{padding:9px}
.tim-account-dashboard .fav-card strong{display:block;min-height:32px;font-size:11px;line-height:1.4;overflow-wrap:anywhere}
.tim-account-dashboard .fav-card b{display:block;margin-top:5px;color:#0b3daa;font-size:12px}
.tim-account-dashboard .mia{display:flex;align-items:center;gap:12px;min-height:142px;border:1px solid #d0eadd;border-radius:12px;background:linear-gradient(125deg,#ecfff5,#f7fff9);padding:16px;overflow:hidden}
.tim-account-dashboard .mia strong{font-size:17px;color:#078147}
.tim-account-dashboard .mia p{font-size:12px;line-height:1.55;max-width:330px}
.tim-account-dashboard .mia a{display:inline-block;background:#008c4b;padding:10px 13px;border-radius:7px;color:#fff;font-size:12px;font-weight:850}
.tim-account-dashboard .mia a:hover{background:#05723e}
.tim-account-dashboard .mia-robot{object-fit:contain;width:126px;height:122px;flex:none;align-self:flex-end;margin-bottom:-16px}
.tim-account-dashboard .trust{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0;margin:13px 0 0;padding:11px 8px;background:#fff;border-top:1px solid #e7edf5;border-bottom:1px solid #e7edf5;border-radius:10px}
.tim-account-dashboard .trust>span{display:flex;align-items:center;justify-content:center;gap:10px;min-width:0;padding:10px 8px;border-right:1px solid #e5eaf2}
.tim-account-dashboard .trust>span:last-child{border:0}
.tim-account-dashboard .trust>span>svg{color:#204bb6;flex:none}
.tim-account-dashboard .trust strong{display:block;font-size:11px;line-height:1.3}
.tim-account-dashboard .trust small{display:block;font-size:10px;line-height:1.4;color:#334769;margin-top:4px}
.tim-account-dashboard .mia-floating{position:fixed;right:13px;bottom:15px;z-index:5;display:flex;align-items:center;flex-direction:column;gap:0}
.tim-account-dashboard .mia-floating img{width:69px;height:69px;object-fit:contain;border:2px solid #009b55;border-radius:50%;background:#fff}
.tim-account-dashboard .mia-floating strong{background:#0b9650;color:#fff;border-radius:6px;padding:3px 11px;font-size:12px}
.tim-account-dashboard .empty{color:#4a5b74;font-size:13px;line-height:1.55}
@media(max-width:1420px){
 .tim-account-dashboard .account-mainnav{gap:4px}
 .tim-account-dashboard .account-quick a{font-size:11px}
 .tim-account-dashboard .ad-actions{flex-wrap:wrap;justify-content:flex-end;max-width:105px}
 .tim-account-dashboard .account-admetrics{display:none}
}
@media(max-width:1180px){
 .tim-account-dashboard .account-topbar{flex-wrap:wrap}
 .tim-account-dashboard .account-mainnav{order:3;flex:1 0 100%;justify-content:space-between;overflow-x:auto;border-top:1px solid #e7eef9}
 .tim-account-dashboard .dash-hero{grid-template-columns:minmax(0,1fr) minmax(320px,47%)}
 .tim-account-dashboard .profile-controls{min-width:120px}
 .tim-account-dashboard .stats-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
 .tim-account-dashboard .dash-columns{grid-template-columns:1fr}
 .tim-account-dashboard .favgrid{grid-template-columns:repeat(3,minmax(0,1fr))}
}
@media(max-width:900px){
 .tim-account-dashboard{padding:0 12px 25px}
 .tim-account-dashboard .dash-hero{grid-template-columns:1fr;gap:15px;padding:22px;min-height:0}
 .tim-account-dashboard .identity{max-width:650px}
 .tim-account-dashboard .workarea{grid-template-columns:1fr;gap:13px}
 .tim-account-dashboard .dash-nav{min-height:0;flex-direction:row;overflow-x:auto;gap:6px}
 .tim-account-dashboard .dash-nav a,.tim-account-dashboard .dash-nav .disabled,.tim-account-dashboard .dash-nav>button{flex:none;white-space:nowrap}
 .tim-account-dashboard .stats-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
 .tim-account-dashboard .trust{grid-template-columns:repeat(3,minmax(0,1fr))}
 .tim-account-dashboard .trust>span:nth-child(3){border-right:0}
}
@media(max-width:600px){
 .tim-account-dashboard .account-quick a.account-quick-link span{display:none}
 .tim-account-dashboard .account-quick{gap:4px}
 .tim-account-dashboard .account-brand{flex-basis:150px;width:150px}
 .tim-account-dashboard .account-brand img{height:57px}
 .tim-account-dashboard .account-quick a.account-post{font-size:11px;padding:10px}
 .tim-account-dashboard .identity{flex-wrap:wrap;padding:16px;gap:10px}
 .tim-account-dashboard .identity h2{font-size:20px}
 .tim-account-dashboard .profile-controls{width:100%;min-width:0;flex-direction:row}
 .tim-account-dashboard .profile-link{flex:1;font-size:11px}
 .tim-account-dashboard .avatar{width:65px;height:65px}
 .tim-account-dashboard .stats-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
 .tim-account-dashboard .stat{padding:10px 9px;min-height:84px}
 .tim-account-dashboard .stat-icon{height:32px;width:32px}
 .tim-account-dashboard .stat-icon svg{height:21px;width:21px}
 .tim-account-dashboard .adrow{flex-wrap:wrap}
 .tim-account-dashboard .ad-actions{max-width:none;margin-left:auto}
 .tim-account-dashboard .favgrid{grid-template-columns:repeat(2,minmax(0,1fr))}
 .tim-account-dashboard .trust{grid-template-columns:repeat(2,minmax(0,1fr))}
 .tim-account-dashboard .trust>span{justify-content:flex-start;border-right:0;border-bottom:1px solid #eef2f8}
 .tim-account-dashboard .mia-floating img{width:56px;height:56px}
}

/* Agrandissement typographique demandé pour Mon compte, sans changer les visuels. */
.tim-account-dashboard .account-mainnav a{font-size:clamp(14px,1vw,17px)}
.tim-account-dashboard .account-quick a{font-size:14px}
.tim-account-dashboard .dash-hero p{font-size:clamp(17px,1.25vw,21px)}
.tim-account-dashboard .identity h2{font-size:clamp(23px,1.85vw,30px)}
.tim-account-dashboard .identity .id-small{font-size:clamp(14px,.95vw,16px)}
.tim-account-dashboard .profile-link{font-size:14px}
.tim-account-dashboard .dash-nav a,
.tim-account-dashboard .dash-nav .disabled,
.tim-account-dashboard .dash-nav>button{font-size:16px;min-height:49px}
.tim-account-dashboard .dash-nav .count{font-size:13px}
.tim-account-dashboard .overview{font-size:17px}
.tim-account-dashboard .stat{min-height:104px}
.tim-account-dashboard .stat b{font-size:clamp(24px,1.8vw,30px)}
.tim-account-dashboard .stat small{font-size:clamp(13px,.88vw,15px)}
.tim-account-dashboard .panel h2{font-size:19px}
.tim-account-dashboard .panel-header a{font-size:14px}
.tim-account-dashboard .adtext strong{font-size:16px}
.tim-account-dashboard .adtext b{font-size:17px}
.tim-account-dashboard .adtext small{font-size:14px}
.tim-account-dashboard .account-admetrics{font-size:13px}
.tim-account-dashboard .ad-actions a{font-size:13px}
.tim-account-dashboard .fav-card strong{font-size:14px}
.tim-account-dashboard .fav-card b{font-size:15px}
.tim-account-dashboard .mia strong{font-size:19px}
.tim-account-dashboard .mia p{font-size:15px}
.tim-account-dashboard .mia a{font-size:14px}
.tim-account-dashboard .trust strong{font-size:14px}
.tim-account-dashboard .trust small{font-size:13px}
.tim-account-dashboard .empty{font-size:15px}
@media(max-width:1420px){
 .tim-account-dashboard .account-quick a{font-size:13px}
 .tim-account-dashboard .ad-actions{max-width:142px}
}
@media(min-width:1181px) and (max-width:1390px){
 .tim-account-dashboard .account-topbar{flex-wrap:wrap}
 .tim-account-dashboard .account-mainnav{order:3;flex:1 0 100%;justify-content:space-between;overflow-x:auto;border-top:1px solid #e7eef9}
}
@media(max-width:600px){
 .tim-account-dashboard .identity h2{font-size:23px}
 .tim-account-dashboard .profile-link{font-size:13px}
 .tim-account-dashboard .account-quick a.account-post{font-size:13px}
 .tim-account-dashboard .dash-nav a,
 .tim-account-dashboard .dash-nav .disabled,
 .tim-account-dashboard .dash-nav>button{font-size:15px}
 .tim-account-dashboard .stat small{font-size:13px}
}

`}</style>
 <header className="account-topbar">
  <a className="account-brand" href="/" aria-label="Retour à l’accueil TOUT ICI ANNONCES"><img src="/tout-ici-annonces-officiel.svg" alt="TOUT ICI ANNONCES"/></a>
  <nav className="account-mainnav" aria-label="Rubriques du site">
   <a href="/immobilier">Immobilier</a><a href="/automobile">Automobile</a>
   <a href="/vacances-loisirs">Nautisme &amp; Loisirs</a><a href="/emploi">Emploi &amp; Services</a>
   <a href="/maison-jardin">Maison &amp; Loisirs</a><a href="/bon-plan">Bons plans</a>
  </nav>
  <div className="account-quick">
   <a className="account-quick-link" href="/favoris"><Heart size={20}/><span>Favoris</span></a>
   <a className="account-quick-link" href="/compte/messages"><MessageSquare size={20}/><span>Messages</span>{conversationCount>0?<span className="count">{conversationCount}</span>:null}</a>
   <a className="account-post" href="/deposer"><Plus size={16}/>Déposer une annonce</a>
   <a href="/compte/profil" aria-label="Accéder à mon profil" className="tiny-avatar">{avatarUrl&&userId?<img src={avatarUrl} alt="Avatar du compte"/>:<UserRound size={20}/>}</a>
  </div>
 </header>
 <section className="dash-hero"><div><h1>Mon compte</h1><p>Gérez facilement vos annonces, messages et favoris au même endroit.</p></div>
 <div className="identity">{avatarUrl&&userId?<img className="avatar" src={avatarUrl} alt="Photo du compte" referrerPolicy="no-referrer" />:<div className="avatar">{userId?initials:"♙"}</div>}<div style={{minWidth:0,flex:1}}><h2>{userId?displayName:"Votre espace personnel"}</h2><div className="id-small">{userId?(isPro?"Compte professionnel":"Compte particulier"):"Connectez-vous pour retrouver votre profil"}{userId&&<div>{email}</div>}{userId&&person?.created_at&&<div>Membre depuis {new Date(person.created_at).toLocaleDateString("fr-FR",{month:"long",year:"numeric"})}</div>}</div></div><div className="profile-controls"><a className="profile-link" href="/compte/profil">{userId?"✎ Modifier le profil":"Se connecter"}</a><a className="profile-link" href="/compte/profil">♧ Sécurité du compte</a></div></div>
 </section>
 {!userId&&!busy&&<section className="sign-in-notice"><div><strong>Connectez-vous à votre compte</strong><p style={{margin:"6px 0 0",fontSize:13}}>Le tableau de bord est prêt. Vos annonces, favoris et statistiques apparaîtront après connexion.</p></div><a href="/compte/profil">Se connecter →</a></section>}
 <div className="workarea"><nav className="dash-nav" aria-label="Menu de mon compte">
 {menu.map(x=>x.disabled?<div className="disabled" key={x.name}><span className="symbol">{x.icon}</span>{x.name}</div>:<a href={x.href} key={x.name} className={x.current?"active":""}><span className="symbol">{x.icon}</span>{x.name}{x.number? <span className="count">{x.number}</span>:null}</a>)}
 {userId&&<button type="button" disabled={signingOut} onClick={logout} style={{textAlign:"left",border:0,background:"transparent",color:"#c52222",padding:"13px 12px",cursor:"pointer",fontWeight:850}}><LogOut size={17} style={{verticalAlign:"middle",marginRight:10}}/> Déconnexion</button>}
 </nav><div className="work-content"><div className="overview">Vue d’ensemble {isPro?"— Espace professionnel":""}</div>
 {issue&&<p role="status" style={{color:"#a34113"}}>{issue}</p>}
 <div className="stats-grid">
 <div className="stat"><span className="stat-icon"><Eye size={25}/></span><div><b>{userId?totalViews.toLocaleString("fr-FR"):"—"}</b><small>Vues de vos annonces</small></div></div>
 <div className="stat"><span className="stat-icon"><Heart size={25}/></span><div><b>{userId?favCount:"—"}</b><small>Mes favoris enregistrés</small></div></div>
 <div className="stat"><span className="stat-icon"><MessageSquare size={24}/></span><div><b>{userId?conversationCount:"—"}</b><small>Conversations</small></div></div>
 <div className="stat"><span className="stat-icon"><ChartNoAxesCombined size={24}/></span><div><b>—</b><small>Taux de réponse</small><small style={{color:"#4b9460",marginTop:5}}>À calculer</small></div></div>
 <div className="stat"><span className="stat-icon"><CalendarDays size={24}/></span><div><b>{userId?avgAge:"—"}</b><small>Jours d’ancienneté moyenne</small></div></div>
 </div>
 <div className="dash-columns">
 <section className="panel"><div className="panel-header"><h2>Mes annonces</h2><a href="/compte/annonces">Voir toutes mes annonces →</a></div>
 {ads.length===0?<p className="empty">{busy?"Chargement des annonces…":userId?"Vous n’avez pas encore déposé d’annonce.":"Connectez-vous pour retrouver les annonces que vous avez publiées."} <a href={userId?"/deposer":"/compte/profil"} style={{color:"#114bb9",fontWeight:900}}>{userId?"Déposer ma première annonce →":"Se connecter →"}</a></p>:ads.slice(0,4).map(a=><div className="adrow" key={a.source+a.id}>
 {a.photos?.[0]?<img src={a.photos[0]} alt="Photographie de l'annonce" />:<span className="picture-empty">📷</span>}
 <div className="adtext"><strong title={a.titre}>{a.titre}</strong><b>{price(a.prix)}</b><small>{isLive(a.statut)?"🟢 En ligne":a.statut} · {a.ville}</small>{a.source==="auto"&&<small style={{display:"block",marginTop:4}}>◉ {adViews(a.id).toLocaleString("fr-FR")} vues suivies</small>}</div>
 <div className="account-admetrics">{a.source==="auto"&&<span><Eye size={13}/> {adViews(a.id)} vues</span>}{a.source==="auto"&&<span><Heart size={13}/> Favoris : —</span>}<span><MessageSquare size={13}/> Contacts : —</span></div>
 <div className="ad-actions"><a href="/compte/annonces"><Pencil size={13}/> Modifier</a><a className={isLive(a.statut)?"boost-action":"reactivate-action"} href="/compte/annonces"><Rocket size={13}/>{isLive(a.statut)?"Booster":"Gérer"}</a><a className="more-action" href={a.source==="auto"?"/annonce/"+a.id:"/compte/annonces"} title="Consulter l’annonce"><MoreVertical size={14}/></a></div>
 </div>)}
 <div style={{textAlign:"center",paddingTop:13}}><a href="/compte/annonces" style={{color:"#1248b7",fontWeight:850,fontSize:15}}>Voir toutes mes annonces →</a></div>
 </section>
 <div style={{minWidth:0}}><section className="panel"><div className="panel-header"><h2>Mes favoris</h2><a href="/favoris">Voir tous mes favoris →</a></div>
 {favorites.length===0?<p className="empty">{busy?"Chargement des favoris…":userId?"Aucune annonce favorite disponible pour le moment.":"Connectez-vous pour retrouver vos favoris."}</p>:<div className="favgrid">{favorites.slice(0,3).map(a=><a className="fav-card" href={"/annonce/"+a.id} key={a.id}>{a.photos?.[0]?<img src={a.photos[0]} alt="Annonce favorite" />:<div style={{height:94,background:"#e8eff9",display:"grid",placeItems:"center"}}>📷</div>}<div><strong>{a.titre||[a.marque,a.modele].filter(Boolean).join(" ")||"Véhicule"}</strong><b>{price(a.prix)}</b></div></a>)}</div>}
 </section>
 <section className="mia" id="mia-conseil"><div style={{flex:1}}><strong><Lightbulb size={18} style={{verticalAlign:"middle",marginRight:8}}/> Conseil MIA</strong><p>Votre annonce peut attirer davantage de contacts avec trois photos supplémentaires et une description plus précise.</p><a href="/compte/annonces" style={{display:"inline-block",background:"#008b44",padding:"10px 16px",borderRadius:7,color:"white",fontSize:12,fontWeight:850}}>Améliorer mon annonce ✦</a></div><img className="mia-robot" src="/compte/mia-robot-reference.svg" alt="Mascotte MIA" /></section>
 </div></div>
 <p style={{fontSize:13,color:"#68788f",margin:"8px 0"}}>* Statistiques disponibles pour les annonces automobiles depuis l’activation du suivi. Aucune statistique n’est inventée.</p>
 </div></div>
 <div className="trust"><span><Gift size={25}/><span><strong>100% GRATUIT</strong><small>pour les particuliers</small></span></span><span><ShieldCheck size={25}/><span><strong>ANNONCES VÉRIFIABLES</strong><small>par les utilisateurs</small></span></span><span><LockKeyhole size={25}/><span><strong>ESPACE SÉCURISÉ</strong><small>Votre compte personnel</small></span></span><span><UsersRound size={25}/><span><strong>COMMUNAUTÉ TOUT ICI</strong><small>Acheteurs et vendeurs</small></span></span><span><Headset size={25}/><span><strong>AIDE & SUPPORT</strong><small>Informations et assistance</small></span></span></div><a className="mia-floating" href="#mia-conseil" aria-label="Consulter le conseil MIA"><img src="/compte/mia-robot-reference.svg" alt="MIA"/><strong>MIA</strong></a>
 </main>;
}
