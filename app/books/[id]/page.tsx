import {notFound} from "next/navigation";
import {books,STATUS} from "@/lib/db";
import {Cover,Stars} from "../../parts";
type P={params:Promise<{id:string}>};
const find=async(p:P["params"])=>{const {id}=await p;return (await books()).find(b=>b.id===id)};
export async function generateMetadata({params}:P){const b=await find(params);return b?{title:b.title+" by "+b.author,description:b.description||undefined}:{}}
export default async function Book({params}:P){const b=await find(params);if(!b)notFound();
 return <article><Cover b={b}/><h1>{b.title}</h1><p>{b.author}<small>{b.categories?.name}</small><small>{STATUS[b.reading_status]}</small><small>Added {new Date(b.created_at).toLocaleDateString("en-GB")}</small>{b.contributor_name&&<small>Shared by {b.contributor_name}</small>}</p><Stars n={b.rating}/>
 {[["About the book",b.description],["Summary",b.summary],["My thoughts",b.thoughts],["Key lessons",b.takeaways],["Memorable quotes",b.quotes]].map(([h,t])=>t&&<section key={h}><h2>{h}</h2><p className="pre">{t}</p></section>)}</article>}
