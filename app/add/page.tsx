import {categories} from "@/lib/db";
import {suggest} from "../actions";
import {BookForm} from "../parts";
export default async function Add({searchParams}:{searchParams:Promise<Record<string,string>>}){
 const {sent,error}=await searchParams;
 if(sent)return <><h1>Thank you</h1><p>Your book was sent. It will appear after it’s approved.</p></>;
 return <><h1>Add a book</h1>{error&&<p role="alert">{error}</p>}<BookForm action={suggest} cats={await categories()} label="Send for approval"/></>}
