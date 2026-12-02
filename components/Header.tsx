import Link from "next/link";
import { categories } from "@/lib/news";
export default function Header() {
 return <><div className="topbar"><div className="wrap topinner"><span>पूर्वी नेपालको आवाज, ताजा समाचार</span><span>मोरङ • सुनसरी • कोशी प्रदेश</span></div></div>
 <header className="header"><div className="wrap headinner"><Link href="/" className="brand"><span className="brandmark">MU</span><span><b>MORANG UPDATE</b><small>मोरङ अपडेट • निष्पक्ष समाचार</small></span></Link><Link className="adminlink" href="/admin">Admin Login</Link></div></header>
 <nav className="nav"><div className="wrap navinner">{categories.map((c,i)=><Link key={c} href={i===0?"/":`/?category=${encodeURIComponent(c)}`}>{c}</Link>)}</div></nav></>;
}
