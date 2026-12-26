import {notFound} from "next/navigation";
import {requireAdmin} from "@/lib/auth";
import {books,categories} from "@/lib/db";
import {saveBook} from "../../actions";
import {BookForm} from "../../parts";
export default async function Edit({params}:{params:Promise<{id:string}>}){await requireAdmin();const {id}=await params;const b=(await books(false)).find(x=>x.id===id);if(!b)notFound();return <><h1>Edit book</h1><BookForm action={saveBook} cats={await categories()} book={b} admin label="Save changes"/></>}
