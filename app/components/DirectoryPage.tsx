import {createClient} from "@supabase/supabase-js";
import {byUniverse,findTaxon,slugify,type Taxon} from "../lib/marketplaceTaxonomy";
import Link from "next/link";


type FilterValues=Record<string,string|string[]|undefined>;
type Props={universe:string;segments?:string[];filterValues?:FilterValues};
type Ad={id:string;titre:string;description:string|null;prix:number|null;ville:string|null;photos:string[]|null;categorie:string;sous_categorie:string;link?:string};
const directoryCss=`
.category-directory{min-height:75vh;background:#f7faff;font-family:Arial,Helvetica,sans-serif;color:#09285a;padding:0 0 48px}
.category-directory *{box-sizing:border-box}
body:has(.category-directory){overflow-x:hidden}
.category-directory .dir-banner{position:relative;left:50%;margin-left:-50vw;width:100vw;max-width:none!important;aspect-ratio:75/16;min-height:180px;max-height:440px;overflow:hidden;background:#dfeafa;border-radius:0!important}
.category-directory .dir-banner img{width:100%!important;height:100%!important;max-height:none!important;object-fit:cover!important;object-position:center center!important;display:block}
.category-directory .dir-content{width:min(1550px,100%);margin:0 auto;padding:0 clamp(12px,2.4vw,36px)}
.category-directory .dir-breadcrumbs{display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:13px;font-weight:800;margin:18px 0 12px;color:#375a85}
.category-directory .dir-breadcrumbs a{color:#174c95;text-decoration:none}
.category-directory h1{font-size:clamp(28px,3vw,44px);line-height:1.15;margin:12px 0 6px;color:#0a2565}
.category-directory .dir-desc{font-size:clamp(16px,1.3vw,19px);color:#4b617c;line-height:1.5;margin:0 0 16px}
.category-directory .dir-bar{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;background:#fff;border:1px solid #d5e0ef;padding:14px;border-radius:15px;margin-bottom:17px}
.category-directory .dir-count{display:inline-flex;align-items:center;gap:10px;font-weight:900;font-size:clamp(17px,1.7vw,22px)}
.category-directory .dir-count strong{background:#ffcf06;color:#092855;padding:8px 12px;border-radius:10px;min-width:40px;text-align:center}
.category-directory .dir-deposit{display:inline-flex;align-items:center;justify-content:center;text-align:center;background:#ffcf06;color:#081d4b;text-decoration:none;padding:12px 18px;font-size:15px;font-weight:900;border-radius:11px;min-height:43px}
.category-directory .dir-hints{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin:0 0 20px}
.category-directory .dir-hints a{font-size:13px;font-weight:850;text-decoration:none;border:1px solid #d5e2f1;padding:8px 13px;border-radius:50px;background:#edf5ff;color:#164b91}
.category-directory .dir-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px;margin-top:12px}
.category-directory .dir-card{background:#fff;border:1px solid #d4dfef;border-radius:16px;box-shadow:0 3px 14px #18396516;overflow:hidden;min-width:0}
.category-directory .dir-card-main{display:flex;align-items:center;gap:12px;padding:17px 16px;text-decoration:none;color:#0c337c;background:#fff}
.category-directory .dir-card-main:hover,.category-directory .dir-card-main:focus-visible{background:#fff0a5}
.category-directory .dir-card-main .dir-picto{width:45px;height:45px;border-radius:11px;background:#e4efff;display:grid;place-items:center;font-size:23px;flex-shrink:0}
.category-directory .dir-card-main .dir-name{font-size:clamp(16px,1.4vw,20px);font-weight:900;line-height:1.25;flex:1}
.category-directory .dir-card .dir-card-bottom{border-top:1px solid #e8eef6;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 15px;font-size:13px;font-weight:750;color:#5a6e85}
.category-directory .dir-card .dir-card-bottom a{color:#17488e;text-decoration:none;font-weight:850}
.category-directory .dir-guide{margin:24px 0;padding:16px 18px;border-radius:13px;background:#eaf3ff;color:#294c7a;font-size:14px;line-height:1.5}
.category-directory .dir-listing{margin-top:27px}
.category-directory .dir-listing h2{color:#092867;font-size:clamp(21px,2vw,27px);margin:0 0 15px}
.category-directory .dir-list{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px}
.category-directory .dir-ad{min-width:0;text-decoration:none;overflow:hidden;background:#fff;border:1px solid #d4e0f0;border-radius:14px;color:#0b2856;box-shadow:0 2px 9px #0e2c4c14}
.category-directory .dir-ad img,.category-directory .dir-ad .dir-no-photo{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;background:#edf3fa}
.category-directory .dir-ad .dir-no-photo{display:grid;place-items:center;font-size:38px}
.category-directory .dir-ad-text{padding:12px 14px;display:grid;gap:5px}
.category-directory .dir-ad-text strong{font-size:16px;line-height:1.25}
.category-directory .dir-ad-price{font-size:20px;font-weight:900;color:#153a80}
.category-directory .dir-ad-where{color:#546982;font-size:13px}
.category-directory .dir-empty{padding:22px;border-radius:14px;border:1px solid #d6e1ef;background:#fff;color:#48607c}
.category-directory .dir-vacation{background:#fff;border:1px solid #d7e4f2;border-radius:17px;padding:18px;margin:18px 0}
.category-directory .dir-vacation h2{margin:0 0 13px;font-size:23px}
.category-directory .dir-vacation form{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:11px;align-items:end}
.category-directory .dir-vacation label{display:flex;flex-direction:column;gap:7px;font-size:13px;font-weight:850}
.category-directory .dir-vacation select{width:100%;min-width:0;padding:11px;border:1px solid #afc7e4;border-radius:9px;background:#fff;color:#123664;font-size:14px}
.category-directory .dir-vacation button{border:0;cursor:pointer;background:#ffcf06;color:#0b2762;padding:12px;border-radius:9px;font-weight:900}
@media(max-width:1150px){.category-directory .dir-grid,.category-directory .dir-list{grid-template-columns:repeat(2,minmax(0,1fr))}.category-directory .dir-vacation form{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:700px){.category-directory .dir-banner{aspect-ratio:auto;height:clamp(170px,47vw,240px);max-height:none}.category-directory .dir-grid,.category-directory .dir-list{grid-template-columns:1fr}.category-directory .dir-content{padding:0 12px}.category-directory .dir-bar{align-items:flex-start}.category-directory .dir-vacation form{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:420px){.category-directory .dir-vacation form{grid-template-columns:1fr}.category-directory .dir-deposit{width:100%}}
`;
const supa=()=>{const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;return url&&key?createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}}):null;};
const pathUrl=(universe:string,names:string[])=>"/rubriques/"+universe+(names.length?"/"+names.map(slugify).join("/"):"");
function filterData(q:any,filters:FilterValues|undefined){
 if(!filters)return q;
 for(const [key,val] of [["hebergement","type_hebergement"],["piscine","piscine"],["jardin","jardin"],["animaux","animaux_acceptes"],["voyageurs","voyageurs"]] as const){
  const v=filters[key];if(typeof v==="string"&&v)q=q.contains("caracteristiques",{[val]:v});
 }
 return q;
}
async function adCount(category:string,names:string[],autoTypes?:string[],filters?:FilterValues):Promise<number|null>{
 const client=supa();if(!client)return null;
 try{
  let q=client.from("annonces_marketplace").select("id",{count:"exact",head:true}).eq("statut","publiee").eq("categorie",category);
  if(names.length)q=q.ilike("sous_categorie",names.join(" — ")+"%");
  q=filterData(q,filters);
  const a=await q;if(a.error)return null;
  let total=a.count??0;
  if(autoTypes?.length){const b=await client.from("annonces_auto").select("id",{count:"exact",head:true}).eq("statut","publiee").in("type_vehicule",autoTypes);if(!b.error)total+=(b.count??0);}
  return total;
 }catch{return null;}
}
async function recentAutoAds(types:string[]):Promise<Ad[]>{
 const client=supa();if(!client||!types.length)return [];
 try{
  const {data,error}=await client.from("annonces_auto").select("id,marque,modele,prix,ville,photos").eq("statut","publiee").in("type_vehicule",types).order("created_at",{ascending:false}).limit(18);
  if(error)return [];
  return (data??[]).map((a:{id:string;marque?:string|null;modele?:string|null;prix:number|null;ville:string|null;photos:string[]|null})=>({
   id:a.id,titre:[a.marque,a.modele].filter(Boolean).join(" ")||"Annonce professionnelle",description:null,prix:a.prix,ville:a.ville,photos:a.photos,categorie:"automobile",sous_categorie:"",link:"/annonce/"+a.id
  }));
 }catch{return [];}
}
async function recentAds(category:string,names:string[],filters?:FilterValues):Promise<Ad[]>{
 const client=supa();if(!client)return [];
 try{
  let q=client.from("annonces_marketplace").select("id,titre,description,prix,ville,photos,categorie,sous_categorie").eq("statut","publiee").eq("categorie",category);
  if(names.length)q=q.ilike("sous_categorie",names.join(" — ")+"%");
  q=filterData(q,filters);
  const r=await q.order("created_at",{ascending:false}).limit(18);
  return r.error?[]:((r.data??[]) as Ad[]);
 }catch{return [];}
}
function LocationFilters({universe,current}: {universe:string;current:FilterValues}){
 const path="/rubriques/"+universe+"/locations-de-vacances";
 const defs=[
  {id:"hebergement",label:"Type d'hébergement",options:["Maisons et villas","Appartements","Chalets","Chambres d'hôtes","Campings"]},
  {id:"piscine",label:"Piscine",options:["Oui","Non"]},
  {id:"jardin",label:"Jardin",options:["Oui","Non"]},
  {id:"animaux",label:"Animaux acceptés",options:["Oui","Non"]},
  {id:"voyageurs",label:"Voyageurs",options:["Solo","À deux","À quatre","À six","Plus de six"]}
 ];
 return <section className="dir-vacation" aria-label="Recherche des locations de vacances">
  <h2>Affiner les locations de vacances</h2>
  <form action={path} method="get">
   {defs.map(d=><label key={d.id}>{d.label}<select name={d.id} defaultValue={typeof current[d.id]==="string"?String(current[d.id]):""}><option value="">Tous</option>{d.options.map(x=><option key={x} value={x}>{x}</option>)}</select></label>)}
   <button type="submit">Rechercher</button>
  </form>
 </section>;
}
export default async function DirectoryPage({universe,segments=[],filterValues={}}:Props){
 const category=byUniverse(universe);
 if(!category)return <main style={{padding:30}}>Cette rubrique n'existe pas.</main>;
 const resolved=segments.length?findTaxon(category.groups,segments):null;
 if(segments.length&&!resolved)return <main style={{padding:30}}><h1>Rubrique introuvable</h1><Link href={"/rubriques/"+universe}>Voir les catégories</Link></main>;
 const selected=resolved?.node;
 const names=resolved?.names??[];
 const depotCategory=selected?.depotCategory||category.category;
 const pathString=names.join(" — ");
 const children=selected?.children??category.groups;
 const activeFilters=category.vacationFilters?filterValues:{};
 const counts=await Promise.all(children.map(async n=>{
   const cat=n.depotCategory||depotCategory;
   return adCount(cat,n.href?[]:[...names,n.name],n.autoTypes);
 }));
 const totalsFromGroups=(universe==="materiel-pro"&&!selected)?counts.filter((x):x is number=>x!==null):[];
 const allCount=(universe==="mode-famille"||totalsFromGroups.length>0)?(()=>{
  const values=counts.filter((x):x is number=>x!==null);
  return values.length?values.reduce((a,b)=>a+b,0):null;
 })():await adCount(depotCategory,names,selected?.autoTypes,activeFilters);
 const ads=selected?.href?[]:await recentAds(depotCategory,names,activeFilters);
 const legacyAds=selected?.autoTypes?.length?await recentAutoAds(selected.autoTypes):[];
 const displayedAds=[...ads,...legacyAds];
 const currentTitle=selected?.name||category.title;
 const deposited=pathString?"/deposer/"+depotCategory+"?sous_categorie="+encodeURIComponent(pathString):"/deposer/"+depotCategory;
 const icon=(name:string)=>/voitur|camion|tracteur|automobile/i.test(name)?"🚚":/animau|chien|chat|oiseaux/i.test(name)?"🐾":/vacances|camp|chalet|voyage/i.test(name)?"🏖️":/electro|tel|ordinate|console|video|photo/i.test(name)?"💻":/vêtement|mode|chaussure|bijou|accessoire/i.test(name)?"👗":/famille|bébé|enfant|jouet/i.test(name)?"🧸":/maison|jardin|ameubl|déco/i.test(name)?"🏡":/musique|livre|artiste|collection/i.test(name)?"🎨":/services/i.test(name)?"🤝":"📦";
 const renderCount=(n:number|null)=>n===null?"—":n.toLocaleString("fr-FR");
 return <main className="category-directory">
  <style>{directoryCss}</style>
  <header className="dir-banner" aria-label={"Bannière "+category.title}><img src={category.banner} alt={"Univers "+category.title} /></header>
  <div className="dir-content">
   <nav className="dir-breadcrumbs" aria-label="Fil d'Ariane">
    <Link href="/">Accueil</Link><span>›</span><Link href={"/rubriques/"+universe}>{category.title}</Link>
    {names.map((n,i)=><span key={i}>› <Link href={pathUrl(universe,names.slice(0,i+1))}>{n}</Link></span>)}
   </nav>
   <h1>{currentTitle}</h1>
   <p className="dir-desc">{names.length?"Parcourez les annonces de cette rubrique et choisissez une sous-catégorie pour affiner la recherche.":category.description}</p>
   <div className="dir-bar">
    <div className="dir-count"><strong aria-label="Nombre d'annonces publiées">{renderCount(allCount)}</strong> {allCount===1?"annonce publiée":"annonces publiées"}</div>
    <a className="dir-deposit" href={deposited}>＋ Déposer une annonce</a>
   </div>
   {category.vacationFilters&&(names.length===0||names[0]==="Locations de vacances")&&<LocationFilters universe={universe} current={filterValues}/>}
   {children.length>0&&<div className="dir-grid" aria-label="Catégories et sous-catégories">
    {children.map((n,i)=>{
      const next=[...names,n.name];
      const href=n.href||pathUrl(universe,next);
      const itemCat=n.depotCategory||depotCategory;
      const itemDeposit="/deposer/"+itemCat+"?sous_categorie="+encodeURIComponent(next.join(" — "));
      return <article className="dir-card" key={href+"-"+i}>
       <a className="dir-card-main" href={href}><span className="dir-picto" aria-hidden="true">{icon(n.name)}</span><span className="dir-name">{n.name}</span><span aria-hidden="true">›</span></a>
       <div className="dir-card-bottom"><span>{renderCount(counts[i])} {counts[i]===1?"annonce":"annonces"}</span><a href={itemDeposit}>Déposer ›</a></div>
      </article>
    })}
   </div>}
   {category.notice&&<p className="dir-guide">{category.notice}</p>}
   {selected?.autoTypes?.length&&<p className="dir-guide">Les annonces professionnelles déjà publiées dans l'ancien module Véhicules sont conservées. <a href={selected.name.startsWith("Tracteurs")?"/automobile/autres-vehicules":"/automobile/camions"}>Voir également les anciennes annonces</a>.</p>}
   {universe==="services"&&<p className="dir-guide">La rubrique <a href="/animaux">Animaux</a> dispose de sa propre page. Elle n'apparaît pas comme onzième catégorie sur l'accueil.</p>}
   <section className="dir-listing">
    <h2>Annonces de la rubrique</h2>
    {displayedAds.length?<div className="dir-list">{displayedAds.map(a=><a href={a.link||"/annonces/"+a.id} className="dir-ad" key={a.id}>
     {a.photos?.[0]?<img src={a.photos[0]} alt={a.titre} loading="lazy"/>:<div className="dir-no-photo" aria-hidden="true">📷</div>}
     <div className="dir-ad-text"><strong>{a.titre}</strong><span className="dir-ad-price">{a.prix===null?"Prix non indiqué":a.prix.toLocaleString("fr-FR")+" €"}</span><span className="dir-ad-where">{a.ville||"France"}</span></div>
    </a>)}</div>:<div className="dir-empty">Aucune annonce publiée actuellement dans cette rubrique. Les nouvelles annonces apparaîtront ici automatiquement.</div>}
   </section>
  </div>
 </main>;
}
