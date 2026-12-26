import Link from "next/link";
import {books} from "@/lib/db";
import {Grid} from "./parts";
export default async function Home(){const all=await books();return <>
<div className="hero"><h1>The books we read, and what we thought</h1><p>A shared reading journal from me and my friends.</p><div className="row"><Link href="/library">Explore the library</Link><Link href="/add">Add a book</Link></div></div>
<h2>Currently reading</h2><Grid list={all.filter(b=>b.reading_status==="reading")}/>
<h2>Finished</h2><Grid list={all.filter(b=>b.reading_status==="finished")}/>
<h2>Recently added</h2><Grid list={all.slice(0,6)}/></>}
