"use client";
import {useEffect} from "react";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useFormStatus} from "react-dom";
export function Send({children,confirm}:{children:React.ReactNode;confirm?:string}){
 const {pending}=useFormStatus();
 return <button disabled={pending} onClick={e=>{if(confirm&&!window.confirm(confirm))e.preventDefault()}}>{pending?"Working…":children}</button>;
}
export function Nav(){
 const path=usePathname();
 useEffect(()=>{const burst=(e:MouseEvent)=>{if(!(e.target as Element).closest("a,button,.pick label")||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  for(let i=0;i<8;i++){const s=document.createElement("span");s.className="petal";s.textContent=["🌸","✨","💜","🌼"][i%4];s.style.left=e.clientX+"px";s.style.top=e.clientY+"px";s.style.setProperty("--x",Math.cos(i*.8)*70+"px");s.style.setProperty("--y",Math.sin(i*.8)*70+"px");document.body.append(s);setTimeout(()=>s.remove(),700)}};
  addEventListener("click",burst);return()=>removeEventListener("click",burst)},[]);
 const item=(href:string,label:string)=><Link href={href} className={path===href?"on":""}>{label}</Link>;
 return <><header><nav><Link href="/" className="logo">📚 Jennifer’s Library</Link><div className="box">{item("/","Home")}{item("/library","Library")}{item("/add","Add a book")}{item("/admin","🔒 Login")}</div></nav></header>
 {path!=="/"&&<div className="back"><Link href="/">← Back to home</Link></div>}</>;
}
