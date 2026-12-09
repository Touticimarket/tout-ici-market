"use client";
import {useEffect,useState} from "react";
import {supabase} from "../lib/supabaseClient";
type Stay={id:string;titre:string;ville:string;disponible_le:string};
export default function LastMinuteStays(){
 const [offers,setOffers]=useState<Stay[]>([]),[status,setStatus]=useState("Chargement des disponibilités…");
 useEffect(()=>{let active=true;
  async function load(){try{
   const {data,error}=await supabase.rpc("sejours_derniere_minute");
   if(error)throw error;
   if(active){setOffers(data??[]);setStatus(data?.length?"":"Aucun séjour disponible dans les sept prochains jours.")}
  }catch{if(active)setStatus("Disponibilités momentanément indisponibles.")}}
  void load();return()=>{active=false};
 },[]);
 return <aside className="last-minute-stays"><h2>Dernière minute</h2><p>Départs possibles dans les 7 prochains jours</p>
 {status&&<p role="status">{status}</p>}{offers.map(stay=><p key={stay.id}><a href={"/annonces/"+stay.id}><strong>{stay.titre}</strong></a><br/>{stay.ville} · Dès le {new Date(stay.disponible_le+"T12:00:00Z").toLocaleDateString("fr-FR",{day:"numeric",month:"long",timeZone:"Europe/Paris"})}</p>)}</aside>;
}
