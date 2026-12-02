import Link from "next/link";
import type { NewsArticle } from "@/lib/news";
export default function NewsCard({article,featured=false}:{article:NewsArticle;featured?:boolean}) {
 return <article className={`news-card ${featured?"featured":""}`}><Link href={`/news/${article.slug}`} className="image-link">{article.image_url?<img src={article.image_url} alt={article.title}/>:<div className="image-placeholder">MORANG UPDATE</div>}</Link><div className="cardbody"><span className="category">{article.category}</span><h2><Link href={`/news/${article.slug}`}>{article.title}</Link></h2><p>{article.summary}</p><div className="meta">{article.location||"पूर्वी नेपाल"} · {new Date(article.published_at||article.created_at).toLocaleDateString("ne-NP")}</div></div></article>
}
