"use client";
import {useState} from "react";
export default function ValidatedHomeImage({src,fallback,alt,loading,logo=false}:{src:string;fallback:string;alt:string;loading?:"lazy"|"eager";logo?:boolean}){
 const [failed,setFailed]=useState(false);
 return <img src={failed?fallback:src} alt={alt} loading={loading} onError={()=>setFailed(true)} style={logo?{visibility:"visible",mixBlendMode:"normal"}:undefined}/>;
}
