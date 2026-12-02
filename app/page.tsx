import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NewsCard from "@/components/NewsCard";
import { supabase } from "@/lib/supabase";
import type { NewsArticle } from "@/lib/news";
export const revalidate = 60;
export default async function Home({searchParams}:{searchParams:Promise<{category?:string}>}) {
 const {category}=await searchParams;
 let articles:NewsArticle[]=[];
 if(supabase){
   let q=supabase.from("news").select("*").eq("published",true).order("published_at",{ascending:false}).limit(30);
   if(category && category!=="सबै समाचार") q=q.eq("category",category);
   const {data}=await q; articles=(data||[]) as NewsArticle[];
 }
 const lead=articles[0];
 return <><Header/><main className="wrap main"><div className="breaking"><b>BREAKING</b><span>मोरङ, सुनसरी र पूर्वी नेपालका ताजा समाचारका लागि Morang Update हेर्दै गर्नुहोस्।</span></div>
 <div className="section-heading"><div><span className="eyebrow">LATEST UPDATES</span><h1>{category||"ताजा समाचार"}</h1></div><Link href="/admin" className="small-link">समाचार प्रकाशित गर्नुहोस् →</Link></div>
 {!supabase?<div className="notice"><h2>वेबसाइट सेटअप हुँदैछ</h2><p>Supabase को वातावरणीय विवरण जडान गरेपछि समाचार यहाँ देखिनेछ। सेटअपका लागि README.md हेर्नुहोस्।</p></div>:articles.length===0?<div className="notice"><h2>अहिलेसम्म समाचार प्रकाशित गरिएको छैन।</h2><p>Admin Login बाट पहिलो समाचार प्रकाशित गर्नुहोस्।</p></div>:<><div className="news-grid">{articles.map((a,i)=><NewsCard key={a.id} article={a} featured={i===0}/>)}</div></>}
 </main><Footer/></>;
}
