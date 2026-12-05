"use client";
import {useEffect,useId,useMemo,useRef,useState,type KeyboardEvent} from "react";

type Option={id:string;nom:string;count?:number};
type Props={
 brands:Option[];
 value:string;
 onChange:(value:string)=>void;
 placeholder?:string;
 label?:string;
 allLabel?:string;
 disabled?:boolean;
 id?:string;
 commitExact?:boolean;
 allowCustom?:boolean;
};
const normalize=(text:string)=>text.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("fr").trim();
const compact=(value:string)=>value.replace(/[^a-z0-9]/g,"");

/** Recherche intuitive et liste complète, directement alimentée par Supabase. */
export default function BrandAutocomplete({
 brands,value,onChange,
 placeholder="Peugeot, Renault, BMW, BYD…",
 label="Saisir une marque",
 allLabel="Toutes les marques",
 disabled=false,id,commitExact=false,allowCustom=false
}:Props){
 const listId=useId();
 const [query,setQuery]=useState("");
 const [open,setOpen]=useState(false);
 const [editing,setEditing]=useState(false);
 const [active,setActive]=useState(-1);
 const closeTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const listRef=useRef<HTMLDivElement|null>(null);
 const inputRef=useRef<HTMLInputElement|null>(null);

 useEffect(()=>{
  if(!editing)setQuery(brands.find(item=>item.id===value)?.nom??(allowCustom?value:""));
 },[brands,value,editing,allowCustom]);
 useEffect(()=>()=>{if(closeTimer.current)clearTimeout(closeTimer.current);},[]);

 const selectedName=brands.find(item=>item.id===value)?.nom??(allowCustom?value:"");

 const items=useMemo(()=>{
  const term=normalize(query);
  if(!term)return brands;
  const compactTerm=compact(term);
  const starts:Option[]=[];
  const contains:Option[]=[];
  for(const item of brands){
   const name=normalize(item.nom);
   if(name.startsWith(term)||(compactTerm&&compact(name).startsWith(compactTerm)))starts.push(item);
   else if(term.length>1&&(name.includes(term)||(compactTerm&&compact(name).includes(compactTerm))))contains.push(item);
  }
  return [...starts,...contains];
 },[brands,query]);

 useEffect(()=>{if(open&&active>=0)listRef.current?.querySelector(`[data-option-index="${active}"]`)?.scrollIntoView?.({block:"nearest"});},[open,active]);

 const choose=(item:Option|null)=>{
  setEditing(false);
  setQuery(item?.nom??"");
  onChange(item?.id??"");
  setOpen(false);
  setActive(-1);
 };
 const onInputBlur=()=>{
  closeTimer.current=setTimeout(()=>{
   setOpen(false);
   setEditing(false);
   setQuery(selectedName);
  },160);
 };
 const onInputKeyDown=(event:KeyboardEvent<HTMLInputElement>)=>{
  if(event.key==="Escape"){setOpen(false);setActive(-1);return;}
  if(event.key==="ArrowDown"||event.key==="ArrowUp"){
   event.preventDefault();setOpen(true);
   setActive(i=>event.key==="ArrowDown"?Math.min(i+1,items.length-1):Math.max(i-1,0));
   return;
  }
  if(event.key==="Enter"&&open){
   const index=active>=0?active:(query.trim()?0:-1);
   if(index>=0&&items[index]){event.preventDefault();choose(items[index]);}
  }
 };
 return <div style={{position:"relative",minWidth:0}}>
  <div style={{position:"relative"}}>
   <input
    ref={inputRef}
    id={id}
    type="text"
    spellCheck={false}
    role="combobox"
    aria-label={label}
    aria-expanded={open&&!disabled}
    aria-autocomplete="list"
    aria-activedescendant={open&&active>=0?`${listId}-${active}`:undefined}
    aria-controls={open?listId:undefined}
    autoComplete="off"
    disabled={disabled}
    placeholder={placeholder}
    value={query}
    onFocus={()=>{if(closeTimer.current)clearTimeout(closeTimer.current);setOpen(true);setActive(-1);}}
    onBlur={onInputBlur}
    onChange={event=>{
     const next=event.target.value;
     const term=normalize(next);
     const exact=commitExact&&term?brands.find(item=>normalize(item.nom)===term):undefined;
     if(exact){choose(exact);return;}
     setEditing(true);setQuery(next);setOpen(true);setActive(-1);
     if(allowCustom)onChange(next);
     else if(value)onChange("");
    }}
    onKeyDown={onInputKeyDown}
    style={{paddingRight:36}}
   />
   <button
    type="button"
    aria-label={disabled?"Choisissez d'abord une marque":"Afficher toute la liste"}
    disabled={disabled}
    onMouseDown={event=>event.preventDefault()}
    onClick={()=>{if(closeTimer.current)clearTimeout(closeTimer.current);inputRef.current?.focus();setEditing(true);setQuery("");setActive(-1);setOpen(true);}}
    style={{position:"absolute",right:1,top:1,bottom:1,width:34,border:0,borderLeft:"1px solid #e1e8f2",background:"#f7faff",borderRadius:"0 9px 9px 0",cursor:disabled?"not-allowed":"pointer",fontSize:18,color:"#0a3570"}}
   >▾</button>
  </div>
  {open&&!disabled&&<div
   ref={listRef}
   id={listId}
   role="listbox"
   aria-label={label+" — options"}
   style={{position:"absolute",top:"calc(100% + 3px)",left:0,right:0,zIndex:50,maxHeight:320,overflowY:"auto",background:"white",border:"1px solid #bdcfe8",borderRadius:9,boxShadow:"0 8px 22px #12345140"}}
  >
   <button type="button" onMouseDown={event=>event.preventDefault()} onClick={()=>choose(null)}
    style={{display:"block",width:"100%",padding:"12px 10px",textAlign:"left",background:"#f4f8ff",color:"#10336e",fontWeight:800,border:"none",borderBottom:"1px solid #dae4f1",cursor:"pointer"}}>{allLabel}</button>
   {items.map((item,index)=><button
    type="button" role="option" id={`${listId}-${index}`} data-option-index={index} aria-selected={item.id===value} key={item.id}
    onMouseDown={event=>event.preventDefault()}
    onClick={()=>choose(item)}
    style={{display:"block",width:"100%",padding:"10px 12px",textAlign:"left",border:0,borderBottom:"1px solid #eef2f8",background:item.id===value?"#fff1c1":index===active?"#eaf3ff":"#fff",color:"#09295e",fontSize:15,cursor:"pointer"}}
   >{item.nom}{item.count!==undefined&&<span style={{float:"right",fontSize:12,color:"#345272"}}>{item.count} {item.count===1?"annonce":"annonces"}</span>}</button>)}
   {items.length===0?<div style={{padding:12,color:"#57677b"}}>{allowCustom?"Vous pouvez conserver cette saisie.":"Aucune option correspondante."}</div>:
    <div style={{position:"sticky",bottom:0,background:"#f4f8ff",padding:"7px 10px",fontSize:12,color:"#345272",borderTop:"1px solid #dfe9f3"}}>
     {items.length} {items.length===1?"résultat":"résultats"} — faites défiler pour parcourir la liste complète
    </div>}
  </div>}
 </div>;
}
