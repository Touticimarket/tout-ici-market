"use client";

import {useEffect,useState,type FormEvent,type ReactNode} from "react";
import {supabase} from "../lib/supabaseClient";

/**
 * Portail d'accès TOUT ICI ANNONCES.
 * Le contenu du site n'est rendu dans le navigateur qu'après vérification
 * de l'identité Supabase. L'accès aux annonces est aussi protégé par RLS.
 */
export default function SiteAccessGate({children}:{children:ReactNode}){
 const [checking,setChecking]=useState(true);
 const [connected,setConnected]=useState(false);
 const [mode,setMode]=useState<"connexion"|"inscription">("inscription");
 const [email,setEmail]=useState("");
 const [password,setPassword]=useState("");
 const [loading,setLoading]=useState(false);
 const [error,setError]=useState("");
 const [notice,setNotice]=useState("");

 useEffect(()=>{
  let alive=true;
  const {data:{subscription}}=supabase.auth.onAuthStateChange((event,session)=>{
   if(!alive)return;
   if(event==="SIGNED_OUT"){
    setConnected(false);
    setChecking(false);
   }else if(event==="SIGNED_IN"&&session?.user?.id){
    setConnected(true);
    setChecking(false);
    setError("");
   }
  });
  void supabase.auth.getUser().then(({data,error})=>{
   if(!alive)return;
   setConnected(!error&&Boolean(data.user?.id));
   setChecking(false);
  }).catch(()=>{
   if(!alive)return;
   setConnected(false);
   setChecking(false);
   setError("Connexion au service d'identification momentanément indisponible.");
  });
  return()=>{alive=false;subscription.unsubscribe();};
 },[]);

 async function emailAuth(event:FormEvent<HTMLFormElement>){
  event.preventDefault();
  if(loading)return;
  setError("");setNotice("");
  const address=email.trim().toLowerCase();
  if(!address||password.length<8){setError("Saisissez un e-mail valide et un mot de passe d'au moins 8 caractères.");return;}
  setLoading(true);
  try{
   if(mode==="inscription"){
    const {data,error:authError}=await supabase.auth.signUp({
     email:address,password,
     options:{emailRedirectTo:window.location.origin+"/compte"}
    });
    if(authError)throw authError;
    if(data.session?.user){setConnected(true);setChecking(false);}
    else setNotice("Compte demandé. Consultez votre boîte mail et confirmez votre adresse avant de vous connecter.");
   }else{
    const {data,error:authError}=await supabase.auth.signInWithPassword({email:address,password});
    if(authError)throw authError;
    if(data.user){setConnected(true);setChecking(false);}
   }
  }catch(e){
   setError(e instanceof Error?e.message:"Connexion impossible. Réessayez.");
  }finally{setLoading(false);}
 }
 async function googleAuth(){
  if(loading)return;
  setLoading(true);setError("");setNotice("");
  try{
   // L'URL /compte est déjà utilisée par le site pour son OAuth Google.
   const {error:authError}=await supabase.auth.signInWithOAuth({
    provider:"google",options:{redirectTo:window.location.origin+"/compte"}
   });
   if(authError)throw authError;
  }catch(e){
   setError(e instanceof Error?e.message:"La connexion Google n'a pas démarré.");
   setLoading(false);
  }
 }
 if(checking)return <div className="tim-auth-loading" role="status" aria-live="polite">
  <img src="/tout-ici-annonces-officiel.svg" alt="TOUT ICI ANNONCES"/>
  <p>Vérification de votre compte…</p>
  <style>{`html body:has(.tim-auth-loading){background:#f5f8fe!important}.tim-auth-loading{min-height:100vh;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:14px;font-family:Arial,sans-serif;color:#14295a}.tim-auth-loading img{width:min(270px,75vw);height:auto}.tim-auth-loading p{font-size:16px}`}</style>
 </div>;
 if(connected)return <>{children}</>;
 return <main className="tim-auth-entry">
  <style>{`
   html body:has(.tim-auth-entry){background:#f5f8fe!important;margin:0!important}
   .tim-auth-entry{font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;min-height:100vh;padding:32px 16px;display:grid;place-items:center;background:radial-gradient(circle at 10% 12%,#e6efff 0,transparent 35%),radial-gradient(circle at 87% 90%,#fff5cf 0,transparent 34%),#f5f8fe;color:#092451}
   .tim-auth-entry *{box-sizing:border-box}
   .tim-auth-entry .auth-card{width:min(100%,520px);border:1px solid #dfe7f3;border-radius:20px;background:#fff;box-shadow:0 18px 55px #0f317b1c;padding:clamp(23px,4.2vw,38px)}
   .tim-auth-entry .auth-logo{display:block;width:min(270px,80%);height:93px;object-fit:contain;object-position:left center;margin-bottom:12px}
   .tim-auth-entry h1{font-size:clamp(25px,3vw,32px);line-height:1.16;margin:9px 0 11px;font-weight:900;color:#082759}
   .tim-auth-entry .intro{font-size:15px;line-height:1.55;color:#425675;margin:0 0 22px}
   .tim-auth-entry .mode-row{display:flex;gap:6px;border-radius:11px;padding:5px;background:#edf3ff;margin:0 0 20px}
   .tim-auth-entry .mode-row button{flex:1;background:transparent;border:0;border-radius:9px;font-size:15px;font-weight:850;padding:13px 10px;color:#294a83;cursor:pointer}
   .tim-auth-entry .mode-row button[aria-pressed=true]{background:#fff;box-shadow:0 2px 6px #18347715;color:#0637bc}
   .tim-auth-entry label{display:block;font-size:14px;font-weight:800;margin:0 0 13px;color:#122c58}
   .tim-auth-entry label input{display:block;width:100%;margin-top:7px;border-radius:10px;padding:13px 14px;border:1px solid #b9c9e2;font-size:16px;background:#fff;color:#0c2958;min-height:49px}
   .tim-auth-entry input:focus-visible,.tim-auth-entry button:focus-visible{outline:3px solid #ffdc5e;outline-offset:2px}
   .tim-auth-entry .primary{width:100%;border:0;border-radius:10px;background:#0e3abf;color:#fff;padding:15px;font-size:16px;font-weight:850;cursor:pointer;margin-top:3px;min-height:50px}
   .tim-auth-entry .primary:hover{background:#072e9a}
   .tim-auth-entry button:disabled{opacity:.55;cursor:wait}
   .tim-auth-entry .divider{display:flex;align-items:center;gap:12px;margin:21px 0;color:#6b7b96;font-size:12px}
   .tim-auth-entry .divider:before,.tim-auth-entry .divider:after{content:'';flex:1;height:1px;background:#dfe6f2}
   .tim-auth-entry .google{width:100%;background:#fff;color:#10346e;border:1px solid #c1cfe5;border-radius:10px;font-size:15px;font-weight:800;padding:13px;cursor:pointer;min-height:48px}
   .tim-auth-entry .google:hover{background:#f0f5ff}
   .tim-auth-entry .notice{font-size:13px;line-height:1.5;padding:11px 12px;border-radius:9px;background:#edf8f1;color:#076137;margin:12px 0 0}
   .tim-auth-entry .error{background:#fff1f0;color:#a6232b}
   .tim-auth-entry .conditions{font-size:12px;color:#5a6c85;margin:19px 0 0;line-height:1.6;text-align:center}
   .tim-auth-entry .conditions a{color:#0a3ab2;text-decoration:underline}
   .tim-auth-entry .already{font-size:13px;margin:11px 0 0;color:#465b7c;text-align:center}
   @media(max-width:480px){.tim-auth-entry{padding:18px 12px}.tim-auth-entry .auth-card{padding:22px 17px}.tim-auth-entry .auth-logo{height:70px}}
  `}</style>
  <section className="auth-card" aria-label="Connexion ou création de compte">
   <img className="auth-logo" src="/tout-ici-annonces-officiel.svg" alt="TOUT ICI ANNONCES"/>
   <h1>Bienvenue sur TOUT ICI ANNONCES</h1>
   <p className="intro">Un compte est nécessaire pour accéder aux annonces, publier et échanger avec les autres membres.</p>
   <div className="mode-row" role="group" aria-label="Choisir le mode de connexion">
    <button type="button" aria-pressed={mode==="inscription"} onClick={()=>{setMode("inscription");setError("");setNotice("");}}>Créer mon compte</button>
    <button type="button" aria-pressed={mode==="connexion"} onClick={()=>{setMode("connexion");setError("");setNotice("");}}>Se connecter</button>
   </div>
   <form onSubmit={emailAuth}>
    <label>Adresse e-mail<input type="email" name="email" autoComplete="email" required value={email} onChange={event=>setEmail(event.target.value)} placeholder="votre@email.fr"/></label>
    <label>Mot de passe<input type="password" name="password" autoComplete={mode==="inscription"?"new-password":"current-password"} minLength={8} required value={password} onChange={event=>setPassword(event.target.value)} placeholder="Au moins 8 caractères"/></label>
    <button className="primary" type="submit" disabled={loading}>{loading?"Vérification…":mode==="inscription"?"Créer mon compte":"Accéder à mon compte"}</button>
   </form>
   <div className="divider">ou</div>
   <button className="google" type="button" onClick={googleAuth} disabled={loading}>Continuer avec Google</button>
   {error&&<p className="notice error" role="alert">{error}</p>}
   {notice&&<p className="notice" role="status">{notice}</p>}
   <p className="already">Les membres déjà inscrits peuvent se connecter avec leur compte existant.</p>
   <p className="conditions">Accès réservé aux comptes personnels. Le site et les fonctions de dépôt et de messagerie ne sont accessibles qu'après connexion.</p>
  </section>
 </main>;
}
