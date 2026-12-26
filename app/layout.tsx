import Link from "next/link";
import "./globals.css";
export const dynamic="force-dynamic";
export const metadata={title:"Our Bookshelf",description:"The books we read, and what we thought."};
const Flowers=()=><div className="flowers" aria-hidden>{["🌷","🌼","🌸","🌺","🌻"].map(f=><span key={f}>{f}</span>)}</div>;
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body><nav><Link href="/"><b>Our Bookshelf</b></Link><div className="box"><Link href="/library">Library</Link><Link href="/add">Add a book</Link></div></nav><main>{children}</main><Flowers/></body></html>}
