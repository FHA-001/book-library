import Link from "next/link";
import {coverUrl,STATUS} from "@/lib/db";
import {Send} from "./ui";
export const Cover=({b}:{b:any})=><div className="cover">{b.cover_path?<img src={coverUrl(b.cover_path)} alt={"Cover of "+b.title}/>:b.title}</div>;
export const Stars=({n}:{n:number|null})=>n?<span className="stars" aria-label={n+" of 5 stars"}>{"★".repeat(n)+"☆".repeat(5-n)}</span>:null;
export const Grid=({list}:{list:any[]})=>list.length?<div className="grid">{list.map(b=><Link key={b.id} className="book" href={"/books/"+b.id}><Cover b={b}/><strong>{b.title}</strong><small>{b.author}</small><small>{STATUS[b.reading_status]}{b.categories&&<><br/>{b.categories.name}</>}<br/>Added {new Date(b.created_at).toLocaleDateString("en-GB")}</small><Stars n={b.rating}/></Link>)}</div>:<div className="empty">🌷 No books here yet. <Link href="/add">Add the first one</Link></div>;
export const Options=({all}:{all:Record<string,string>})=><>{Object.entries(all).map(([v,l])=><option key={v} value={v}>{l}</option>)}</>;
export function BookForm({action,cats,book={},admin,label}:{action:(f:FormData)=>Promise<void>;cats:any[];book?:any;admin?:boolean;label:string}){
 const area=(name:string,title:string,max:number)=><label>{title}<textarea name={name} rows={4} maxLength={max} defaultValue={book[name]??""}/></label>;
 return <form action={action}>
  <input type="hidden" name="id" value={book.id??""}/>
  <label>Title<input name="title" required maxLength={150} defaultValue={book.title}/></label>
  <label>Author<input name="author" required maxLength={100} defaultValue={book.author}/></label>
  <label>Cover (up to 2 MB)<input type="file" name="cover" accept="image/jpeg,image/png,image/webp"/></label>
  <label>Genre<select name="category_id" defaultValue={book.category_id??""}><option value="">None</option>{cats.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
  <label>Reading status<select name="reading_status" defaultValue={book.reading_status??"reading"}><Options all={STATUS}/></select></label>
  <fieldset className="pick"><legend>Your rating</legend>{[5,4,3,2,1].map(n=><span key={n}><input type="radio" id={"r"+n} name="rating" value={n} defaultChecked={book.rating===n}/><label htmlFor={"r"+n} title={n+" stars"}>★</label></span>)}</fieldset>
  {area("description","About the book",1500)}{area("summary","Summary",4000)}{area("thoughts","My thoughts",4000)}{area("takeaways","Key lessons",2000)}{area("quotes","Memorable quotes",2000)}
  <label>Contributor name (optional)<input name="contributor_name" maxLength={60} defaultValue={book.contributor_name??""}/></label>
  {admin&&<label>Visibility<select name="publication_status" defaultValue={book.publication_status??"published"}><Options all={{published:"Published",pending:"Waiting for approval",unpublished:"Hidden",rejected:"Rejected"}}/></select></label>}
  <Send>{label}</Send>
 </form>;
}
