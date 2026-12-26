"use client";
import {useFormStatus} from "react-dom";
export function Send({children,confirm}:{children:React.ReactNode;confirm?:string}){
 const {pending}=useFormStatus();
 return <button disabled={pending} onClick={e=>{if(confirm&&!window.confirm(confirm))e.preventDefault()}}>{pending?"Working…":children}</button>;
}
