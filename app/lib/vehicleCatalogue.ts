import {supabase} from "./supabaseClient";

export type VehicleCatalogueKind="auto"|"moto";
export type VehicleCatalogueLevel="marque"|"modele"|"finition";
export type VehicleOption={id:string;nom:string};

const tables={
 auto:{marque:"marques_auto",modele:"modeles_auto",finition:"finitions_auto"},
 moto:{marque:"moto_marques",modele:"moto_modeles",finition:"moto_versions"}
} as const;

/** Lit chaque page du catalogue, sans s'arrêter aux 1 000 premiers résultats.
 * Les tables moto sont distinctes de celles des voitures. */
export async function loadVehicleCatalogue(
 kind:VehicleCatalogueKind,
 level:VehicleCatalogueLevel,
 parentId?:string
):Promise<VehicleOption[]>{
 if(level!=="marque"&&!parentId)return [];
 const results:VehicleOption[]=[];
 const pageSize=1000;
 const parentColumn=level==="modele"?"marque_id":"modele_id";
 for(let offset=0;offset<100000;offset+=pageSize){
  let query=supabase.from(tables[kind][level])
   .select("id,nom",{count:"exact"})
   .order("nom",{ascending:true})
   .order("id",{ascending:true})
   .range(offset,offset+pageSize-1);
  if(level!=="marque"&&parentId)query=query.eq(parentColumn,parentId);
  const {data,error,count}=await query;
  if(error)throw error;
  if(!data?.length)break;
  results.push(...data.filter((item):item is VehicleOption=>
   typeof item.id==="string"&&typeof item.nom==="string"&&item.nom.trim().length>0
  ));
  if((count!==null&&offset+data.length>=count)||data.length<pageSize)break;
 }
 return results;
}
