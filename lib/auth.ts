import "server-only";
import {createHmac,scryptSync,timingSafeEqual} from "crypto";
import {cookies,headers} from "next/headers";
import {redirect} from "next/navigation";
import {db} from "./db";
const same=(a:Buffer,b:Buffer)=>a.length===b.length&&timingSafeEqual(a,b);
const sign=(v:string)=>{const s=process.env.SESSION_SECRET;if(!s||s.length<32)throw new Error("SESSION_SECRET too short");return createHmac("sha256",s).update(v+process.env.ADMIN_PASSWORD_HASH).digest("hex")};
export function checkPassword(p:string){const [salt,hash]=(process.env.ADMIN_PASSWORD_HASH||"").split(":");return !!hash&&same(scryptSync(p,salt,64),Buffer.from(hash,"hex"))}
export async function startSession(){const exp=String(Date.now()+8*36e5);(await cookies()).set("admin",exp+"."+sign(exp),{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",maxAge:8*3600})}
export async function requireAdmin(){const [exp,sig]=((await cookies()).get("admin")?.value||"").split(".");if(!sig||+exp<Date.now()||!same(Buffer.from(sig),Buffer.from(sign(exp))))redirect("/admin/login")}
export async function allow(name:string,max:number,seconds:number){const ip=(await headers()).get("x-forwarded-for")?.split(",")[0]||"local";const {data,error}=await db().rpc("allow_request",{p_key:name+":"+ip,p_max:max,p_seconds:seconds});if(error)throw error;return data as boolean}
