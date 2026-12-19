import type {Metadata} from "next";
import {showroomIndexHref, showrooms} from "../../lib/showrooms";
import {autoSpecimens} from "../../lib/autoSpecimens";
import {autoShowroomStyles} from "../../components/autoShowroomStyles";

export const metadata: Metadata = {title: "Annuaire des concessionnaires et garages", robots: {index: false, follow: false}};

const branches = [...new Map(autoSpecimens.map(record => [JSON.stringify([record.g,record.shop,record.city]),record])).values()];
const cities = [...new Set(branches.map(r=>r.city))].sort((a,b)=>a.localeCompare(b,"fr"));
const norm=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();

export default async function Page({searchParams}: {searchParams: Promise<{ville?:string;marque?:string}>}) {
  const params=await searchParams;
  const ville=typeof params.ville==="string"?params.ville:"";
  const marque=typeof params.marque==="string"?params.marque:"";
  const selected=branches.filter(r=>(!ville||r.city===ville)&&(!marque||norm(r.shop+" "+r.g).includes(norm(marque))));
  const visibleCities=cities.filter(c=>selected.some(r=>r.city===c));
  return <main className="auto-showroom-page">
    <style>{autoShowroomStyles}{`
    .auto-directory-filter{display:flex;flex-wrap:wrap;gap:14px;align-items:end;background:#f2f6fc;border:1px solid #d5e0ec;padding:20px;border-radius:14px;margin:20px 0}
    .auto-directory-filter label{display:grid;gap:6px;flex:1 1 200px;font-size:17px;font-weight:800}
    .auto-directory-filter input,.auto-directory-filter select{width:100%;min-height:48px;padding:10px;border:1px solid #aebfd5;border-radius:8px;font:inherit;background:white;color:#082653}
    .auto-directory-filter button{border:0;cursor:pointer}
    .auto-directory-city{margin:28px 0 12px;font-size:29px;font-weight:850;border-bottom:3px solid #ffdb00;padding-bottom:8px}
    .auto-directory-branch{display:flex;flex-direction:column;gap:8px;padding:20px;border:1px solid #d5e0ec;border-radius:12px;background:white;color:#082653;text-decoration:none}
    .auto-directory-branch h3{margin:0;font-size:22px;line-height:1.25;font-weight:850}
    .auto-directory-branch p{margin:0;font-size:17px}
    .auto-directory-branch .auto-showroom-primary{margin-top:auto;justify-content:center;text-align:center}
    `}</style>
    <nav className="auto-showroom-nav" aria-label="Navigation automobile"><a href="/automobile/voitures">← Voir toutes les voitures</a><a href="/annuaire-professionnels">Annuaire de tous les professionnels</a></nav>
    <h1>Annuaire des concessionnaires et garages</h1>
    <p>Retrouvez les établissements automobiles référencés, classés par ville et par enseigne.</p>
    <form className="auto-directory-filter" action={showroomIndexHref}>
      <label>Ville<select name="ville" defaultValue={ville}><option value="">Toutes les villes</option>{cities.map(c=><option key={c}>{c}</option>)}</select></label>
      <label>Marque ou enseigne<input name="marque" defaultValue={marque} placeholder="Mercedes, CUPRA, Renault…" /></label>
      <button className="auto-showroom-primary" type="submit">Rechercher</button><a href={showroomIndexHref}>Réinitialiser</a>
    </form>
    <p><strong>{selected.length} établissements référencés</strong></p>
    {visibleCities.map(city=><section key={city}><h2 className="auto-directory-city">{city}</h2><div className="auto-showroom-directory">{selected.filter(r=>r.city===city).sort((a,b)=>a.shop.localeCompare(b.shop,"fr")).map(r=>{
      const group=showrooms.find(s=>s.group===r.g&&!s.dealership);
      const dedicated=showrooms.find(s=>s.group===r.g&&s.dealership===r.shop);
      const href=dedicated?showroomIndexHref+"/"+dedicated.slug:showroomIndexHref+"/"+group?.slug+"?"+new URLSearchParams({concession:r.shop,ville:r.city}).toString();
      const count=autoSpecimens.filter(x=>x.g===r.g&&x.shop===r.shop&&x.city===r.city).length;
      return <a className="auto-directory-branch" key={r.g+"|"+r.shop} href={href}><h3>{r.shop}</h3><p>{r.g}</p><p>{city} · {count} véhicule{count===1?"":"s"} référencé{count===1?"":"s"}</p><span className="auto-showroom-primary">Voir les véhicules →</span></a>
    })}</div></section>)}
    {!selected.length&&<p>Aucun établissement ne correspond à cette recherche.</p>}
  </main>;
}
