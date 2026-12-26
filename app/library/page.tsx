import {books,categories,STATUS} from "@/lib/db";
import {Grid,Options} from "../parts";
export default async function Library({searchParams}:{searchParams:Promise<Record<string,string>>}){
 const {q="",status="",genre=""}=await searchParams;
 const list=(await books()).filter(b=>(b.title+" "+b.author).toLowerCase().includes(q.toLowerCase())&&(!status||b.reading_status===status)&&(!genre||b.category_id===genre));
 return <><h1>Library</h1><form className="row"><input name="q" defaultValue={q} placeholder="Title or author" aria-label="Title or author"/>
 <select name="status" defaultValue={status} aria-label="Status"><option value="">Any status</option><Options all={STATUS}/></select>
 <select name="genre" defaultValue={genre} aria-label="Genre"><option value="">Any genre</option>{(await categories()).map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select><button>Search</button></form><Grid list={list}/></>}
