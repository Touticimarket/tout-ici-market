/**
 * Normalisation contrôlée d'un flux autorisé de petites annonces.
 * Aucun enregistrement n'est publié directement.
 */
export type Vertical = "automobile" | "immobilier";
export type ImportedListing = {
  sourceId: string; externalId: string; vertical: Vertical;
  title: string; description: string; price: number | null;
  currency: "EUR"; city: string; postalCode: string;
  images: string[]; status: "active" | "removed";
  updatedAt: string | null; attributes: Record<string, string | number | boolean | null>;
};
export class FeedError extends Error {}
type Raw = Record<string, unknown>;
function text(value: unknown, max = 800): string {
  return typeof value === "string" || typeof value === "number" ? String(value).trim().slice(0,max) : "";
}
function field(raw: Raw, keys: string[]): unknown {
  for (const key of keys) if (raw[key] !== undefined && raw[key] !== null) return raw[key];
  return undefined;
}
function numeric(value: unknown): number | null {
  if (value === undefined || value === null || value === "") return null;
  const n = typeof value === "string" ? Number(value.replace(/\s/g,"").replace(",",".")) : Number(value);
  return Number.isFinite(n) && n >= 0 ? Math.round(n * 100) / 100 : null;
}
export function normalizeListing(raw: Raw, sourceId: string, vertical: Vertical): ImportedListing {
  const externalId = text(field(raw,["external_id","externalId","reference","ref","id"]),120);
  if (!externalId || !/^[\w.:-]{1,120}$/.test(externalId)) throw new FeedError("Identifiant externe manquant ou invalide");
  const title = text(field(raw,["title","titre","name"]),180);
  if (!title) throw new FeedError(`Annonce ${externalId} : titre manquant`);
  const rawStatus = text(field(raw,["status","statut","availability"]),50).toLowerCase();
  const status = ["removed","deleted","sold","rented","inactive","supprime","vendu","loue"].includes(rawStatus) ? "removed" : "active";
  const price = numeric(field(raw,["price","prix","amount"]));
  if (status==="active" && price===null) throw new FeedError(`Annonce ${externalId} : prix invalide`);
  const imagesRaw = field(raw,["images","photos","pictures"]);
  const images = (Array.isArray(imagesRaw)?imagesRaw:typeof imagesRaw==="string"?imagesRaw.split("|"):[])
    .filter((x):x is string=>typeof x==="string")
    .map(x=>x.trim()).filter(x=>{try{const u=new URL(x);return u.protocol==="https:";}catch{return false;}})
    .slice(0,20);
  const updated = text(field(raw,["updated_at","updatedAt","modified_at"]),80);
  const d = updated && !Number.isNaN(Date.parse(updated)) ? new Date(updated).toISOString() : null;
  const rawAttributes = field(raw,["attributes","caracteristiques","details"]);
  const attributes:ImportedListing["attributes"] = {};
  if (rawAttributes && typeof rawAttributes==="object" && !Array.isArray(rawAttributes)) {
    for (const [k,v] of Object.entries(rawAttributes as Raw).slice(0,70)) {
      if (/^[a-zA-Z0-9_-]{1,64}$/.test(k) && (typeof v==="string"||typeof v==="number"||typeof v==="boolean"||v===null))
        attributes[k]=typeof v==="string"?v.slice(0,500):v;
    }
  }
  return {
    sourceId,externalId,vertical,title,
    description:text(field(raw,["description","texte"]),12000),
    price,currency:"EUR",city:text(field(raw,["city","ville"]),130),
    postalCode:text(field(raw,["postal_code","postalCode","cp"]),15),
    images,status,updatedAt:d,attributes,
  };
}
export function normalizeFeed(input: unknown, sourceId: string, vertical: Vertical) {
  if (!Array.isArray(input)) throw new FeedError("Le flux doit contenir un tableau d'annonces JSON.");
  if (input.length>500) throw new FeedError("Limite de 500 annonces par lot.");
  if (!/^[a-z0-9_-]{3,80}$/.test(sourceId)) throw new FeedError("Identifiant de passerelle invalide.");
  const found = new Set<string>();
  const listings:ImportedListing[]=[];
  const errors:{row:number;message:string}[]=[];
  input.forEach((value,i)=>{
    try{
      if(!value||typeof value!=="object"||Array.isArray(value))throw new FeedError("Format de ligne invalide");
      const row=normalizeListing(value as Raw,sourceId,vertical);
      if(found.has(row.externalId))throw new FeedError("Référence dupliquée dans le lot");
      found.add(row.externalId);listings.push(row);
    }catch(error){errors.push({row:i+1,message:error instanceof Error?error.message:"Erreur inconnue"});}
  });
  return {listings,errors,received:input.length,valid:listings.length,rejected:errors.length};
}
