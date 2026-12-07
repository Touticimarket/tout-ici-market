import {audienceAllowed} from "./audience";
export type Recent={source:"auto"|"market";id:string};
const key="tim_recent_listings_v1",uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export function recentListings():Recent[]{try{if(!audienceAllowed())return [];const a=JSON.parse(sessionStorage.getItem(key)||"[]");return Array.isArray(a)?a.filter(x=>x&&(x.source==="auto"||x.source==="market")&&typeof x.id==="string"&&uuid.test(x.id)).slice(0,20):[]}catch{return []}}
export function rememberListing(source:Recent["source"],id:string){try{if(!audienceAllowed()||!uuid.test(id))return;sessionStorage.setItem(key,JSON.stringify([{source,id},...recentListings().filter(x=>x.source!==source||x.id!==id)].slice(0,20)))}catch{}}
export function clearRecent(){try{sessionStorage.removeItem(key)}catch{}}
