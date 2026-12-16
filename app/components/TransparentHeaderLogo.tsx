"use client";
import ValidatedHomeImage from "./ValidatedHomeImage";
import {AccueilReferenceCrop} from "./AccueilReference";
export default function TransparentHeaderLogo(){
 return <AccueilReferenceCrop crop={[52,0,305,122]} alt="TOUT ICI ANNONCES" homeOnly><ValidatedHomeImage src="/accueil-valide/logo.webp" fallback="/logo%20toutici%20annonces4.png" alt="TOUT ICI ANNONCES" logo/></AccueilReferenceCrop>;
}
