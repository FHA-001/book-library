"use server";
import {redirect} from "next/navigation";
import {revalidatePath} from "next/cache";
import {cookies} from "next/headers";
import {db} from "@/lib/db";
import {allow,checkPassword,requireAdmin,startSession} from "@/lib/auth";
const text=(f:FormData,k:string,max:number)=>String(f.get(k)||"").trim().slice(0,max)||null;
async function upload(f:FormData){
 const file=f.get("cover") as File|null; if(!file||!file.size)return;
 if(file.size>2097152)return null;
 const b=Buffer.from(await file.arrayBuffer());
 const type=b[0]===0xff&&b[1]===0xd8?"jpeg":b.subarray(1,4).toString()==="PNG"?"png":b.subarray(8,12).toString()==="WEBP"?"webp":null;
 if(!type)return null;
 const path=crypto.randomUUID()+"."+type;
 const {error}=await db().storage.from("covers").upload(path,b,{contentType:"image/"+type});
 if(error)throw error; return path;
}
function fields(f:FormData){return {title:text(f,"title",150),author:text(f,"author",100),category_id:text(f,"category_id",36),
 reading_status:text(f,"reading_status",20)||"want_to_read",rating:Number(f.get("rating"))||null,description:text(f,"description",1500),
 summary:text(f,"summary",4000),thoughts:text(f,"thoughts",4000),takeaways:text(f,"takeaways",2000),quotes:text(f,"quotes",2000),contributor_name:text(f,"contributor_name",60)}}
export async function suggest(f:FormData){
 if(!await allow("submit",5,3600))redirect("/add?error=Too+many+books+sent.+Try+again+in+an+hour.");
 const cover_path=await upload(f);
 if(cover_path===null)redirect("/add?error=Use+a+JPG,+PNG+or+WebP+cover+under+2+MB.");
 const {error}=await db().from("books").insert({...fields(f),cover_path,publication_status:"pending"});
 if(error)redirect("/add?error=Check+the+title+and+author,+then+try+again.");
 redirect("/add?sent=1");
}
export async function login(f:FormData){
 if(!await allow("login",5,900))redirect("/admin/login?error=Too+many+tries.+Wait+15+minutes.");
 if(!checkPassword(String(f.get("password")||"").slice(0,200)))redirect("/admin/login?error=Wrong+password.");
 await startSession(); redirect("/admin");
}
export async function logout(){(await cookies()).delete("admin");redirect("/")}
export async function saveBook(f:FormData){
 await requireAdmin();
 const id=text(f,"id",36), cover=await upload(f);
 if(cover===null)redirect("/admin?error=Cover+must+be+a+JPG,+PNG+or+WebP+under+2+MB.");
 const row={...fields(f),publication_status:text(f,"publication_status",20)||"published",...(cover&&{cover_path:cover})};
 const {error}=id?await db().from("books").update(row).eq("id",id):await db().from("books").insert(row);
 if(error)redirect("/admin?error=The+book+was+not+saved.+Check+the+title+and+author.");
 revalidatePath("/","layout"); redirect("/admin");
}
export async function setStatus(id:string,publication_status:string){await requireAdmin();const {error}=await db().from("books").update({publication_status}).eq("id",id);if(error)throw error;revalidatePath("/","layout")}
export async function remove(id:string){await requireAdmin();const {error}=await db().from("books").delete().eq("id",id);if(error)throw error;revalidatePath("/","layout")}
export async function addCategory(f:FormData){await requireAdmin();const name=text(f,"name",40);if(name)await db().from("categories").insert({name});revalidatePath("/","layout")}
export async function deleteCategory(id:string){await requireAdmin();await db().from("categories").delete().eq("id",id);revalidatePath("/","layout")}
