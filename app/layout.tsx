import "./globals.css";
import {Nav} from "./ui";
export const dynamic="force-dynamic";
export const metadata={title:"Jennifer’s Library",description:"The books we read, and what we thought."};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;800&family=Nunito:wght@400;700&display=swap"/></head><body>
<div className="sky" aria-hidden>{["🌸","🌷","🌼","🌺","🌸","🌻","🌷","🌸"].map((f,i)=><span key={i} style={{left:i*13+"%",animationDelay:-i*3+"s"}}>{f}</span>)}</div>
<Nav/><main>{children}</main><footer>Made with 💜 for book lovers</footer></body></html>}
