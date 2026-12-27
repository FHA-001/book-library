import Link from "next/link";
import {requireAdmin} from "@/lib/auth";
import {books,categories} from "@/lib/db";
import {addCategory,deleteCategory,logout,remove,saveBook,setStatus} from "../actions";
import {BookForm,Options} from "../parts";
import {Send} from "../ui";
const names={pending:"Waiting for approval",published:"Published",unpublished:"Hidden",rejected:"Rejected"};
export default async function Admin({searchParams}:{searchParams:Promise<Record<string,string>>}){
 await requireAdmin();
 const {q="",status="",error}=await searchParams, cats=await categories();
 const list=(await books(false)).filter(b=>(b.title+" "+b.author).toLowerCase().includes(q.toLowerCase())&&(!status||b.publication_status===status));
 return <><div className="row admin-title"><span><h1>Admin</h1></span><form action={logout}><Send>Log out</Send></form></div>{error&&<p role="alert">{error}</p>}
 <form className="row admin-filters"><input name="q" defaultValue={q} placeholder="Title or author" aria-label="Title or author"/><select name="status" defaultValue={status} aria-label="Visibility"><option value="">All books</option><Options all={names}/></select><button>Search</button></form>
 <div className="admin-list">{list.map(b=><div className="row admin-book" key={b.id}><span className="admin-book-info">{b.title}<small>{names[b.publication_status as keyof typeof names]}</small></span><div className="actions"><Link href={"/admin/"+b.id}>Edit</Link>
  <form action={setStatus.bind(null,b.id,b.publication_status==="published"?"unpublished":"published")}><Send>{b.publication_status==="pending"?"Approve":b.publication_status==="published"?"Hide":"Publish"}</Send></form>
  {b.publication_status==="pending"&&<form action={setStatus.bind(null,b.id,"rejected")}><Send>Reject</Send></form>}
  <form action={remove.bind(null,b.id)}><Send confirm={"Delete “"+b.title+"”?"}>Delete</Send></form></div></div>)}</div>
 <h2>Genres</h2>{cats.map(c=><form className="row" key={c.id} action={deleteCategory.bind(null,c.id)}><span>{c.name}</span><Send confirm={"Delete "+c.name+"?"}>Delete</Send></form>)}
 <form className="row" action={addCategory}><input name="name" required maxLength={40} aria-label="New genre"/><Send>Add genre</Send></form>
 <h2>Add a book</h2><BookForm action={saveBook} cats={cats} admin label="Add book"/></>}
