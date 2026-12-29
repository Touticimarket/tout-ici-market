import ImmoDescription from "../../components/ImmoDescription";
import ImmoStandardDetails from "../../components/ImmoStandardDetails";
import {immoPriceStyle,immoDetailPriceStyle} from "../../components/immoPriceStyle";
import ContacterVendeur from "../../components/ContacterVendeur";
import {ParcelOffer} from "../../components/ParcelDelivery";
import {acceptsParcel} from "../../lib/parcelDelivery";
import ListingVideoEditor from "../../components/ListingVideoEditor";
import ListingPriceInfo from "../../components/ListingPriceInfo";
import PublicLocationMap from "../../components/PublicLocationMap";
import {RealAgencyIdentity,RealAgencyLogo} from "../../components/ImmoAgencyIdentity";
import ImmoListingNav from "../../components/ImmoListingNav";
import ImmoListingTools from "../../components/ImmoListingTools";
import {ImmoFacts,AgencyMore,NeighborhoodLinks} from "../../components/ImmoExtraDetails";
import ImmoEnergyPanel from "../../components/ImmoEnergyPanel";
import ImmoFinance from "../../components/ImmoFinance";
import GuidedPhotoTour from "../../components/GuidedPhotoTour";
import VirtualTour from "../../components/VirtualTour";
import {acceptsPropertyTour,propertyTourUrl} from "../../lib/propertyTour";
import {createClient} from "@supabase/supabase-js";
import {supabaseUrl,supabasePublicKey} from "../../lib/supabasePublicConfig";
import {notFound} from "next/navigation";
import type {Metadata} from "next";
import {depotCategories} from "../../deposer/categories";
import ImmoPublicDossier from "../../components/ImmoPublicDossier";
import ImmoCommunePrice from "../../components/ImmoCommunePrice";
import MarketplacePhotoGallery from "../../components/MarketplacePhotoGallery";
import StayCalendar from "../../components/StayCalendar";
import {isStay,parseStay,units} from "../../lib/stayAvailability";
import {TrackMarketView} from "../../components/HomeDiscovery";
import PremiumAutoAnnonce from "../../components/PremiumAutoAnnonce";
import {norm} from "../../lib/vehicleSearchFilters";
type Props={params:Promise<{id:string}>};
type MarketplaceAd={id:string;video_url:string|null;user_id:string;categorie:string;sous_categorie:string;titre:string;description:string;prix:number|null;prix_precedent:number|null;ville:string;code_postal:string|null;caracteristiques:Record<string,unknown>|null;photos:string[]|null;statut:string;created_at:string};
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
async function getAnnonce(id:string):Promise<MarketplaceAd|null>{
 if(!uuid.test(id))return null;
 const url=supabaseUrl,key=supabasePublicKey;
 if(!url||!key)return null;
 const client=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false},global:{fetch:(input,init)=>fetch(input,{...init,cache:"no-store"})}});
 const {data,error}=await client.from("annonces_marketplace").select("id,video_url,user_id,categorie,sous_categorie,titre,description,prix,prix_precedent,ville,code_postal,caracteristiques,photos,statut,created_at").eq("id",id).eq("statut","publiee").maybeSingle();
 return error?null:(data as MarketplaceAd|null);
}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {id}=await params;const a=await getAnnonce(id);
 if(!a)return {title:"Annonce indisponible | TOUT ICI ANNONCES",robots:{index:false,follow:false}};
 const description=(a.description||"Annonce gratuite entre particuliers").slice(0,170);
 const url="https://tout-ici-market.vercel.app/annonces/"+a.id;
 return {title:a.titre+" | TOUT ICI ANNONCES",description,alternates:{canonical:url},openGraph:{title:a.titre,description,url,type:"article",images:a.photos?.[0]?[{url:a.photos[0]}]:undefined}};
}
function displayDetail(value:unknown){
 if(typeof value==="string"||typeof value==="number")return String(value);
 return "";
}
export default async function MarketplaceAnnoncePage({params}:Props){
 const {id}=await params;const a=await getAnnonce(id);if(!a)notFound();
 const category=depotCategories.find(c=>c.slug===a.categorie);
 const categoryPages:Record<string,string>={
  immobilier:"/immobilier","emploi-services":"/emploi","materiel-pro":"/materiel-pro",
  "maison-bricolage-jardin":"/maison-jardin","tv-telephonie-informatique":"/telephones",
  "loisirs-voyages":"/vacances-loisirs","loisirs-culture":"/loisirs-culture",
  "mode-famille":"/mode-famille",famille:"/famille","mode-accessoires":"/mode",
  animaux:"/autres","bons-plans":"/bon-plan",autres:"/autres"
 };
 const special=a.caracteristiques??{};
 const delivery=acceptsParcel(a.categorie,a.sous_categorie)?<ParcelOffer value={special.livraison_colis} price={a.prix}/>:null;
 const tax=typeof special.taux_tva==="number"&&special.taux_tva>=0&&special.taux_tva<=100?{confirmed:true,rate:special.taux_tva,recuperable:typeof special.tva_recuperable==="boolean"?special.tva_recuperable:null}:undefined;
 const seasonal=isStay(a.categorie,a.sous_categorie,special.transaction);
 const stay=parseStay(special.sejour);
 const travel=a.categorie==="loisirs-voyages"&&a.sous_categorie==="Voyages";
 const storedVideo=a.video_url||special.video_url;
 const video=typeof storedVideo==="string"&&storedVideo.startsWith((process.env.NEXT_PUBLIC_SUPABASE_URL??"")+"/storage/v1/object/public/annonces-marketplace-videos/")?storedVideo:null;
 const propertyTour=acceptsPropertyTour(a.categorie,a.sous_categorie);
 const tourUrl=propertyTour?propertyTourUrl(special.visite_virtuelle_url):null;
 const virtualTour=<VirtualTour type="market" id={a.id} ownerId={a.user_id} legacyUrls={Array.isArray(special.panorama_urls)?special.panorama_urls.filter((x):x is string=>typeof x==="string"):[]}/>;
 const details=Object.entries(special).filter(([k,v])=>!["taux_tva","tva_recuperable","video_url","localisation","sejour","panorama_urls","visite_virtuelle_url","adresse_bien_publique"].includes(k)&&displayDetail(v)!=="");
 if(a.categorie==="automobile"||a.categorie==="nautisme"){
  const key=norm(a.sous_categorie);
  const slug=a.categorie==="nautisme"?"nautisme":key.includes("moto")?"motos":key.includes("velo")?"velos":key.includes("camion")?"camions":key.includes("camping")||key.includes("caravane")?"caravaning":key.includes("remorque")?"remorques":key.includes("utilitaire")?"utilitaires":key.includes("equipement")?"equipement-auto":"voitures";
  const labels=new Map(category?.champs.map(f=>[f.key,f.label])??[]);
  const vehicleDetails:[string,string][]=[["Type",a.sous_categorie],...details.map(([k,v]):[string,string]=>[labels.get(k)??k.replace(/_/g," "),displayDetail(v)])];
  return <><TrackMarketView id={a.id}/><PremiumAutoAnnonce marketplace id={a.id} ownerId={a.user_id||""} title={a.titre} price={a.prix} previousPrice={a.prix_precedent} location={[a.ville,a.code_postal].filter(Boolean).join(" · ")} photos={a.photos||[]} videoUrl={video} panoramaUrls={Array.isArray(special.panorama_urls)?special.panorama_urls.filter((x):x is string=>typeof x==="string"):[]} description={a.description} category={{slug,title:a.sous_categorie}} primary={vehicleDetails.slice(0,8)} details={vehicleDetails} options={[]} history={[]} battery={[]} reference={null} sellerType={null} createdAt={a.created_at} tax={tax??{confirmed:false,rate:null,recuperable:null}}/>{delivery}</>;
 }
 return <main className={"market-ad"+(a.categorie==="immobilier"?" immo-premium":"")}><TrackMarketView id={a.id}/>
 <style>{`
 .market-ad{font-family:Arial,Helvetica,sans-serif;color:#092451;padding:14px 0 35px}
 .market-ad *{box-sizing:border-box}.immo-premium [id^="immo-"]{scroll-margin-top:100px}.immo-premium .columns>aside{min-width:0}.immo-premium .columns>div{min-width:0}
 .market-ad h1{font-size:clamp(25px,3vw,37px);line-height:1.15;margin:15px 0}
 .market-ad .columns{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(240px,.65fr);gap:17px}
 .market-ad .panel{border:1px solid #d5e0ec;background:#fff;border-radius:17px;padding:17px;margin-bottom:15px}
 .market-ad .price{font-size:28px;font-weight:900;color:#083eaa}
 .market-ad .gallery{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
 .market-ad .gallery img{width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;border-radius:11px}
 .market-ad .gallery img:first-child{grid-column:1/-1;aspect-ratio:16/9}
 .market-ad dl{display:grid;grid-template-columns:1fr 1fr;gap:12px}
 .market-ad dl div{border-bottom:1px solid #e3eaf3;padding:6px}
 .market-ad dt{font-size:12px;color:#526781}
 .market-ad dd{margin:4px 0 0;font-weight:700}
 .market-ad video{display:block;width:100%;max-height:420px;border-radius:12px;background:#082451}
 .market-ad.immo-premium{width:100%;max-width:1440px;margin:auto}.market-ad.immo-premium .immo-media-top{padding:10px}.market-ad.immo-premium .immo-media-top video{max-height:650px}.market-ad.immo-premium h1{font-size:clamp(29px,3vw,46px)}.market-ad.immo-premium .columns{grid-template-columns:minmax(0,1.7fr) minmax(290px,1fr)}.market-ad.immo-premium .price{font-size:clamp(32px,3vw,48px)}.market-ad.immo-premium h2{font-size:23px}.market-ad.immo-premium dt{font-size:15px}.market-ad.immo-premium dd{font-size:18px}.market-ad.immo-premium .panel{padding:20px}.market-ad.immo-premium .keyfacts{display:flex;flex-wrap:wrap;gap:12px;margin:12px 0}.market-ad.immo-premium .keyfacts span{background:#edf4ff;padding:9px 13px;border-radius:8px;font-weight:700}@media(max-width:850px){.market-ad.immo-premium .columns{grid-template-columns:1fr}.market-ad.immo-premium .panel{padding:13px}}
 .market-ad .actions{display:flex;flex-direction:column;gap:9px}
 .market-ad .actions a{padding:12px 15px;border-radius:9px;background:#ffdb00;color:#0a1f4d;font-weight:800;text-decoration:none;text-align:center}
 @media(max-width:750px){.market-ad .columns{grid-template-columns:1fr}.market-ad .columns>div,.market-ad .columns>aside{min-width:0}.market-ad .panel{padding:12px}.market-ad .columns:has(.tim-stay-calendar)>aside{display:flex;flex-direction:column}.market-ad .columns:has(.tim-stay-calendar) .tim-stay-calendar{order:0}}
 
 /* Typographie des fiches de toutes les rubriques, sans modifier le gabarit. */
 html body .market-ad{font-size:18px;line-height:1.55}
 html body .market-ad h2{font-size:clamp(23px,1.8vw,27px);line-height:1.3;overflow-wrap:anywhere}
 html body .market-ad h3{font-size:20px;line-height:1.35}
 html body .market-ad :is(dt,label,small){font-size:16px!important;line-height:1.45}
 html body .market-ad dd{font-size:19px;line-height:1.45;overflow-wrap:anywhere}
 html body .market-ad :is(p,li,summary,a,button){overflow-wrap:anywhere}
 html body .market-ad :is(button,input:not([type=checkbox]):not([type=radio]):not([type=range]),select,textarea){font-size:16px;max-width:100%;box-sizing:border-box}
 html body .market-ad :is(.columns>div,.columns>aside,.panel,dl>div){min-width:0}
 html body .market-ad .tim-immo-dossier{font-size:17px;line-height:1.55}
 html body .market-ad .tim-immo-dossier .id-source{font-size:15px}
 html body .market-ad .tim-market-gallery :is(.mg-label,.mg-count,.mg-zoom){font-size:15px;line-height:1.4}
 html body .market-ad .tim-stay-calendar :is(.stay-week,.stay-legend,.stay-notice){font-size:14px;line-height:1.45}
 html body .market-ad .tim-stay-calendar .stay-line{font-size:16px}
 html body .market-ad :is([style*="font-size:12px"],[style*="font-size: 12px"],[style*="font-size:13px"],[style*="font-size: 13px"],[style*="font-size:14px"],[style*="font-size: 14px"]){font-size:16px!important;line-height:1.5}
 @media(max-width:750px){
 html body .market-ad{font-size:17px}
 html body .market-ad dd{font-size:18px}
 html body .market-ad .columns{grid-template-columns:minmax(0,1fr)}
 }
 @media(max-width:380px){html body .market-ad dl{grid-template-columns:minmax(0,1fr)!important}}
 `}</style>
 <a href={categoryPages[a.categorie]??"/"} style={{color:"#52637a",fontSize:13,textDecoration:"none"}}>‹ Retour aux annonces{category?" · "+category.nom:""}</a>
 <div className="tim-listing-title"><h1>{a.titre}</h1>{a.categorie==="immobilier"&&<RealAgencyLogo ownerId={a.user_id}/>}</div>{a.categorie==="immobilier"&&<div className="keyfacts">{[special.transaction,a.sous_categorie,Number(special.surface)>0?special.surface+" m²":null,Number(special.pieces)>0?special.pieces+" pièces":null,Number(special.chambres)>0?special.chambres+" chambres":null,[a.ville,a.code_postal].filter(Boolean).join(" · ")].filter(Boolean).map((v,i)=><span key={i}>{String(v)}</span>)}</div>}
 {a.categorie==="immobilier"&&<><ImmoDescription description={a.description||""}/><ImmoListingTools title={a.titre} id={a.id}/><ImmoListingNav/></>}
 {a.categorie==="immobilier"&&<section className="panel immo-media-top" id="immo-logement"><MarketplacePhotoGallery photos={a.photos||[]} title={a.titre} wide/><div style={{display:"flex",gap:10,flexWrap:"wrap",marginTop:12}}>{tourUrl&&<a href={tourUrl} target="_blank" rel="noopener noreferrer" style={{background:"#09285a",color:"white",padding:"12px 18px",borderRadius:8,fontWeight:700}}>◉ Visite virtuelle ↗</a>}{video&&<a href="#annonce-video" style={{background:"#09285a",color:"white",padding:"12px 18px",borderRadius:8,fontWeight:700}}>▶ Voir la vidéo</a>}</div>{virtualTour}{video&&<section id="annonce-video"><h2>Vidéo de l’annonce</h2><video controls preload="metadata" playsInline src={video}/></section>}<GuidedPhotoTour photos={a.photos||[]} title={a.titre}/><ListingVideoEditor id={a.id} ownerId={a.user_id} market hasVideo={!!video}/></section>}
 <div className="columns"><div>
 {a.categorie!=="immobilier"&&<> <section className="panel">{video&&<a href="#annonce-video" style={{display:"inline-flex",background:"#ffdb00",color:"#10243f",padding:"12px 18px",borderRadius:7,fontWeight:650,marginBottom:12,textDecoration:"none"}}>▶ Voir la vidéo de l’annonce</a>}{tourUrl&&<a href={tourUrl} target="_blank" rel="noopener noreferrer" style={{display:"inline-flex",background:"#ffdb00",color:"#10243f",padding:"12px 18px",borderRadius:7,fontWeight:700,margin:"0 8px 12px 0",textDecoration:"none"}}>Ouvrir la visite virtuelle ↗</a>}<MarketplacePhotoGallery photos={a.photos||[]} title={a.titre}/></section>
 <GuidedPhotoTour photos={a.photos||[]} title={a.titre}/>{propertyTour&&virtualTour}
 <ListingVideoEditor id={a.id} ownerId={a.user_id} market hasVideo={!!video}/>
 {video&&<section className="panel" id="annonce-video"><h2>Vidéo de l’annonce</h2><video controls preload="metadata" playsInline src={video}>Votre navigateur ne prend pas en charge les vidéos.</video></section>}
 {!propertyTour&&virtualTour}
</>}
 {a.categorie==="immobilier"?<ImmoDescription description={a.description||""}/>:<section className="panel"><h2>Description</h2><p style={{whiteSpace:"pre-wrap",lineHeight:1.65}}>{a.description}</p></section>}
 {a.categorie==="immobilier"?<section className="panel"><ImmoStandardDetails fields={{...Object.fromEntries(details.map(([k,v])=>[category?.champs.find(f=>f.key===k)?.label??k.replace(/_/g," "),displayDetail(v)])),...Object.fromEntries((Array.isArray(special.equipements)?special.equipements:[]).filter((x):x is string=>typeof x==="string").map(x=>[x,"Oui (déclaré)"])), "Type de bien":a.sous_categorie,"Transaction":String(special.transaction??""),"Commune":a.ville,"Code postal":a.code_postal??"","Surface annoncée":Number(special.surface)>0?special.surface+" m²":"","Pièces":String(special.pieces??""),"Chambres":String(special.chambres??""),"Prix relevé":a.prix===null?"Non renseigné":a.prix.toLocaleString("fr-FR")+" €","Prix au m²":a.prix!==null&&Number(special.surface)>0&&/^(vente|achat|immobilier neuf)$/i.test(String(special.transaction))?Math.round(a.prix/Number(special.surface)).toLocaleString("fr-FR")+" €/m²":"Non renseigné","Salle de bains":String(special.salles_de_bain??""),"Surface du terrain":Number(special.surface_terrain)>0?special.surface_terrain+" m²":"","Année de construction":String(special.annee_construction??""),"DPE":String(special.classe_energie??""),"GES":String(special.classe_ges??""),"Numéro du DPE":String(special.numero_dpe??""),"Dépenses énergétiques estimées":String(special.depenses_energetiques??""),"Vidéo":video?"Disponible":"Non renseigné","Visite virtuelle 360°":tourUrl?"Disponible":"Non renseigné","Plan du logement":special.plan_url?"Déclaré":"Non renseigné"}}/></section>:details.length>0&&<section className="panel"><h2>Caractéristiques</h2><dl>{details.map(([k,v])=><div key={k}><dt>{category?.champs.find(f=>f.key===k)?.label??k.replace(/_/g," ")}</dt><dd>{displayDetail(v)}</dd></div>)}</dl></section>}
 {a.categorie==="immobilier"&&<><ImmoFacts reference={String(special.reference_agence??special.reference??"")} published={a.created_at} updated={String(special.date_mise_a_jour??"")} price={a.prix} previous={a.prix_precedent} energy={String(special.depenses_energetiques??"")} plan={String(special.plan_url??"")}/><ImmoEnergyPanel dpe={String(special.classe_energie??"")} ges={String(special.classe_ges??"")} number={String(special.numero_dpe??"")} code={typeof special.localisation==="object"&&special.localisation!==null&&"code" in special.localisation&&typeof special.localisation.code==="string"?special.localisation.code:""}/><div id="immo-quartier"><PublicLocationMap property locality={[a.ville,a.code_postal].filter(Boolean).join(" · ")} publicAddress={typeof special.adresse_bien_publique==="string"?special.adresse_bien_publique:""} communeCode={typeof special.localisation==="object"&&special.localisation!==null&&"code" in special.localisation&&typeof special.localisation.code==="string"?special.localisation.code:""} communePoint={typeof special.localisation==="object"&&special.localisation!==null&&"latitude" in special.localisation&&"longitude" in special.localisation&&typeof special.localisation.latitude==="number"&&typeof special.localisation.longitude==="number"?{lat:special.localisation.latitude,lon:special.localisation.longitude}:undefined}/></div><NeighborhoodLinks city={a.ville} postal={a.code_postal||""}/></>}
 </div><aside>
 <section className="panel"><div className="price" style={a.categorie==="immobilier"?immoDetailPriceStyle:undefined}>{a.prix==null?"Prix non renseigné":a.prix.toLocaleString("fr-FR")+" €"}</div><ListingPriceInfo price={a.prix} previous={a.prix_precedent} tax={tax}/>{seasonal&&<p style={{fontWeight:700,color:"#405470",margin:"5px 0 10px"}}>{stay?units[stay.unit]:"Unité du tarif non renseignée"}</p>}
 <p style={{fontWeight:800}}>{category?.nom??a.categorie} · {a.sous_categorie}</p>
 <p>📍 {a.ville}{a.code_postal?" ("+a.code_postal+")":""}</p>
 <p style={{fontSize:12,color:"#586981"}}>Annonce publiée le {new Date(a.created_at).toLocaleDateString("fr-FR")}</p></section>
 <RealAgencyIdentity ownerId={a.user_id} sellerType={String(special.type_vendeur??"")} locality={[a.ville,a.code_postal].filter(Boolean).join(" · ")} property={a.categorie==="immobilier"}/><section className="panel"><h2>Contacter le vendeur</h2><ContacterVendeur annonceId={a.id} ownerId={a.user_id} marketplace title={a.titre} visit={a.categorie==="immobilier"}/></section>{delivery}{a.categorie==="immobilier"&&/^(vente|achat|immobilier neuf)$/i.test(String(special.transaction))&&<div id="immo-financement"><ImmoFinance initialPrice={a.prix??0}/></div>}{a.categorie!=="immobilier"&&<PublicLocationMap locality={[a.ville,a.code_postal].filter(Boolean).join(" · ")} ownerId={a.user_id}/>}
 {a.categorie==="immobilier"&&!/^(vente|achat|immobilier neuf)$/i.test(String(special.transaction))&&<section id="immo-financement" className="panel"><h2>Budget du logement</h2><p>{a.prix===null?"Loyer non renseigné":a.prix.toLocaleString("fr-FR")+" € — montant déclaré"}</p><p>Consultez les références locatives dans le marché immobilier.</p></section>}{a.categorie==="immobilier"&&<ImmoCommunePrice code={typeof special.localisation==="object"&&special.localisation!==null&&"code" in special.localisation&&typeof special.localisation.code==="string"?special.localisation.code:""} city={a.ville} postal={a.code_postal||""} propertyType={a.sous_categorie} price={a.prix} surface={Number(special.surface)||null} transaction={String(special.transaction??"")}/>}{a.categorie==="immobilier"&&<section id="immo-mia" className="panel"><h2>MIA · Assistance immobilière</h2><p>Recherchez des biens similaires par la voix ou par écrit avec MIA, disponible en bas de page.</p><a href={"/recherche?q="+encodeURIComponent(a.sous_categorie+" "+a.ville)}>Rechercher des biens similaires →</a></section>}{seasonal&&<StayCalendar id={a.id} ownerId={a.user_id} price={a.prix} initial={stay} travel={travel}/>}
 <section className="panel actions"><h2 style={{margin:"0 0 4px"}}>Cette annonce vous intéresse ?</h2>
 
 <div style={{background:"#f2f7ff",border:"1px solid #dbe7f5",borderRadius:13,padding:15,marginTop:15}}><strong>🔒 Paiement Confiance</strong><p style={{fontSize:13,lineHeight:1.55,color:"#506886"}}>Bientôt, un partenaire agréé pourra sécuriser le règlement et permettre aux deux parties de suivre la transaction. Aucun paiement actif actuellement.</p><a href="/paiement-confiance" style={{display:"block",background:"#ffdb00",padding:"11px 13px",borderRadius:9,color:"#092451",fontWeight:800,textDecoration:"none",textAlign:"center"}}>Découvrir le service →</a></div>
 </section></aside></div>
 {a.categorie==="immobilier"&&<ImmoPublicDossier compact hideEnergy code={typeof special.localisation==="object"&&special.localisation!==null&&"code" in special.localisation&&typeof special.localisation.code==="string"?special.localisation.code:""} city={a.ville} postal={a.code_postal||""} ges={String(special.classe_ges??"")} price={a.prix} surface={Number(special.surface)||null} transaction={String(special.transaction??"")} dpe={String(special.classe_energie??"")} dpeNumber={String(special.numero_dpe??"")} propertyType={a.sous_categorie}/>}
 {a.categorie==="immobilier"&&<AgencyMore ownerId={a.user_id} id={a.id}/>}
 </main>;
}
