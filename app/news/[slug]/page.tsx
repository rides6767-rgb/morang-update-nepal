import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { supabase } from "@/lib/supabase";
import type { NewsArticle } from "@/lib/news";
export const revalidate=60;
export default async function ArticlePage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 if(!supabase) notFound();
 const {data,error}=await supabase.from("news").select("*").eq("slug",slug).eq("published",true).maybeSingle();
if(error) throw new Error("ARTICLE QUERY ERROR: "+error.message);
 if(!data) notFound();
 const a=data as NewsArticle;
 return <><Header/><main className="wrap article-wrap"><span className="category">{a.category}</span><h1>{a.title}</h1><p className="article-summary">{a.summary}</p><div className="meta">{a.author} · {new Date(a.published_at||a.created_at).toLocaleDateString("ne-NP")} · {a.location||"पूर्वी नेपाल"}</div>{a.image_url&&<img className="article-image" src={a.image_url} alt={a.title}/>}<div className="article-content">{a.content.split("\n").filter(Boolean).map((p,i)=><p key={i}>{p}</p>)}</div><div className="share-row"><a target="_blank" rel="noreferrer" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent((process.env.NEXT_PUBLIC_SITE_URL||"")+`/news/${a.slug}`)}`}>Facebook मा शेयर गर्नुहोस्</a></div></main><Footer/></>;
}
