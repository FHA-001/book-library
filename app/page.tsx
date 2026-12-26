import Link from "next/link";
import {books} from "@/lib/db";
import {Grid} from "./parts";
export default async function Home(){
 const all=await books(), now=all.filter(b=>b.reading_status==="reading"), done=all.filter(b=>b.reading_status==="finished");
 const pick=all.length?all[Math.floor(Math.random()*all.length)]:null;
 return <>
 <div className="hero"><div><h1>Stories we love, <em>thoughts we share</em></h1><p>Welcome to Jennifer’s Library, a reading journal from me and my friends.</p>
  <div className="row"><Link className="btn" href="/library">Explore the library</Link><Link className="btn soft" href="/add">Add a book</Link>{pick&&<Link className="btn soft" href={"/books/"+pick.id}>🎲 Surprise me</Link>}</div></div>
  <div className="shelf" aria-hidden>{[150,200,170,220,160,190].map((h,i)=><i key={i} style={{height:h,animationDelay:i*.15+"s"}}/>)}</div></div>
 <div className="stats">{[[all.length,"books shared"],[now.length,"being read"],[done.length,"finished"]].map(([n,l])=><Link href="/library" key={l}><b>{n}</b>{l}</Link>)}</div>
 <h2>📖 Currently reading</h2><Grid list={now}/><h2>✅ Finished</h2><Grid list={done}/><h2>✨ Recently added</h2><Grid list={all.slice(0,6)}/></>}
