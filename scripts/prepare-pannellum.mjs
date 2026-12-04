import {mkdirSync,cpSync,existsSync} from "node:fs";
import {join} from "node:path";
const source=join(process.cwd(),"node_modules","pannellum","build");
const target=join(process.cwd(),"public","vendor","pannellum");
if(!existsSync(join(source,"pannellum.js"))||!existsSync(join(source,"pannellum.css")))throw Error("Fichiers Pannellum absents");
mkdirSync(target,{recursive:true});
cpSync(source,target,{recursive:true});
const license=join(process.cwd(),"node_modules","pannellum","LICENSE");
if(existsSync(license))cpSync(license,join(target,"LICENSE"));
