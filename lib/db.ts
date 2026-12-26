import "server-only";
import {createClient} from "@supabase/supabase-js";
export const db=()=>createClient(process.env.SUPABASE_URL!,process.env.SUPABASE_SECRET_KEY!,{auth:{persistSession:false}});
export const STATUS:Record<string,string>={reading:"Reading",finished:"Finished",want_to_read:"Want to read"};
export const coverUrl=(p:string)=>db().storage.from("covers").getPublicUrl(p).data.publicUrl;
export async function books(published=true){
 let q=db().from("books").select("*,categories(name)").order("created_at",{ascending:false});
 if(published)q=q.eq("publication_status","published");
 const {data,error}=await q; if(error)throw error; return data;
}
export async function categories(){const {data,error}=await db().from("categories").select().order("name");if(error)throw error;return data;}
