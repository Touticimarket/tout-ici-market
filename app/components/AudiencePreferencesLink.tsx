"use client";
export default function AudiencePreferencesLink(){return <button type="button" onClick={()=>window.dispatchEvent(new Event("tim-audience-preferences"))} style={{color:"inherit",background:"transparent",border:0,padding:"3px 0",font:"inherit",textAlign:"left",cursor:"pointer",textDecoration:"underline"}}>Préférences de mesure d’audience</button>}
