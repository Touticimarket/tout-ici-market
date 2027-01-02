"use client";
import {useMemo,useState} from "react";

type RecordRow=Record<string,string>;
type FieldKey="reference"|"marque"|"modele"|"version"|"annee"|"kilometrage"|"carburant"|"prix"|"ville"|"description"|"photo";
const FIELDS:{key:FieldKey;label:string;alternatives:string[]}[]=[
 {key:"reference",label:"Identifiant externe",alternatives:["id","identifiant","reference","ref","stock_id","vehicle_id","identifiant externe"]},
 {key:"marque",label:"Marque *",alternatives:["marque","brand","make","manufacturer","constructeur"]},
 {key:"modele",label:"Modèle *",alternatives:["modele","modèle","model","version_modele"]},
 {key:"version",label:"Version / finition",alternatives:["version","finition","trim","variant"]},
 {key:"annee",label:"Année",alternatives:["annee","année","year","millesime"]},
 {key:"kilometrage",label:"Kilométrage",alternatives:["kilometrage","kilométrage","mileage","km"]},
 {key:"carburant",label:"Énergie",alternatives:["carburant","fuel","energie","énergie"]},
 {key:"prix",label:"Prix (€) *",alternatives:["prix","price","price_eur","montant"]},
 {key:"ville",label:"Ville",alternatives:["ville","city","localite","localité","commune"]},
 {key:"description",label:"Description",alternatives:["description","details","texte"]},
 {key:"photo",label:"URL photo (facultatif)",alternatives:["photo","image","photo_url","image_url","photos"]}
];
const clean=(s:string)=>s.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"");
function parseCsv(src:string):RecordRow[]{
 const first=src.split(/\r?\n/,1)[0]??"";
 const delim=[";",",","\t"].sort((a,b)=>first.split(b).length-first.split(a).length)[0];
 const matrix:string[][]=[];let line:string[]=[];let value="";let quoted=false;
 for(let i=0;i<src.length;i++){
  const c=src[i];
  if(c==='"'&&quoted&&src[i+1]==='"'){value+='"';i++;continue;}
  if(c==='"'){quoted=!quoted;continue;}
  if(!quoted&&c===delim){line.push(value);value="";continue;}
  if(!quoted&&(c==="\n"||c==="\r")){
   if(c==="\r"&&src[i+1]==="\n")i++;
   line.push(value);value="";if(line.some(v=>v.trim()))matrix.push(line);line=[];continue;
  }
  value+=c;
 }
 if(quoted)throw Error("Fichier CSV : guillemet non refermé.");
 line.push(value);if(line.some(v=>v.trim()))matrix.push(line);
 const head=matrix.shift()?.map(s=>s.trim().replace(/^\uFEFF/,""))??[];
 if(head.length<2)throw Error("Le CSV doit contenir au moins deux colonnes.");
 if(matrix.length>3000)throw Error("Limite de 3 000 annonces par fichier de prévisualisation.");
 return matrix.map(cols=>Object.fromEntries(head.map((k,i)=>[k,(cols[i]??"").trim()])));
}
function parseXml(src:string):RecordRow[]{
 const dom=new DOMParser().parseFromString(src,"application/xml");
 if(dom.querySelector("parsererror"))throw Error("Fichier XML invalide.");
 const nodes=Array.from(dom.querySelectorAll("annonce,vehicule,vehicle,item,listing"));
 if(!nodes.length)throw Error("XML : aucun élément annonce, vehicule, vehicle, item ou listing.");
 if(nodes.length>3000)throw Error("Limite de 3 000 annonces par fichier de prévisualisation.");
 return nodes.map(el=>Object.fromEntries(Array.from(el.children).map(child=>[child.tagName,(child.textContent??"").trim()])));
}
const csvSafe=(v:string)=>{
 const str=/^[=+\-@\t\r]/.test(v)?"'"+v:v;
 return '"'+str.replace(/"/g,'""')+'"';
};
function download(text:string,name:string){
 const url=URL.createObjectURL(new Blob(["\uFEFF",text],{type:"text/csv;charset=utf-8"}));
 const a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();
 window.setTimeout(()=>URL.revokeObjectURL(url),2000);
}
export default function ImportExportPage(){
 const [name,setName]=useState("");const [rows,setRows]=useState<RecordRow[]>([]);
 const [columns,setColumns]=useState<string[]>([]);const [mapping,setMapping]=useState<Record<FieldKey,string>>({} as Record<FieldKey,string>);
 const [error,setError]=useState("");const [busy,setBusy]=useState(false);
 const preview=useMemo(()=>rows.map(row=>Object.fromEntries(FIELDS.map(f=>[f.key,row[mapping[f.key]]??""])) as RecordRow),[rows,mapping]);
 const invalid=useMemo(()=>preview.filter(row=>!row.marque||!row.modele||!row.prix||!Number.isFinite(Number(row.prix.replace(/\s/g,"").replace(",",".")))).length,[preview]);
 async function onFile(file?:File){
  if(!file)return;setBusy(true);setError("");setRows([]);setColumns([]);setName(file.name);
  try{
   if(file.size>2*1024*1024)throw Error("Fichier trop volumineux : maximum 2 Mo pour cet aperçu.");
   const ext=file.name.toLowerCase().split(".").pop();
   if(ext!=="csv"&&ext!=="xml"&&ext!=="txt")throw Error("Utilise un fichier CSV ou XML. Excel XLSX viendra avec le connecteur complet.");
   const text=await file.text();const data=ext==="xml"?parseXml(text):parseCsv(text);
   if(!data.length)throw Error("Ce fichier ne contient aucune annonce.");
   const cols=Array.from(new Set(data.flatMap(row=>Object.keys(row))));
   const guess={} as Record<FieldKey,string>;
   FIELDS.forEach(f=>{guess[f.key]=cols.find(c=>[f.key,...f.alternatives].map(clean).includes(clean(c)))??"";});
   setColumns(cols);setMapping(guess);setRows(data);
  }catch(e){setError(e instanceof Error?e.message:"Erreur de lecture du fichier.");}
  finally{setBusy(false);}
 }
 function exportNormalized(){
  if(!preview.length)return;
  const keys=FIELDS.map(f=>f.key);
  const csv=[keys.map(csvSafe).join(";"),...preview.map(row=>keys.map(k=>csvSafe(row[k]??"")).join(";"))].join("\r\n");
  download(csv,"tout-ici-annonces-stock-normalise.csv");
 }
 function exportTemplate(){
  const keys=FIELDS.map(f=>f.key);
  const csv=[keys.map(csvSafe).join(";"),keys.map(k=>csvSafe(({reference:"STOCK-001",marque:"Renault",modele:"Clio",annee:"2020",prix:"12500",ville:"Strasbourg"} as Record<string,string>)[k]??"")).join(";")].join("\r\n");
  download(csv,"modele-import-stock-tout-ici.csv");
 }
 return <main className="flux-panel">
  <style>{`
    .flux-panel{box-sizing:border-box;max-width:1450px;margin:0 auto;padding:15px 20px 45px;font-family:Arial,Helvetica,sans-serif;color:#10294e;background:#fff}
    .flux-panel *{box-sizing:border-box}
    .flux-heading{border-radius:16px;background:linear-gradient(110deg,#08265b,#0d4f92);color:white;padding:26px;margin:0 0 18px}
    .flux-heading h1{font-size:clamp(25px,3vw,37px);margin:0 0 10px}.flux-heading p{margin:0;line-height:1.55}
    .flux-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
    .flux-card{border:1px solid #d6e3f3;border-radius:15px;padding:20px;box-shadow:0 2px 9px #0e356014;background:#fff}
    .flux-card h2{margin:0 0 12px;color:#0a3775;font-size:21px}
    .flux-panel .flux-muted{font-size:13px;color:#58718d;line-height:1.55}
    .flux-panel input[type=file]{display:block;width:100%;margin:16px 0;padding:13px;border:1px dashed #7e9bc3;border-radius:12px;background:#f4f8ff}
    .flux-panel button{cursor:pointer;border:0;border-radius:10px;padding:11px 16px;font-weight:800;background:#ffcf11;color:#0d2b57}
    .flux-panel button:disabled{opacity:.5;cursor:not-allowed}
    .flux-panel .flux-secondary{background:#e8f1fa;color:#0d3a76}
    .flux-panel .flux-alert{margin-top:12px;padding:12px;border-radius:10px;background:#fff0eb;color:#9e3b1a}
    .flux-panel .flux-info{margin-top:12px;padding:12px;border-radius:10px;background:#edf7f1;color:#246947}
    .flux-panel .flux-mapping{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:11px;margin:18px 0}
    .flux-panel label{display:block;font-size:13px;font-weight:700;color:#24476e}
    .flux-panel select{display:block;width:100%;margin-top:6px;border:1px solid #c2d6ea;border-radius:9px;padding:9px;background:#fff;color:#123052}
    .flux-panel .flux-overflow{overflow-x:auto;border:1px solid #dce5ef;border-radius:10px}
    .flux-panel table{width:100%;min-width:650px;border-collapse:collapse;font-size:13px}
    .flux-panel th,.flux-panel td{padding:9px;border-bottom:1px solid #e6edf5;text-align:left;white-space:nowrap;max-width:220px;overflow:hidden;text-overflow:ellipsis}
    .flux-panel th{background:#edf4fc}
    .flux-panel .flux-status{display:flex;gap:14px;flex-wrap:wrap;font-size:14px;margin:12px 0}
    @media(max-width:850px){.flux-grid,.flux-panel .flux-mapping{grid-template-columns:1fr}.flux-panel{padding:10px}}
  `}</style>
  <div className="flux-heading"><h1>Import / Export — Agent Flux</h1><p>Préparer les annonces des professionnels pour TOUT ICI ANNONCES, sans ressaisie manuelle.</p></div>
  <div className="flux-grid">
   <section className="flux-card"><h2>1. Importer un stock</h2><p className="flux-muted">Charge un fichier CSV ou XML. Les données restent dans ce navigateur : aucune annonce n'est publiée et rien n'est envoyé à notre base.</p>
    <input type="file" accept=".csv,.xml,.txt,text/csv,application/xml,text/xml" aria-label="Choisir le fichier de stock" onChange={e=>void onFile(e.target.files?.[0])}/>
    <p className="flux-muted">Formats actifs : CSV / XML (2 Mo, 3 000 lignes maximum). Les flux URL, API, SFTP et les fichiers Excel sont prévus dans les prochaines étapes sécurisées.</p>
    {busy&&<p role="status">Lecture du fichier…</p>}{error&&<p role="alert" className="flux-alert">{error}</p>}
   </section>
   <section className="flux-card"><h2>2. Exporter un fichier</h2><p className="flux-muted">Télécharger le modèle de colonnes ou exporter le fichier normalisé après vérification.</p>
    <div style={{display:"flex",gap:10,flexWrap:"wrap",marginTop:18}}>
     <button type="button" className="flux-secondary" onClick={exportTemplate}>Télécharger un modèle CSV</button>
     <button type="button" onClick={exportNormalized} disabled={!preview.length}>Exporter les données préparées</button>
    </div>
    <p className="flux-muted">L'export des annonces déjà publiées sur ton compte nécessitera une connexion sécurisée à Supabase.</p>
   </section>
  </div>
  {rows.length>0&&<section className="flux-card" style={{marginTop:18}}>
   <h2>3. Associer les colonnes</h2><p className="flux-muted">Fichier : {name}. Confirme le nom des colonnes à lire dans ton fichier. L'identifiant externe évitera les doublons lors d'une future synchronisation.</p>
   <div className="flux-mapping">{FIELDS.map(f=><label key={f.key}>{f.label}<select value={mapping[f.key]??""} onChange={e=>setMapping(prev=>({...prev,[f.key]:e.target.value}))}><option value="">— Ne pas importer —</option>{columns.map(c=><option key={c} value={c}>{c}</option>)}</select></label>)}</div>
   <div className="flux-status"><strong>{rows.length.toLocaleString("fr-FR")} ligne(s) préparée(s)</strong><span>{invalid===0?"Toutes les lignes ont les champs obligatoires":invalid+" ligne(s) à vérifier (marque, modèle ou prix)"}</span></div>
   <div className="flux-overflow"><table><thead><tr>{FIELDS.slice(0,9).map(f=><th key={f.key}>{f.label}</th>)}</tr></thead><tbody>{preview.slice(0,10).map((row,i)=><tr key={i}>{FIELDS.slice(0,9).map(f=><td key={f.key} title={row[f.key]??""}>{row[f.key]||"—"}</td>)}</tr>)}</tbody></table></div>
   <p className="flux-muted">Aperçu de 10 annonces maximum. Le téléchargement conserve toutes les lignes. La mise en ligne automatique reste désactivée.</p>
  </section>}
  <section className="flux-card" style={{marginTop:18}}><h2>À venir : connecter des flux professionnels autorisés</h2><p className="flux-muted">L'Agent Flux pourra ensuite synchroniser un fichier distant, un logiciel de gestion ou une API de partenaire, mettre à jour les prix, éviter les doublons et retirer les annonces vendues. Cela demandera une source et ses droits d'utilisation, puis une validation de sécurité avant activation.</p></section>
 </main>;
}
