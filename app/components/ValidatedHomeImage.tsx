"use client";
export default function ValidatedHomeImage({fallback,alt,loading,logo=false}:{src:string;fallback:string;alt:string;loading?:"lazy"|"eager";logo?:boolean}){
 return <img src={fallback} alt={alt} loading={loading} style={logo?{visibility:"visible",mixBlendMode:"normal"}:undefined}/>;
}
